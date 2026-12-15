// Biên dịch Java21 thật. Mỗi case một lớp lồng, tránh xung đột tên giữa ví dụ.
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
module.exports=function javaChecks(id,cases){
 let result;
 function run(){
  if(result)return result;
  result={};const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ppj-java-'+id+'-'));
  const good=cases.filter(c=>!c.compileError);
  const norm=s=>String(s).replace(/\r/g,'').trimEnd();
  try{
   const nested=good.map((c,i)=>`static class C${i} { ${c.members||''}\nstatic void run() throws Exception { ${c.code} } }`).join('\n');
   const runs=good.map((c,i)=>`{ var buf=new java.io.ByteArrayOutputStream(); var ps=new java.io.PrintStream(buf,true,java.nio.charset.StandardCharsets.UTF_8); System.setOut(ps); try { C${i}.run(); } catch(Throwable t){System.out.print("!Exception:"+t.getClass().getSimpleName());} finally{System.out.flush();System.setOut(out);} out.println(java.util.Base64.getEncoder().encodeToString(buf.toByteArray())); }`).join('\n');
   const src=`import java.util.*; import java.io.*; import java.nio.charset.*; public class Suite { ${nested}\n public static void main(String[] args) throws Exception {Locale.setDefault(Locale.ROOT); final var out=System.out; ${runs}}}`;
   fs.writeFileSync(path.join(dir,'Suite.java'),src,'utf8');
   if(good.length){
    execFileSync('javac',['--release','21','-encoding','UTF-8','-d',dir,path.join(dir,'Suite.java')],{timeout:30000,stdio:'pipe',windowsHide:true});
    const output=execFileSync('java',['-Dfile.encoding=UTF-8','-cp',dir,'Suite'],{timeout:15000,encoding:'utf8',stdio:'pipe',windowsHide:true});
    const lines=output.replace(/\r/g,'').split('\n');
    good.forEach((c,i)=>{const got=norm(Buffer.from(lines[i]||'','base64').toString('utf8'));result[c.name]=got===norm(c.expect)?true:`Java nhận ${JSON.stringify(got)}; bài ghi ${JSON.stringify(norm(c.expect))}`;});
   }
   for(const [i,c] of cases.entries())if(c.compileError){
    const p=path.join(dir,`Bad${i}.java`);fs.writeFileSync(p,`import java.util.*; class Bad${i} {${c.members||''} static void test(){${c.code}}}`,'utf8');
    try{execFileSync('javac',['--release','21','-encoding','UTF-8','-d',dir,p],{timeout:30000,stdio:'pipe',windowsHide:true});result[c.name]='Đoạn được ghi lỗi biên dịch nhưng javac đã chấp nhận';}
    catch(e){result[c.name]=e.status>0&&(!c.diagnostic||String(e.stderr).includes(c.diagnostic))?true:'Không xác nhận được lỗi javac dự kiến: '+String(e.stderr||e.message).slice(0,900);}
   }
  }catch(e){for(const c of cases)result[c.name]='Không chạy được Java: '+String(e.stderr||e.message).slice(0,1800);}
  finally{fs.rmSync(dir,{recursive:true,force:true});}
  return result;
 }
 return cases.map(c=>({name:c.name,check:()=>run()[c.name]}));
};
