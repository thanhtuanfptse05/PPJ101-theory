---
id: v1-9-3
section: "9.3"
vol: 1
chapter: 9
title: Project Proposal
titleVi: Đề xuất và kế hoạch đóng góp
sessions: [45]
clo: [CLO4]
exams: [PT3, PROJECT]
tag: core
prereq: [v1-9-2]
next: [v1-10-1]
---

# 9.3 Đề xuất và kế hoạch đóng góp (Project Proposal)

:::note Phạm vi và lưu ý
Bài luyện đề xuất dự án tự biên soạn. Syllabus không đính kèm project brief/rubric cụ thể; phải đối chiếu đề giảng viên trước khi chốt phạm vi.
:::
:::summary Tóm tắt 1 phút
Đề xuất dự án là một hợp đồng nhỏ về vấn đề, phạm vi, dữ liệu, thiết kế và bằng chứng hoàn thành. Kế hoạch cần chia thành chức năng kiểm được cùng trách nhiệm cá nhân, thay vì chỉ ghi danh sách lớp hoặc hứa làm ứng dụng lớn. Ta dùng dự án console quản lý sách để minh họa.
:::
:::goals Học xong làm được
- Viết proposal có IPO, phạm vi, điều kiện và tiêu chí chấp nhận.
- Vẽ lớp, chia milestone và ghi đóng góp cá nhân có bằng chứng.
- Nêu rủi ro, test plan, nguồn và khai báo AI minh bạch.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-9-2]].
:::
:::intuition Bức tranh lớn
Một bản đề xuất giống bản đồ chuyến đi: biết điểm đến, chặng dừng và ai chịu trách nhiệm. Có bản đồ không bảo đảm đến đích, nhưng giúp phát hiện quá tải trước khi mọi người viết mã theo hướng khác nhau.
:::
:::figure v1-9-3-h1
Một yêu cầu phải đi đến hành vi quan sát được, không chỉ một tên method.
:::

## 1. Vấn đề và phạm vi có thể kiểm

:::definition Vấn đề và phạm vi có thể kiểm
Proposal nêu người dùng, vấn đề, inputs/outputs, ràng buộc và các chức năng nằm trong/ngoài phạm vi. Ví dụ Catalog console: thêm sách id duy nhất, tìm id, liệt kê và thống kê; chưa làm đăng nhập, mạng hoặc cơ sở dữ liệu. Không tự đưa tính năng ngoài môn thành yêu cầu bắt buộc.
:::
:::figure v1-9-3-h2
Ngoài phạm vi giúp tập trung, không tự biến thành tính năng bắt buộc.
:::

## 2. Tiêu chí chấp nhận và test plan

:::definition Tiêu chí chấp nhận và test plan
Tiêu chí chấp nhận (acceptance criterion) là hành vi quan sát được cho một yêu cầu, gồm dữ liệu đầu vào và kết quả mong đợi. Mỗi chức năng có test bình thường, sai miền và biên; ghi cách chạy lặp lại. “Chương trình thân thiện” không đủ cụ thể; “id trống bị từ chối, danh sách giữ nguyên” có thể kiểm.
:::

## 3. Mô hình lớp và trách nhiệm

:::definition Mô hình lớp và trách nhiệm
Proposal có sơ đồ lớp, fields quan trọng, methods công khai và quan hệ. Catalog quản lý collection, Book bảo vệ dữ liệu sách, ConsoleUI đọc/in. Hợp đồng find không thấy trả gì, duplicate được xử lý thế nào phải nhất quán. Sơ đồ là thiết kế ban đầu có thể cập nhật theo bằng chứng, không phải sản phẩm bất biến.
:::

## 4. Milestone và chia việc

:::definition Milestone và chia việc
Milestone là mốc có sản phẩm kiểm được: đặc tả/test, logic cốt lõi, tích hợp UI, hồi quy/tài liệu, rehearsal. Giao theo chức năng hoặc trách nhiệm kèm người phụ trách, người review và tiêu chí done. Không chia “mỗi người một slide” thay cho đóng góp phát triển. Nhiệm vụ quá lớn cần chia tiếp.
:::

## 5. Bằng chứng và thay đổi

:::definition Bằng chứng và thay đổi
Ghi người viết, nội dung thay đổi, test chạy, kết quả và quyết định review trong change log; dùng lịch sử phiên bản khi có. Không lấy số dòng làm thước đo duy nhất. README ghi JDK, cách build/run, test, giới hạn. Khai báo AI nêu công cụ, mục đích, phần mã ảnh hưởng, test đã dùng và điều đã sửa; không giao AI thay trách nhiệm giải thích.
:::

## 6. Rủi ro và lịch trình

:::definition Rủi ro và lịch trình
Nêu rủi ro cụ thể cùng dấu hiệu, biện pháp và phạm vi tối thiểu. Ví dụ UI chưa nối service trước rehearsal: ưu tiên luồng thêm/tìm có test rồi giảm trang trí. Syllabus có30 phút thuyết trình/nhóm trong bảng đánh giá và10–12 phút demo ở S57–58; lịch chính thức của giảng viên quyết định, proposal nên ghi giả định này.
:::

## Quy tắc và vì sao đúng

:::theorem Truy vết yêu cầu đến bằng chứng
**Điều kiện.** Mỗi chức năng trong phạm vi có tiêu chí chấp nhận, người phụ trách, test và sản phẩm minh chứng liên kết; thay đổi phạm vi được cập nhật.

**Kết luận.** Nhóm có thể chỉ ra chức năng nào hoàn thành và căn cứ nào chứng minh, thay vì chỉ báo phần trăm cảm tính.

**Nếu bỏ điều kiện.** Ghi “đã làm90%” nhưng không có test hay feature map thì không xác định được yêu cầu còn thiếu.
:::
:::proof Giải thích quy tắc
Liên kết yêu cầu→thiết kế→mã→test→bằng chứng cho phép đối chiếu từng mục độc lập. Không cần suy từ độ dài báo cáo hay cảm giác thành viên.
:::
:::figure v1-9-3-h3
Mỗi mốc có sản phẩm để review, không chỉ một ngày trong lịch.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chọn bài toán nhỏ phù hợp console và kiến thức môn.
2. Viết IPO, quy tắc miền, danh sách trong/ngoài phạm vi.
3. Lập tiêu chí chấp nhận và test trước khi chia việc.
4. Vẽ lớp và nối trách nhiệm, chia milestone có người review.
5. Ghi rủi ro, lịch, nguồn và AI; cập nhật khi thiết kế đổi.
:::
:::figure v1-9-3-h4
Đóng góp cá nhân cần quan sát được trong quá trình, không chỉ ở slide cuối.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Viết IPO cho Catalog {level=2 dang=D1}
Nhóm muốn quản lý sách nhưng chưa biết bắt đầu từ đâu.

:::solution 
**Nhận dạng.** Bắt đầu bằng đặc tả, không bằng giao diện trang trí.

**Giải.**

1. Input: lệnh add/find/list; id và title không trống.
2. Output: sách tìm thấy hoặc NOT FOUND; thông báo duplicate khi id tồn tại.
3. Constraints: dữ liệu trong bộ nhớ, không mạng; id so nội dung, phân biệt hoa thường theo quyết định nhóm.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Một IPO đủ miền và quy ước tìm/duplicate; ghi quyết định phân biệt hoa thường vào proposal.
:::

:::
:::example Ví dụ 2 — Chuyển yêu cầu mơ hồ thành test {level=2 dang=D2}
Yêu cầu cũ: “thêm sách phải hoạt động tốt”.

:::solution 
**Nhận dạng.** Thiếu dữ liệu và oracle nên chưa kiểm được.

**Giải.**

1. Đặt ca thường: danh sách rỗng, add(B1,Java) thành công.
2. Đặt ca sai: add("",Java) bị từ chối.
3. Đặt ca trùng: add(B1,Other) giữ nguyên sách cũ và báo DUPLICATE.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Ba tiêu chí chấp nhận có đầu vào, kỳ vọng và điều kiện state sau thao tác.
:::

:::
:::example Ví dụ 3 — Chọn lớp theo trách nhiệm {level=2 dang=D3}
Mã cũ đặt mọi thứ trong Main với nhiều biến song song.

:::solution 
**Nhận dạng.** Dữ liệu và quy tắc chưa có nơi sở hữu.

**Giải.**

1. Book giữ id,title và kiểm dữ liệu.
2. Catalog giữ ArrayList<Book>, quản lý add/find.
3. ConsoleUI giữ Scanner và trình bày; Main nối các đối tượng.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Sơ đồ ba trách nhiệm và quan hệ UI→Catalog→Book; không dùng ba ArrayList song song cho id/title.
:::

:::
:::example Ví dụ 4 — Chia nhiệm vụ có review {level=2 dang=D4}
Hai thành viên cùng sửa toàn bộ Main rồi khó tích hợp.

:::solution 
**Nhận dạng.** Đơn vị chia việc chưa có ranh giới.

**Giải.**

1. A phụ trách Book/Catalog.add và test duplicate; B review.
2. B phụ trách Catalog.find và UI command parse; A review.
3. Tích hợp theo chữ ký đã thống nhất; log ghi tác giả và review.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Bảng phân công theo feature có deliverable và người kiểm chéo, không chỉ chia slide.
:::

:::
:::example Ví dụ 5 — Mốc triển khai và rủi ro {level=2 dang=D5}
Gần demo, UI đẹp nhưng add/find chưa nối dữ liệu thật.

:::solution 
**Nhận dạng.** Ưu tiên sai so với tiêu chí chấp nhận.

**Giải.**

1. Chốt phiên bản tối thiểu add/find/list chạy console.
2. Nối logic đã có test trước; tạm bỏ menu phụ.
3. Chạy kịch bản thường/sai/biên, cập nhật README giới hạn.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Milestone tích hợp chạy luồng cốt lõi được ưu tiên hơn trang trí.
:::

:::
:::example Ví dụ 6 — Minh chứng tiêu chí tìm kiếm {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống minh chứng tiêu chí tìm kiếm.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Catalog {

    private ArrayList<String> ids = new ArrayList<>();

    void add(String id) {
        if (
            id == null || id.isBlank() || ids.contains(id)
        ) throw new IllegalArgumentException();
        ids.add(id);
    }

    boolean has(String id) {
        return ids.contains(id);
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Catalog c = new Catalog();

c.add("B1");

System.out.println(c.has("B1"));

System.out.print(c.has("B9"));
```

:::solution 
**Nhận dạng.** Tiêu chí được viết thành hành vi có thể chạy.

**Giải.**

1. Thêm B1 vào collection.
2. Kiểm B1 có và B9 không có bằng hai kết quả đối chiếu.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `true` rồi `false`.
:::

:::
:::example Ví dụ 7 — Hồ sơ AI và đóng góp {level=2 dang=D7}
Nhóm dùng AI gợi ý find nhưng chưa ghi lại và chưa thử khóa không có.

:::solution 
**Nhận dạng.** Đề xuất có mã chưa đủ bằng chứng hiểu và đúng.

**Giải.**

1. Ghi công cụ/ngày, mục đích gợi ý tìm tuần tự và file ảnh hưởng.
2. Bổ sung test đầu/cuối/trùng/không thấy rồi sửa nếu sai.
3. Mỗi thành viên tự giải thích biến và nhánh của phần mình làm; ghi sửa đổi và reviewer.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Bản khai AI gắn test/repair cụ thể cùng change log; không ghi chung chung “AI hỗ trợ”.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Hứa thêm cơ sở dữ liệu/mạng dù chưa học. **Đúng:** Khoanh phạm vi console phù hợp, ghi ngoài phạm vi.
- **Sai:** Đánh giá bằng số dòng hoặc phần trăm tự cảm. **Đúng:** Đối chiếu tiêu chí chấp nhận và test.
- **Sai:** Không ghi người làm vì là bài nhóm. **Đúng:** Giữ dấu vết đóng góp cá nhân và chuẩn bị vấn đáp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Feature / lớp | Hành vi người dùng / đơn vị thiết kế; không luôn1–1. |
| Milestone / task | Mốc có sản phẩm / công việc để đạt mốc. |
| Done / có code | Đạt tiêu chí + test + tài liệu / mới chỉ có triển khai. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Proposal | Nội dung cần có |
|---|---|
| Vấn đề | Người dùng, IPO, ràng buộc |
| Phạm vi | Trong/ngoài; giả định |
| Thiết kế | Lớp, trách nhiệm, quan hệ, hợp đồng |
| Kế hoạch | Mốc, tác giả, reviewer, done |
| Kiểm chứng | Test thường/sai/biên và cách chạy |
| Minh bạch | Nguồn, đóng góp, change log, AI |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| proposal | đề xuất dự án |
| scope | phạm vi |
| milestone | mốc sản phẩm |
| acceptance criterion | tiêu chí chấp nhận |
| traceability | khả năng truy vết |
| contribution evidence | bằng chứng đóng góp |

## Tự kiểm tra

:::quiz Câu 1
“Code gần xong” có là tiêu chí chấp nhận đủ rõ?

:::answer Không
Thiếu đầu vào và hành vi kỳ vọng.
:::

:::
:::quiz Câu 2
Vì sao ghi ngoài phạm vi?

:::answer Để giới hạn cam kết và ưu tiên
Giúp tránh mở rộng làm thiếu luồng chính.
:::

:::
:::quiz Câu 3
Ai chịu trách nhiệm giải thích mã có AI?

:::answer Người nộp và thành viên phụ trách
AI không thay trách nhiệm kiểm và hiểu mã.
:::

:::
:::quiz Câu 4
Một milestone cần gì ngoài ngày?

:::answer Sản phẩm và tiêu chí done
Nếu không có sản phẩm quan sát được thì khó review.
:::

:::
:::quiz Câu 5
Hai thành viên cần ghi đóng góp riêng không?

:::answer Có
Syllabus yêu cầu contribution evidence và vấn đáp cá nhân.
:::

:::
:::quiz Câu 6
Có thể coi ví dụ này là project brief chính thức?

:::answer Không
Đây là tình huống tự đặt; đề/rubric giảng viên chưa có trong attachment.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part6.2](https://java-programming.mooc.fi/part-6/2-separating-user-interface-from-program-logic/) — Đã tìm và đọc trang đúng URL: tách UI và logic, truyền Scanner và logic cho UI.
- [MOOC.fi Part6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở: tách mối quan tâm và trách nhiệm; phần này là tổng hợp ngắn.
