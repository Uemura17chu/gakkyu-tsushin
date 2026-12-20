(()=>{'use strict';
// 公開予定の号：data-release の時刻（日本時間）になるまで一覧に出さない。最新の公開号にオレンジ枠をつける。
let timer;
function apply(){clearTimeout(timer);const now=Date.now();let next=Infinity;
const cards=[...document.querySelectorAll('.cards .card')];
cards.forEach(c=>{const r=c.getAttribute('data-release');if(!r)return;const t=Date.parse(r);
const open=Number.isFinite(t)&&t<=now;c.hidden=!open;c.style.display=open?'':'none';
if(Number.isFinite(t)&&t>now)next=Math.min(next,t);});
const first=cards.find(c=>!c.hidden);cards.forEach(c=>c.classList.toggle('latest',c===first));
if(Number.isFinite(next))timer=setTimeout(()=>{apply();window.dispatchEvent(new Event('focus'));},Math.max(1000,Math.min(2147483647,next-Date.now()+1000)));}
apply();window.addEventListener('pageshow',apply);window.addEventListener('focus',apply);document.addEventListener('visibilitychange',()=>{if(!document.hidden)apply();});
})();
