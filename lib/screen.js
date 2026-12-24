// The sign-in screen, also used for "signed out" and sign-in problems. Same layout as LogiTrak's.
const LOGO = `<svg role="img" aria-label="Ortiz&amp;Co." viewBox="0 0 240 43" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.8 0C31.8 0 41 8.6 41 20.7C41 33.7 31.9 42.2 20.6 42.2C8.6 42.2 0 32.9 0 21.4C0 10.7 7.7 0 20.8 0ZM19.6 1.6C13.5 1.6 8.9 7.7 8.9 20C8.9 31.6 13.6 40.7 21.7 40.7C27.9 40.7 32.1 34.4 32.1 22.4C32.1 9.3 27.2 1.6 19.6 1.6Z" fill="currentColor"/><path d="M56.6 41.2H42.2V40.2C45.4 39.6 45.6 39.4 45.6 34.9V21.7C45.6 18.5 45.1 18.1 42.8 17.4V16.6C46 16.2 49.7 15.5 52.9 14.2C52.8 15.2 52.7 18.5 52.7 20.7C54.3 17.8 56.8 14.3 59.8 14.3C61.8 14.3 63.3 15.5 63.3 17.5C63.3 19.2 61.7 21.7 60.2 22.2C59.4 22.5 59.1 22.4 58.6 22C57.5 20.9 56.9 20.1 55.7 20.1C54.8 20.1 53.6 20.6 52.5 22.8V35.1C52.5 39.6 53 39.8 56.5 40.4V41.2H56.6Z" fill="currentColor"/><path d="M77.1 41.3C76.2 41.7 75.2 42 74.7 42C70.5 42 67.9 39.9 67.9 34.7V16.9H64.2L64.1 16.5L65.2 14.9H67.9V9.89999C70 8.79999 72.6 6.89999 74.5 5.29999L75.2 5.39999C75.2 7.19999 75 11.5 75 15H80.5C80.7 15.4 80.6 16.5 80.3 16.9H75V33.4C75 38 76.7 38.9 78.2 38.9C78.8 38.9 79.9 38.7 80.6 38.4L80.9 39.3L77.1 41.3Z" fill="currentColor"/><path d="M81.5 41.2V40.2C84.8 39.6 84.9 39.3 84.9 34.5V22C84.9 18.4 84.7 18.1 82.2 17.3V16.4C85.9 16 89.2 15.2 92.1 14.2C92 15.5 92 19 92 21.5V34.6C92 39.2 92.3 39.6 95.6 40.3V41.3H81.5V41.2ZM88 8.90001C86 8.90001 84.3 7.20001 84.3 5.00001C84.3 2.70001 86 1.10001 88.1 1.10001C90.4 1.10001 92 2.70001 92 5.00001C91.9 7.20001 90.3 8.90001 88 8.90001Z" fill="currentColor"/><path d="M120.3 33C119.5 35.5 118.2 39.9 117.8 41.3H97.1L96.9 40.6C101.7 32.3 106.1 24.8 110.6 16.8C109.5 16.8 107.1 16.8 106.1 16.8C102.1 16.8 101.2 17.2 98.2 23.1L97.3 22.9C97.8 20.5 98.5 16.4 98.9 13.9H99.6C100.2 14.8 101 15.2 103.3 15.2H118.8L119 15.7C114.4 23.7 110.6 30.5 105.4 39.9H109.9C114.4 39.9 116.2 38.3 119.4 32.9L120.3 33Z" fill="currentColor"/><path d="M163 16.5C159.6 17.1 158.3 17.7 155.9 21C154.3 23.2 152.6 25.8 150.8 28.5C154.9 32.7 158.8 36.9 161.7 41.5L161.5 41.9C155.4 41.7 151.6 40.3 150.8 39.5C150 38.7 148.4 36.8 146.1 34.5C142.2 39.8 138.2 42 134.2 42C126.3 42 121.8 35.9 121.8 30.8C121.8 26.1 124.5 23.6 130.9 19.7C128.2 17.2 126.3 14.2 126.3 10.6C126.3 4.59999 131.2 0.299988 136.9 0.299988C142.9 0.299988 147 4.09999 147 8.89999C147 11.1 146.1 12.7 144.5 14.1C143.3 15 142 15.8 139.1 17.3C141.1 19.1 144.8 22.8 149.6 27.4C150.6 25.7 151.9 23.9 153 21.4C154.4 18.3 153.8 17.5 149.5 16.6V15.7H163V16.5ZM137.8 37.1C140.5 37.1 143.4 35.3 145 33.4C139.9 28 137.2 25.3 132 20.6C130.3 22.5 129 24.8 129 27.5C129 34.5 133.2 37.1 137.8 37.1ZM136.6 1.59999C134.2 1.59999 132.6 3.69999 132.6 7.39999C132.6 10.4 134.1 12.9 138.3 16.3C139.7 15 141.2 12.9 141.2 8.49999C141.2 4.89999 139.7 1.59999 136.6 1.59999Z" fill="currentColor"/><path d="M201.2 31.3C200.6 33.9 199.1 38.9 198.2 40.7C196.6 41 191.8 42.1 187.6 42.1C171.5 42.1 164.7 32.1 164.7 21.2C164.7 8.9 173.8 0 188.4 0C193.4 0 197.9 1.1 199.4 1.2C199.5 4.4 200 8.2 200.3 10.7L199.2 10.9C198 6.5 196.4 4.1 192.9 2.5C191.2 1.7 189.4 1.4 186.9 1.4C177.6 1.4 173.6 9.7 173.6 20C173.6 32 179.2 40.6 188.4 40.6C194.2 40.6 197.5 37.1 200.3 30.9L201.2 31.3Z" fill="currentColor"/><path d="M216.6 14.2C224.7 14.2 230 20.6 230 27.7C230 37.2 223.2 42 216.8 42C206.7 42 202.7 34.7 202.7 28.3C202.7 19.6 209.7 14.2 216.6 14.2ZM215.7 15.6C212.5 15.6 210.8 19.1 210.8 26.4C210.8 34.6 213.2 40.6 216.9 40.6C219.3 40.6 221.8 38.9 221.8 29.2C221.9 20.6 219.4 15.6 215.7 15.6Z" fill="currentColor"/><path d="M235.1 42C232.9 42 231.1 40.3 231.1 37.8C231.1 35.4 232.8 33.6 235.1 33.6C237.4 33.6 239.1 35.4 239.1 37.8C239.2 40.2 237.4 42 235.1 42Z" fill="#FFDF6C"/></svg>`;

// Artwork: contracts laid out in rows, with three being signed. The space in the middle is for the app name.
const SIGNED = { '0,1': 0, '3,2': -3, '1,3': -6 };
function sheet(col, row) {
  const on = SIGNED[`${col},${row}`], ink = on === undefined ? '#3d3d39' : '#111110';
  const line = (x, y, w, h = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5"/>`;
  // a fixed mix of line lengths, so it looks the same every time
  const ends = [0, 1, 2, 3, 4, 5].map((i) => 88 + (((col + 2) * 7 + (row + 1) * 11 + i * 3) % 5) * 11);
  return `<g transform="translate(${32 + col * 240} ${526 + (row - 2) * 296})"><rect width="176" height="228" rx="4" fill="${on === undefined ? '#1f1f1c' : '#ffdf6c'}" stroke="${on === undefined ? '#3d3d39' : '#ffdf6c'}" stroke-width="1.5"/>`
    + `<g fill="${ink}">${line(20, 24, 74, 9)}${ends.map((w, i) => line(20, 54 + i * 15, w)).join('')}${line(20, 196, 88, 2)}${line(126, 196, 30, 2)}</g>`
    + (on === undefined ? '' : `<path class="ink" style="animation-delay:${on}s" pathLength="100" d="M24 188c8-22 20-34 22-24s-14 26-8 26 12-20 17-20-3 18 3 18 8-15 13-15-1 14 5 14 8-10 14-10 6 6 14 2" fill="none" stroke="#111110" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`) + '</g>';
}
let art = '';
for (let col = -2; col <= 5; col++) for (let row = 0; row <= 4; row++) if (!(row === 2 && (col === 1 || col === 2))) art += sheet(col, row);

const CSS = `
@font-face{font-family:"Crimson Pro";src:url(/fonts/CrimsonPro-Variable.woff2) format("woff2");font-weight:200 900;font-display:swap}
@font-face{font-family:Inter;src:url(/fonts/Inter-Variable.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box;margin:0}
body{min-height:100dvh;display:grid;grid-template-rows:minmax(150px,30dvh) 1fr;background:#fff;color:#111110;font:16px/1.5 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.art{position:relative;overflow:hidden;background:#111110;display:grid;place-items:center}
.art svg{position:absolute;inset:0;width:100%;height:100%}
.name,h1{font-family:"Minion Pro",minion-pro,"Crimson Pro",Georgia,serif;font-weight:500}
.name{position:relative;color:#fff;font-size:clamp(28px,4vw,54px);line-height:1;white-space:nowrap}
.name i{color:#ffdf6c;font-style:normal}
.ink{stroke-dasharray:100;animation:sign 9s linear infinite}
@keyframes sign{0%{stroke-dashoffset:100;opacity:1}22%{stroke-dashoffset:0}92%{stroke-dashoffset:0;opacity:1}98%,100%{stroke-dashoffset:0;opacity:0}}
@media(prefers-reduced-motion:reduce){.ink{animation:none}}
main{display:flex;flex-direction:column;padding:32px 24px}
.box{width:100%;max-width:384px;margin:auto}
.box>svg{display:block;height:30px;width:auto}
h1{font-size:36px;line-height:1.15;margin-top:28px}
p{color:#5a5a55}
h1+p{margin-top:8px}
.go{display:flex;align-items:center;justify-content:center;gap:12px;min-height:52px;margin-top:32px;border-radius:6px;background:#000;color:#fff;font-weight:600;text-decoration:none}
.go:hover{background:#3a3a37}
.go:focus-visible{outline:3px solid #000;outline-offset:3px}
.go svg{width:20px;height:20px}
.small{margin-top:16px;font-size:14px}
.foot{width:100%;max-width:384px;margin:32px auto 0;font-size:14px}
@media(min-width:900px){body{grid-template:1fr/minmax(440px,5fr) 7fr}.art{order:2}main{padding:40px 64px}h1{margin-top:40px}}
`;
const MICROSOFT = '<svg viewBox="0 0 21 21" aria-hidden="true"><path fill="#f25022" d="M1 1h9v9H1z"/><path fill="#7fba00" d="M11 1h9v9h-9z"/><path fill="#00a4ef" d="M1 11h9v9H1z"/><path fill="#ffb900" d="M11 11h9v9h-9z"/></svg>';

/** `link` is [address, label], or null for no button. Text here is our own, never something a visitor sent. */
export function screen({ title, text, link, note = '' }) {
  const button = link ? `<a class="go" href="${link[0]}">${link[0].startsWith('/api/auth/login') ? MICROSOFT : ''}${link[1]}</a>` : '';
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="only light"><meta name="robots" content="noindex, nofollow, noarchive"><link rel="icon" type="image/png" href="/favicon.png"><title>${title} | Contract Builder</title><style>${CSS}</style></head><body>`
    + `<div class="art"><svg viewBox="0 40 960 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art}</svg><div class="name">Contract Builder<i>.</i></div></div>`
    + `<main><div class="box">${LOGO}<h1>${title}</h1><p>${text}</p>${button}${note ? `<p class="small">${note}</p>` : ''}</div><p class="foot">© ${new Date().getFullYear()} Ortiz&amp;Co.</p></main></body></html>`;
}
