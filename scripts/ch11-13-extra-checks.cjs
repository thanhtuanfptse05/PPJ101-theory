const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const norm=s=>String(s).replace(/\r/g,'').trimEnd();
exports.pythonCases=cases=>cases.map(c=>({name:c.name,check:()=>{try{const out=execFileSync('python',['-c',c.code],{encoding:'utf8',input:c.input||'',timeout:10000,windowsHide:true,stdio:'pipe'});return norm(out)===norm(c.expect)||`Python nhận ${JSON.stringify(norm(out))}, mong đợi ${JSON.stringify(norm(c.expect))}`;}catch(e){return 'Python lỗi: '+String(e.stderr||e.message);}}}));
exports.docCheck=()=>[{name:'Javadoc thật: sinh HTML và đối chiếu @param/@return/@throws',check:()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'ppj-doc-'));
 try{const source=path.join(__dirname,'..','content','v1','ch11','examples','DocMath.java');execFileSync('javac',['--release','21','-encoding','UTF-8','-d',temp,source],{timeout:30000,stdio:'pipe',windowsHide:true});execFileSync('javadoc',['-quiet','-encoding','UTF-8','-docencoding','UTF-8','-charset','UTF-8','-d',path.join(temp,'docs'),source],{timeout:30000,stdio:'pipe',windowsHide:true});const html=fs.readFileSync(path.join(temp,'docs','DocMath.html'),'utf8');return ['toMinutes','Parameters:','Returns:','Throws:','IllegalArgumentException'].every(s=>html.includes(s))||'HTML thiếu mục hợp đồng';}
 catch(e){return String(e.stderr||e.message);}finally{fs.rmSync(temp,{recursive:true,force:true});}
}}];
exports.artifactChecks=(className,cases)=>{
 let results;
 function run(){
  if(results)return results;results={};
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'ppj-artifact-'));
  try{
   const source=path.join(__dirname,'..','content','v1','ch13','examples',className+'.java');
   execFileSync('javac',['--release','21','-encoding','UTF-8','-d',temp,source],{timeout:30000,stdio:'pipe',windowsHide:true});
   for(const c of cases){
    const actual=execFileSync('java',['-Dfile.encoding=UTF-8','-cp',temp,className],{input:c.input,encoding:'utf8',timeout:15000,stdio:'pipe',windowsHide:true});
    results[c.name]=norm(actual)===norm(c.expect)||`Full ${className}: nhận ${JSON.stringify(norm(actual))}, mong ${JSON.stringify(norm(c.expect))}`;
   }
  }catch(e){for(const c of cases)results[c.name]='Không chạy artifact Java: '+String(e.stderr||e.message);}
  finally{fs.rmSync(temp,{recursive:true,force:true});}
  return results;
 }
 return cases.map(c=>({name:c.name,check:()=>run()[c.name]}));
};
