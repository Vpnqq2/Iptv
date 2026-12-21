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
