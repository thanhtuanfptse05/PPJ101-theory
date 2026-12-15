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
Bài luyện đề xuất dự án tự biên soạn. Syllabus không đính kèm project brief/tiêu chí chấm điểm cụ thể; phải đối chiếu đề giảng viên trước khi chốt phạm vi.
:::

## Thử ngay · Viết yêu cầu thêm sách rồi thử ngay

Dự án nhỏ của nhóm cần thêm sách, nhưng không được có hai sách cùng mã. Danh sách đã có B1. Bạn đoán khi thêm B2 sẽ có thông báo gì và danh sách nào?

```java
public class Main {

    public static void main(String[] args) {
        java.util.ArrayList<String> ids = new java.util.ArrayList<>();
        ids.add("B1");
        String newId = "B2";
        if (ids.contains(newId)) {
            System.out.println("Trùng mã");
        } else {
            ids.add(newId);
            System.out.println("Đã thêm");
        }
        System.out.println(ids);
    }
}
```

```text
Đã thêm
[B1, B2]
```

contains hỏi mã mới đã nằm trong danh sách chưa. B2 chưa có nên nhánh else thêm vào và báo Đã thêm.

Đây là một yêu cầu kiểm được: đầu vào B2, danh sách đầu [B1], kết quả mong đợi là [B1, B2]. Nhóm có thể dùng nó để biết chức năng thêm đã làm đúng phần nào.

**Thử sửa.** Đổi `String newId = "B2";` thành `String newId = "B1";`. Nếu mã mới đã có, danh sách phải đổi hay giữ nguyên?

```text
Trùng mã
[B1]
```

B1 đã có nên chương trình báo Trùng mã và không gọi add. Danh sách giữ [B1]. Bản đề xuất dự án cần nói rõ các hành vi nhỏ như thế, thay vì chỉ hứa làm chương trình thật tốt.

:::summary Bài này giúp bạn làm gì?
Bản đề xuất giúp nhóm thống nhất sẽ làm gì, chia việc ra sao và dùng bằng chứng nào để biết đã xong. Bạn sẽ viết từ một bài toán console nhỏ, đưa ra ca thử cụ thể rồi chia các mốc có sản phẩm. Các mẫu trong bài là tự biên soạn, chưa thay thế đề và tiêu chí chấm điểm của giảng viên.
:::
:::goals Học xong, bạn tự làm được
- Viết rõ đầu vào, đầu ra, giới hạn và điều kiện chấp nhận.
- Chia chức năng, lớp, người làm và người kiểm tra chéo.
- Giữ bằng chứng đóng góp, test, thay đổi và khai báo AI.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-9-2]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Nếu mỗi người tưởng dự án phải làm một việc khác nhau thì viết mã nhanh cũng khó ghép. Một bản đề xuất giống tờ kế hoạch chung: cần đến đâu, đi từng chặng nào và ai chịu trách nhiệm. Nó được cập nhật khi có thông tin mới.
:::
:::figure v1-9-3-h1
Một yêu cầu phải đi đến hành vi quan sát được, không chỉ một tên method.
:::

## 1. Vấn đề và phạm vi có thể kiểm

:::definition Vấn đề và phạm vi có thể kiểm
Với dự án quản lý sách, hãy viết người dùng cần thêm, tìm, liệt kê hay thống kê điều gì. Ghi đầu vào, đầu ra và giới hạn: id không trống, duy nhất, dữ liệu chỉ giữ trong bộ nhớ. Đây là phạm vi (scope). Bạn có thể ghi rõ chưa làm đăng nhập, mạng hoặc cơ sở dữ liệu để tập trung luồng console; đừng tự biến kiến thức ngoài môn thành yêu cầu bắt buộc.
:::
:::figure v1-9-3-h2
Ngoài phạm vi giúp tập trung, không tự biến thành tính năng bắt buộc.
:::

## 2. Tiêu chí chấp nhận và test plan

:::definition Tiêu chí chấp nhận và test plan
Thay câu thêm sách phải tốt bằng một ca cụ thể: nhập B1 lần đầu thì thêm; nhập B1 lần nữa thì từ chối và giữ dữ liệu cũ. Một điều quan sát để chấp nhận chức năng gọi là tiêu chí chấp nhận (acceptance criterion). Mỗi chức năng nên có ca thường, ca sai và ca biên, kèm cách chạy lặp lại. Người khác phải đọc được đầu vào và tự biết kết quả nào mới đúng.
:::

## 3. Mô hình lớp và trách nhiệm

:::definition Mô hình lớp và trách nhiệm
Khi đã biết cần làm gì, mới chọn lớp giữ từng trách nhiệm. Book giữ id/title và kiểm dữ liệu sách, Catalog quản lý danh sách, ConsoleUI đọc và in. Sơ đồ ghi trường quan trọng, phương thức gọi từ ngoài và quan hệ. Chốt tìm không thấy trả gì, mã trùng xử lý thế nào. Đây là bản thiết kế ban đầu; được sửa theo kết quả kiểm, không phải hình vẽ bất biến.
:::

## 4. Milestone và chia việc

:::definition Milestone và chia việc
Một mốc sản phẩm (milestone) cần có thứ để đưa cho người khác xem: bản đặc tả và test, phần xử lý chạy được, giao diện đã ghép, bộ hồi quy và tài liệu. Giao việc có người phụ trách, người review và điều kiện hoàn thành. Không chỉ chia mỗi người vài slide. Nếu một việc quá lớn để kiểm riêng, hãy chia tiếp theo chức năng hoặc trách nhiệm.
:::

## 5. Bằng chứng và thay đổi

:::definition Bằng chứng và thay đổi
Ghi ai sửa gì, vì sao và đã thử ca nào trong nhật ký thay đổi (change log); dùng lịch sử phiên bản khi có. Số dòng không phản ánh hết đóng góp. README nói JDK, cách build/run, test và giới hạn. Nếu được phép dùng AI, ghi công cụ, mục đích, phần bị ảnh hưởng, kiểm gì và đã sửa gì; người nộp vẫn cần giải thích được mã.
:::

## 6. Rủi ro và lịch trình

:::definition Rủi ro và lịch trình
Đừng chỉ ghi có thể trễ. Nêu rủi ro cụ thể như UI chưa nối được với phần xử lý, dấu hiệu nhận ra và cách giảm phạm vi để giữ luồng thêm/tìm chạy được. Syllabus ghi 30 phút thuyết trình mỗi nhóm trong bảng đánh giá, nhưng lịch demo S57–58 nêu 10–12 phút. Ghi giả định trong kế hoạch và theo lịch giảng viên chốt, không tự lấy một số làm chắc chắn.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Mỗi chức năng trong phạm vi có tiêu chí, người làm, test và bằng chứng nối với nhau; thay đổi cũng được cập nhật.

**Điều bạn có thể tin vào.** Nhóm chỉ ra được phần nào đã xong và dựa vào ca nào để kết luận.

**Nếu làm sai điều kiện.** Nói đã làm 90% mà không có chức năng và test đi kèm khiến người đọc không biết còn thiếu gì.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Chọn một yêu cầu, lần theo tới lớp/mã rồi tới test và kết quả. Mỗi mắt xích có câu trả lời thì bạn kiểm được từng mục. Không cần đoán từ số trang báo cáo hay cảm giác của nhóm.
:::
:::figure v1-9-3-h3
Mỗi mốc có sản phẩm để review, không chỉ một ngày trong lịch.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chọn bài toán console nhỏ dùng được kiến thức của môn.
2. Ghi đầu vào, đầu ra, quy tắc, trong và ngoài phạm vi.
3. Viết ca chấp nhận với kết quả mong đợi trước khi giao việc.
4. Chọn lớp và chia mốc có sản phẩm, tác giả, người kiểm.
5. Thêm rủi ro, lịch, nguồn và khai báo AI; cập nhật khi đổi thiết kế.
:::
:::figure v1-9-3-h4
Đóng góp cá nhân cần quan sát được trong quá trình, không chỉ ở slide cuối.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Viết IPO cho Catalog {level=2 dang=D1}
Nhóm muốn quản lý sách nhưng chưa biết bắt đầu từ đâu.

:::solution
Bắt đầu từ dữ liệu người dùng đưa vào: lệnh add/find/list, id và title. Chốt id/title không trống, dữ liệu ở bộ nhớ, tìm không thấy báo NOT FOUND. Quyết định id có phân biệt hoa thường hay không cũng phải ghi lại vì nó đổi kết quả tìm và phát hiện trùng.

**Kết quả để đối chiếu.** Một IPO đủ miền và quy ước tìm/duplicate; ghi quyết định phân biệt hoa thường vào proposal.
:::

:::
:::example Ví dụ 2 — Chuyển yêu cầu mơ hồ thành test {level=2 dang=D2}
Yêu cầu cũ: “thêm sách phải hoạt động tốt”.

:::solution
Câu hoạt động tốt chưa cho ai biết cách kiểm. Thay bằng ba tình huống: thêm B1 vào rỗng thì thành công, id rỗng bị từ chối, thêm lại B1 giữ cuốn cũ và báo DUPLICATE. Mỗi ca có dữ liệu trước và kết quả để so.

**Kết quả để đối chiếu.** Ba tiêu chí chấp nhận có đầu vào, kỳ vọng và điều kiện state sau thao tác.
:::

:::
:::example Ví dụ 3 — Chọn lớp theo trách nhiệm {level=2 dang=D3}
Mã cũ đặt mọi thứ trong Main với nhiều biến song song.

:::solution
Các biến song song trong Main dễ mất đồng bộ. Book giữ một bộ id/title; Catalog quản lý các Book và thêm/tìm; ConsoleUI lo lệnh và in. Ghi quan hệ UI gọi Catalog, Catalog dùng Book để người khác hiểu đường dữ liệu.

**Kết quả để đối chiếu.** Sơ đồ ba trách nhiệm và quan hệ UI→Catalog→Book; không dùng ba ArrayList song song cho id/title.
:::

:::
:::example Ví dụ 4 — Chia nhiệm vụ có review {level=2 dang=D4}
Hai thành viên cùng sửa toàn bộ Main rồi khó tích hợp.

:::solution
Để hai người cùng sửa toàn Main sẽ khó biết trách nhiệm và dễ đụng nhau. Giao A làm Book/Catalog.add và test trùng, B review; giao B làm find và đọc lệnh, A review. Thống nhất chữ ký trước và giữ nhật ký người làm/người kiểm.

**Kết quả để đối chiếu.** Bảng phân công theo feature có deliverable và người kiểm chéo, không chỉ chia slide.
:::

:::
:::example Ví dụ 5 — Mốc triển khai và rủi ro {level=2 dang=D5}
Gần demo, UI đẹp nhưng add/find chưa nối dữ liệu thật.

:::solution
UI đẹp chưa chứng minh các yêu cầu cốt lõi chạy. Ưu tiên add/find/list nối với dữ liệu thật, tạm bỏ phần trang trí. Sau đó chạy các ca thường, sai, biên và ghi giới hạn trong README để demo đúng phần đã làm.

**Kết quả để đối chiếu.** Milestone tích hợp chạy luồng cốt lõi được ưu tiên hơn trang trí.
:::

:::
:::example Ví dụ 6 — Minh chứng tiêu chí tìm kiếm {level=2 dang=D6}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Catalog c = new Catalog();

c.add("B1");

System.out.println(c.has("B1"));

System.out.print(c.has("B9"));
```

:::solution
Catalog ban đầu rỗng rồi thêm B1. has(B1) phải true, has(B9) phải false. Hai câu hỏi thể hiện một yêu cầu tìm kiểm được, thay vì chỉ nói hàm tìm đã có mã.

**Kết quả để đối chiếu.** Chương trình in: `true` rồi `false`.
:::

:::
:::example Ví dụ 7 — Hồ sơ AI và đóng góp {level=2 dang=D7}
Nhóm dùng AI gợi ý find nhưng chưa ghi lại và chưa thử khóa không có.

:::solution
Ghi AI dùng để gợi ý phần tìm, file/phương thức bị ảnh hưởng và ca kiểm đã chạy. Bổ sung ca không có khóa rồi sửa theo nguyên nhân nếu cần. Mỗi người phải tự giải thích phần mình nộp; bản khai chung một câu AI hỗ trợ chưa cho thấy đã kiểm hoặc hiểu gì.

**Kết quả để đối chiếu.** Bản khai AI gắn test/repair cụ thể cùng change log; không ghi chung chung “AI hỗ trợ”.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Hứa thêm mạng/cơ sở dữ liệu dù luồng console chưa có. **Hãy sửa thế này:** Khoanh phần cần làm và phần chưa làm để hoàn thành việc cốt lõi.
- **Dễ viết nhầm:** Báo phần trăm xong theo cảm giác hoặc số dòng. **Hãy sửa thế này:** Đối chiếu từng chức năng với điều kiện chấp nhận và test.
- **Dễ viết nhầm:** Bài nhóm nên không cần ghi ai làm. **Hãy sửa thế này:** Giữ bằng chứng cá nhân vì còn kiểm tra đóng góp và vấn đáp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Feature / lớp | Hành vi người dùng / đơn vị thiết kế; không luôn 1–1. |
| Milestone / task | Mốc có sản phẩm / công việc để đạt mốc. |
| Done / có code | Đạt tiêu chí + test + tài liệu / mới chỉ có triển khai. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-1]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Mục trong đề xuất | Cần viết cụ thể |
|---|---|
| Bài toán | Người dùng, đầu vào, đầu ra, ràng buộc |
| Phạm vi | Làm gì, chưa làm gì, giả định |
| Thiết kế | Lớp, trách nhiệm, quan hệ, hợp đồng |
| Kế hoạch | Mốc sản phẩm, người làm, người review |
| Kiểm chứng | Ca thường/sai/biên, expected, cách chạy |
| Minh bạch | Nguồn, đóng góp, thay đổi và AI |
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
Ghi code gần xong đã là điều kiện chấp nhận đủ rõ chưa?

:::answer Không
Chưa. Cần dữ liệu thử và hành vi mong đợi để người khác xác nhận.
:::
:::
:::quiz Câu 2
Ghi những phần ngoài phạm vi để làm gì?

:::answer Để giới hạn cam kết và ưu tiên
Để giới hạn cam kết và giữ ưu tiên cho luồng chính.
:::
:::
:::quiz Câu 3
Có AI gợi ý mã thì ai giải thích phần nộp?

:::answer Người nộp và thành viên phụ trách
Người nộp và thành viên phụ trách. AI không thay trách nhiệm hiểu và kiểm.
:::
:::
:::quiz Câu 4
Một milestone cần gì ngoài ngày?

:::answer Sản phẩm và tiêu chí done
Cần sản phẩm kiểm được và điều kiện hoàn thành.
:::
:::
:::quiz Câu 5
Các thành viên có cần bằng chứng đóng góp riêng không?

:::answer Có
Có, theo yêu cầu đóng góp và vấn đáp trong syllabus.
:::
:::
:::quiz Câu 6
Có thể coi ví dụ ở bài này là project brief chính thức không?

:::answer Không
Không. Đây là bài mẫu tự đặt; brief/tiêu chí chấm điểm giảng viên chưa được đính kèm.
:::
:::

## Nguồn đối chiếu

- [MOOC.fi Part6.2](https://java-programming.mooc.fi/part-6/2-separating-user-interface-from-program-logic/) — Đã tìm và đọc trang đúng URL: tách UI và logic, truyền Scanner và logic cho UI.
- [MOOC.fi Part6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở: tách mối quan tâm và trách nhiệm; phần này là tổng hợp ngắn.
