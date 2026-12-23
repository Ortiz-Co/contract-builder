/* Light/dark switch. Follows the viewer's own setting until they choose; the choice is kept in this browser. */
(function(){
  'use strict';
  var KEY='contract-builder-theme', root=document.documentElement, mq=window.matchMedia('(prefers-color-scheme: dark)'), choice=null;
  try{ var v=localStorage.getItem(KEY); if(v==='light'||v==='dark') choice=v; }catch(e){}
  function current(){ var t=root.getAttribute('data-theme'); return t==='light'||t==='dark' ? t : (mq.matches?'dark':'light'); }
  function label(){ var b=document.getElementById('theme-toggle'); if(!b) return; var t='Switch to '+(current()==='dark'?'light':'dark')+' mode'; b.setAttribute('aria-label',t); b.title=t; }
  function apply(){ if(choice && root.getAttribute('data-theme')!==choice) root.setAttribute('data-theme',choice); label(); }
  apply();
  new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['data-theme']});
  mq.addEventListener('change',label);
  document.addEventListener('DOMContentLoaded',label);
  document.addEventListener('click',function(e){
    if(!e.target.closest('#theme-toggle')) return;
    choice = current()==='dark' ? 'light' : 'dark';
    try{ localStorage.setItem(KEY,choice); }catch(err){}
    apply();
  });
})();
