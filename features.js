(function(){
const $=id=>document.getElementById(id),FK='f2r_fav';
let favs=new Set(),sortMode='country',favOnly=false;
try{favs=new Set(JSON.parse(localStorage.getItem(FK)||'[]'))}catch(e){}
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return(h>>>0).toString(36)};
const save=()=>{try{localStorage.setItem(FK,JSON.stringify([...favs]))}catch(e){}};
const I={star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20v1"/>',share:'<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'};
const ic=(n,l)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
window.f2rSort=a=>{if(favOnly)a=a.filter(x=>favs.has(hash(x.config)));if(sortMode==='speed')a=[...a].sort((x,y)=>(typeof x.latency==='number'?x.latency:1e9)-(typeof y.latency==='number'?y.latency:1e9));return a};
function init(){
 const tb=document.querySelector('.toolbar');
 if(tb&&!$('sortSelect')){tb.insertAdjacentHTML('beforeend','<select id="sortSelect" aria-label="Sort servers"><option value="country">Sort: Country</option><option value="speed">Sort: Fastest</option></select><button class="outline-button small" id="favToggle" type="button" aria-pressed="false">Favorites</button>');
  $('sortSelect').onchange=e=>{sortMode=e.target.value;const l=document.querySelector('.sort-label');if(l)l.textContent=sortMode==='speed'?'SORTED BY SPEED':'SORTED BY COUNTRY';window.f2rRender()};
  $('favToggle').onclick=e=>{favOnly=!favOnly;e.currentTarget.classList.toggle('on',favOnly);e.currentTarget.setAttribute('aria-pressed',favOnly);window.f2rRender()}}
}
document.addEventListener('f2r:rendered',()=>{document.querySelectorAll('#serverList .server-card').forEach(card=>{
 if(card.dataset.enh)return;const it=window.f2rGet(+card.dataset.idx);if(!it)return;card.dataset.enh=1;
 const meta=card.querySelector('.server-meta');
 if(meta&&typeof it.latency==='number'){const c=it.latency<700?'good':it.latency<1500?'mid':'bad';meta.insertAdjacentHTML('beforeend',`<span>Ping <b class="ping ${c}">${it.latency} ms</b></span>`)}
 const a=card.querySelector('.server-actions'),on=favs.has(hash(it.config));
 a.insertAdjacentHTML('afterbegin',`<button class="icon-btn fav${on?' on':''}" data-a="fav" type="button" aria-label="Favorite" title="Favorite">${ic('star')}</button><button class="icon-btn" data-a="qr" type="button" aria-label="QR code" title="QR code">${ic('qr')}</button><button class="icon-btn" data-a="share" type="button" aria-label="Share" title="Share">${ic('share')}</button><button class="icon-btn" data-a="report" type="button" aria-label="Report" title="Report broken server">${ic('flag')}</button>`)})});
function loadQR(){return window.qrcode?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function modal(name,src){let m=$('qrModal');if(!m){m=document.createElement('div');m.id='qrModal';m.className='modal';m.innerHTML='<div class="modal-box" role="dialog" aria-modal="true"><h3 id="qrTitle"></h3><img id="qrImg" alt="QR code" width="240" height="240"><p>Scan with your client\'s QR scanner</p><button class="outline-button small" id="qrClose" type="button">Close</button></div>';document.body.appendChild(m);const c=()=>m.classList.remove('show');m.onclick=e=>{if(e.target===m)c()};$('qrClose').onclick=c;document.addEventListener('keydown',e=>{if(e.key==='Escape')c()})}
 $('qrTitle').textContent=name;$('qrImg').src=src;requestAnimationFrame(()=>m.classList.add('show'))}
$('serverList')&&$('serverList').addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const card=b.closest('.server-card'),it=window.f2rGet(+card.dataset.idx);if(!it)return;const act=b.dataset.a,name=it.name||'Server';
 if(act==='fav'){const k=hash(it.config);favs.has(k)?favs.delete(k):favs.add(k);save();b.classList.toggle('on',favs.has(k));showToast(favs.has(k)?'Added to favorites':'Removed from favorites');if(favOnly)window.f2rRender()}
 else if(act==='qr'){try{await loadQR();const q=qrcode(0,'L');q.addData(it.config);q.make();modal(name,q.createDataURL(5,3))}catch(err){showToast('QR code unavailable for this config')}}
 else if(act==='share'){if(navigator.share)navigator.share({title:name,text:it.config}).catch(()=>{});else copyConfig(it.config)}
 else if(act==='report'){const u=new URL(it.config.replace(/^(ss|hy2|hysteria2):/,'https:'));location.href='mailto:lousmiko@gmail.com?subject='+encodeURIComponent('Broken server report')+'&body='+encodeURIComponent('Server: '+name+'\nHost: '+u.hostname+'\n\nWhat happened:')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-sub]');if(!b)return;const url=new URL(b.dataset.sub,location.href).href;(navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>showToast('Subscription link copied')).catch(()=>{const t=document.createElement('textarea');t.value=url;document.body.append(t);t.select();document.execCommand('copy');t.remove();showToast('Subscription link copied')})});
init();
if('serviceWorker'in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
