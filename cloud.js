/* Gives the app the same tools it has inside Claude (window.claude), backed by this site's own database. */
(function(){
  'use strict';
  var docs = new Map(), people = {}, me = null, rev = 0, subs = [], loaded = null, busy = null, epoch = 0;
  function err(code){ var e = new Error(code); e.code = code; return e; }
  function bar(text, link){
    var b = document.getElementById('cloud-bar');
    if(!text){ if(b) b.remove(); return; }
    if(!b){ b = document.createElement('div'); b.id = 'cloud-bar'; b.setAttribute('role','alert'); b.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99;background:#fbecc2;color:#5c3c00;padding:10px 20px;font:14px/1.4 system-ui,sans-serif;text-align:center'; document.body.appendChild(b); }
    b.textContent = text + ' ';
    if(link){ var a = document.createElement('a'); a.href = '/api/auth/login?return=/signed-in.html'; a.target = '_blank'; a.rel = 'opener'; a.textContent = 'Sign in again'; a.style.color = 'inherit'; b.appendChild(a); }
  }
  async function call(url, body){
    var r;
    try{ r = await fetch(url, body ? {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)} : {cache:'no-store'}); }
    catch(e){ throw err('unavailable'); }
    if(r.status===401){ bar('Your sign-in has expired. Your open work is still here.', true); throw err('signed_out'); }
    var j = await r.json().catch(function(){ return {}; });
    if(!r.ok) throw err(j.code || 'unavailable');
    bar(''); return j;
  }
  function notify(cols){ subs.slice().forEach(function(s){ if(cols.has(s.col)) s.fire(); }); }
  function apply(list){
    var cols = new Set();
    list.forEach(function(d){
      var have = docs.get(d.path); if(have && have.rev >= d.rev) return;
      docs.set(d.path, {rev:d.rev, data:d.data}); cols.add(d.path.split('/')[0]);
    });
    list.forEach(function(d){ if(d.rev > rev) rev = d.rev; });
    return cols;
  }
  /* Ask for a little overlap each time, so a save that finished late is never missed */
  async function pull(){
    if(busy) return busy;
    busy = (async function(){
      var before = epoch, j = await call('/api/sync?since=' + Math.max(0, rev - 50));
      if(j.people) Object.assign(people, j.people);
      me = j.me;
      if(before === epoch) notify(apply(j.docs));
    })();
    try{ await busy; } finally { busy = null; }
  }
  function load(){ loaded = loaded || pull().catch(function(e){ loaded = null; throw e; }); return loaded; }
  async function write(op, path, data){
    epoch++;
    try{ await call('/api/write', {op:op, path:path, data:data}); }
    finally { epoch++; }
    var old = docs.get(path), next = op==='delete' ? null : op==='update' ? Object.assign({}, old && old.data, data) : JSON.parse(JSON.stringify(data));
    docs.set(path, {rev:old ? old.rev : 0, data:next}); notify(new Set([path.split('/')[0]]));
  }
  function subscribe(col, make, cb, fail){
    var on = true, s = {col:col, fire:function(){ if(on) cb(make()); }};
    load().then(function(){ subs.push(s); s.fire(); }, function(e){ if(on && fail) fail(e); });
    return function(){ on = false; subs = subs.filter(function(x){ return x !== s; }); };
  }
  var copy = function(x){ return JSON.parse(JSON.stringify(x)); };
  function query(col, order, dir, max){
    function make(){
      var out = [];
      docs.forEach(function(v, k){ if(v.data && k.indexOf(col + '/') === 0) out.push([k.slice(col.length + 1), v.data]); });
      if(order) out = out.filter(function(x){ return x[1][order] != null; }).sort(function(a, b){ return (a[1][order] < b[1][order] ? -1 : a[1][order] > b[1][order] ? 1 : 0) * (dir === 'desc' ? -1 : 1); });
      if(max) out = out.slice(0, max);
      return {docs: out.map(function(x){ return {id:x[0], data:function(){ return copy(x[1]); }}; })};
    }
    return {orderBy:function(f, d){ return query(col, f, d, max); }, limit:function(n){ return query(col, order, dir, n); }, onSnapshot:function(cb, fail){ return subscribe(col, make, cb, fail); }};
  }
  var db = {
    collection:function(c){ return query(c); },
    doc:function(path){
      var make = function(){ var v = docs.get(path); return {exists:!!(v && v.data), data:function(){ return v && v.data ? copy(v.data) : undefined; }}; };
      return {onSnapshot:function(cb, fail){ return subscribe(path.split('/')[0], make, cb, fail); }, set:function(d){ return write('set', path, d); }, update:function(d){ return write('update', path, d); }, delete:function(){ return write('delete', path); }};
    }
  };
  var user = {
    id:async function(){ await load(); return me.id; }, me:async function(){ await load(); return {id:me.id, name:me.name}; },
    canEdit:async function(){ await load(); return me.admin; }, can:async function(){ await load(); return true; },
    profiles:async function(ids){ await load(); var o = {}; ids.forEach(function(i){ if(people[i]) o[i] = people[i]; else if(me && i === me.id) o[i] = {name:me.name}; }); return o; }
  };
  var downloads = {save:async function(f){
    var url = URL.createObjectURL(new Blob([f.data])), a = document.createElement('a');
    a.href = url; a.download = f.filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(url); }, 5000);
    return {status:'saved'};
  }};
  window.claude = {use:async function(n){ return {db:db, user:user, downloads:downloads}[n] || null; }};

  function tick(){ if(document.visibilityState === 'visible' && loaded) pull().catch(function(){}); }
  setInterval(tick, 5000); document.addEventListener('visibilitychange', tick); window.addEventListener('focus', tick);
  document.addEventListener('DOMContentLoaded', function(){
    var top = document.querySelector('.topbar'); if(!top) return;
    var box = document.createElement('div'); box.className = 'account'; box.style.cssText = 'display:flex;gap:14px;font-size:13px'; top.appendChild(box);
    load().then(function(){
      var add = function(t, h){ var a = document.createElement('a'); a.textContent = t; a.href = h; box.appendChild(a); };
      if(me.admin) add('Data', '/import/'); add('Sign out', '/api/auth/logout'); box.title = 'Signed in as ' + me.name;
    }, function(){});
  });
})();
