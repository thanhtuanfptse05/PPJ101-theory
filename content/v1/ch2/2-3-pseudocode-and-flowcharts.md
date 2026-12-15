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

## Thử ngay · Đếm ngược trước khi chụp ảnh

Máy ảnh đếm ngược rồi mới chụp. Đọc `while` thành “chừng nào còn”. Bạn đoán nó có in số 0 trước chữ Chup không?

```java
public class Main {

    public static void main(String[] args) {
        int seconds = 3;
        while (seconds > 0) {
            System.out.println(seconds);
            seconds = seconds - 1;
        }
        System.out.println("Chup!");
    }
}
```

```text
3
2
1
Chup!
```

- Ban đầu còn 3 giây. Vì 3 lớn hơn 0, máy in 3 rồi bớt một giây.
- Máy quay lại điều kiện trong ngoặc. Còn 2 rồi 1, máy vẫn in và bớt đi một.
- Đến 0, câu hỏi “còn lớn hơn 0 không?” có đáp án sai. Máy đi thẳng tới lệnh in `Chup!`. Đoạn code mô tả thứ tự, chưa có lệnh chờ thời gian thật.

**Thử sửa.** Đổi `int seconds = 3;` thành `int seconds = 0;`. Bạn đoán màn hình sẽ in gì?

```text
Chup!
```

Ngay lần hỏi đầu đã hết giờ. Vẽ một đường đi thẳng từ câu hỏi đến lệnh chụp, bạn sẽ thấy vì sao cả hai lệnh trong vòng lặp bị bỏ qua.

:::summary Tóm tắt 1 phút
Có thể lên kế hoạch cho chương trình bằng lời hoặc hình vẽ. Cả hai cách phải chỉ rõ thứ tự công việc, chỗ chọn đường và khi nào quay lại. Viết Java sau khi đã thử đi theo kế hoạch bằng tay.
:::
:::goals Học xong làm được
- Viết cách làm bằng các câu lệnh ngắn.
- Vẽ đúng chỗ rẽ nhánh và quay lại trong lưu đồ.
- Tìm nguyên nhân vòng lặp chạy mãi.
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

## 1. Viết cách làm trước khi viết Java

:::definition Viết cách làm trước khi viết Java
Một **thuật toán** (algorithm) cho biết từng bước cụ thể để đi từ dữ liệu đã cho tới kết quả và dừng. Bạn có thể ghi nó dưới dạng **mã giả** (pseudocode). Đọc mũi tên trái là “lưu vào”.

```text
giây ← 3
TRONG KHI giây > 0
    IN giây
    giây ← giây - 1
IN "Chụp!"
```

Bạn thử che code Java rồi dùng bản này để tự viết lại hai dòng ở trong vòng lặp.
:::
:::figure v1-2-3-h2
Mũi tên quay lại là ý quan trọng: kiểm điều kiện ở mỗi lượt, kể cả sau lượt cuối.
:::

## 2. Đi tiếp, chọn đường hay lặp lại?

:::definition Đi tiếp, chọn đường hay lặp lại?
Đi từ dòng này xuống dòng sau là **tuần tự** (sequence). Chọn một trong hai việc theo câu hỏi đúng hoặc sai là **rẽ nhánh** (selection), thường gặp với `if` và `else`. Quay lại làm tiếp khi điều kiện còn đúng là **lặp** (iteration), như `while`.

Câu in “Chụp!” nằm ngoài phần thụt vào, vì vậy chỉ xuất hiện sau khi đếm xong.
:::

## 3. Đọc hình từ đâu?

:::definition Đọc hình từ đâu?
Trong **lưu đồ** (flowchart), bắt đầu và kết thúc thường nằm trong hình bầu dục. Hình bình hành là chỗ nhập hoặc in. Hình chữ nhật là một việc cần làm. Hình thoi là câu hỏi.

Đi theo chiều mũi tên. Ghi rõ đường Đúng và đường Sai ra khỏi hình thoi. Sau khi trừ một giây, mũi tên phải quay lại câu hỏi, nếu quay thẳng về lệnh in thì bạn đã bỏ mất lần kiểm tra.
:::

## 4. Làm sao biết hai cách mô tả giống nhau?

:::definition Làm sao biết hai cách mô tả giống nhau?
Cho cả hai cùng điểm bắt đầu. So từng lần kiểm tra, từng lần thay đổi số giây, chữ được in và thời điểm dừng. Nếu tìm được một lần khác nhau, hai cách đã khác.

Để gọi hai cách là tương đương (equivalent) về kết quả, chúng cần cho cùng kết quả quan sát được và cùng hành vi dừng với mọi dữ liệu trong phạm vi yêu cầu. Vài lần thử đúng chỉ giúp tăng độ tin cậy.
:::

## Quy tắc và vì sao đúng

:::theorem Vì sao đếm ngược sẽ dừng?
**Điều kiện.** Mỗi lần quay lại, có một số nguyên không âm V nhỏ đi ít nhất 1. Mỗi lượt đều chạy xong, phép tính không tràn và số này không thể tiếp tục giảm dưới 0 khi vẫn lặp.

**Kết luận.** Vòng lặp sẽ dừng. Trong ví dụ máy ảnh, V chính là số giây còn lại.

**Nếu bỏ điều kiện.** Trong toán học, một số thực dương cứ chia đôi mãi sẽ nhỏ dần nhưng không bao giờ chạm 0. Chỉ nói “số giảm” là chưa đủ.
:::
:::proof Giải thích quy tắc
Nếu lúc đầu còn k đơn vị thì chỉ có thể bớt từng đơn vị tối đa k lần trước khi hết. Việc đếm có in đúng hay không vẫn cần kiểm tra riêng.
:::
:::figure v1-2-3-h3
Đọc hai cạnh Đúng/Sai ra khỏi hình thoi; không có đường nào dùng điểm sai để tính tiếp.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết điều đã cho và điều cần làm.
2. Mô tả mỗi bước bằng một động từ.
3. Đánh dấu câu hỏi và việc cần lặp.
4. Vẽ mũi tên và ghi rõ nhánh đúng, sai.
5. Thử đi theo cả hai bản với số dương và với 0.
:::
:::figure v1-2-3-h4
Vết là cầu nối để tìm khác biệt trước khi chuyển sang Java.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Tuần tự đổi nhiệt độ {level=2 dang=D1}
Đổi 20°C sang°F bằng F=9C/5+32.

```java
System.out.print(9.0 * 20 / 5 + 32);
```

:::solution
**Nhận dạng.** Dùng công thức theo đúng thứ tự.

**Giải.**

1. Thay 20 vào vị trí nhiệt độ C. Nhân với 9 rồi chia cho 5 được 36.
2. Cộng 32 để đổi sang thang F.

**Kiểm tra.** Lấy 68 trừ 32, nhân 5 và chia 9 sẽ được 20.

**Đáp số.** `68.0`, tức 68°F.
:::

:::
:::example Ví dụ 2 — Lựa chọn trị tuyệt đối {level=2 dang=D2}
Với x=-6, mô tả IF x<0 thì y←-x, ELSE y←x.

```java
int x = -6;

int y;

if (x < 0) y = -x;
else y = x;

System.out.print(y);
```

:::solution
**Nhận dạng.** Chỉ đi theo một đường của câu hỏi.

**Giải.**

1. −6 nhỏ hơn 0 nên chọn lệnh đổi dấu.
2. Lấy số đối của −6 được 6. Bỏ qua phần `else`.

**Kiểm tra.** Khoảng cách từ −6 tới 0 là 6.

**Đáp số.** y=6.
:::

:::
:::example Ví dụ 3 — Lặp đếm xuống {level=2 dang=D3}
Bắt đầu ở 3. Khi số còn dương, in nó rồi giảm một. Máy in các số nào?

```java
int n = 3;

while (n > 0) {
    System.out.println(n);
    n = n - 1;
}
```

:::solution
**Nhận dạng.** Đọc vị trí lệnh in so với lệnh trừ.

**Giải.**

1. In 3 rồi trừ còn 2, in 2 rồi trừ còn 1.
2. In 1 rồi trừ còn 0. Lần hỏi tiếp theo sai.

**Kiểm tra.** Nếu in sau khi trừ thì số đầu đã là 2.

**Đáp số.** Ba dòng 3, 2, 1.
:::

:::
:::example Ví dụ 4 — Tổng theo số lượt {level=2 dang=D4}
Tính tổng 1..4 bằng biến i và sum.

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
**Nhận dạng.** `i` cho biết số sắp cộng, `sum` giữ tổng đã có.

**Giải.**

1. Lúc đầu tổng bằng 0. Cộng 1 rồi 2 được 3.
2. Cộng thêm 3 rồi 4 được 10. Khi `i` lên 5 thì dừng.

**Kiểm tra.** Ghép 1 với 4 và 2 với 3 để có hai nhóm cùng bằng 5.

**Đáp số.** 10.
:::

:::
:::example Ví dụ 5 — Sentinel không là dữ liệu {level=2 dang=D5}
Dãy 5,2,-1; -1 là dấu kết thúc, tính tổng phần trước.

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
**Nhận dạng.** Số −1 chỉ là tín hiệu dừng (sentinel).

**Giải.**

1. Đọc lần lượt 5 và 2, cộng dồn thành 7.
2. Khi đọc −1, lệnh `break` đưa máy ra ngoài vòng trước khi cộng.

**Kiểm tra.** Nếu tổng còn 6, bạn đã cộng nhầm dấu kết thúc.

**Đáp số.** 7.
:::

:::
:::example Ví dụ 6 — Nhánh báo sai miền {level=2 dang=D6}
Kiểm điểm 11 với lưu đồ ở trên.

```java
int x = 11;

System.out.print(x >= 0 && x <= 10 ? "VALID" : "INVALID");
```

:::solution
**Nhận dạng.** Điểm phải vượt qua cả hai lần kiểm tra.

**Giải.**

1. 11 lớn hơn hoặc bằng 0 nên qua lần đầu.
2. 11 vượt 10 nên điều kiện chung sai. Máy chọn chữ sau dấu hai chấm.

**Kiểm tra.** Kiểm lại cận trên của đề là 10.

**Đáp số.** `INVALID`
:::

:::
:::example Ví dụ 7 — Tìm thiếu bước cập nhật {level=3 dang=D7}
Nếu bắt đầu ở 2 và cứ in khi số còn dương mà quên giảm số, máy có dừng không? So với bản đã sửa bên dưới.

```java
int n = 2;

while (n > 0) {
    System.out.println(n);
    n--;
}
```

:::solution
**Nhận dạng.** So phần mô tả với bản Java đã sửa.

**Giải.**

1. Bản đầu in 2 rồi quay lại với đúng số 2 như cũ. Nó không có cách tự dừng.
2. Trong Java, `n--` bớt một sau mỗi lần in. Số còn lại lần lượt là 1 rồi 0.

**Kiểm tra.** Đến 0 thì câu hỏi sai, chương trình thoát vòng.

**Đáp số.** Bản đầu không dừng. Bản sửa in 2 rồi 1.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Mã giả phải biên dịch bằng javac. **Đúng:** Mã giả độc lập ngôn ngữ, Java chỉ là một cách cài.
- **Sai:** Hình thoi không gắn nhãn cạnh. **Đúng:** Mỗi cạnh ra phải xác định điều kiện chọn.
- **Sai:** Cứ in kết quả thì vòng lặp tự dừng. **Đúng:** Lệnh in không tự thay đổi điều kiện lặp.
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
`x ← x + 1` có phải một đẳng thức toán học không?

:::answer Không
Ta lấy số cũ cộng 1 rồi ghi đè lên ô cũ.
:::

:::
:::quiz Câu 2
Hình thoi trong lưu đồ biểu diễn gì?

:::answer Điều kiện
Mỗi lối ra ứng với một câu trả lời.
:::

:::
:::quiz Câu 3
Tổng từ 1 đến 3 bằng bao nhiêu?

:::answer 6
Tổng đi từ 0 sang 1, 3 rồi 6.
:::

:::
:::quiz Câu 4
Một vòng `while` có thể không chạy lần nào không?

:::answer Có
Có thể điều kiện đã sai ngay khi bắt đầu.
:::

:::
:::quiz Câu 5
Một số thực dương giảm dần có chắc sẽ chạm 0 không?

:::answer Không
Nếu cứ chia đôi một số dương, các giá trị sau vẫn dương trong toán học.
:::

:::
:::quiz Câu 6
Khi vẽ lại mã giả thành lưu đồ, bạn kiểm tra những gì?

:::answer Điều kiện, cách đổi biến, kết quả và lúc dừng
Đi theo mũi tên và so với các bước đã viết.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
