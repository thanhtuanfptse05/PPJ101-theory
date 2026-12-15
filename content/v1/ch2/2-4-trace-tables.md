---
id: v1-2-4
section: "2.4"
vol: 1
chapter: 2
title: Trace Tables
titleVi: Bảng vết và trạng thái
sessions: [8]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-2-3]
next: [v1-2-5]
---

# 2.4 Bảng vết và trạng thái (Trace Tables)

:::note Phạm vi và lưu ý
Trong chương này, mã giả và lập luận là nội dung chính. Đoạn Java đi kèm dùng đối chiếu kết quả sau khi học cú pháp ở chương 3–6; không cần thuộc Java để làm IPO hoặc bảng vết.
:::
:::summary Tóm tắt 1 phút
Bảng vết (trace table) ghi trạng thái tại những thời điểm đã quy ước. Mỗi dòng phải phản ánh đúng một lần thực hiện câu lệnh hoặc một lượt lặp. Vế phải được tính từ trạng thái cũ rồi biến bên trái mới đổi. Vết cụ thể giúp kiểm thuật toán và tìm lỗi, nhưng không tự chứng minh mọi input.
:::
:::goals Học xong làm được
- Ghi bảng vết có nhãn bước, biến và output.
- Theo dõi gán, nhánh, lặp và thứ tự đánh giá đơn giản.
- Dùng vết để chỉ ra bước đầu tiên khác đặc tả.
:::
:::recall Dùng lại kiến thức
Mã giả và luồng ở [[v1-2-3]].
:::
:::intuition Bức tranh lớn
Bảng vết giống ảnh chụp sau mỗi nước cờ. Ghi đúng thời điểm giúp bạn thấy biến nào đã đổi và biến nào vẫn giữ giá trị cũ; trộn ảnh trước và sau một lệnh sẽ dẫn đến dự đoán sai.
:::
:::figure v1-2-4-h1
Chỉ x đổi; y không bị tính lại từ quan hệ nào khác.
:::

## 1. Trạng thái và thời điểm ghi

:::definition Trạng thái và thời điểm ghi
Trạng thái (state) là ánh xạ từ các biến đang tồn tại sang giá trị của chúng, cùng vị trí thực hiện và các hiệu ứng cần theo dõi. Bảng vết thường có cột bước, điều kiện, biến và output. Quy ước của bài: ghi sau câu lệnh; với điều kiện, ghi giá trị Boolean lúc kiểm. Chưa được gán ghi “chưa khởi tạo”, không tự cho là 0.
:::
:::figure v1-2-4-h2
Không ghi kết quả vế trái trước khi đánh giá xong vế phải.
:::

## 2. Quy tắc cập nhật biến

:::definition Quy tắc cập nhật biến
Với x←E, tính E bằng trạng thái trước lệnh rồi thay giá trị x. Các biến khác không đổi nếu E không có hiệu ứng phụ. Ví dụ x=3; x=x+2 tạo 5 chứ không giải phương trình x=x+2. Gán liên tiếp tạo phụ thuộc: khi thực hiện b=a sau a=b, a cũ đã mất nếu không lưu.
:::

## 3. Vết nhánh, lặp và output

:::definition Vết nhánh, lặp và output
Nhánh chỉ thực hiện phần được chọn. Vòng WHILE phải có dòng kiểm cuối trả false; thiếu nó dễ đếm thừa một lượt. Output là lịch sử những lần in, không tự đổi khi biến sau đó thay đổi. Nếu một lệnh ném ngoại lệ, không ghi các lệnh sau như đã chạy bình thường.
:::

## 4. Vết là bằng chứng và giới hạn

:::definition Vết là bằng chứng và giới hạn
Dùng ít nhất một ca thường, một biên và một ca gây lỗi dự kiến. Dự đoán trước khi chạy để compiler/runtime không thay mình suy nghĩ. Với thuật toán tổng quát, vết có thể gợi ra bất biến, nhưng số hữu hạn ca không thay một chứng minh trên mọi input.
:::

## Quy tắc và vì sao đúng

:::theorem Thay giá trị theo một bước gán
**Điều kiện.** Lệnh gán đơn x←E; E kết thúc bình thường, chỉ đọc biến và không có hiệu ứng phụ khác.

**Kết luận.** Trạng thái mới giữ mọi biến khác và cập nhập x bằng giá trịE ở trạng thái cũ.

**Nếu bỏ điều kiện.** Với i++ trongE, phép tính có hiệu ứng thay đổi i; phải theo dõi thêm cập nhật đó, không áp dụng giản lược “chỉx đổi”.
:::
:::proof Giải thích quy tắc
Phép gán đánh giá vế phải trước rồi ghi vế trái; trạng thái cũ cung cấp dữ liệu cho phép tính.
:::
:::figure v1-2-4-h3
Có 3 lượt thân nhưng 4 lần kiểm, nếu thân kết thúc bình thường.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi input và quy ước “sau lệnh” ở đầu bảng.
2. Tạo cột cho từng biến, điều kiện và output cần quan sát.
3. Mỗi bước chỉ thực hiện lệnh đang đến lượt.
4. Khi có vòng lặp, ghi điều kiện true/false kể cả lần cuối.
5. So expected và actual, khoanh bước đầu sai rồi giải thích nguyên nhân.
:::
:::figure v1-2-4-h4
Sửa ở nguồn gây sai, không chỉ thay output cuối cho giống ca mẫu.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Gán và cập nhật {level=2 dang=D1}
a←4;b←a+3;a←b-2.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 4;

int b = a + 3;

a = b - 2;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** Dạng gán và cập nhật: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Sau1:a4, b chưa có. Sau2:a4, b7.
2. Sau3:a5, b7 vìb không đổi.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** a=5, b=7.
:::

:::
:::example Ví dụ 2 — Sai khi đổi chỗ {level=2 dang=D2}
a=2, b=9; a=b; b=a.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 2,
    b = 9;

a = b;

b = a;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** Dạng sai khi đổi chỗ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Saua=b, cảa, b đều 9.
2. Lệnh b=a lấy 9 mới, không lấy 2 cũ.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 9,9; không đổi chỗ đúng.
:::

:::
:::example Ví dụ 3 — Swap có biến tạm {level=2 dang=D3}
Dùng temp để đổi 2 và 9.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 2,
    b = 9;

int temp = a;

a = b;

b = temp;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** Dạng swap có biến tạm: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. temp=2; a=9; b=2.
2. Vết có thêm cột temp để chứng minh giá trị cũ không mất.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** a9, b2.
:::

:::
:::example Ví dụ 4 — Vết nhánh ở biên {level=2 dang=D4}
x=5; nếu x>=5 thìy=1, ngược lại y=0.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 5;

int y = x >= 5 ? 1 : 0;

System.out.print(y);
```

:::solution 
**Nhận dạng.** Dạng vết nhánh ở biên: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. 5>=5 đúng, chọn nhánh đầu.
2. Không thực hiện nhánh else.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** y=1.
:::

:::
:::example Ví dụ 5 — Vết tổng lặp {level=2 dang=D5}
sum=0;i=1; lặp i<=3:sum+=i;i++.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int sum = 0,
    i = 1,
    checks = 0;

while (true) {
    checks++;
    if (!(i <= 3)) break;
    sum += i;
    i++;
}

System.out.print(sum + " " + checks);
```

| Sau bước | i | sum |
|---|---:|---:|
| Khởi tạo |1|0|
| Lượt 1 |2|1|
| Lượt 2 |3|3|
| Lượt 3 |4|6|
| Kiểm cuối |4|6|

:::solution 
**Nhận dạng.** Dạng vết tổng lặp: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Sau lượt 1:(i2, sum1); lượt 2:(i3, sum3); lượt 3:(i4, sum6).
2. Kiểm 4<=3 false rồi in6.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** sum6;3 lượt,4 lần kiểm.
:::

:::
:::example Ví dụ 6 — Output không đổi theo biến {level=2 dang=D6}
x=3;in x; x=8; in x.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 3;

System.out.println(x);

x = 8;

System.out.print(x);
```

:::solution 
**Nhận dạng.** Dạng output không đổi theo biến: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Lần in đầu ghi ký tự 3 tại thời điểm đó.
2. Sau gán 8, lần in mới ghi8; không sửa ký tự 3 đãin.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Hai dòng 3 và 8.
:::

:::
:::example Ví dụ 7 — Hiệu ứng hậu tố {level=3 dang=D7}
i=2;x=i++; sau đó inx, i.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 2;

int x = i++;

System.out.print(x + " " + i);
```

:::solution 
**Nhận dạng.** Dạng hiệu ứng hậu tố: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. i++ trả giá trị cũ 2 cho phép gánx.
2. Hiệu ứng cập nhập i thành 3.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** x2, i3.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Biến chưa gán mặc định 0. **Đúng:** Biến cục bộ cần gán trước khi đọc trongJava.
- **Sai:** Một hàng ghi lẫn trước/sau. **Đúng:** Ghi rõ thời điểm và giữ nhất quán.
- **Sai:** Chỉ ghi những lần điều kiện true. **Đúng:** Ghi cả lần false để xác nhận thoát.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Biến / output | Giá trị hiện tại / lịch sử đãin. |
| Số lượt / số lần kiểm | Có thể khác 1 với while hoàn tất bình thường. |
| Vết / chứng minh | Một đầu vào cụ thể / lập luận toàn miền. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-2-5]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Cách vết |
|---|---|
| x←E | Tính E cũ rồi cập nhập x |
| IF | GhiBoolean, chỉ theo nhánh được chọn |
| WHILE | Ghi cả kiểm cuối false |
| OUTPUT | Nối kết quả in tại thời điểm lệnh |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| state | trạng thái |
| trace table | bảng vết |
| assignment | phép gán |
| dry run | chạy tay |
| side effect | hiệu ứng phụ |

## Tự kiểm tra

:::quiz Câu 1
a=3;a=a+4 thì a bằng?

:::answer 7
Vế phải đọc 3 trước khi ghi7.
:::

:::
:::quiz Câu 2
a=3;b=a;a=9 thì b?

:::answer 3
Gán int sao chép giá trị, không tạo công thức liên hệ.
:::

:::
:::quiz Câu 3
while kiểm trước với 3 lượt bình thường có thường kiểm mấy lần?

:::answer 4
Ba lần true, một lần false; không áp dụng khi break/exception thoát sớm.
:::

:::
:::quiz Câu 4
Có thể sửa output đã in bằng cách đổi biến không?

:::answer Không
Output lưu hiệu ứng ở thời điểm in.
:::

:::
:::quiz Câu 5
i=4;x=++i cho gì?

:::answer x5, i5
Tiền tố tăng trước rồi trả giá trị mới.
:::

:::
:::quiz Câu 6
Một bảng vết đúng có chứng minh hết mọi input?

:::answer Không
Nó chỉ kiểm một lần thực thi; dùng thêm bất biến và lập luận miền.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
