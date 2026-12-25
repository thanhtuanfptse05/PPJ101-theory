# PPJ101 — kế hoạch website lý thuyết

## Viết lại lý thuyết theo ví dụ chạy được

Phản hồi của người học: kiến thức sơ sài, khó hiểu, không có ví dụ rõ ràng. Các mục cũ là khối chữ nén, ví dụ là đoạn code rời dồn cuối bài.

- [x] Viết lại toàn bộ phần lý thuyết 55 bài, mỗi mục có chương trình chạy được và kết quả thật.
- [x] Chuyển ví dụ cũ từ đoạn rời thành `Main.java` đầy đủ, giữ nguyên lời giải và phép kiểm.
- [x] Thêm trình chạy từng dòng, dữ liệu ghi từ JVM bằng JDI (`tools/tracer`, `tools/run-java.cjs`).
- [x] Thêm bài tập tự viết code ở cả 55 bài, có gợi ý và lời giải.

## Học bằng cách sửa chương trình

Phản hồi của người học cho thấy các bài cũ dùng nhiều tên khái niệm trước khi có ví dụ. Mỗi bài sẽ mở bằng một chương trình Java 21 trọn vẹn, có thể lưu ngay thành Main.java. Người học đoán kết quả, xem cách máy xử lý, thay một dòng rồi kiểm tra lại. Hai kết quả được đối chiếu với Java thật khi xây dựng website tĩnh. Giữ phần lý thuyết đầy đủ, diễn giải các điều kiện bằng tình huống cụ thể.

- [x] Chương 1 và 2. Chạy tệp đầu tiên, đọc đề, dự đoán kết quả, học từ lỗi và kiểm tra chéo.
- [x] Chương 3. Lưu điểm, chia bánh, tách email, tính trung bình và thử sửa mảng dùng chung.
- [x] Chương 4–6. Thử điều kiện, đếm lượt và theo dõi các lời gọi hàm.
- [x] Chương 7–10. Thử sửa dữ liệu, tổ chức lớp và tìm lỗi từ ví dụ cụ thể.
- [x] Chương 11–13. Dùng chương trình nhỏ để học cách đọc tài liệu, so sánh ngôn ngữ, thực hành và ôn thi.
- [x] Đủ 55 bài với 110 lượt chạy, 547 kiểm tra cũ, 27 kiểm tra giao diện. Tên bài dễ đọc ở trang chủ, vẫn tìm được tên chuyên môn trong ô tìm kiếm. Có thể gõ dự đoán trước khi xem lời giải, tải hoặc sao chép cả hai bản.

## Triển khai GitHub theo yêu cầu mới
Đã triển khai lần đầu từ nhánh main của `https://github.com/thanhtuanfptse05/PPJ101-theory` theo yêu cầu người dùng. GitHub Actions dựng website và chạy kiểm tra trước khi cập nhật GitHub Pages.

## Điều chỉnh theo phản hồi: định dạng và tô màu code
- Định dạng mọi khốiJava trong55 bài: câu lệnh riêng dòng, thụt lề4 khoảng trắng và khoảng cách toán tử rõ ràng.
- Dùng PrettierJava cho mã hợp cú pháp; đoạn cố ý sai dùng định dạng an toàn. Đối chiếu toàn bộ501 khốiJava trước/sau để giữ nguyên token, literal và ví dụ lỗi.
- Tô màu Java, Python, PowerShell và các ngôn ngữ đã khai báo ngay khi build; CSS riêng cho sáng/tối và bản in. Không phụ thuộc CDN.
- Build tự chạy bước định dạng; preview dùng chung renderer. Kiểm lại phầnwhile được phản hồi, trangdesktop/mobile và màu sáng/tối.
- [x] Hoàn tất:501/501 khốiJava giữ nguyên token;528/528 khối giữ nguyên nội dung sauhighlight. Toàn bộ501 khối không còn dồn câu lệnh sau dấu chấm phẩy. Đã xem ảnh sáng/tối/mobile, kiểm13ca while và8ca console; build/audit và19kiểm tương tác đều đạt. CI có bước `npm run check:code`.

## Đầu vào và mục tiêu
Syllabus14752, phê duyệt27/11/2026; Programming Principles with Java, 3 tín chỉ, không tiên quyết. Bản gốc: syllabus-original.txt. 60 buổi45 phút=45 giờ tiếp xúc; 150 giờ=45 tiếp xúc+2 thi+103 tự học. PE làm85 phút theo bảng đánh giá.

Website tĩnh dist/, Markdown nguồn; lộ trình, ôn thi, tìm kiếm không dấu, sáng/tối, tiến độ, công thức, thuật ngữ. Không git init/commit/push.

## Đánh giá, CLO
PE50%, CP(3)10%, Project10%, Lab(2)20%, PT(3)10%. Dự≥80%, PE≥4, tổng≥5, từng nhóm ongoing>0. Không tự đặt cách gộp điểm con. CLO1–10 đầy đủ trong content/_course.js.

## Nguồn, quyết định
Javanotes9, Think Java2e, MOOC.fi, Principled Programming; JLS/JVMS/API21 đối chiếu tutorialJDK8. OpenStax không phù hợp lập trìnhJava nên ưu tiên nguồn syllabus. Từng bài có URL, checklist, ví dụ/hình tự biên soạn. Java21 chạy thật trên JDK có sẵn; tiếng Việt và thuật ngữ Anh. Quy ước: content/_conventions.md.

Dòng `<Tùy chọn: Dừng sau bài mẫu…>` được hiểu là placeholder; yêu cầu làm tự chủ đến hết là chính. Tự đánh giá bài mẫu rồi tiếp tục. Ch12 workshop, Ch13 thực hành là module bổ sung tổ chức, không thay11 chương gốc. 55 bài; danh sách chính xác trong danh mục, COVERAGE.md đối chiếu60 buổi.

## Bất thường
1. CP2(S31) bị gọi CP3; CP3(S54) lại có CQ5, CP5. Dùng S9/31/54 theo bảng đánh giá; không tự suy quyềnAI từ nhãn sai.
2. Lab2 S37 trước lớp/ArrayList S39–42: yêu cầu đọc trước §8.1–8.4, ôn lại trong Lab2.
3. S43–45 trùng nhiệm vụ nhưng khác topic: tách trách nhiệm, package/composition, proposal.
4. S47 gộp testing vàAI: tách2 bài cùng buổi.
5. Workshop không tách trọng số trong bảng: không tự cấp điểm riêng. Project bảng ghi30 phút/nhóm, buổi demo10–12 phút: nêu cả hai và theo lịch giảng viên.
6. Không đính kèm constructive questions, rubric, guide, test chính thức: bài luyện mới, không giả là đề giảng viên.
7. Mọi material đều Main=False; không có giáo trình bắt buộc duy nhất. Part5–6 MOOC có phần thuộcPOP201: chỉ lấy phạm vi PPJ101.

## Tiến độ
- [x] Đọc syllabus và skill, khởi tạo, danh mục, quy ước.
- [x] Cài phụ thuộc, Java21 và xuất PNG bằng Edge headless.
- [x] Bài mẫu §3.3: 10 ví dụ, 4 hình, 16 kiểm Java đạt; preview không lỗi; đã xem contact sheet 4 hình và trang web desktop. Tiếp tục theo chuẩn này.
- [x] Ch1–3: 14 bài, 104 ví dụ, 56 hình; 128 kiểm đạt (Ch1:26, Ch2:45, Ch3:57). Đã hiệu đính lời văn và sơ đồ, xem mọi hình.
- [x] Ch4–6: 14 bài, 98 ví dụ, 56 hình; 182 kiểm đạt; bảng chân trị và sơ đồ nhánh/lặp đã rà.
- [x] Ch7–10: 15 bài, 105 ví dụ, 60 hình; 130 kiểm đạt; có kiểm package nhiều file và oracle trong prompt AI.
- [x] Ch11–13: 12 bài, 86 ví dụ, 48 hình; 107 kiểm đạt; có Java/Python, Javadoc và ứng dụng console chạy stdin thật.
- [x] Verify toàn môn: 547 đạt, 0 lỗi. Đã xem toàn bộ220 hình, checklist55 bài đều hoàn tất.
- [x] Build55/55 bài, 393 ví dụ, 220 hình, 330 câu hỏi; audit61 trangHTML không lỗi file/wiki/anchor/bảng/metadata. Browser19/19 đạt, viewport mobile390px không tràn ngang. README và VALIDATION.md hoàn tất.

## Tiếp tục khi bị ngắt
Đọc PLAN, danh mục và kiểm file còn thiếu; không ghi đè bài xong. Kiểm theoid, sửa trước khi đánh dấu. Báo cáo số bài/ví dụ/hình/check thực tế, giới hạn và Pages.

## Điều chỉnh công cụ khi rà soát
Đã phát hiện template giữ khóa localStorage của MAC103, gây dùng chung tiến độ giữa hai môn trên cùng origin. Đổi toàn bộ sang ppj101-*. Strict build thất bại cả khi thiếu bài/link/hình, không chỉ KaTeX. Đã chạy lại toàn bộ figures + verify + build và xem giao diện sau sửa. scripts/audit.cjs kiểm wiki sai cú pháp, file/anchor, bảng, kiểm tra trùng tên và độ phủ60 buổi.

Đã sửaCSS để mã Java dài cuộn bên trong khối, không tràn toàn trang; lưới trang chủ/ôn thi co được tới390px. Host điều khiển trình duyệt không khả dụng nên dùng Edge headless và testDOM trên bản HTML đã build. Đã xem trang desktop và mobile, mọi kiểm tương tác đạt.

Workshop chọn Python3 để ánh xạ với Java21, đúng yêu cầu một ngôn ngữ bổ sung cho mỗi nhóm. Đã chạy cả hai ngôn ngữ. Các ví dụ tham chiếu/GC dùng mô hình khái niệm, không suy địa chỉ vật lý hoặc thời điểm GC.

Lệnh Git và cách bật Pages nằm trong README.md. Không tạo repository/commit/push trong phiên này. Workflow đã chuẩn bị, đối chiếu tài liệu GitHub hiện hành; lần chạy trên GitHub cần người dùng tạo repo, push và bật Pages.
