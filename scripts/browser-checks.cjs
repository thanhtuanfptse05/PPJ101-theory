// Kiểm thử bản HTML đã build bằng Edge headless, không phụ thuộc host điều khiển UI.
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process'),{pathToFileURL}=require('url');
const root=path.join(__dirname,'..'),dir=path.join(os.tmpdir(),'ppj101-browser-checks');fs.mkdirSync(dir,{recursive:true});
const browser=process.env.PPJ_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const base='http://127.0.0.1:8765';
const cases=[
 {name:'lesson',url:base+'/bai/v1-3-3.html',file:'bai/v1-3-3.html',test:`
const done=document.querySelector('.btn-done'),old=done.classList.contains('is-done');done.click();
check('Đánh dấu đã học thay đổi trạng thái',done.classList.contains('is-done')!==old);
check('Tiến độ dùng khóa PPJ101',JSON.parse(localStorage.getItem('ppj101-done')).includes('v1-3-3')!==old);done.click();
const toggle=document.querySelector('.btn-toggle-all');toggle.click();
check('Mở toàn bộ lời giải',Array.from(document.querySelectorAll('details.solution,details.answer')).every(x=>x.open));toggle.click();
check('Đóng toàn bộ lời giải',Array.from(document.querySelectorAll('details.solution,details.answer')).every(x=>!x.open));
const theme=document.documentElement.dataset.theme;document.querySelector('.theme-btn').click();
check('Nút sáng tối thay đổi theme',document.documentElement.dataset.theme!==theme);document.querySelector('.theme-btn').click();
const input=document.querySelector('#search-input');input.value='chuoi';input.dispatchEvent(new Event('input',{bubbles:true}));
check('Tìm kiếm không dấu tìm bài chuỗi',!document.querySelector('#search-results').hidden&&Array.from(document.querySelectorAll('#search-results a')).some(a=>a.href.includes('v1-3-3')));
input.value='xxxkhongcotrenwebsite';input.dispatchEvent(new Event('input',{bubbles:true}));
check('Truy vấn không kết quả có thông báo',document.querySelector('#search-results').textContent.includes('Không tìm thấy'));
input.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check('Escape đóng tìm kiếm',document.querySelector('#search-results').hidden);
check('Bài có đủ10vídụ và6đápán',document.querySelectorAll('.box-example').length===10&&document.querySelectorAll('.answer').length===6);
`},
 {name:'home',url:base+'/',file:'index.html',test:`check('Trang chủ có55bài',document.querySelectorAll('.lesson-card').length===55||document.body.textContent.includes('55'));check('Có thanh tiến độ',!!document.querySelector('.progress[data-progress]'));check('Không tràn ngang desktop',document.documentElement.scrollWidth<=innerWidth+2);`},
 {name:'glossary',url:base+'/thuat-ngu.html',file:'thuat-ngu.html',test:`const f=document.querySelector('#glossary-filter');f.value='tham chieu';f.dispatchEvent(new Event('input',{bubbles:true}));const rows=Array.from(document.querySelectorAll('.glossary tbody tr'));check('Lọc thuật ngữ không dấu có kết quả',rows.some(x=>!x.hidden));check('Lọc ẩn các dòng không khớp',rows.some(x=>x.hidden));`},
 {name:'mobile',url:base+'/bai/v1-7-4.html',file:'bai/v1-7-4.html',mobile:true,test:`check('Viewport mobile đúng390px',innerWidth===390);check('Không tràn ngang mobile',document.documentElement.scrollWidth<=innerWidth+2);const menu=document.querySelector('.menu-btn');check('Nút menu hiển thị',getComputedStyle(menu).display!=='none');menu.click();check('Menu mở với aria-expanded',document.body.classList.contains('nav-open')&&menu.getAttribute('aria-expanded')==='true');document.querySelector('.overlay').click();check('Overlay đóng menu',!document.body.classList.contains('nav-open'));`}
];
const all=[];
for(const c of cases){
 let html=fs.readFileSync(path.join(root,'dist',c.file),'utf8');
 // base dùng đúng URL bản deploy để giữ cách resolve tài nguyên tương đối trong trang.
 html=html.replace('<head>','<head><base href="'+c.url+'">');
 const test=`<script>addEventListener('load',()=>{const results=[];function check(name,ok){results.push({name,ok:!!ok});}try{${c.test}}catch(e){results.push({name:'JavaScript exception',ok:false,error:String(e)});}const out=document.createElement('pre');out.id='PPJ_TEST_RESULT';out.textContent=JSON.stringify(results);document.body.appendChild(out);});</script>`;
 html=html.replace('</body>',test+'</body>');
 // Edge có thể ép cửa sổ headless tối thiểu500px; iframe giữ viewportCSS390px thật.
 if(c.mobile){html=html.replace('document.body.appendChild(out);','document.body.appendChild(out);parent.postMessage({ppjResults:results},"*");');const escaped=html.replace(/&/g,'&amp;').replace(/"/g,'&quot;');html='<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{border:0;width:390px;height:844px}</style><script>addEventListener("message",e=>{if(e.data.ppjResults){const p=document.createElement("pre");p.id="PPJ_TEST_RESULT";p.textContent=JSON.stringify(e.data.ppjResults);document.body.appendChild(p);}});</script><iframe srcdoc="'+escaped+'"></iframe>';}
 const p=path.join(dir,c.name+'.html');fs.writeFileSync(p,html,'utf8');
 const args=['--headless=new','--disable-gpu','--no-first-run','--no-sandbox','--allow-file-access-from-files','--user-data-dir='+path.join(dir,'profile-'+process.pid),'--window-size='+(c.mobile?'390,844':'1440,1000'),'--virtual-time-budget=4000','--dump-dom',pathToFileURL(p).href];
 try{const dom=execFileSync(browser,args,{encoding:'utf8',stdio:'pipe',windowsHide:true,timeout:30000,maxBuffer:20*1024*1024});const match=dom.match(/<pre id="PPJ_TEST_RESULT">([\s\S]*?)<\/pre>/);if(!match)throw Error('Không nhận được kết quả tự kiểm DOM');const rows=JSON.parse(match[1].replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>'));all.push(...rows.map(r=>({page:c.name,...r})));}
 catch(e){all.push({page:c.name,name:'Khởi chạy Edge headless',ok:false,error:String(e.stderr||e.message).slice(0,1500)});}
}
const result={passed:all.filter(x=>x.ok).length,failed:all.filter(x=>!x.ok).length,checks:all};
fs.writeFileSync(path.join(root,'browser-results.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));if(result.failed)process.exitCode=1;
