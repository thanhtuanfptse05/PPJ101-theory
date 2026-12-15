const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..');
module.exports=()=>{
 const md=fs.readFileSync(path.join(root,'content/v1/ch3/3-2-operators-and-console-io.md'),'utf8');
 const source=[...md.matchAll(/```java\n([\s\S]*?)\n```/g)].map(m=>m[1]).find(s=>s.includes('public class CostCalculator'));
 if(!source)return'Thiếu chương trình CostCalculator trong bài3.2';
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ppj-console-'));
 try{
  const file=path.join(dir,'CostCalculator.java');fs.writeFileSync(file,source,'utf8');
  execFileSync('javac',['--release','21','-encoding','UTF-8','-d',dir,file],{stdio:'pipe',windowsHide:true,timeout:30000});
  const cases=[['3 12.5','37.50'],['0 12.5','0.00'],['-1 12.5','INVALID'],['101 1','INVALID'],['abc 1','INVALID'],['3','INVALID'],['2 NaN','INVALID'],['2 Infinity','INVALID']];
  for(const [input,expected] of cases){const actual=execFileSync('java',['-cp',dir,'CostCalculator'],{input,encoding:'utf8',stdio:'pipe',windowsHide:true,timeout:10000}).trim();if(actual!==expected)return JSON.stringify({input,expected,actual});}
  return true;
 }catch(e){return String(e.stderr||e.message);}
 finally{fs.rmSync(dir,{recursive:true,force:true});}
};
if(require.main===module){const r=module.exports();console.log(r===true?'8 console cases đạt':r);if(r!==true)process.exitCode=1;}
