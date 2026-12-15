// Metadata cần học trước cho module thực hành theo đúng thời điểm syllabus.
const fs=require('fs'),path=require('path'),course=require('../content/_course.js');
const root=path.join(__dirname,'..');
const prereqs={
'v1-13-1':['v1-2-5','v1-3-2'],
'v1-13-2':['v1-7-4','v1-8-4'],
'v1-13-3':['v1-9-3','v1-11-3'],
'v1-13-4':['v1-13-3','v1-10-2'],
'v1-13-5':['v1-13-4'],
'v1-13-6':['v1-13-5','v1-3-5'],
'v1-13-7':['v1-13-1','v1-13-2','v1-10-4']};
for(const [id,ids] of Object.entries(prereqs)){
 const lesson=course.lessons.find(l=>l.id===id),p=path.join(root,'content',lesson.file);if(!fs.existsSync(p))continue;
 let text=fs.readFileSync(p,'utf8');text=text.replace(/^prereq:.*$/m,'prereq: ['+ids.join(', ')+']');fs.writeFileSync(p,text,'utf8');
}
const lesson=course.lessons.find(l=>l.id==='v1-3-2'),vf=path.join(root,'content',lesson.file.replace(/\.md$/,'.verify.js'));
let verify=fs.readFileSync(vf,'utf8');if(!verify.includes('check-console.cjs')){verify+='\nmodule.exports.push({name:"Chương trình console hoàn chỉnh: 8 ca thường/biên/sai", check:require("../../../scripts/check-console.cjs")});\n';fs.writeFileSync(vf,verify,'utf8');}
let coverage='# Đối chiếu syllabus PPJ101 — 60 buổi\n\nBản gốc: [syllabus-original.txt](syllabus-original.txt). Mỗi mục dưới trỏ đến nguồn Markdown được build thành trang bài học. PT có bản đồ ôn thi riêng trong website. Ch12/13 là module tổ chức hoạt động trong syllabus, không thêm chương thi ngoài11 chương gốc.\n\n| Buổi | Bài / hoạt động | CLO | Đánh giá liên quan |\n|---:|---|---|---|\n';
for(const s of course.sessions){if(s.type==='test'){const e=course.exams[s.exam];coverage+=`| ${s.no} | ${e.name}: ${e.scope} | ${e.clo} | ${s.exam} |\n`;continue;}
 const ls=s.lessons.map(id=>course.lessons.find(l=>l.id===id));coverage+=`| ${s.no} | ${ls.map(l=>`[§${l.section} ${l.titleVi}](content/${l.file})`).join('<br>')} | ${[...new Set(ls.flatMap(l=>l.clo))].join(', ')} | ${[...new Set(ls.flatMap(l=>l.exams))].join(', ')} |\n`;
}
coverage+='\n## Ngoại lệ đã ghi nhận\n\n- S37 Lab2 yêu cầu lớp và ArrayList trước S39–42: bàiLab2 liên kết đọc trước§8.1–8.4.\n- S47 có cả kiểm thử vàAI: hai bài cùngbuổi.\n- CP: lấyS9/31/54 theo bảngđánhgiá; guide có nhãn mâu thuẫn, không suy quyềnAI.\n- S43–45 cùng nhiệm vụ lặp lại: tách giao diện/logic, packages/composition vàproposal.\n- Workshop không có trọng số tách riêng; không gán nhầm vàoPT3 hoặcPE.\n- Không có appendix/extra ngoài syllabus; mọi bài ứng với mục kiến thức hoặc hoạt động của bản gốc.\n';
fs.writeFileSync(path.join(root,'COVERAGE.md'),coverage,'utf8');console.log('Đã chốt prerequisite thực hành, kiểm console và COVERAGE.md');
