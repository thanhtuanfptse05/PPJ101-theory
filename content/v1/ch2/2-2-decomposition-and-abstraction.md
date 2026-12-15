---
id: v1-2-2
section: "2.2"
vol: 1
chapter: 2
title: Decomposition and Abstraction
titleVi: Phân rã và trừu tượng hóa
sessions: [6]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-2-1]
next: [v1-2-3]
---

# 2.2 Phân rã và trừu tượng hóa (Decomposition and Abstraction)

:::note Phạm vi và lưu ý
Trong chương này, mã giả và lập luận là nội dung chính. Đoạn Java đi kèm dùng đối chiếu kết quả sau khi học cú pháp ở chương 3–6; không cần thuộc Java để làm IPO hoặc bảng vết.
:::
:::summary Tóm tắt 1 phút
Phân rã (decomposition) chia một nhiệm vụ thành các phần có trách nhiệm rõ. Trừu tượng hóa (abstraction) giữ thông tin cần cho nhiệm vụ và che chi tiết chưa cần. Tinh chỉnh từng bước đi từ thao tác cấp cao đến bước máy thực hiện được. Các phần chỉ ghép đúng nếu đầu ra phần trước đáp ứng điều kiện phần sau.
:::
:::goals Học xong làm được
- Vẽ cây phân rã ít nhất hai mức cho bài toán nhỏ.
- Viết hợp đồng cho bước con và kiểm giao tiếp giữa các bước.
- Chọn biểu diễn dữ liệu phù hợp, tránh chi tiết gây nhiễu.
:::
:::recall Dùng lại kiến thức
IPO và hợp đồng ở [[v1-2-1]].
:::
:::intuition Bức tranh lớn
Đặt món ăn có thể tách thành nhận yêu cầu, tính tiền và xuất hóa đơn. Mỗi phần giải quyết một câu hỏi. Người tính tiền không cần biết bàn phím nhập ra sao, nhưng cần biết số lượng đã hợp lệ và đơn giá cùng đơn vị.
:::
:::figure v1-2-2-h1
Đọc từ nhiệm vụ chung đến chi tiết, không nhầm cây thiết kế với thứ tự mọi nhánh chạy.
:::

## 1. Phân rã theo trách nhiệm

:::definition Phân rã theo trách nhiệm
Một bài toán được phân rã khi mô tả những nhiệm vụ con và quan hệ phụ thuộc. Một nhiệm vụ tốt có mục đích ngắn gọn, input/output rõ và có thể kiểm riêng. Không chia chỉ vì đoạn mã dài; chia theo ý nghĩa như đọc/kiểm dữ liệu, tính kết quả, trình bày kết quả.
:::
:::figure v1-2-2-h2
Người gọi cần hiểu hợp đồng, không phải mọi biến trung gian.
:::

## 2. Trừu tượng dữ liệu và thao tác

:::definition Trừu tượng dữ liệu và thao tác
Trừu tượng hóa bỏ chi tiết không ảnh hưởng câu hỏi hiện tại. Tính tiền vé cần số vé và giá, không cần màu áo người mua. Một thao tác như “tính tổng” được dùng qua hợp đồng, sau đó mới chọn cách cài bằng vòng lặp hoặc công thức. Đọc thành lời: hiểu phần việc từ giao diện trước khi đi vào bên trong.
:::

## 3. Tinh chỉnh từng bước

:::definition Tinh chỉnh từng bước
Stepwise refinement bắt đầu bằng yêu cầu cấp cao; thay từng thao tác trừu tượng bằng các bước nhỏ hơn cho đến khi đủ chính xác để thực hiện. Có thể dùng tuần tự, lựa chọn hoặc lặp. Phải giữ lại ý nghĩa yêu cầu qua mỗi mức, không thêm quy tắc nghiệp vụ mới chỉ vì dễ viết mã.
:::

## 4. Ghép hợp đồng và trạng thái trung gian

:::definition Ghép hợp đồng và trạng thái trung gian
Nếu bước A bảo đảm điều R và bước B cần R trước khi chạy, hai bước có thể nối theo trạng thái trung gian đó. Cần kiểm đơn vị, kiểu, miền và việc có đổi dữ liệu đầu vào hay không. Một phần đúng riêng lẻ vẫn có thể ghép sai: hàm trả centimet đưa vào phần đòi mét.
:::

## Quy tắc và vì sao đúng

:::theorem Quy tắc ghép tuần tự
**Điều kiện.** A bắt đầu ởP, kết thúc bình thường vớiR; B bắt đầu ởR, kết thúc vớiQ; không có hiệu ứng ngoài hợp đồng phá giả thiết.

**Kết luận.** Thực hiện A rồiB biến trạng thái thỏa P thành trạng thái thỏa Q. Muốn đúng toàn phần còn cần từng bước dừng.

**Nếu bỏ điều kiện.** A trả số centimet nhưng B xem đó là mét: điều R không khớp, cả hai phép tính cục bộ có thể đúng mà toàn bộ sai.
:::
:::proof Giải thích quy tắc
SauA ta có đúng giả thiết R cần để áp dụng cam kết củaB; do đó sauB cóQ. NếuA không tạoR thì không được viện dẫn cam kết củaB.
:::
:::figure v1-2-2-h3
Bước chuyển đổi tạo điều kiện trung gian đúng cho phần tính sau.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết một câu mục tiêu cuối và IPO.
2. Tách thành 3–5 thao tác có trách nhiệm.
3. Ghi input/output và điều kiện cho từng thao tác.
4. Tinh chỉnh các thao tác còn mơ hồ; giữ ý nghĩa và đơn vị.
5. Chạy một ví dụ xuyên mọi bước, sau đó test từng phần và toàn bộ.
:::
:::figure v1-2-2-h4
Tích hợp có thể lộ lỗi dù test từng phần đã đạt.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Hóa đơn có giảm giá {level=2 dang=D1}
Mua3 món 40 nghìn, giảm 10%, không thuế.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
double subtotal = 3 * 40;

double discount = subtotal * .1;

System.out.print(subtotal - discount);
```

:::solution 
**Nhận dạng.** Dạng hóa đơn có giảm giá: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Thành tiền=3×40=120.
2. Giảm=120×0,10=12; phải trả 108.
3. Tách nhanDuLieu→tinhTien→inKetQua; không trộn việc in trong công thức.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 108 nghìn.
:::

:::
:::example Ví dụ 2 — Đổi đơn vị trước tính {level=2 dang=D2}
Tính diện tích tấm dài 150 cm, rộng 2 m.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
double meters = 150 / 100.0;

System.out.print(meters * 2);
```

:::solution 
**Nhận dạng.** Dạng đổi đơn vị trước tính: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Bước A đổi 150 cm thành 1,5 m.
2. Bước B nhân 1,5×2, outputm².

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 3 m².
:::

:::
:::example Ví dụ 3 — Tách thời gian {level=2 dang=D3}
Đổi 3671 giây thành giờ, phút, giây.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int t = 3671;
int h = t / 3600;
int rest = t % 3600;
System.out.print(h + ":" + rest / 60 + ":" + rest % 60);
```

:::solution 
**Nhận dạng.** Dạng tách thời gian: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Giờ=3671 div3600=1, dư 71.
2. Phút=71 div60=1; giây=71 mod60=11.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 1:1:11.
:::

:::
:::example Ví dụ 4 — Giữ input cũ khi đổi chỗ {level=2 dang=D4}
Đổi a=4, b=9 nhưng không làm mất giá trị.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 4,
    b = 9;

int temp = a;

a = b;

b = temp;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** Dạng giữ input cũ khi đổi chỗ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Lưu temp=a=4.
2. Gán a=b=9 rồi b=temp=4.
3. Mỗi bước tạo dữ kiện cho bước tiếp theo.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** a=9, b=4.
:::

:::
:::example Ví dụ 5 — Trừu tượng vừa đủ {level=2 dang=D5}
Tính trung bình điểm 8,6; danh sách còn tên và màu áo.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print((8 + 6) / 2.0);
```

:::solution 
**Nhận dạng.** Dạng trừu tượng vừa đủ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Chọn hai điểm và số lượng làm dữ liệu liên quan.
2. Bỏ màu áo khỏi mô hình tính trung bình; tên chỉ cần nếu đề yêu cầu hiển thị.
3. Tổng 14, chia2.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Trung bình 7; mô hình không cần màu áo.
:::

:::
:::example Ví dụ 6 — Hai implementation cùng hợp đồng {level=3 dang=D6}
Tổng 1..5 bằng cộng trực tiếp và công thức.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int sum = 0;
for (int i = 1; i <= 5; i++) sum += i;
System.out.println(sum);
System.out.print(5 * 6 / 2);
```

:::solution 
**Nhận dạng.** Dạng hai implementation cùng hợp đồng: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Cộng 1+2+3+4+5=15.
2. Công thức 5×6/2=15.
3. Hợp đồng giống nhau ở miền n nguyên không âm, chọn kiểu tránh tràn.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Cùng 15 ở ca kiểm 5.
:::

:::
:::example Ví dụ 7 — Chẩn đoán giao tiếp sai {level=2 dang=D7}
Bước A trả phần trăm 10 nhưng B nhân trực tiếp như tỉ lệ.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(200 * 10);

System.out.print(200 * (10 / 100.0));
```

:::solution 
**Nhận dạng.** Dạng chẩn đoán giao tiếp sai: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. 10% phải biểu diễn 10/100=0,10 khi nhân tiền.
2. Với 200, phần giảm đúng 20, không 2000.
3. Đổi hợp đồng thành percent0..100 hoặc ratio0..1, đặt tên rõ.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Giảm 20; thống nhất hợp đồng.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Tách mỗi dòng thành một nhiệm vụ. **Đúng:** Tách theo trách nhiệm có input/output rõ.
- **Sai:** Hai phần chạy đúng riêng nên ghép chắc đúng. **Đúng:** Kiểm kiểu, đơn vị và trạng thái giao tiếp.
- **Sai:** Trừu tượng là bỏ mọi chi tiết. **Đúng:** Giữ những chi tiết ảnh hưởng hậu điều kiện.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Phân rã / trừu tượng | Chia phần / chọn mức nhìn. |
| Thiết kế / thực thi | Tinh chỉnh mô tả / chạy lệnh trên input. |
| Hợp đồng / implementation | Cam kết quan sát được / cách thực hiện cam kết. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-2-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Quy tắc | Điều kiện |
|---|---|
| A;B | Hậu điều kiện A đáp ứng tiền điều kiện B |
| Tỉ lệ | ratio=percent/100 |
| Đổi cm→m | meters=centimeters/100, dùng phép chia thực |
| Đổi chỗ | temp=a; a=b; b=temp |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| decomposition | phân rã |
| abstraction | trừu tượng hóa |
| stepwise refinement | tinh chỉnh từng bước |
| interface | giao diện/hợp đồng dùng |
| implementation | cách cài đặt |

## Tự kiểm tra

:::quiz Câu 1
Phân rã theo số dòng có luôn tốt không?

:::answer Không
Một nhiệm vụ cần ý nghĩa và trách nhiệm.
:::

:::
:::quiz Câu 2
Đầu ra A có cần phù hợp đầu vào B không?

:::answer Có
Đó là điều kiện ghép hợp đồng.
:::

:::
:::quiz Câu 3
250 cm đổi ra m là bao nhiêu?

:::answer 2,5 m
Chia100 bằng phép chia thực.
:::

:::
:::quiz Câu 4
Trừu tượng có thể bỏ đơn vị không?

:::answer Không nếu đơn vị ảnh hưởng kết quả
Đơn vị là thông tin cần để ghép đúng.
:::

:::
:::quiz Câu 5
Lưu temp trong swap để làm gì?

:::answer Giữ giá trị a cũ
Nếu ghi a=b trước sẽ mất giá trị a cũ để đưa vào b.
:::

:::
:::quiz Câu 6
Giảm 15% của 80 là bao nhiêu?

:::answer 12
80×15/100=12.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
- [Javanotes4.1 Black Boxes](https://math.hws.edu/javanotes/c4/s1.html) — Đã mở phần giao diện/cài đặt và abstraction.
