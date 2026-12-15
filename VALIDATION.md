# Báo cáo kiểm tra PPJ101

## Cập nhật cách học bằng chương trình mẫu

Đã biên soạn lại 55 bài. Mỗi bài có một chương trình mở đầu và một lần thay đổi code. Đã biên dịch và chạy 110 bản với Java 21. Kết quả khớp cả 110 trường hợp. Tất cả 806 khối hiển thị trên website khớp nguồn hoặc phiên bản được sinh từ chỉ dẫn sửa. Trong đó có 611 khối Java gồm 501 khối trước đây và 110 bản thực hành. Kiểm thử giao diện gồm cả xem lời giải, dự đoán sai và đúng, tô dòng thay đổi cùng nút sao chép và tải tệp.

## Lịch sử trình bày code trước khi thêm bài thực hành

Đã định dạng toàn bộ501 khối Java trong55 bài: xuống dòng từng câu lệnh, thụt lề4 khoảng trắng và khoảng cách toán tử. Cả501 khối giữ nguyên token trước/sau, bao gồm literal và ví dụ cố ý sai. Không còn câu lệnh bị dồn sau dấu chấm phẩy trên cùng dòng; dấu chấm phẩy trong đầu vòngfor được giữ theo cú pháp.

Bản build có528 khối code:514 khốiJava/Python/PowerShell được tô màu,14 khối văn bản/kết quả giữ màu trung tính. Nội dung hiển thị sau khi bỏ markup highlight khớp nguồn528/528. Code ngắn trong câu cũng được tô màu khi nhận diện cú pháp. Đã xem ảnh hai ví dụwhile ở chế độ sáng, tối và viewport390px; build/audit cùng19 kiểm tương tác đạt. Kiểm thêm13 ca bàiwhile và8 ca chương trìnhconsole đều đạt.

Tô màu được render sẵn khi build, không cần CDN. `npm run check:code` kiểm định dạng, bảo toàn nội dung và các trường hợp cóchuỗi/comment, dấu chấm phẩy trongfor, cùng ví dụ cố ý sai cú pháp.

Hoàn tất ngày 15/12/2026, múi giờ Asia/Saigon, theo syllabus ID 14752. Số liệu lấy từ lượt kiểm tra cuối.

| Hạng mục | Kết quả |
|---|---:|
| Bài đã build | 55/55 |
| Ví dụ giải mẫu | 393 |
| Hình SVG tự vẽ | 220 |
| Câu tự kiểm tra có đáp án | 330 |
| Phép kiểm nội dung | 547 đạt, 0 lỗi |
| Kiểm chương trình mở đầu trên Java 21 | 110 đạt, 0 lỗi |
| Kiểm tương tác Edge headless | 27 đạt, 0 lỗi |
| Trang HTML đầu ra | 61 |
| Buổi được đối chiếu | 60/60 |
| Lỗi cấu trúc, bảng và liên kết nội bộ | 0 |

Chi tiết máy đọc: [audit-results.json](audit-results.json), [browser-results.json](browser-results.json). Mỗi bài có checklist trong `content/_inventory/`. Một phép kiểm có thể chạy nhiều input; 547 là số check mà công cụ báo, không phải số lần gọi JVM.

## Cách kiểm chứng

- Chạy `npm run verify` bằng JDK 21. Kiểm cả output thành công, loại ngoại lệ và những đoạn compiler phải từ chối. Không dùng JavaScript để suy hành vi số học của Java.
- Kiểm chương trình CostCalculator bằng 8 ca stdin; hai chương trình StudyApp/PracticePE có 7 ca stdin. Workshop chạy 9 snippet Python bên cạnh bản Java. Javadoc được sinh thành HTML thật; package nhiều file được biên dịch và kiểm cả quyền truy cập.
- Chạy `npm run build` ở chế độ strict, không có lỗi KaTeX, thiếu bài, thiếu hình hoặc wiki link hỏng. `npm run audit` kiểm đường dẫn, anchor, bảng, metadata, tên check trùng và chỉ mục tìm kiếm đủ 55 bài.
- Đã render và xem toàn bộ 220 hình trong 55 contact sheets: nhãn, mũi tên, nhánh, đường quay lại, stack/heap, cây và chỉ số. Sơ đồ phân loại không bị nối thành quy trình tuần tự. Đã xem trang desktop và các trang chủ/bài/ôn thi ở viewport 390px.
- Kiểm browser gồm tìm kiếm không dấu, kết quả rỗng, Escape, lưu tiến độ, mở/đóng lời giải, sáng/tối, lọc thuật ngữ và menu/overlay. Đã sửa khối mã dài gây tràn trang điện thoại. Khóa lưu tiến độ riêng `ppj101-*` tránh lẫn môn khác.

Host điều khiển UI không khả dụng trong phiên này. Kiểm giao diện dùng Edge headless qua CLI và test DOM trong trang cục bộ; không nhận đã kiểm bằng thao tác trình duyệt trực tiếp. Các tình huống thuần quy trình được đối chiếu với đặc tả và nguồn, thay vì dùng phép kiểm giả như in một hằng số.

## Độ phủ và phạm vi đánh giá

Đối chiếu đủ 60 buổi trong [COVERAGE.md](COVERAGE.md). Chương 1–11 giữ nội dung syllabus; chương 12 tổ chức workshop và chương 13 tổ chức Lab/Project/PE. Mỗi bài có ít nhất 7 ví dụ, 4 hình và 6 câu hỏi, cùng tóm tắt, mục tiêu, định nghĩa, quy tắc có điều kiện/phản ví dụ, quy trình, lời giải, bẫy, bảng so sánh, quy tắc và thuật ngữ.

PT1: chương 1–3; PT2: chương 4–7; PT3: chương 8–11 ở buổi 38–50. CP3 (§11.3, buổi 54) là checkpoint sau PT3. Workshop và phần triển khai/demo/viva có hoạt động riêng, không tự ghép vào PT. Workshop không được cấp trọng số riêng vì bảng đánh giá không có mục đó. Không thêm bài appendix/extra ngoài syllabus.

PE nêu CLO5/6/7/10; lớp và ArrayList đơn giản được luyện qua Lab2 và Project. Website không tự khẳng định cấu trúc chi tiết của một đề PE chưa được công bố. Bài luyện được viết mới, không phải đề chính thức.

## Quy ước và điểm cần giảng viên xác nhận

1. Java 21, không preview; chỉ số bắt đầu 0; chuỗi con dùng miền nửa kín `[a,b)`. Số thập phân Java dùng dấu chấm, kiểm định dạng với `Locale.ROOT`. `char` là đơn vị UTF-16, không luôn là một ký tự hiển thị.
2. Java luôn truyền giá trị, kể cả giá trị tham chiếu. Stack/heap là mô hình khái niệm; unreachable chỉ có thể đủ điều kiện GC, không bảo đảm thu gom ngay.
3. Syllabus gọi CP2 tại buổi 31 thành CP3 ở worksheet; CP3 tại buổi 54 có CQ5 và nhắc CP5. Giữ nhãn theo bảng đánh giá, nêu rõ mâu thuẫn; không tự suy quyền dùng AI cho một CP cụ thể.
4. Lab2 nằm trước chương lớp: bài Lab2 liên kết đọc trước §8.1–8.4. Project có mô tả 10–12 phút tại buổi demo và 30 phút trong bảng; theo lịch/rubric giảng viên. PE làm 85 phút dù time allocation dành 2 giờ thi.
5. Bản gửi không có worksheet/CQ/rubric/test chính thức hoặc cách gộp điểm con. Ví dụ trên site không thay các tài liệu đó. Công thức điểm dùng điểm nhóm đã chốt.

## Nguồn và giới hạn

Đã mở nguồn theo từng chủ đề: Oracle Java 21/JLS/JVMS/API, Javanotes 9, MOOC.fi, Principled Programming và Python docs. Mỗi bài/checklist ghi URL và tình trạng nguồn. Không có bài phải viết hoàn toàn từ trí nhớ do mọi nguồn đều không mở được.

Một số URL Oracle thiếu `/en/` chuyển hướng hoặc không đọc được; đã dùng lại URL canonical truy cập được. Một số trang Think Java trên Trinket chuyển sang thông báo đóng dịch vụ; dùng Javanotes/Oracle và nguồn tương ứng để đối chiếu. MOOC Part6.4 chỉ là trang tổng kết ngắn, đã ghi đúng giới hạn đó. FLM riêng tư không được truy cập; thông tin điểm, lịch và policy lấy từ syllabus người dùng cung cấp.

Lời văn, ví dụ và SVG được viết mới; không tải ảnh ngoài hoặc giáo trình lậu. Hữu hạn test là bằng chứng trong phạm vi đã kiểm, không phải chứng minh mọi chương trình đúng trên mọi input.

## Xem và triển khai

Mở `dist/index.html` hoặc chạy `npm run serve` và vào http://localhost:8765. [Website trên GitHub Pages](https://thanhtuanfptse05.github.io/PPJ101-theory/) được cập nhật từ nhánh main qua GitHub Actions.
