---
id: v1-2-1
section: "2.1"
vol: 1
chapter: 2
title: Problem Framing
titleVi: Đặc tả bài toán bằng IPO
sessions: [5]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-1-4]
next: [v1-2-2]
---

# 2.1 Đặc tả bài toán bằng IPO (Problem Framing)

:::note Phạm vi và lưu ý
Trong chương này, mã giả và lập luận là nội dung chính. Đoạn Java đi kèm dùng đối chiếu kết quả sau khi học cú pháp ở chương 3–6; không cần thuộc Java để làm IPO hoặc bảng vết.
:::
:::summary Tóm tắt 1 phút
Đặc tả (specification) biến lời kể thành yêu cầu kiểm tra được. IPO ghi đầu vào, xử lý và đầu ra; ràng buộc xác định dữ liệu hợp lệ và ý nghĩa kết quả. Hai người có thể chọn thuật toán khác nhau nhưng cùng thỏa một đặc tả. Cần chốt đơn vị, biên và cách báo dữ liệu sai trước khi viết mã.
:::
:::goals Học xong làm được
- Xác định input, output, constraints và xử lý cho bài toán nhỏ.
- Viết tiền điều kiện, hậu điều kiện và test có kết quả mong đợi.
- Phân biệt dữ liệu, hằng số, quyết định còn thiếu và cách giải.
:::
:::recall Dùng lại kiến thức
Ôn sự khác nhau giữa chạy được và đúng yêu cầu ở [[v1-1-4]].
:::
:::intuition Bức tranh lớn
Nếu nhờ người khác tính “tiền vé” mà không nói giá mỗi vé, số vé âm có hợp lệ không và kết quả làm tròn thế nào, họ phải đoán. IPO là cách thay những chỗ đoán bằng thông tin rõ ràng.
:::
:::figure v1-2-1-h1
Output phải trả lời đúng yêu cầu, không chỉ là một số vừa tính được.
:::

## 1. Bối cảnh, input và output

:::definition Bối cảnh, input và output
**Input** là dữ liệu chương trình nhận; **output** là kết quả quan sát được theo yêu cầu. Hằng số đã được quy định, như giá vé cố định, khác dữ liệu nhập mỗi lần. Với bài tính diện tích: input dài/rộng theo mét, output diện tích mét vuông. Đọc thành lời: biết những gì đã có và điều gì cần tạo ra.
:::
:::figure v1-2-1-h2
Phân biệt biên 0 với số âm trước khi đặt test.
:::

## 2. Processing và constraints

:::definition Processing và constraints
**Processing** mô tả phép biến đổi để đi từ input đến output, chưa nhất thiết chỉ định cú pháp Java. **Constraint** là giới hạn hoặc quy tắc: số lượng nguyên không âm, giá dương, điểm thuộc[0,10]. Ghi cả giới hạn giá trị để chọn kiểu và tránh tràn. Quy tắc làm tròn và định dạng output cũng là phần đặc tả, không trang trí sau cùng.
:::

## 3. Tiền điều kiện và hậu điều kiện

:::definition Tiền điều kiện và hậu điều kiện
**Precondition** là giả thiết phải đúng trước một thao tác; **postcondition** là điều được bảo đảm sau khi thao tác hoàn tất. Ví dụ thao tác chia: b khác 0 trước; kết quả bằng a/b sau. Với chương trình nhận dữ liệu tự do, việc kiểm dữ liệu sai phải có hành vi được đặc tả, như in INVALID và không tính. Không đồng nhất “input sai” với một nhánh nghiệp vụ bình thường.
:::

## 4. Ca kiểm thử từ đặc tả

:::definition Ca kiểm thử từ đặc tả
Một test có input, expected và lý do chọn. Phân vùng thành hợp lệ thường, hợp lệ tại biên và không hợp lệ. Expected phải tính từ đặc tả; lấy output chương trình làm expected sẽ bỏ qua lỗi công thức. Đặc tả mơ hồ cần ghi giả định và tác động, rồi xác nhận với người giao bài khi quyết định đó ảnh hưởng kết quả.
:::

## Quy tắc và vì sao đúng

:::theorem Kết quả mong đợi phụ thuộc miền và đơn vị
**Điều kiện.** Đơn vị, miền đầu vào, quy tắc xử lý và định dạng đã được thống nhất; phép tính nằm trong miền biểu diễn.

**Kết luận.** Mỗi input hợp lệ phải được đối chiếu với hậu điều kiện; input không hợp lệ phải theo hành vi báo lỗi đã nêu. Test ở biên vẫn phải dùng cùng đặc tả.

**Nếu bỏ điều kiện.** Tính diện tích từ 3 m và 40 cm bằng 3*40 cho120 m² là sai đơn vị; phải đổi 40 cm=0,4 m trước.
:::
:::proof Giải thích quy tắc
Hậu điều kiện là mệnh đề về dữ liệu có ý nghĩa. Nếu đơn vị hoặc miền bị thay đổi, phép nhân có thể đúng số học mà kết quả vẫn sai bài toán.
:::
:::figure v1-2-1-h3
Tiền điều kiện phải đúng trước bước tính, không kiểm sau khi đã chia.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Gạch chân danh từ dữ liệu và động từ yêu cầu.
2. Lập bảng IPO, ghi kiểu khái niệm và đơn vị.
3. Chốt miền hợp lệ, định dạng và cách xử lý lỗi.
4. Viết công thức hoặc các bước, chưa phụ thuộc Java.
5. Tạo test thường, biên, sai; tính expected bằng tay.
:::
:::figure v1-2-1-h4
Expected và actual đi theo hai đường để tránh cùng lặp lại một lỗi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Diện tích có đơn vị {level=2 dang=D1}
Dài 3 m, rộng 40 cm. Viết IPO và kết quả.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
double width = 40 / 100.0;

System.out.printf(Locale.ROOT, "%.1f", 3 * width);
```

:::solution 
**Nhận dạng.** Dạng diện tích có đơn vị: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. I:3 m,40 cm; đổi rộng thành 40/100=0,4 m.
2. P:3×0,4; O:diện tích m².

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 1,2 m².
:::

:::
:::example Ví dụ 2 — Tiền vé và biên 0 {level=2 dang=D2}
Giá 35 nghìn/vé, nhập n nguyên 0..100. Kiểm n=0 và 4.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(35 * 0);

System.out.print(35 * 4);
```

:::solution 
**Nhận dạng.** Dạng tiền vé và biên 0: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. I:n; hằng số 35 nghìn, không nhập lại nếu đề cố định.
2. P:35*n; O:tổng nghìn đồng. Với 0 được 0; với 4 được 140.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Hai expected0 và 140.
:::

:::
:::example Ví dụ 3 — Đổi phút thành giờ và phút {level=2 dang=D3}
Nhập tổng phút nguyên không âm; kiểm 137.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int t = 137;
System.out.print(t / 60 + " " + t % 60);
```

:::solution 
**Nhận dạng.** Dạng đổi phút thành giờ và phút: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. I:t=137 phút; O:giờ và phút dư.
2. Giờ=137 div60=2; phút dư=137 mod60=17.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 2 giờ 17 phút.
:::

:::
:::example Ví dụ 4 — Trung bình phải giữ phần lẻ {level=2 dang=D4}
Ba điểm 6,7,9; output2 chữ số thập phân.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.printf(Locale.ROOT, "%.2f", (6 + 7 + 9) / 3.0);
```

:::solution 
**Nhận dạng.** Dạng trung bình phải giữ phần lẻ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Tổng=22; số lượng=3.
2. Chia thực 22/3 rồi định dạng 2 chữ số, không chia nguyên.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 7,33.
:::

:::
:::example Ví dụ 5 — Báo input không hợp lệ {level=2 dang=D5}
Điểm chỉ từ 0 đến 10. Với -1, đặc tả in INVALID.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int score = -1;

System.out.print(score < 0 || score > 10 ? "INVALID" : "VALID");
```

:::solution 
**Nhận dạng.** Dạng báo input không hợp lệ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. -1 nằm ngoài miền, không tính xếp loại.
2. Kiểm miền trước; chọn nhánh INVALID.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** INVALID.
:::

:::
:::example Ví dụ 6 — Đặc tả làm tròn {level=2 dang=D6}
Một món 125 nghìn giảm 12%, hiển thị 1 chữ số.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.printf(Locale.ROOT, "%.1f", 125 * (1 - .12));
```

:::solution 
**Nhận dạng.** Dạng đặc tả làm tròn: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Tiền giảm=125×0,12=15.
2. Còn 110; output110.0 theo1 chữ số.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 110,0 nghìn.
:::

:::
:::example Ví dụ 7 — Thiếu dữ kiện cần ghi rõ {level=2 dang=D7}
Đề chỉ nói “tính học phí sau ưu đãi” nhưng thiếu mức ưu đãi.

:::solution 
**Nhận dạng.** Dạng thiếu dữ kiện cần ghi rõ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Liệt kê dữ liệu còn thiếu: học phí gốc, điều kiện và mức giảm, quy tắc cộng dồn.
2. Không tự đoán con số; viết IPO có tham số hoặc ghi quyết định chờ xác nhận.

**Kiểm tra.** Hai mức giảm khác nhau cho hai output khác nhau, nên không tồn tại đáp số duy nhất từ dữ kiện đã cho.

**Đáp số.** Chưa có expected duy nhất; cần bổ sung đặc tả.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Đưa công thức vào cột input. **Đúng:** Input là dữ liệu có trước; công thức thuộc processing.
- **Sai:** Bỏ đơn vị và cách làm tròn. **Đúng:** Ghi đơn vị từng đại lượng, định dạng output.
- **Sai:** Dùng actual làm expected. **Đúng:** Tính expected độc lập từ yêu cầu.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Đặc tả / thuật toán | Cần đạt gì / làm theo bước nào. |
| Precondition / validation | Giả thiết của thao tác / mã kiểm và xử lý vi phạm. |
| Biên / sai miền | Điểm tận cùng vẫn hợp lệ / nằm ngoài miền. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-2-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Bài toán | Quy tắc và điều kiện |
|---|---|
| Diện tích | dài×rộng cùng đơn vị, kích thước không âm theo đề |
| Trung bình | tổng/số lượng, số lượng>0, chọn phép chia thực |
| Chia thời gian | giờ=t div60; phút=t mod60, t≥0 |
| Test | input + expected + actual + lý do chọn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| input | đầu vào |
| output | đầu ra |
| constraint | ràng buộc |
| specification | đặc tả |
| precondition | tiền điều kiện |
| postcondition | hậu điều kiện |

## Tự kiểm tra

:::quiz Câu 1
Giá vé cố định theo đề có nhất thiết là input mỗi lần không?

:::answer Không
Đó có thể là hằng số trong đặc tả.
:::

:::
:::quiz Câu 2
n=0 có luôn là input sai không?

:::answer Không
Tùy miền: với số vé không âm thì 0 là biên hợp lệ.
:::

:::
:::quiz Câu 3
125 phút thành bao nhiêu giờ/phút?

:::answer 2 giờ 5 phút
125=2×60+5.
:::

:::
:::quiz Câu 4
Tại sao không chia trước khi kiểm mẫu số?

:::answer Có thể lỗi hoặc kết quả không có nghĩa
Validation phải đi trước thao tác có tiền điều kiện.
:::

:::
:::quiz Câu 5
Test chỉ chứa input đã đủ không?

:::answer Chưa
Cần expected và lý do để biết tiêu chí thành công.
:::

:::
:::quiz Câu 6
Trung bình 2,3 cần chia nguyên hay thực?

:::answer Chia thực, kết quả 2,5
Chia nguyên cho2; hậu điều kiện cần giữ phần lẻ.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
