(async()=>{
const {$,esc,safe,load,date}=Edra,el=$('#app'),id=new URLSearchParams(location.search).get('id');
const msg=(t,d)=>{el.innerHTML=`<div class="empty"><h2>${t}</h2><p>${d}</p><p><a class="btn off" href="./">Về trang chủ</a></p></div>`};
let apps;try{apps=await load()}catch(e){return msg('Không tải được dữ liệu','Hãy kiểm tra kết nối và tải lại trang.')}
const a=apps.find(x=>x.id===id);
if(!a)return msg('Không tìm thấy ứng dụng','Ứng dụng không tồn tại hoặc đã bị gỡ.');
document.title=`${a.name} - Edra APK`;
const vs=a.versions||[],v=vs[0]||{},dl=safe(v.url);
const fact=(k,x)=>x?`<div><small>${k}</small><b>${esc(x)}</b></div>`:'';
el.innerHTML=`<div class="hd"><img class="ic big" src="${esc(safe(a.icon)||'assets/img/icon.svg')}" alt="" width="80" height="80"><div class="mt"><h1>${esc(a.name)}</h1>${a.developer?`<p class="mu">${esc(a.developer)}</p>`:''}${a.category?`<span class="pill">${esc(a.category)}</span>`:''}</div></div>
${dl?`<a class="btn" href="${esc(dl)}" rel="noopener">Tải APK${v.version?' v'+esc(v.version):''}${v.size?' ('+esc(v.size)+')':''}</a>`:'<span class="btn off">Chưa có bản tải</span>'}
<div class="facts">${fact('Phiên bản',v.version)}${fact('Dung lượng',v.size)}${fact('Android tối thiểu',v.minAndroid)}${fact('Cập nhật',date(v.date))}</div>
${a.description?`<h2>Giới thiệu</h2><p class="pre">${esc(a.description)}</p>`:''}
${(a.screenshots||[]).some(safe)?`<h2>Ảnh chụp màn hình</h2><div class="shots">${a.screenshots.filter(safe).map(s=>`<img src="${esc(s)}" alt="Ảnh chụp màn hình ${esc(a.name)}" loading="lazy" height="360">`).join('')}</div>`:''}
${vs.length?`<h2>Lịch sử phiên bản</h2>${vs.map(x=>`<div class="ver"><b>v${esc(x.version)}</b> <small>${esc(date(x.date))}</small>${x.changelog?`<p class="pre">${esc(x.changelog)}</p>`:''}${x.sha256?`<small>SHA-256</small><code>${esc(x.sha256)}</code>`:''}</div>`).join('')}`:''}`;
})();
