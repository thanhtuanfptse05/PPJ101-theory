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

:::intuition Hình dung trước khi đọc tên gọi
Nếu mỗi người tưởng dự án phải làm một việc khác nhau thì viết mã nhanh cũng khó ghép. Một bản đề xuất giống tờ kế hoạch chung: cần đến đâu, đi từng chặng nào và ai chịu trách nhiệm. Nó được cập nhật khi có thông tin mới.
:::

## 1. Chốt phạm vi trước

Đề tài mẫu dùng trong bài: **ứng dụng console quản lý sách**. Nhóm hay thất bại vì hứa quá nhiều. Hãy viết ba danh sách:

| Phải có | Nên có nếu kịp | Không làm |
|---|---|---|
| Thêm sách | Sắp theo tên | Đăng nhập |
| Tìm theo mã | Thống kê theo tác giả | Lưu cơ sở dữ liệu |
| Liệt kê, xóa | | Giao diện đồ họa |

Danh sách “không làm” quan trọng không kém. Nó cắt đứt câu “hay mình thêm…” ở tuần cuối.

:::figure v1-9-3-h2
Ngoài phạm vi giúp tập trung, không tự biến thành tính năng bắt buộc.
:::

## 2. Yêu cầu phải kiểm được

“Thêm sách phải tốt” thì không ai biết khi nào xong. Viết lại thành **tiêu chí chấp nhận** (acceptance criterion): cho cái gì, làm gì, phải thấy gì.

| Đang có | Làm | Phải thấy |
|---|---|---|
| danh mục rỗng | thêm B1 “Java” | báo thành công, số sách là 1 |
| đã có B1 | thêm B1 lần nữa | báo trùng mã, số sách **vẫn** 1 |
| đã có B1 | thêm sách có mã trống | báo lỗi, số sách vẫn 1 |
| đã có B1 | tìm B9 | báo không tìm thấy |

Mỗi dòng dịch thẳng được thành code tự kiểm:

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Catalog c = new Catalog();
        Check.equal("them B1", true, c.add("B1"));
        Check.equal("co 1 sach", 1, c.count());
        Check.equal("them trung B1", false, c.add("B1"));
        Check.equal("ma trong", false, c.add("  "));
        Check.equal("van 1 sach", 1, c.count());
    }
}

class Catalog {

    private final ArrayList<String> ids = new ArrayList<>();

    boolean add(String id) {
        if (id == null || id.isBlank() || ids.contains(id)) {
            return false;
        }
        ids.add(id);
        return true;
    }

    int count() {
        return ids.size();
    }
}

class Check {

    static void equal(String name, Object expected, Object actual) {
        System.out.println((expected.equals(actual) ? "DAT   " : "TRUOT ") + name);
    }
}
```

```text
DAT   them B1
DAT   co 1 sach
DAT   them trung B1
DAT   ma trong
DAT   van 1 sach
```

:::figure v1-9-3-h1
Một yêu cầu phải đi đến hành vi quan sát được, không chỉ một tên method.
:::

## 3. Chia lớp theo trách nhiệm

| Lớp | Lo việc gì | Không làm |
|---|---|---|
| `Book` | giữ và kiểm dữ liệu một cuốn sách | không biết có danh sách |
| `Catalog` | thêm, tìm, xóa, không trùng mã | không in, không đọc bàn phím |
| `ConsoleUI` | menu, nhập, in | không chứa quy tắc |
| `Main` | tạo các phần và chạy | gần như trống |

Thống nhất sớm các **chữ ký phương thức** giữa các phần, ví dụ `boolean add(Book b)`, `Book findById(String id)` trả `null` nếu không có. Có chữ ký rồi thì hai người làm song song được mà không chờ nhau.

## 4. Chia việc và mốc

Chia theo **chức năng chạy được**, không chia “bạn viết code, bạn làm slide”. Ai cũng sẽ bị hỏi về code ở buổi vấn đáp.

| Mốc | Phải đưa ra xem được | Xong khi |
|---|---|---|
| 1 | Bảng tiêu chí, sơ đồ lớp, chữ ký | cả nhóm đồng ý |
| 2 | `Book`, `Catalog` chạy với bảng kiểm | mọi ca đạt |
| 3 | Menu nối vào `Catalog` | thêm, tìm, xóa được bằng tay |
| 4 | README, sửa lỗi, tập trình bày | người ngoài nhóm chạy được theo README |

Mỗi việc ghi: **ai làm, ai kiểm, xong khi nào**. Người kiểm không phải người viết.

:::figure v1-9-3-h3
Mỗi mốc có sản phẩm để review, không chỉ một ngày trong lịch.
:::

## 5. Rủi ro và nhật ký

Rủi ro phải cụ thể, kèm dấu hiệu và cách xử lý:

| Rủi ro | Dấu hiệu | Cách xử lý |
|---|---|---|
| Ghép muộn, không khớp | hết mốc 2 mà chưa ai chạy chung | ghép phần “thêm sách” ngay từ mốc 2 |
| Một bạn ôm hết | nhật ký chỉ có một tên | chia lại, đổi vai kiểm |
| Trễ | mốc 3 chưa xong trước hạn 2 ngày | bỏ hết cột “nên có” |

Ghi **nhật ký** ngắn mỗi lần làm: ngày, ai, sửa gì, vì sao, đã thử ca nào. Có dùng AI thì ghi thêm: công cụ, nhờ việc gì, giữ hay bỏ gợi ý nào, kiểm lại ra sao.

Về thời gian trình bày, bảng đánh giá trong đề cương ghi 30 phút mỗi nhóm nhưng lịch demo ghi 10–12 phút. Hỏi giảng viên để chốt.

:::figure v1-9-3-h4
Đóng góp cá nhân cần quan sát được trong quá trình, không chỉ ở slide cuối.
:::

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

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
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Catalog c = new Catalog();
        c.add("B1");
        System.out.println(c.has("B1"));
        System.out.print(c.has("B9"));
    }
}

class Catalog {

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

:::solution
```text
true
false
```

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

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chọn bài toán console nhỏ dùng được kiến thức của môn.
2. Ghi đầu vào, đầu ra, quy tắc, trong và ngoài phạm vi.
3. Viết ca chấp nhận với kết quả mong đợi trước khi giao việc.
4. Chọn lớp và chia mốc có sản phẩm, tác giả, người kiểm.
5. Thêm rủi ro, lịch, nguồn và khai báo AI; cập nhật khi đổi thiết kế.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Sửa yêu cầu mơ hồ {level=1}
Viết lại thành tiêu chí kiểm được: (a) “Tìm kiếm nhanh.” (b) “Xóa sách an toàn.” (c) “Báo lỗi rõ ràng.”

:::solution
Ví dụ: (a) “Có B1, B2. Tìm `B2` → hiện tên sách B2. Tìm `B9` → in `Khong tim thay`.” (b) “Có B1, B2. Xóa B1 → còn đúng B2. Xóa B1 lần nữa → báo không có, vẫn còn B2.” (c) “Nhập `abc` ở menu → in `Hay nhap so` và hiện lại menu, chương trình không dừng.”
:::
:::

:::exercise Bài 2. Lập kế hoạch cho đề tài của bạn {level=3}
Chọn một đề tài (quản lý chi tiêu, danh bạ, đặt sân bóng...). Viết: 3 việc phải có, 2 việc không làm, 4 tiêu chí (ít nhất 2 tiêu chí về dữ liệu sai), bảng lớp và trách nhiệm.

:::hint
Bắt đầu bằng một đối tượng trung tâm (một khoản chi, một liên hệ). Lớp quản lý danh sách gần như luôn giống `Catalog`.
:::

:::solution
Mẫu với **quản lý chi tiêu**. Phải có: thêm khoản chi, xem danh sách, tính tổng theo loại. Không làm: đồng bộ mạng, biểu đồ. Tiêu chí: thêm 50 loại “an” → tổng “an” là 50; thêm số tiền −5 → báo lỗi, tổng không đổi; thêm loại trống → báo lỗi; xem khi chưa có gì → in “Chua co khoan nao”. Lớp: `Expense` (loại, số tiền, kiểm tiền > 0), `ExpenseBook` (danh sách, thêm, tổng theo loại), `ConsoleUI`, `Main`.
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Mỗi chức năng trong phạm vi có tiêu chí, người làm, test và bằng chứng nối với nhau; thay đổi cũng được cập nhật.

**Điều bạn có thể tin vào.** Nhóm chỉ ra được phần nào đã xong và dựa vào ca nào để kết luận.

**Nếu làm sai điều kiện.** Nói đã làm 90% mà không có chức năng và test đi kèm khiến người đọc không biết còn thiếu gì.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Chọn một yêu cầu, lần theo tới lớp/mã rồi tới test và kết quả. Mỗi mắt xích có câu trả lời thì bạn kiểm được từng mục. Không cần đoán từ số trang báo cáo hay cảm giác của nhóm.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-9-2]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part6.2](https://java-programming.mooc.fi/part-6/2-separating-user-interface-from-program-logic/) — Đã tìm và đọc trang đúng URL: tách UI và logic, truyền Scanner và logic cho UI.
- [MOOC.fi Part6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở: tách mối quan tâm và trách nhiệm; phần này là tổng hợp ngắn.
