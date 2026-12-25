# Quy ước PPJ101

- Mở bài bằng một việc người học muốn làm. Cho đoán kết quả, xem một chương trình Main.java hoàn chỉnh, theo từng bước rồi thay một chi tiết và giải thích sự khác biệt. Hai bản đều phải chạy được bằng Java 21.
- Mỗi mục lý thuyết đi theo thứ tự: vấn đề đời thường, chương trình `java run` chạy được, đọc từng bước hoặc bảng vết, rồi mới đặt tên khái niệm. Không để một mục chỉ có chữ.
- Chỗ hay sai đặt trong khối `:::wrong` ngay cạnh khái niệm. Nếu là lỗi biên dịch thì dùng `java bad` để hiện đúng thông báo của javac.
- Mỗi bài có ít nhất một `:::exercise` tự viết code, kèm `:::hint` khi cần và `:::solution` là chương trình chạy được, có nói lỗi hay gặp.
- Lập luận chặt (điều kiện, kết luận, vì sao đúng) nằm trong `:::deep` ở cuối bài.
- Giải thích bằng lời Việt và tình huống cụ thể trước khi đặt tên khái niệm. Giữ các điều kiện chính xác để người học có thể quay lại tra cứu.

- Code phải xuống dòng, thụt lề4 khoảng trắng và có khoảng cách quanh toán tử; không dồn nhiều câu lệnh trên một dòng. Chạy `npm run format:code` hoặc `npm run build` sau khi sửa bài. Tô màu cú pháp được render sẵn để dùng offline, có màu riêng cho sáng/tối. Formatter phải giữ nguyên tokenJava, kể cả ví dụ cố ý sai.

- Tiếng Việt có dấu; thuật ngữ Anh trong ngoặc ở lần đầu. Trực giác → định nghĩa → quy tắc có điều kiện → ứng dụng.
- Mã **Java21 chuẩn**, không preview, không thư viện ngoài JDK. Snippet ghi rõ đặt trong main; thành viên đặt ngoài main. Decimal trong Java dùng chấm; kiểm định dạng với Locale.ROOT.
- String là kiểu tham chiếu bất biến. char là một đơn vị UTF-16, không luôn tương đương ký tự người nhìn. Chỉ số [0,n).
- Java luôn truyền giá trị, kể cả giá trị tham chiếu. Stack/heap là mô hình khái niệm, không khẳng định bố trí vật lý sau JIT. Không còn reachable chỉ là đủ điều kiện GC, không bảo đảm thời điểm thu gom.
- Quy tắc lập trình nêu **Điều kiện**, **Kết luận**, phản ví dụ khi bỏ điều kiện; không bịa định lý toán cho định nghĩa.
- int tràn32 bit, chia nguyên cắt về0. Dùng javac/java21 để kiểm ví dụ Java, không thay bằng JS. Mỗi ví dụ số/câu hỏi số có phép kiểm độc lập.
- Ghi rõ miền đầu vào, null, mảng rỗng và kết quả tìm không thấy. Không mở rộng sorting/inheritance/generic nâng cao thành nội dung thi.
- Màu: đầu vào outer/xanh, xử lý inner/cam, kết quả result/xanh lá, lỗi tangent/đỏ, stack secant/tím, phụ muted/xám. Hình nền trắng dễ in.
- Mỗi bài ≥7 ví dụ (mỗi D một ví dụ), ≥4 hình riêng có giá trị giải thích, 6 câu hỏi có đáp án và lý do; bảng so sánh, bảng quy tắc, thuật ngữ. Không lấp đầy bằng văn bản chung.
- Bố cục khối theo references/tools.md. Mỗi ví dụ có Nhận dạng, Giải theo bước, Kiểm tra, Đáp số. Có thể dùng scripts/write-lesson.cjs chỉ để lắp ráp nội dung, không dùng nó thay biên soạn.
- Checklist URL cụ thể từng bài; ghi thật nguồn mở được hay không. Hình .fig.js tự vẽ; xem PNG từng hình hoặc contact sheet đủ lớn đọc được nhãn. Không tự nhận đã xem khi chưa xem.
- Bài CP/workshop/lab/project thuộc syllabus. CP2=S31, CP3=S54 theo bảng đánh giá; worksheet nhầm CP3/CQ5/CP5. Không suy ra quyền AI từ nhãn mâu thuẫn. Bài tập trên site tự đặt, không là đề giảng viên.
