'use strict';
const defs=[
[1,'How Programs Run','Từ mã nguồn đến thực thi',[
['Course Orientation','Định hướng và liêm chính',[1],['CLO2','CLO9']],['JDK and IDE Setup','Cài JDK và IDE',[2],['CLO2']],['First Java Program','Chương trình Java đầu tiên',[3],['CLO1','CLO2']],['Language Levels and Translation','Từ vựng, cú pháp, ngữ nghĩa và dịch',[4],['CLO1','CLO2','CLO4']]]],
[2,'Computational Problem Solving','Phân tích và thiết kế thuật toán',[
['Problem Framing','Đặc tả bài toán bằng IPO',[5],['CLO5']],['Decomposition and Abstraction','Phân rã và trừu tượng hóa',[6],['CLO5']],['Pseudocode and Flowcharts','Mã giả và lưu đồ',[7],['CLO5']],['Trace Tables','Bảng vết và trạng thái',[8],['CLO5']],['Constructive Participation One','CP1: từ đặc tả đến kiểm tra chéo',[9],['CLO5']]]],
[3,'Values Variables and IO','Giá trị, biến và vào ra',[
['Primitive Types and Variables','Kiểu nguyên thủy và biến',[10],['CLO1','CLO3','CLO6']],['Operators and Console IO','Toán tử, Scanner và xuất định dạng',[11],['CLO1','CLO6']],['Strings and Characters','Chuỗi và ký tự',[12],['CLO1','CLO3','CLO6']],['Conversions and Typing','Chuyển kiểu và kiểm tra kiểu',[15],['CLO2','CLO3','CLO6']],['Conceptual Machine Model','Stack, heap, tham chiếu và thu gom rác',[16],['CLO2','CLO3']]]],
[4,'Decisions and Branch Testing','Rẽ nhánh và kiểm thử nhánh',[
['Boolean Expressions','Biểu thức Boolean',[18],['CLO1','CLO6']],['If and Nested Decisions','If và điều kiện lồng nhau',[19],['CLO5','CLO6']],['Switch and String Comparison','Switch và so sánh chuỗi',[20],['CLO1','CLO6']],['Branch Testing and Debugging','Kiểm thử biên và sửa lỗi rẽ nhánh',[21],['CLO4','CLO10']]]],
[5,'Loops and Algorithmic Patterns','Vòng lặp và mẫu thuật toán',[
['While and Do While','While, do-while và tính dừng',[22],['CLO5','CLO6']],['For Loops and Counters','For, bộ đếm và chuyển điều khiển',[23],['CLO6']],['Accumulators and Sentinels','Tích lũy và giá trị đánh dấu',[24],['CLO5','CLO6','CLO10']],['Min Max and Nested Loops','Min, max và vòng lặp lồng',[25],['CLO6','CLO10']]]],
[6,'Methods and Decomposition','Phương thức và phân rã chức năng',[
['Method Basics and Overloading','Khai báo, gọi và nạp chồng',[26],['CLO1','CLO7']],['Parameters Returns and Scope','Tham số, trả về và phạm vi',[27],['CLO3','CLO7']],['Method Contracts and Decomposition','Hợp đồng phương thức và Javadoc',[28],['CLO5','CLO7']],['Recursion and Call Stack','Đệ quy và ngăn xếp lời gọi',[29],['CLO3']],['Recursion versus Iteration','Đệ quy so với lặp',[30],['CLO3']],['Constructive Participation Two','CP2: phương thức và bằng chứng',[31],['CLO3','CLO7','CLO10']]]],
[7,'Arrays and Structured Data','Mảng và dữ liệu có cấu trúc',[
['Array Creation and Indexing','Tạo mảng và chỉ số',[32],['CLO1','CLO3','CLO7']],['Traversal and Search','Duyệt và tìm kiếm tuần tự',[33],['CLO7']],['Array Aggregation and Frequency','Đếm, tổng hợp, cực trị, tần suất',[34],['CLO5','CLO7']],['Arrays Methods and References','Mảng, phương thức và bí danh',[35],['CLO3','CLO7','CLO10']]]],
[8,'Classes and Objects','Lớp và đối tượng',[
['State and Behavior','Trạng thái, hành vi và mô hình miền',[39],['CLO8']],['Constructors This and Static','Hàm tạo, this và static',[40],['CLO3','CLO8']],['Encapsulation and Class Design','Đóng gói và bất biến lớp',[41],['CLO3','CLO8']],['Object Collaboration and ArrayList','Cộng tác đối tượng và ArrayList',[42],['CLO8']]]],
[9,'Encapsulation and Organization','Đóng gói và tổ chức chương trình',[
['Separation of Concerns','Tách giao diện và logic nghiệp vụ',[43],['CLO4']],['Packages and Composition','Package, thành phần và trách nhiệm',[44],['CLO4','CLO6']],['Project Proposal','Đề xuất và kế hoạch đóng góp',[45],['CLO4']]]],
[10,'Errors Testing and Debugging','Lỗi, kiểm thử và gỡ lỗi',[
['Errors Exceptions and Debugging','Phân loại lỗi, ngoại lệ và stack trace',[46],['CLO4','CLO10']],['Test Cases and Boundary Testing','Ca kiểm thử và kịch bản lặp lại',[47],['CLO4','CLO10']],['Generative AI and Verification','AI sinh mã, kiểm chứng và khai báo',[47],['CLO9','CLO10']],['Debugging Clinic','Giả thuyết, sửa lỗi và hồi quy',[48],['CLO9','CLO10']]]],
[11,'Reading Refactoring and Documentation','Đọc, cải tiến và tài liệu hóa mã',[
['API Documentation and Javadoc','Đọc API và sinh Javadoc',[49],['CLO1','CLO2']],['Refactoring for Readability','Cải tiến mã để dễ đọc',[50],['CLO1','CLO10']],['Constructive Participation Three','CP3: rà soát mã và hồ sơ kiểm chứng',[54],['CLO3','CLO4','CLO6','CLO9','CLO10']]]],
[12,'Language Exploration Workshop','Workshop khám phá ngôn ngữ',[
['Language Classification and Mapping','Phân loại và ánh xạ Java–Python',[52],['CLO1','CLO2']],['Cross Language Synthesis','Thuyết trình và tổng hợp liên ngôn ngữ',[53],['CLO1','CLO2']]]],
[13,'Labs Project and Exam Practice','Thực hành, dự án và ôn thi',[
['Lab One and Repair','Lab 1: từ thuật toán đến chương trình',[13,14],['CLO5','CLO6']],['Lab Two and Repair','Lab 2: phương thức, mảng và lớp',[37,38],['CLO7','CLO8','CLO10']],['Project Implementation','Dự án: triển khai chức năng',[55],['CLO6','CLO7','CLO8','CLO10']],['Integration and Testing','Dự án: tích hợp và kiểm thử',[56],['CLO4','CLO6','CLO7','CLO8','CLO10']],['Demonstration and Presentation','Demo, thuyết trình và hỏi đáp',[57,58],['CLO5','CLO6','CLO7','CLO8','CLO10']],['Individual Viva and Portfolio','Vấn đáp cá nhân và hồ sơ học tập',[59],['CLO2','CLO3','CLO9','CLO10']],['Practical Exam Review','Ôn PE: phân tích, lập trình, kiểm thử',[60],['CLO5','CLO6','CLO7','CLO10']]]]
];
const volumes=[{vol:1,title:'PPJ101 · Nguyên lý lập trình với Java',short:'Java 21',abbr:'PPJ',chapters:[]}],lessons=[];
for(const [ch,title,titleVi,rows] of defs){const c={ch,title,titleVi,lessons:[]};volumes[0].chapters.push(c);rows.forEach(([title,titleVi,sessions,clo],i)=>{
let exams=ch<=3?['PT1']:ch<=7?['PT2']:ch<=11?['PT3']:[];
if(ch>=2&&ch<=7)exams.push('PE');if(ch===2&&i===4)exams.push('CP1');if(ch===6&&i===5)exams.push('CP2');if(ch===11&&i===2)exams=['CP3','PROJECT'];if(ch===9&&i===2)exams.push('PROJECT');if(ch===12)exams=['WORKSHOP'];if(ch===13)exams=i===0?['LAB1']:i===1?['LAB2']:i===6?['PE']:['PROJECT'];
const l={section:`${ch}.${i+1}`,title,titleVi,sessions,clo,exams,tag:'core',vol:1,ch,id:`v1-${ch}-${i+1}`,file:`v1/ch${ch}/${ch}-${i+1}-${title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.md`};c.lessons.push(l);lessons.push(l);});}
// Tên dễ đọc cho người mới. Giữ tên chủ đề trong đề cương để tra cứu.
const studyTitles = [
  "Cách học Java và cách tính điểm",
  "Cài Java và chạy thử trên máy",
  "Viết chương trình in lời chào",
  "Java đọc lệnh và phát hiện lỗi thế nào?",
  "Đọc đề và tìm dữ liệu cần dùng",
  "Chia bài toán thành từng việc nhỏ",
  "Vẽ các bước trước khi viết code",
  "Theo dõi từng lần biến đổi giá trị",
  "CP1 · Kiểm tra bài cùng bạn",
  "Lưu số, chữ và giá trị đúng sai",
  "Nhập dữ liệu, tính toán và in kết quả",
  "Tìm, cắt và ghép chuỗi",
  "Đổi kiểu số và giữ phần thập phân",
  "Vì sao hai biến cùng thấy một thay đổi?",
  "Đặt câu hỏi đúng sai trong Java",
  "Chọn việc cần làm bằng if và else",
  "Chọn theo từng giá trị với switch",
  "Tìm lỗi ngay tại mức giới hạn",
  "Khi nào while và do-while dừng?",
  "Đếm số lượt bằng for",
  "Cộng dồn và nhận tín hiệu dừng",
  "Tìm số lớn nhất, nhỏ nhất và lặp nhiều tầng",
  "Viết và gọi một phương thức",
  "Đưa dữ liệu vào hàm và nhận kết quả",
  "Nói rõ hàm nhận gì và trả gì",
  "Đệ quy · Khi một hàm gọi lại chính nó",
  "Chọn đệ quy hay vòng lặp?",
  "CP2 · Giải thích từng lần gọi hàm",
  "Tạo mảng và đọc từng ô",
  "Tìm một giá trị trong mảng",
  "Tính tổng và đếm số lần xuất hiện",
  "Điều gì xảy ra khi đưa mảng vào hàm?",
  "Tạo lớp để mô tả một đối tượng",
  "Tạo đối tượng với dữ liệu ban đầu",
  "Giữ dữ liệu hợp lệ khi thay đổi",
  "Quản lý danh sách bằng ArrayList",
  "Tách phần nhập và in khỏi phần tính toán",
  "Chia code thành lớp và gói",
  "Lên kế hoạch cho dự án nhóm",
  "Đọc thông báo lỗi để tìm dòng cần sửa",
  "Chọn dữ liệu để thử chương trình",
  "Kiểm tra code do AI gợi ý",
  "Tìm nguyên nhân và thử lại sau khi sửa",
  "Đọc hướng dẫn Java và viết Javadoc",
  "Viết lại code cho dễ đọc",
  "CP3 · Đọc và góp ý code của bạn",
  "Đọc cùng một cách làm trong Java và Python",
  "Trình bày cách hai ngôn ngữ giải cùng một bài",
  "Lab 1 · Từ đề bài đến chương trình chạy được",
  "Lab 2 · Kết hợp phương thức, mảng và lớp",
  "Dự án · Viết từng chức năng",
  "Dự án · Ghép các phần và chạy thử",
  "Dự án · Chạy thử trước lớp và trả lời câu hỏi",
  "Vấn đáp · Giải thích phần code của bạn",
  "Ôn thi thực hành · Đọc đề, viết và thử code"
];
if (studyTitles.length !== lessons.length) throw Error('Thiếu tiêu đề bài học');
lessons.forEach((lesson, index) => { lesson.studyTitle = studyTitles[index]; });
const tests={17:'PT1',36:'PT2',51:'PT3'},TOTAL_SESSIONS=60;
const sessions=Array.from({length:TOTAL_SESSIONS},(_,i)=>({no:i+1,...(tests[i+1]?{type:'test',exam:tests[i+1]}:{type:'lesson',lessons:lessons.filter(l=>l.sessions.includes(i+1)).map(l=>l.id)})}));
sessions[36].note='Lab2 được xếp trước chương lớp–đối tượng; đọc trước §8.1–8.4.';
const E=(name,weight,format,scope,clo,session)=>({name,weight,format,scope,clo,session});
const exams={
PT1:E('Progress Test 1','Trong nhóm PT 10%','20–30 câu; 30 phút; cá nhân, không AI','Chương 1–3','CLO1, CLO2, CLO3, CLO5',17),
PT2:E('Progress Test 2','Trong nhóm PT 10%','20–30 câu; 30 phút; cá nhân, không AI','Chương 4–7','CLO1, CLO3, CLO4, CLO6, CLO7',36),
PT3:E('Progress Test 3','Trong nhóm PT 10%','20–30 câu; 30 phút; cá nhân, không AI','Chương 8–11, S38–50; CP3 S54 diễn ra sau PT3','CLO1, CLO2, CLO3, CLO4, CLO8, CLO9',51),
CP1:E('CP1 · S9','Trong nhóm CP 10%','Cặp đôi, kiểm tra chéo, 30–45 phút','IPO, phân rã, mã giả, vết, test','CLO5',9),
CP2:E('CP2 · S31','Trong nhóm CP 10%','Cặp đôi, kiểm tra chéo','Phương thức, tham số, đệ quy; worksheet ghi nhầm CP3','CLO3, CLO7, CLO10',31),
CP3:E('CP3 · S54','Trong nhóm CP 10%','Cặp đôi, rà soát hồ sơ','Đọc, test, refactor và tài liệu','CLO3, CLO4, CLO6, CLO9, CLO10',54),
LAB1:E('Lab 1','Trong nhóm Lab 20%','Khoảng 45 phút, cá nhân, không AI; review S14','Bài toán tuần tự, nhập, tính, xuất','CLO5, CLO6',13),
LAB2:E('Lab 2','Trong nhóm Lab 20%','Khoảng 45 phút, cá nhân, không AI; review S38','Phương thức, mảng/ArrayList, nhiều lớp','CLO7, CLO8, CLO10',37),
WORKSHOP:E('Language Exploration Workshop','Không tách đầu điểm trong bảng','Nghiên cứu nhóm, trình bày khoảng 5 phút S53','Phân loại, ánh xạ cấu trúc, nguồn và khai báo AI','CLO1, CLO2',52),
PROJECT:E('Group Project / Presentation','10%','S55–56 triển khai; S57–58 demo; S59 vấn đáp','Ứng dụng console, đóng góp cá nhân và giải thích mã','CLO2, CLO3, CLO5, CLO8, CLO9, CLO10',55),
PE:E('Practical Exam','50%','85 phút, 2–3 bài lập trình/gỡ lỗi; cá nhân, không AI','Lập trình Java tích hợp, thuật toán, test, debugging','CLO5, CLO6, CLO7, CLO10')};
module.exports={code:'PPJ101',name:'Programming Principles with Java',nameVi:'Nguyên lý lập trình với Java',credits:3,
grading:[['Practical Exam','50%'],['Constructive Participation (3 lần)','10%'],['Group Project / Presentation','10%'],['Lab (2 lần)','20%'],['Progress Test (3 lần)','10%']],
passRules:['Tham dự ít nhất 80% buổi học để được thi cuối kỳ','Practical Exam ≥ 4/10','Mỗi nhóm CP, Project, Lab và Progress Test > 0 theo bảng đánh giá','Điểm tổng kết ≥ 5/10; syllabus không nêu cách gộp điểm con nên theo hướng dẫn giảng viên'],
clos:{CLO1:'Phân biệt từ vựng, cú pháp, ngữ nghĩa; đọc mã và quy ước.',CLO2:'Biên dịch, thông dịch, bytecode, JVM, JIT, công cụ và hệ kiểu.',CLO3:'Stack, frame, heap, GC, phạm vi, truyền giá trị và đệ quy.',CLO4:'Phân loại lỗi; chọn test hợp lệ, không hợp lệ và biên.',CLO5:'Phân tích IPO, phân rã, mã giả/lưu đồ và bảng vết.',CLO6:'Console với biến, biểu thức, vào ra, nhánh và lặp.',CLO7:'Phương thức, mảng một chiều, duyệt, tổng hợp và tìm kiếm.',CLO8:'Lớp đóng gói, đối tượng, ArrayList và ứng dụng nhiều lớp.',CLO9:'Khả năng, giới hạn và liêm chính khi dùng AI.',CLO10:'Đánh giá, test, sửa mã, bằng chứng và khai báo AI.'},
references:[['Javanotes 9 · David J. Eck (CC BY-NC-SA 4.0)','https://math.hws.edu/javanotes/'],['Think Java 2e · Downey, Mayfield (CC BY-NC-SA 3.0)','https://greenteapress.com/wp/think-java-2e/'],['MOOC.fi · Helsinki','https://java-programming.mooc.fi/'],['Principled Programming · Tim Teitelbaum','https://www.cs.cornell.edu/info/people/tt/Principled_Programming.html'],['Java SE21 API','https://docs.oracle.com/en/java/javase/21/docs/api/'],['JLS21','https://docs.oracle.com/javase/specs/jls/se21/html/index.html'],['JVMS21','https://docs.oracle.com/javase/specs/jvms/se21/html/index.html'],['Python Tutorial','https://docs.python.org/3/tutorial/'],['Python Tutor','https://pythontutor.com/']],
site:{name:'PPJ101 · Java từ nguyên lý',brandSub:'Nguyên lý lập trình với Java',mark:'λ',eyebrow:'FPT University · PPJ101 · JDK 21 · 3 tín chỉ',heroTitle:'Học Java từ những dòng code đầu tiên',heroLead:'Chọn một bài, đoán xem máy sẽ in gì rồi <b>đổi một dòng code</b>. Mở lời giải để xem từng bước và hiểu vì sao kết quả thay đổi. Bạn có thể tải từng chương trình về máy để tự thử.',description:'Lý thuyết PPJ101 tiếng Việt: Java 21, thuật toán, kiểm thử, workshop và dự án.',sourcesHtml:'Biên soạn độc lập theo syllabus PPJ101 (27/11/2026), đối chiếu <a href="https://math.hws.edu/javanotes/">Javanotes 9</a> (CC BY-NC-SA4.0), <a href="https://greenteapress.com/wp/think-java-2e/">Think Java 2e</a> (CC BY-NC-SA3.0), <a href="https://java-programming.mooc.fi/">MOOC.fi</a> và <a href="https://docs.oracle.com/en/java/javase/21/docs/api/">Java SE 21</a>. Ví dụ và hình tự tạo.',sessionLength:'45 phút',examTipsTitle:'Practical Exam · 85 phút · 2–3 bài',examTipsHtml:'<ul><li>150 giờ học = 45 giờ tiếp xúc + 2 giờ thi + 103 giờ tự học. Bảng đánh giá quy định PE 85 phút.</li><li>Ghi dữ liệu đã cho, tính thử bằng tay, viết Java rồi chạy và so kết quả.</li><li>Không AI trong PT, Lab 1 và 2, PE và vấn đáp. CP có nhãn mâu thuẫn: kiểm tra hướng dẫn giảng viên.</li><li>Workshop và Project cho phép AI có khai báo; phải tự theo dõi từng bước, thử và giải thích code.</li></ul>'},volumes,lessons,sessions,exams};
