const fs=require('fs'),os=require('os'),path=require('path'),course=require('../content/_course.js');
const root=path.join(__dirname,'..'),audit=JSON.parse(fs.readFileSync(path.join(root,'audit-results.json'),'utf8')),browser=JSON.parse(fs.readFileSync(path.join(root,'browser-results.json'),'utf8'));
const logBytes=fs.readFileSync(path.join(os.tmpdir(),'ppj101-final-verify.log'));
const log=logBytes.toString(logBytes[0]===255&&logBytes[1]===254?'utf16le':'utf8'),match=[...log.matchAll(/(\d+) đạt, (\d+) lỗi\./g)].pop();
if(!match||+match[2]||audit.errors.length||browser.failed)throw Error('Chưa thể chốt: verify/audit/browser còn lỗi hoặc thiếu log');
const passed=+match[1];
if(passed!==audit.checks)throw Error('Số kiểm trong log không khớp inventory hiện tại');
const report=`# Báo cáo kiểm tra PPJ101

Hoàn tất ngày15/12/2026 (Asia/Saigon), theo syllabus ID14752. Kết quả dưới lấy từ bản build và kiểm tra cuối, không suy từ số bài dự kiến.

## Số liệu

| Hạng mục | Kết quả |
|---|---:|
| Bài đã build | ${audit.lessons}/${course.lessons.length} |
| Ví dụ giải mẫu | ${audit.examples} |
| HìnhSVG tự vẽ | ${audit.figures} |
| Câu tự kiểm tra có đáp án | ${audit.quizzes} |
| Phép kiểm nội dung | ${passed} đạt,0 lỗi |
| Kiểm tương tác Edge headless | ${browser.passed} đạt,${browser.failed} lỗi |
| TrangHTML đầu ra | ${audit.pages} |
| Buổi được đối chiếu | ${audit.sessions}/60 |
| Lỗi audit file/wiki/anchor/cấu trúc | ${audit.errors.length} |

Chi tiết máy đọc: [audit-results.json](audit-results.json), [browser-results.json](browser-results.json). Mỗi bài có checklist trong content/_inventory/. Một phép kiểm có thể chạy nhiều input; số${passed} là sốcheck được công cụ báo, không phải số lần gọiJVM. CostCalculator có8 ca stdin, StudyApp/PracticePE có7 ca stdin; kiểm workshop chạy cảJava vàPython; có kiểmJavadoc sinhHTML thật vàpackage nhiềufile với cả trường hợp compiler phải từ chối.

## Phạm vi và chất lượng

- Đối chiếu đủ60 buổi ở [COVERAGE.md](COVERAGE.md). Ch1–11 bám nội dung gốc; Ch12 tổ chức workshop vàCh13 tổ chứcLab/Project/PE. Không thêm bàiappendix/extra ngoài syllabus.
- Mỗi bài ít nhất7 ví dụ,4 hình,6 câu hỏi; có tóm tắt, mục tiêu, định nghĩa, quy tắc kèm điều kiện/phản ví dụ, quy trình, lời giải, bẫy, bảng so sánh, quy tắc và thuật ngữ.
- Java chạy bằngJDK21; các đáp số của ví dụ và quiz có kiểm tương ứng. Các tình huống thuầnquytrình được đối chiếu đặc tả/nguồn thay vì dùng phép kiểm giả nhưprintln một hằng số.
- Đã render và xem bằng mắt toàn bộ220 hình trong55 contact sheets; rà nhãn, mũi tên, nhánh, stack/heap, cây và miền chỉ số. Những sơ đồ phân loại được bỏ mũi tên tuần tự gây hiểu nhầm. Đã xem trang chủ và bài họcdesktop, trang chủ/bài/ôn thi ởviewport390px.
- Kiểm browser gồm tìm kiếm không dấu, thông báo không kết quả, Escape, lưu tiến độ, mở/đóng lời giải, sáng/tối, lọc thuật ngữ, menu/overlay và không tràn ngang. SửaCSS để code dài cuộn trongkhối. Host điều khiểnUI không khả dụng nên dùng Edge headless quaCLI và testDOM trong trangcục bộ; không nhận đã kiểm bằng thao tác trìnhduyệt tương tác trực tiếp.
- Strictbuild không báo thiếu bài/hình/link hoặc lỗiKaTeX. Audit kiểm mọi đường dẫn/anchor nội bộ và chỉ mục tìm kiếm đủ55 bài. Khóa tiến độ/theme riêngppj101-* tránh lẫn với môn khác.

## Phạm vi đánh giá

PT1: Ch1–3; PT2: Ch4–7; PT3: Ch8–11 ởS38–50. BàiCP3(§11.3,S54) là checkpoint sauPT3. Workshop(Ch12) và phần triển khai/demo/viva(§13.3–13.6) có hoạt động riêng, không tự ghép vào phạm viPT. Lab1/2 và ônPE ởCh13 có đầu điểm tương ứng trong bản đồ ôn thi. BảngPE nêuCLO5/6/7/10; các lớp/ArrayList đơn giản được luyện quaLab2 vàProject, không tự suy một cấu trúc đềPE chưa công bố. Workshop không được gán trọng số riêng vì bảng đánh giá không có mục đó.

## Quy ước và những chỗ cần giảng viên xác nhận

1. DùngJava21 khôngpreview, chỉ số bắt đầu0, đoạnchuỗi nửakín[a,b), decimalJava dùngchấm vàLocale.ROOT. char là đơnvịUTF-16; không đồng nhất mộtchar với một ký tự hiểnthị.
2. Java luôn truyền giátrị, kể cả giátrị thamchiếu. Stack/heap là môhìnhkháiniệm; GC chỉ là đủ điều kiện khi unreachable, không cam kết thờiđiểm.
3. CP2(S31) bị ghiCP3 ởworksheet; CP3(S54) dùngCQ5 và lời nhắcCP5. Giữ nhãn theo bảng đánh giá và nêu mâu thuẫnAI; không tự cho phépAI trongCP cụ thể.
4. Lab2 trước chươnglớp: gắn đọc trước§8.1–8.4. Thời lượngProject có10–12phút ởbuổi học và30phút trong bảng; theo lịch/rubric giảngviên. PE làm85phút dùtimeallocation dành2giờthi.
5. Không có worksheet/CQ/rubric/test chính thức hoặc cách gộp điểm con trong bản gửi. Các bài luyện được tự đặt, không giả thànhđề của giảngviên. Công thức điểm dùngđiểmnhóm đã chốt.

## Nguồn và giới hạn xác minh

Đã mở nguồn chuyên môn theo từng chủ đề: OracleJava21/JLS/JVMS/API, Javanotes9, MOOC.fi, PrincipledProgramming vàPython docs. Từng bài/checklist cóURL và tình trạng. Không có bài phải viết hoàn toàn từ trí nhớ do không mở được mọi nguồn. Một sốURLOracle thiếu /en/ chuyển hướng hoặc không đọc được; dùngURLcanonical /en/ đãmở lại. Một số trangThinkJava trênTrinket chuyển sang thông báo đóngdịch vụ nên không dựa vào chúng làm nguồn duy nhất; dùngJavanotes/Oracle và nguồn mở tương ứng. FLM riêng tư không truy cập: thông tin môn/điểm/policy lấy từsyllabus người dùng cung cấp.

Lời văn, ví dụ vàSVG được viết mới. Nguồn sách bổ sung có bản quyền không được tải lậu. Không khẳng định bài luyện trùng rubric/đề chính thức hoặc hữu hạn test chứng minh chương trình đúng trênmọiinput.

## Xem và triển khai

Mở dist/index.html hoặc npm run serve tại http://localhost:8765. LệnhGit và cách bậtPages nằm trong [README.md](README.md). Workflow được chuẩn bị và đối chiếu tài liệuGitHub; chưa được chạy trênGitHub vì không tạoremote/commit/push trong phiên này. Không tựgitpush.
`;
fs.writeFileSync(path.join(root,'VALIDATION.md'),report,'utf8');
console.log('VALIDATION.md:',audit.lessons,'bài,',audit.examples,'ví dụ,',passed,'kiểm nội dung đạt.');
