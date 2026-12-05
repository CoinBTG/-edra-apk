(()=>{
const $=(s,r=document)=>r.querySelector(s),root=document.documentElement;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^(https:\/\/|assets\/)/.test(u||'')?u:'';
/* data/apps.json: {"updated":null,"apps":[{id,name,summary,description,category,developer,icon,screenshots[],tags[],
   versions:[{version,size,minAndroid,date,sha256,changelog,url}]}]}  versions[0] là bản mới nhất */
const load=async()=>{const r=await fetch('data/apps.json',{cache:'no-cache'});if(!r.ok)throw new Error(r.status);const d=await r.json();return Array.isArray(d.apps)?d.apps:[]};
const date=s=>{const d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('vi-VN')};
window.Edra={$,esc,safe,load,date};
const sync=()=>$('meta[name=theme-color]').content=root.dataset.theme==='dark'?'#0a0b0f':'#ffffff';
sync();
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}sync()};
const g=$('#guide');
if(g)g.innerHTML='<details><summary>Hướng dẫn cài đặt APK</summary><ol><li>Bấm nút Tải APK và chờ tải xong.</li><li>Mở file vừa tải. Nếu Android hỏi, chọn Cài đặt rồi bật Cho phép từ nguồn này cho trình duyệt bạn đang dùng.</li><li>Quay lại file và bấm Cài đặt.</li><li>Chỉ cài ứng dụng từ nguồn bạn tin cậy. Nếu có mã SHA-256, hãy đối chiếu trước khi cài.</li></ol></details>';
const card=a=>{const v=(a.versions||[])[0]||{};return `<a class="card" href="app.html?id=${encodeURIComponent(a.id)}"><img class="ic" src="${esc(safe(a.icon)||'assets/img/icon.svg')}" alt="" width="56" height="56" loading="lazy"><div class="mt"><h3>${esc(a.name)}</h3><p>${esc(a.summary)}</p><div class="meta">${v.version?`<small>v${esc(v.version)}</small>`:''}${v.size?`<small>${esc(v.size)}</small>`:''}</div></div></a>`};
const list=$('#list');
if(list)(async()=>{
 let apps;try{apps=await load()}catch(e){list.innerHTML='<p class="empty">Không tải được danh sách. Hãy kiểm tra kết nối và tải lại trang.</p>';$('#tools').hidden=true;return}
 if(!apps.length){list.innerHTML='<div class="empty"><h2>Chưa có ứng dụng nào</h2><p>Ứng dụng sẽ xuất hiện ở đây khi bản phát hành đầu tiên được đăng.</p></div>';$('#tools').hidden=true;return}
 const cats=[...new Set(apps.map(a=>a.category).filter(Boolean))],chips=$('#chips');let q='',c='';
 const drawList=()=>{const f=apps.filter(a=>(!c||a.category===c)&&(!q||[a.name,a.summary,...(a.tags||[])].join(' ').toLowerCase().includes(q)));list.innerHTML=f.length?f.map(card).join(''):'<p class="empty">Không có ứng dụng phù hợp. Thử từ khóa khác.</p>'};
 const drawChips=()=>{chips.innerHTML=cats.length?['',...cats].map(x=>`<button class="chip" type="button" aria-pressed="${x===c}" data-c="${esc(x)}">${esc(x||'Tất cả')}</button>`).join(''):''};
 $('#q').oninput=e=>{q=e.target.value.trim().toLowerCase();drawList()};
 chips.onclick=e=>{const b=e.target.closest('button');if(b){c=b.dataset.c;drawChips();drawList()}};
 drawChips();drawList();
})();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
