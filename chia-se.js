/* Nút chia sẻ ở các bài viết. Trên điện thoại: mở bảng chia sẻ của máy (Zalo, Messenger...).
   Nơi không có bảng đó: chép link để dán vào Zalo. Không theo dõi, không gửi dữ liệu đi đâu. */
(()=>{
const box=document.getElementById('chia-se');if(!box)return;
const c=document.querySelector('link[rel="canonical"]'),url=c?c.href:location.href.split('#')[0];
const h=document.querySelector('h1'),title=h?h.textContent.trim():document.title;
const nut=box.querySelector('button[data-gui]'),bao=box.querySelector('[role="status"]');
const may=!!navigator.share&&matchMedia('(pointer:coarse)').matches;
const mo=()=>navigator.share({title,url}).catch(e=>{if(e&&e.name!=='AbortError')chep()});
const cu=()=>{const t=document.createElement('textarea');t.value=url;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(t);t.select();t.setSelectionRange(0,url.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok};
const chep=async()=>{let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch(e){ok=cu()}
 bao.textContent=ok?'Đã chép link. Mở Zalo hoặc Messenger, dán vào khung chat rồi gửi.':'Link bài viết: '+url};
nut.querySelector('span').textContent=may?'Gửi qua Zalo, Messenger':'Chép link gửi Zalo';
nut.hidden=false;nut.addEventListener('click',may?mo:chep);
if(may){box.querySelector('.shr-b').classList.add('may');document.querySelectorAll('a[data-gui]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();mo()}))}
})();
