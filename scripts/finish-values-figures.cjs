// Chỉ đồng bộ nhãn hình sau hiệu đính, không ghi lại verify hoặc bài học.
const fs=require('fs'),path=require('path'),{diagram}=require('./write-lesson.cjs');
const dir=path.join(__dirname,'..','content','v1','ch3','figures');
const nodes={
 'v1-3-2-h2':[['Input: 18 rồi newline','nextInt đọc 18'],['Con trỏ sau 18','Phần cuối dòng còn'],['nextLine kế tiếp','Có thể trả chuỗi rỗng']],
 'v1-3-2-h3':[['7/2','int/int → 3'],['7/2.0','Có double → 3,5'],['(double)(7/2)','Chia xong mới đổi → 3,0']],
 'v1-3-2-h4':[['Token đúng kiểu?','Nếu sai: INVALID'],['Nằm trong miền?','Nếu sai: INVALID'],['Tính rồi định dạng','So với expected']]
};
for(const [id,list] of Object.entries(nodes)){const p=path.join(dir,id+'.fig.js');const old=require(p);const title=old.items.find(i=>i.text)?.text||id;fs.writeFileSync(p,'module.exports = '+JSON.stringify(diagram({title,nodes:list,alt:old.alt}),null,2)+';\n','utf8');}
const p=path.join(dir,'v1-3-4-h4.fig.js');const spec=require(p);spec.items.find(i=>i.text).text='Thời điểm kiểm kiểu';spec.alt='Thời điểm kiểm kiểu';fs.writeFileSync(p,'module.exports = '+JSON.stringify(spec,null,2)+';\n','utf8');
