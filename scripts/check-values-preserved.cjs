const fs=require('fs'),vm=require('vm'),{polishValues}=require('./polish-values-data.cjs');
const source=fs.readFileSync(require.resolve('./author-values.cjs'),'utf8');
function capture(polish){const out=[];vm.runInNewContext(source,{require:n=>n==='./write-lesson.cjs'?{writeLesson:d=>out.push(d)}:{polishValues:polish}});return out;}
const before=capture(d=>d),after=capture(polishValues);
const tests=d=>[...d.examples,...d.quizzes].map(x=>({code:x.code,members:x.members,expect:x.expect,compileError:x.compileError,diagnostic:x.diagnostic}));
for(let i=0;i<before.length;i++)if(JSON.stringify(tests(before[i]))!==JSON.stringify(tests(after[i])))throw Error('Code/expect đã đổi: '+before[i].id);
const positions=figures=>figures.map(f=>({height:f.height,items:f.items?.map(i=>({box:i.box,at:i.at,arrow:i.arrow,size:i.size,fill:i.fill,stroke:i.stroke,color:i.color}))}));
if(JSON.stringify(positions(before[3].figures))!==JSON.stringify(positions(after[3].figures)))throw Error('Layout hình stack/heap đã đổi');
console.log('4 bài: mọi code/members/expect/diagnostic giữ nguyên; layout stack/heap giữ nguyên.');
