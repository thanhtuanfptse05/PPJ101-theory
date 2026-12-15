const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process'),{pathToFileURL}=require('url');
const dir=path.join(os.tmpdir(),'ppj101-visual-review');fs.mkdirSync(dir,{recursive:true});
const browser=process.env.PPJ_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const base='http://127.0.0.1:8765';
const pages=[['home-desktop',base+'/',false],['lesson-desktop',base+'/bai/v1-3-5.html',false],['mobile-lesson',base+'/bai/v1-7-4.html',true],['mobile-home',base+'/',true],['mobile-exams',base+'/on-thi.html',true]];
for(const [name,url,mobile] of pages){
 let target=url;if(mobile){const file=path.join(dir,name+'.html');fs.writeFileSync(file,'<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#cbd5e1}iframe{display:block;border:0;width:390px;height:844px}</style><iframe src="'+url+'"></iframe>','utf8');target=pathToFileURL(file).href;}
 const png=path.join(dir,name+'.png');execFileSync(browser,['--headless=new','--disable-gpu','--no-first-run','--no-sandbox','--hide-scrollbars','--user-data-dir='+path.join(dir,'page-profile-'+process.pid),'--window-size='+(mobile?'500,844':'1500,1100'),'--virtual-time-budget=1500','--screenshot='+png,target],{timeout:30000,stdio:'pipe',windowsHide:true});console.log(png);
}
