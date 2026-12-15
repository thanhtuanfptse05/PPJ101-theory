const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
function checkPackage(publicClass){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ppj-ch9-package-'));
 try{
  fs.mkdirSync(path.join(dir,'src/app/model'),{recursive:true});fs.mkdirSync(path.join(dir,'out'));
  const book=path.join(dir,'src/app/model/Book.java'),main=path.join(dir,'src/app/Main.java');
  fs.writeFileSync(book,`package app.model; ${publicClass?'public ':''}class Book { public int pages(){return 96;} }`);
  fs.writeFileSync(main,'package app; import app.model.Book; public class Main {public static void main(String[] a){System.out.print(new Book().pages());}}');
  try{execFileSync('javac',['--release','21','-encoding','UTF-8','-d',path.join(dir,'out'),book,main],{stdio:'pipe',timeout:30000,windowsHide:true});}
  catch(e){return !publicClass&&e.status>0&&String(e.stderr).includes('not public')?true:'javac không cho kết quả dự kiến: '+String(e.stderr||e.message);}
  if(!publicClass)return 'Book package-private nhưng bị truy cập khác package';
  const got=execFileSync('java',['-cp',path.join(dir,'out'),'app.Main'],{encoding:'utf8',stdio:'pipe',timeout:15000,windowsHide:true});
  return got==='96'&&fs.existsSync(path.join(dir,'out/app/model/Book.class'))||'Output/class tree không khớp96';
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
module.exports=[{name:'VD2 package nhiều file: javac -d và java -cp',check:()=>checkPackage(true)},{name:'VD6 import không vượt quyền package-private',check:()=>checkPackage(false)}];
