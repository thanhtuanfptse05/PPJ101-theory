// Chỉ lắp ráp nội dung đã biên soạn; không sinh lời giải hoặc xác nhận kiểm tra.
const fs=require('fs'),path=require('path'),course=require('../content/_course.js');
const ROOT=path.join(__dirname,'..');
const block=(kind,title,body)=>`:::${kind} ${title||''}\n${body}\n:::\n`;
const fence=(lang,s)=>'```'+lang+'\n'+s+'\n```';
function diagram(spec){
 const items=[];const title=spec.title||'';
 items.push({at:[430,28],text:title,font:'sans',size:20,weight:700,color:'ink'});
 if(spec.items)return{type:'diagram',width:860,height:spec.height||340,alt:spec.alt||title,items:spec.items};
 const nodes=spec.nodes||[];const cols=Math.min(nodes.length,3),rows=Math.ceil(nodes.length/cols),bw=240,bh=78;
 nodes.forEach((n,i)=>{const col=i%cols,row=Math.floor(i/cols),x=40+col*280,y=65+row*140;
  items.push({box:{x,y,w:bw,h:bh},lines:Array.isArray(n)?n:String(n).split('\n'),size:17,font:'sans',fill:['blueSoft','orangeSoft','greenSoft','purpleSoft'][i%4],stroke:['outer','inner','result','secant'][i%4]});
  if(col<cols-1&&i<nodes.length-1)items.push({arrow:{from:[x+bw+4,y+bh/2],to:[x+276,y+bh/2]},color:'muted'});
 });
 return{type:'diagram',width:860,height:Math.max(210,rows*140+55),alt:spec.alt||title,items};
}
function writeLesson(d){
 const l=course.lessons.find(l=>l.id===d.id);if(!l)throw Error('id không tồn tại '+d.id);
 if(d.examples.length<7||d.quizzes.length<6||d.figures.length<4)throw Error('Thiếu ví dụ/quiz/hình '+d.id);
 const file=path.join(ROOT,'content',l.file),dir=path.dirname(file);fs.mkdirSync(path.join(dir,'figures'),{recursive:true});
 const idx=course.lessons.indexOf(l),prev=course.lessons[idx-1],next=course.lessons[idx+1];
 const fm=['---',`id: ${l.id}`,`section: "${l.section}"`,'vol: 1',`chapter: ${l.ch}`,`title: ${l.title}`,`titleVi: ${l.titleVi}`,`sessions: [${l.sessions.join(', ')}]`,`clo: [${l.clo.join(', ')}]`,`exams: [${l.exams.join(', ')}]`,`tag: ${l.tag}`,`prereq: [${(d.prereq|| (prev?[prev.id]:[])).join(', ')}]`,`next: [${next?next.id:''}]`,'---',''].join('\n');
 let s=fm+`\n# ${l.section} ${l.titleVi} (${l.title})\n\n`;
 if(d.scope)s+=block('note','Phạm vi và lưu ý',d.scope);
 s+=block('summary','Tóm tắt 1 phút',d.summary)+block('goals','Học xong làm được',d.goals.map(x=>'- '+x).join('\n'))+block('recall','Dùng lại kiến thức',d.recall|| (prev?`Ôn [[${prev.id}]].`:'Chỉ cần thao tác bàn phím và đọc đề bài; chưa yêu cầu biết lập trình.'));
 s+=block('intuition','Bức tranh lớn',d.intuition);
 let fidx=0;const figure=()=>{const f=d.figures[fidx],name=`${l.id}-h${++fidx}`;fs.writeFileSync(path.join(dir,'figures',name+'.fig.js'),'module.exports = '+JSON.stringify(diagram(f),null,2)+';\n','utf8');return block('figure',name,f.caption);};
 s+=figure();
 d.concepts.forEach((c,i)=>{s+=`\n## ${i+1}. ${c.title}\n\n`+block('definition',c.title,c.body);if(c.extra)s+=c.extra+'\n';if(i===0)s+=figure();});
 s+='\n## Quy tắc và vì sao đúng\n\n'+block('theorem',d.rule.title,`**Điều kiện.** ${d.rule.conditions}\n\n**Kết luận.** ${d.rule.statement}\n\n**Nếu bỏ điều kiện.** ${d.rule.counterexample}`)+block('proof','Giải thích quy tắc',d.rule.reason)+figure();
 s+='\n## Quy trình áp dụng\n\n'+block('strategy','Các bước',d.steps.map((x,i)=>`${i+1}. ${x}`).join('\n'))+figure();
 s+='\n## Ví dụ giải mẫu theo dạng\n\n';
 const cases=[];
 d.examples.forEach((e,i)=>{
  let question=e.prompt;
  if(e.code){if(e.members)question+='\n\nThành viên đặt trong lớp `Demo`, ngoài `main`:\n\n'+fence('java',e.members);question+='\n\nĐặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):\n\n'+fence('java',e.code);cases.push({name:`VD${i+1}: ${e.title}`,code:e.code,members:e.members||'',expect:e.expect||'',compileError:!!e.compileError,diagnostic:e.diagnostic});}
  if(e.display)question+='\n\n'+e.display;
  const steps=Array.isArray(e.steps)?e.steps.map((x,j)=>`${j+1}. ${x}`).join('\n'):e.steps;
  const sol=`**Nhận dạng.** ${e.recognize}\n\n**Giải.**\n\n${steps}\n\n**Kiểm tra.** ${e.check}\n\n**Đáp số.** ${e.answer}`;
  s+=block('example',`Ví dụ ${i+1} — ${e.title} {level=${e.level||2} dang=D${i+1}}`,question+'\n\n'+block('solution','',sol));
 });
 s+='\n## Bẫy thường gặp và đối chiếu\n\n'+block('warning','Cách sai và cách đúng',d.pitfalls.map(p=>`- **Sai:** ${p[0]} **Đúng:** ${p[1]}`).join('\n'));
 s+='\n| Dễ nhầm | Cách phân biệt |\n|---|---|\n'+d.compare.map(r=>'| '+r.join(' | ')+' |').join('\n')+'\n\n';
 s+=block('note','Nhìn trước',d.lookAhead||(next?`Dùng kiến thức này ở [[${next.id}]].`:'Dùng bảng ôn thi và tự đánh giá theo CLO trước khi làm đề luyện.'));
 s+='\n## Bảng quy tắc và công thức\n\n'+block('formulas','Tra nhanh',d.formulas);
 s+='\n## Thuật ngữ Anh–Việt\n\n| English | Tiếng Việt |\n|---|---|\n'+d.terms.map(t=>'| '+t.join(' | ')+' |').join('\n')+'\n\n## Tự kiểm tra\n\n';
 d.quizzes.forEach((q,i)=>{s+=block('quiz',`Câu ${i+1}`,q.question+'\n\n'+block('answer',q.answer,q.explanation));if(q.code)cases.push({name:`Câu${i+1}`,code:q.code,members:q.members||'',expect:q.expect||'',compileError:!!q.compileError,diagnostic:q.diagnostic});});
 s+='\n## Nguồn đối chiếu\n\n'+d.sources.map(p=>`- [${p[0]}](${p[1]}) — ${p[2]||'Đã mở để đối chiếu khái niệm và phạm vi; lời giải và hình trong bài được viết mới.'}`).join('\n')+'\n';
 fs.writeFileSync(file,s,'utf8');
 const verify=path.relative(dir,path.join(ROOT,'scripts','java-checks.cjs')).replace(/\\/g,'/');
 fs.writeFileSync(file.replace(/\.md$/,'.verify.js'),`module.exports = require(${JSON.stringify(verify)})(${JSON.stringify(l.id)}, ${JSON.stringify(cases,null,2)});\n`,'utf8');
 const inventory=`# Checklist ${l.id} — ${l.titleVi}\n\nBuổi ${l.sessions.join(', ')}; ${l.clo.join(', ')}; đánh giá: ${l.exams.join(', ')}.\n\n## Nguồn đã mở\n${d.sources.map(p=>'- '+p[1]+' — '+(p[2]||'Đã đọc phần liên quan.')).join('\n')}\n\n## Kiến thức K\n${d.concepts.map((c,i)=>`- [x] K${i+1}: ${c.title}`).join('\n')}\n- [x] Quy tắc: ${d.rule.title}; điều kiện, phản ví dụ và lý do.\n\n## Dạng bài → ví dụ\n${d.examples.map((e,i)=>`- [x] D${i+1} → VD${i+1}: ${e.title}`).join('\n')}\n\n## Hình tự vẽ\n${d.figures.map((f,i)=>`- [x] H${i+1}: ${f.title}`).join('\n')}\n\n## Kiểm tra\n- [x] 6 câu tự kiểm tra có đáp án giải thích.\n- [x] Thuật ngữ, công thức, bẫy và bảng so sánh.\n- [ ] Chạy verify/preview và xem PNG (chỉ đánh dấu sau khi thực sự thực hiện).\n`;
 fs.writeFileSync(path.join(ROOT,'content','_inventory',l.id+'.md'),inventory,'utf8');
 console.log('Đã viết',l.id,d.examples.length,'ví dụ',d.figures.length,'hình',cases.length,'kiểm Java');
 return l;
}
module.exports={writeLesson,diagram};
