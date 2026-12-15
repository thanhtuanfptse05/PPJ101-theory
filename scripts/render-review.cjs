// Xuất contact sheet PNG để người biên soạn nhìn lại từng hình SVG ở kích thước đọc được.
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process'),{pathToFileURL}=require('url');
const course=require('../content/_course.js');const root=path.join(__dirname,'..');
const out=path.join(os.tmpdir(),'ppj101-visual-review');fs.mkdirSync(out,{recursive:true});
const browser=process.env.PPJ_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const ids=process.argv.slice(2);let count=0;
for(const l of course.lessons.filter(l=>!ids.length||ids.includes(l.id))){
 const dir=path.join(root,'content',path.dirname(l.file),'figures');if(!fs.existsSync(dir))continue;
 const files=fs.readdirSync(dir).filter(n=>n.startsWith(l.id+'-')&&n.endsWith('.svg')).sort();if(!files.length)continue;
 const html='<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#e2e8f0;font:16px Segoe UI}main{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px}.fig{background:white;padding:8px;border:1px solid #94a3b8}h3{margin:0 0 4px}svg{display:block;width:100%;height:auto}</style><main>'+files.map(n=>'<div class="fig"><h3>'+n+'</h3>'+fs.readFileSync(path.join(dir,n),'utf8')+'</div>').join('')+'</main>';
 const file=path.join(out,l.id+'.html'),png=path.join(out,l.id+'.png');fs.writeFileSync(file,html,'utf8');
 execFileSync(browser,['--headless=new','--disable-gpu','--no-first-run','--hide-scrollbars','--no-sandbox','--user-data-dir='+path.join(out,'profile-'+process.pid),'--screenshot='+png,'--window-size=1800,1100',pathToFileURL(file).href],{stdio:'pipe',timeout:30000,windowsHide:true});
 console.log(png);count++;
}
console.log(count,'contact sheets');
