// Kiểm độ phủ nội dung và liên kết thực, bổ sung cho verify hành vi Java.
const fs=require('fs'),path=require('path'),vm=require('vm'),course=require('../content/_course.js');
const root=path.join(__dirname,'..');let errors=[],examples=0,figures=0,quizzes=0,checks=0,exercises=0,programs=0;
const byId=new Map(course.lessons.map(l=>[l.id,l]));
const fail=s=>errors.push(s);
for(const l of course.lessons){
 const file=path.join(root,'content',l.file);if(!fs.existsSync(file)){fail(l.id+': thiếu bài');continue;}
 const s=fs.readFileSync(file,'utf8'),nE=(s.match(/^:::example /gm)||[]).length,nQ=(s.match(/^:::quiz /gm)||[]).length;
 examples+=nE;quizzes+=nQ;if(nE<7)fail(l.id+': ví dụ<7');if(nQ<5||nQ>6)fail(l.id+': sốquiz ngoài5–6');
 const nX=(s.match(/^:::exercise /gm)||[]).length;exercises+=nX;if(nX<1)fail(l.id+': thiếu bài tập tự viết code');
 const runs=(s.match(/^```(?:java|python) run/gm)||[]).length;programs+=runs;
 for(const kind of ['summary','goals','recall','theorem','strategy','warning','formulas','answer'])if(!new RegExp('^:::'+kind+'[ \\n]','m').test(s))fail(l.id+': thiếu khối '+kind);
 if(!/^## .*Thuật ngữ/m.test(s))fail(l.id+': thiếu thuật ngữ');
 if(!new RegExp('^id: '+l.id+'$','m').test(s))fail(l.id+': metadataid sai');
 for(const m of s.matchAll(/\[\[([^\]]*)\]\]/g)){
  const id=m[1].split('|')[0];if(!byId.has(id))fail(l.id+': wiki không hợp lệ '+m[0]);
 }
 const prose=s.replace(/^```[\s\S]*?^```/gm,'');let cols=0;
 const cells=line=>line.replace(/\\\|/g,'').split('|').length-2;
 for(const line of prose.split(/\r?\n/)){
  if(/^\|.*\|\s*$/.test(line)){const n=cells(line);if(!cols)cols=n;else if(n!==cols)fail(l.id+': bảng lệch cột '+line.slice(0,90));}
  else cols=0;
 }
 const imageNames=[...s.matchAll(/^:::figure (\S+)/gm)].map(m=>m[1]);figures+=imageNames.length;if(imageNames.length<4)fail(l.id+': thiếu hình');
 for(const name of imageNames){const f=path.join(path.dirname(file),'figures',name+'.svg');if(!fs.existsSync(f))fail(l.id+': thiếu SVG '+name);}
 const verifyFile=file.replace(/\.md$/,'.verify.js');if(!fs.existsSync(verifyFile))fail(l.id+': thiếu verify');else {const cases=require(verifyFile);checks+=cases.length;const names=new Set();for(const c of cases){if(names.has(c.name))fail(l.id+': kiểm tra trùng '+c.name);names.add(c.name);}}
 if(!fs.existsSync(path.join(root,'content','_inventory',l.id+'.md')))fail(l.id+': thiếu inventory');
}
for(const session of course.sessions){if(session.type!=='test'&&!session.lessons.length)fail('Buổi'+session.no+': không có bài');}
const dist=path.join(root,'dist');let pages=0;
if(fs.existsSync(dist)){
 const htmls=[];function walk(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);if(f.isDirectory())walk(p);else if(f.name.endsWith('.html'))htmls.push(p);}}walk(dist);
 for(const p of htmls){const html=fs.readFileSync(p,'utf8');pages++;
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   let href=match[1].replace(/&amp;/g,'&');if(/^(?:https?:|data:|mailto:|tel:|#)/.test(href))continue;
   const [part,fragment]=href.split('#'),target=path.resolve(path.dirname(p),decodeURIComponent(part.split('?')[0])||'.');
   if(!target.startsWith(dist+path.sep)&&target!==dist)fail('Link ra ngoài dist:'+href);
   if(!fs.existsSync(target)){fail(path.relative(dist,p)+': link hỏng '+href);continue;}
   if(fragment&&target.endsWith('.html')){
    const body=target===p?html:fs.readFileSync(target,'utf8');const frag=decodeURIComponent(fragment);
    if(!body.includes('id="'+frag+'"'))fail(path.relative(dist,p)+': anchorhỏng '+href);
   }
  }
  if(/đang biên soạn|Thiếu hình:|katex-error|MATHTOKEN\d+END/.test(html))fail(path.relative(dist,p)+': placeholder/render lỗi');
 }
 const searchFile=path.join(dist,'assets','js','search-index.js');if(fs.existsSync(searchFile)){const ctx={window:{}};vm.runInNewContext(fs.readFileSync(searchFile,'utf8'),ctx);if(ctx.window.SITE_SEARCH.lessons.length!==course.lessons.length)fail('Searchindex thiếu bài');}
}
const report={lessons:course.lessons.length,examples,exercises,programs,figures,quizzes,checks,sessions:course.sessions.length,pages,errors};
fs.writeFileSync(path.join(root,'audit-results.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));if(errors.length)process.exitCode=1;
