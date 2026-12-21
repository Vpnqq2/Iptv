// Replace with your AdSense publisher ID (e.g. ca-pub-1234567890123456) and your ad unit IDs in data-slot attributes.
const PUB_ID='ca-pub-XXXXXXXXXXXXXXXX';
(function(){
const ok=PUB_ID.indexOf('XXXX')<0,K='f2r_consent';
function slots(){document.querySelectorAll('.ad-slot').forEach(s=>{if(!ok){s.classList.add('off');return}
 const i=document.createElement('ins');i.className='adsbygoogle';i.style.display='block';i.dataset.adClient=PUB_ID;i.dataset.adSlot=s.dataset.slot;i.dataset.adFormat='auto';i.dataset.fullWidthResponsive='true';s.appendChild(i)})}
function load(personal){if(!ok)return slots();window.adsbygoogle=window.adsbygoogle||[];if(!personal)window.adsbygoogle.requestNonPersonalizedAds=1;
 const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+PUB_ID;document.head.appendChild(s);
 slots();document.querySelectorAll('ins.adsbygoogle').forEach(()=>{try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}})}
document.addEventListener('DOMContentLoaded',()=>{let v=null;try{v=localStorage.getItem(K)}catch(e){}
 const b=document.getElementById('consent');
 const set=x=>{try{localStorage.setItem(K,x)}catch(e){}if(b)b.hidden=true;load(x==='yes')};
 if(v){load(v==='yes')}else if(b){b.hidden=false;document.getElementById('consentYes').onclick=()=>set('yes');document.getElementById('consentNo').onclick=()=>set('no')}else load(false)})})();

// Theme (light/dark): follows the system by default, remembers the manual choice
(function(){const BTN='<button class="theme-toggle" data-theme-toggle type="button" aria-label="Toggle dark mode" title="Dark / light"><svg class="i-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>';
const dark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const meta=()=>{const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark()?'#0a101c':'#101a2b'};
try{const t=localStorage.getItem('f2r_theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}
document.addEventListener('DOMContentLoaded',()=>{const top=document.querySelector('.doc-top');if(top){const n=top.querySelector('nav');n?n.insertAdjacentHTML('beforeend',BTN):top.insertAdjacentHTML('beforeend',BTN)}
meta();document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const r=document.documentElement,next=dark()?'light':'dark';r.classList.add('theme-anim');r.setAttribute('data-theme',next);try{localStorage.setItem('f2r_theme',next)}catch(e){}meta();setTimeout(()=>r.classList.remove('theme-anim'),450)}))});})();
