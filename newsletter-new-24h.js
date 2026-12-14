(()=>{'use strict';const duration=24*60*60*1000;const start=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)?Date.parse(d+'T08:00:00+09:00'):/(?:Z|[+-]\d{2}:\d{2})$/.test(d)?Date.parse(d):NaN;const shown=(now,t)=>Number.isFinite(t)&&t<=now&&now<t+duration;
let timer;
function paint(){clearTimeout(timer);let next=Infinity;const now=Date.now();
document.querySelectorAll('.cards .card').forEach(card=>{
const date=card.querySelector('time.date[datetime]'), label=card.querySelector('.no');if(!label)return;
let badge=label.querySelector('.new');const at=start(date?.getAttribute('datetime')||'');
const released=Boolean(date)&&!/(?:公開予定|準備中|公開前|未公開)/.test(date.textContent);
const show=released&&shown(now,at);
if(show&&!badge){badge=document.createElement('span');badge.className='new';badge.textContent='NEW';label.append(' ',badge);}
if(badge){badge.hidden=!show;badge.classList.toggle('badge-live',show);}
if(released&&Number.isFinite(at)){if(at>now)next=Math.min(next,at);else if(now<at+duration)next=Math.min(next,at+duration);}
});if(Number.isFinite(next))timer=setTimeout(paint,Math.max(1,Math.min(2147483647,next-Date.now())));}
window.addEventListener('pageshow',paint);window.addEventListener('focus',paint);document.addEventListener('visibilitychange',paint);paint();})();