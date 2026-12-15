---
id: v1-2-3
section: "2.3"
vol: 1
chapter: 2
title: Pseudocode and Flowcharts
titleVi: Mã giả và lưu đồ
sessions: [7]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-2-2]
next: [v1-2-4]
---

# 2.3 Mã giả và lưu đồ (Pseudocode and Flowcharts)

:::note Phạm vi và lưu ý
Trong chương này, mã giả và lập luận là nội dung chính. Đoạn Java đi kèm dùng đối chiếu kết quả sau khi học cú pháp ở chương 3–6; không cần thuộc Java để làm IPO hoặc bảng vết.
:::
:::summary Tóm tắt 1 phút
Mã giả diễn đạt thuật toán bằng lời và ký hiệu gần ngôn ngữ lập trình nhưng không bị khóa vào cú pháp Java. Lưu đồ dùng các nút và mũi tên để thể hiện cùng luồng điều khiển. Cả hai cần rõ khởi tạo, điều kiện, cập nhật, đầu ra và điểm dừng. Chuyển biểu diễn phải giữ nguyên hành vi trên mọi input thuộc miền.
:::
:::goals Học xong làm được
- Viết mã giả rõ cho tuần tự, nhánh và lặp.
- Dùng đúng ký hiệu lưu đồ và gắn nhãn nhánh điều kiện.
- Chuyển giữa mã giả/lưu đồ và kiểm bằng vết.
:::
:::recall Dùng lại kiến thức
IPO ở [[v1-2-1]], phân rã ở [[v1-2-2]].
:::
:::intuition Bức tranh lớn
Một bản chỉ đường bằng chữ và một sơ đồ đường đi có thể nói cùng một lộ trình. Sơ đồ đẹp nhưng không có hướng đi hoặc điều kiện rẽ vẫn khiến người làm lạc. Thuật toán cũng cần một đường thực hiện rõ ràng từ đầu đến cuối.
:::
:::figure v1-2-3-h1
Ba trường hợp là các lựa chọn thiết kế, không phải ba bước bắt buộc của mọi thuật toán.
:::

## 1. Thuật toán và mã giả

:::definition Thuật toán và mã giả
Thuật toán (algorithm) là chuỗi bước xác định đủ rõ để thực hiện nhiệm vụ và kết thúc sau hữu hạn bước với input thuộc miền đã nêu. Mã giả (pseudocode) mô tả các bước bằng READ, SET, IF, WHILE, OUTPUT hoặc tiếng Việt thống nhất. Ký hiệu gán ← nghĩa lấy giá trị vế phải rồi cập nhật biến trái; nó không phải mệnh đề bằng nhau trong toán.
:::
:::figure v1-2-3-h2
Mũi tên quay lại là ý quan trọng: kiểm điều kiện ở mỗi lượt, kể cả sau lượt cuối.
:::

## 2. Ba cấu trúc điều khiển

:::definition Ba cấu trúc điều khiển
Tuần tự thực hiện bước này rồi bước sau. Lựa chọn thực hiện nhánh theo điều kiện Boolean. Lặp thực hiện thân nhiều lần trong khi hoặc cho đến khi điều kiện phù hợp. Với lặp cần giá trị khởi đầu, phép kiểm, bước tiến và luận cứ dừng; thiếu cập nhật có thể tạo vòng vô hạn.
:::

## 3. Ký hiệu và cạnh lưu đồ

:::definition Ký hiệu và cạnh lưu đồ
Dùng nút đầu/cuối dạng oval hoặc hình chữ nhật bo tròn, xử lý dạng chữ nhật, input/output dạng bình hành, điều kiện dạng hình thoi. Mũi tên chỉ hướng; hình thoi phải có cạnh nhãn Đúng/Sai hoặc tương đương. Các nhánh cần kết thúc hoặc nhập lại ở chỗ rõ. Sơ đồ khái niệm trong bài có thể dùng hộp để dễ đọc; hình lưu đồ chi tiết giữ hình thoi ở điều kiện.
:::

## 4. Tính tương đương và dừng

:::definition Tính tương đương và dừng
Hai biểu diễn tương đương về yêu cầu khi cùng input hợp lệ cho cùng output và hiệu ứng quan trọng, đồng thời cùng có hành vi dừng theo đặc tả. Test một vài ca là bằng chứng hữu ích nhưng không là chứng minh mọi input. Với vòng đếm hữu hạn, một đại lượng nguyên không âm giảm nghiêm ngặt mỗi lượt là cách lập luận dừng.
:::

## Quy tắc và vì sao đúng

:::theorem Đại lượng giảm để chứng minh dừng
**Điều kiện.** Mỗi lần tiếp tục lặp, có một đại lượng nguyên không âmV được định nghĩa và V giảm ít nhất 1 sau thân; các thao tác trong thân đều dừng.

**Kết luận.** Vòng lặp không thể tiếp tục vô hạn, vì không thể có dãy vô hạn số nguyên không âm giảm nghiêm ngặt.

**Nếu bỏ điều kiện.** ĐặtV là số thực dương và mỗi lần chia2 thìV luôn giảm nhưng có thể không đạt 0 trong mô hình toán; điều kiện nguyên là quan trọng.
:::
:::proof Giải thích quy tắc
Nếu ban đầuV=k thì sau hơnk lần giảm ít nhất 1 sẽ phải âm, mâu thuẫn điều kiện không âm khi tiếp tục. Đây là lập luận về tính dừng, còn tính đúng kết quả cần thêm bất biến.
:::
:::figure v1-2-3-h3
Đọc hai cạnh Đúng/Sai ra khỏi hình thoi; không có đường nào dùng điểm sai để tính tiếp.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chốt IPO và miền hợp lệ.
2. Viết bước ở cấp cao, tinh chỉnh cho đến khi không còn câu mơ hồ.
3. Chọn tuần tự, IF hayWHILE cho từng phần.
4. Vẽ nút tương ứng, gắn hướng và nhãn mọi nhánh.
5. Chạy vết thường/biên/sai ở cả mã giả và lưu đồ; kiểm luận cứ dừng.
:::
:::figure v1-2-3-h4
Vết là cầu nối để tìm khác biệt trước khi chuyển sang Java.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tuần tự đổi nhiệt độ {level=2 dang=D1}
Đổi 20°C sang°F bằng F=9C/5+32.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(9.0 * 20 / 5 + 32);
```

:::solution 
**Nhận dạng.** Dạng tuần tự đổi nhiệt độ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Mã giả:READ C; SET F←9*C/5+32; OUTPUT F.
2. Với 20,9*20/5=36; cộng 32=68.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 68°F.
:::

:::
:::example Ví dụ 2 — Lựa chọn trị tuyệt đối {level=2 dang=D2}
Với x=-6, mô tả IF x<0 thì y←-x, ELSE y←x.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = -6;

int y;

if (x < 0) y = -x;
else y = x;

System.out.print(y);
```

:::solution 
**Nhận dạng.** Dạng lựa chọn trị tuyệt đối: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Điều kiện -6<0 đúng.
2. Chọn -x=6, không thực hiện nhánh còn lại.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** y=6.
:::

:::
:::example Ví dụ 3 — Lặp đếm xuống {level=2 dang=D3}
Mã giả: n←3; WHILE n>0: OUTPUT n; n←n-1.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 3;

while (n > 0) {
    System.out.println(n);
    n = n - 1;
}
```

:::solution 
**Nhận dạng.** Dạng lặp đếm xuống: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Các lượt có n=3,2,1.
2. Sau giảm về 0, điều kiện sai; kết thúc. Đại lượng V=n giảm 1.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 3,2,1 rồi dừng.
:::

:::
:::example Ví dụ 4 — Tổng theo số lượt {level=2 dang=D4}
Tính tổng 1..4 bằng biến i và sum.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 1,
    sum = 0;

while (i <= 4) {
    sum += i;
    i++;
}

System.out.print(sum);
```

:::solution 
**Nhận dạng.** Dạng tổng theo số lượt: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Khởi tạo i=1, sum=0.
2. Cộng rồi tăng i; sum lần lượt 1,3,6,10; dừng khii=5.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 10.
:::

:::
:::example Ví dụ 5 — Sentinel không là dữ liệu {level=2 dang=D5}
Dãy 5,2,-1; -1 là dấu kết thúc, tính tổng phần trước.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 5, 2, -1 };

int sum = 0;

for (int x : a) {
    if (x == -1) break;
    sum += x;
}

System.out.print(sum);
```

:::solution 
**Nhận dạng.** Dạng sentinel không là dữ liệu: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Đọc 5, cộng; đọc 2, cộng.
2. Đọc-1 thì dừng trước bước cộng.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** 7; không cộng sentinel.
:::

:::
:::example Ví dụ 6 — Nhánh báo sai miền {level=2 dang=D6}
Kiểm điểm 11 với lưu đồ ở trên.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 11;

System.out.print(x >= 0 && x <= 10 ? "VALID" : "INVALID");
```

:::solution 
**Nhận dạng.** Dạng nhánh báo sai miền: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. 11>10 nên cạnh Sai.
2. InINVALID rồi đến Kết thúc, không đi vào Dùng điểm.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** INVALID.
:::

:::
:::example Ví dụ 7 — Tìm thiếu bước cập nhật {level=3 dang=D7}
Mã giả n←2; WHILE n>0: OUTPUT n có kết thúc không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 2;

while (n > 0) {
    System.out.println(n);
    n--;
}
```

:::solution 
**Nhận dạng.** Dạng tìm thiếu bước cập nhật: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Điều kiện luôn đúng vì n không đổi.
2. Sửa thêm n←n-1; output sau sửa là 2,1.
3. Không chạy bản vô hạn để tránh treo; lập luận bằng trạng thái bất biến n=2.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Bản cũ không dừng; bản sửa in2,1.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Mã giả phải biên dịch bằng javac. **Đúng:** Mã giả độc lập ngôn ngữ, Java chỉ là một cách cài.
- **Sai:** Hình thoi không gắn nhãn cạnh. **Đúng:** Mỗi cạnh ra phải xác định điều kiện chọn.
- **Sai:** Có OUTPUT là đủ để thuật toán dừng. **Đúng:** OUTPUT không tự thay đổi điều kiện lặp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Gán ← / so bằng | Thay trạng thái / trả lời mệnh đề đúng-sai. |
| Mã giả / lưu đồ | Văn bản cấu trúc / đồ thị luồng điều khiển. |
| Tính dừng / tính đúng kết quả | Kết thúc hữu hạn / thỏa hậu điều kiện khi kết thúc. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-2-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Mẫu | Nội dung phải ghi |
|---|---|
| Tuần tự | Thứ tự phụ thuộc dữ liệu |
| IF | Điều kiện, nhánh đúng/sai |
| WHILE | Khởi tạo, điều kiện, thân, cập nhật |
| Dừng | Đại lượng nguyên không âm giảm mỗi lượt |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| algorithm | thuật toán |
| pseudocode | mã giả |
| flowchart | lưu đồ |
| sequence | tuần tự |
| selection | lựa chọn |
| termination | tính dừng |
| variant | đại lượng giảm |

## Tự kiểm tra

:::quiz Câu 1
Gán x←x+1 có phải đẳng thức toán không?

:::answer Không
Nó tính giá trị cũ cộng 1 rồi cập nhật trạng thái.
:::

:::
:::quiz Câu 2
Hình thoi nên biểu diễn gì?

:::answer Điều kiện
Mỗi cạnh ra cần nhãn chọn, thường Đúng/Sai.
:::

:::
:::quiz Câu 3
Tổng 1..3 theo vòng lặp bằng bao nhiêu?

:::answer 6
sum=0→1→3→6.
:::

:::
:::quiz Câu 4
WHILE kiểm trước có thể chạy 0 lượt không?

:::answer Có
Khi điều kiện sai ngay lần đầu; không nhầm do-while.
:::

:::
:::quiz Câu 5
V thực dương giảm là đủ bảo đảm dừng không?

:::answer Chưa đủ
Dãy 1,1/2,1/4,… giảm nhưng không đạt 0 trong toán; điều kiện nguyên giúp lập luận hữu hạn.
:::

:::
:::quiz Câu 6
Đổi mã giả thành lưu đồ cần giữ điều gì?

:::answer Output, điều kiện, cập nhật và hành vi dừng
Sơ đồ đẹp nhưng đổi ý nghĩa không là biểu diễn đúng.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
