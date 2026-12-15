---
id: v1-6-4
section: "6.4"
vol: 1
chapter: 6
title: Recursion and Call Stack
titleVi: Đệ quy và ngăn xếp lời gọi
sessions: [29]
clo: [CLO3]
exams: [PT2, PE]
tag: core
prereq: [v1-6-3]
next: [v1-6-5]
---

# 6.4 Đệ quy và ngăn xếp lời gọi (Recursion and Call Stack)

## Thử ngay · Nhờ chính mình cộng phần còn lại

Bạn cần tính 1+2+3. Ta viết total(3) bằng “3 cộng tổng từ 1 tới 2”, rồi làm tương tự với phần còn lại. Chương trình có đi tới chỗ dừng không?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        System.out.println("Tong: " + total(n));
    }

    static int total(int n) {
        if (n == 0) {
            return 0;
        }
        return n + total(n - 1);
    }
}
```

```text
Tong: 6
```

1. total(3) chưa có tổng ngay, nó chờ total(2) để cộng thêm 3.
2. total(2) chờ total(1); total(1) chờ total(0). Mỗi lời gọi giữ số n riêng của mình.
3. total(0) gặp n==0 nên trả 0, không gọi tiếp.
4. Trả ngược: total(1)=1+0=1, total(2)=2+1=3, total(3)=3+3=6. Main nhận 6 rồi in.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu không còn số dương nào để cộng, total có gọi tiếp không?

```text
Tong: 0
```

Gọi với 0 thì gặp ngay dòng return 0. Không tạo lời gọi con nào. Một phương thức dùng chính nó cho phần nhỏ hơn gọi là đệ quy (recursion); chỗ trả ngay không gọi tiếp là trường hợp cơ sở (base case).

:::summary Tóm tắt 1 phút
Đệ quy là cách nhờ chính phương thức xử lý một phần việc nhỏ hơn. Bạn cần một trường hợp làm được ngay và một bước tiến rõ về trường hợp đó. Bài này cho bạn đi từng lời gọi xuống, rồi trả kết quả ngược lên, thay vì phải đoán cả chuỗi trong đầu.
:::

:::goals Học xong làm được
- Nhìn ra chỗ dừng và chỗ gọi phần nhỏ hơn.
- Vẽ riêng biến của từng lần gọi.
- Theo kết quả trả ngược và nhận biết nguy cơ gọi quá sâu hoặc không tiến tới chỗ dừng.
:::

:::recall Dùng lại kiến thức
Cách mỗi lời gọi có tham số riêng nằm ở [[v1-6-2]]. Cách giải thích một việc sẽ dừng đã có ở [[v1-5-1]].
:::

:::intuition Bức tranh lớn
Tính 4! cũng có thể nhờ tính 3!,3! nhờ 2!, cho tới 0! có sẵn đáp án 1. Các lời gọi phía ngoài chưa biến mất; chúng đang giữ số của mình và chờ để nhân. Bạn có thể đặt mỗi lần gọi lên một tờ giấy để không lẫn các n.
:::

:::figure v1-6-4-h1
Có đường trả ngay ở cơ sở; nếu chưa tới đó mới gọi phần nhỏ hơn.
:::

## 1. Định nghĩa đệ quy và trường hợp cơ sở

:::definition Định nghĩa đệ quy và trường hợp cơ sở
Trong chương trình đầu, total gọi lại total với n −1. Đó là lời gọi đệ quy. Một chuỗi A gọi B rồi B gọi A cũng có thể tạo đệ quy gián tiếp. Chỗ n==0 trả ngay là trường hợp cơ sở (base case); chỗ gọi nhỏ hơn rồi ghép kết quả là trường hợp đệ quy (recursive case). Cần nói rõ nhỏ hơn theo số nào và số ấy tiến tới đâu; thấy n −1 chưa đủ để chắc mọi đầu vào đều dừng.
:::

:::figure v1-6-4-h2
Khung fact(0) đang chạy ở trên; các khung dưới giữ n riêng và chờ kết quả.
:::

## 2. Giai đoạn gọi xuống và trả ngược

:::definition Giai đoạn gọi xuống và trả ngược
Khi gọi total(3), total(2),..., máy tạo các khung lời gọi riêng. Giai đoạn đi xuống tạo thêm khung và giữ việc còn chờ. Khi total(0) trả, máy quay lại khung trước để làm n+... còn thiếu. Việc đi xuống thường gọi là winding, việc trả ngược là unwinding. Với n*fact(n −1), phép nhân phải đợi lời gọi nhỏ hơn trả về trước.
:::

## 3. Tính dừng và miền đầu vào

:::definition Tính dừng và miền đầu vào
Nếu n bắt đầu không âm, giảm 1 sẽ đi tới 0. Nếu gửi số âm mà chỉ chờ n==0 rồi cứ giảm tiếp, bạn không còn lý do ấy; trong thực tế thường hết stack trước khi có thể đi vòng qua miền int. Vì vậy hàm giai thừa trong bài chặn n trong 0..20 để kết quả long không tràn. Dù có điểm dừng đúng trên toán học, dữ liệu quá sâu vẫn có thể vượt số khung máy giữ được.
:::

## 4. Tính đúng theo quy nạp

:::definition Tính đúng theo quy nạp
Hãy kiểm hai việc bằng ví dụ: 0! phải bằng 1, rồi nếu đã tính đúng(n −1)! thì nhân thêm n sẽ ra n!. Cách dựa vào bài nhỏ hơn để giải thích bài lớn hơn là lập luận quy nạp. Nó còn cần việc mọi lời gọi thật sự đi tới cơ sở. Các test nhỏ giúp bắt lỗi, nhưng không thay toàn bộ lý do đúng trên mọi n trong miền đã chốt.
:::

## 5. Lỗi đệ quy và quan sát

:::definition Lỗi đệ quy và quan sát
Thiếu chỗ dừng hoặc cứ gọi lại với cùng n thường khiến lời gọi chồng lên mãi và gặp StackOverflowError. Đây là lỗi khi chạy thuộc Error, không phải compiler từ chối nguồn. Đừng chỉ bắt Error rồi coi đã sửa. Hãy xem vài khung nhỏ bằng bảng ghi hoặc visualizer, sửa chỗ dừng/tiến triển, hoặc chọn vòng lặp nếu cần xử lý quá sâu.
:::

## Điều cần nhớ khi viết mã

:::theorem Đọc giai thừa từng bước trong miền an toàn
**Cần thỏa những gì?** n nguyên từ 0 tới 20; máy đủ chỗ cho n+1 khung fact; fact(0) trả 1, còn n>0 trả n*fact(n −1).

**Khi đó điều gì xảy ra?** Hàm trả n! dạng long. Nó vào fact n+1 lần tính cả lời gọi với 0; số khung fact cùng tồn tại nhiều nhất cũng là n+1.

**Nếu viết khác đi.** Đổi fact(0) thành 0 sẽ làm mọi tích phía ngoài thành 0. Bỏ giới hạn 20 có thể làm long tràn từ 21!, nên số máy trả không còn bằng giai thừa toán học.
:::

:::proof Giải thích quy tắc
Ở 0, đáp án 1 là đúng sẵn. Với n>0, ta nhờ phần n −1 nhỏ hơn rồi nhân thêm n. Số n giảm tới 0, mỗi kết quả trả ngược điền đúng phép nhân đang chờ. Điều kiện không tràn và đủ stack giúp các bước ấy thực hiện được trên máy.
:::

:::figure v1-6-4-h3
Khi đi ngược lên, kết quả 1,1,2,6,24 lần lượt hoàn tất các phép nhân còn chờ.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Viết dữ liệu hợp lệ và công thức bằng câu dễ hiểu.
2. Tìm một trường hợp có thể trả ngay mà không nhờ lời gọi khác.
3. Chọn cách làm dữ liệu tiến tới trường hợp ấy.
4. Ghi mỗi lần gọi một khung, giữ riêng n và phép tính đang chờ.
5. Trả ngược từng khung; thử 0,1, vài số lớn hơn và dữ liệu bị từ chối.
:::

:::figure v1-6-4-h4
Miền không âm làm lý do “giảm tới 0” có nghĩa; số âm cần bị chặn theo hợp đồng.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Giai thừa 4 {level=1 dang=D1}
Tính fact(4) với cơ sở fact(0)=1.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(fact(4));
```
:::solution
**Đọc từng bước.**

1. Các lời gọi xuống là 4,3,2,1,0. Mỗi khung giữ n của riêng nó.
2. Ở 0 trả 1, sau đó 1*1=1,2*1=2,3*2=6,4*6=24.

**Đáp số.** 24.
:::

:::

:::example Ví dụ 2 — Trường hợp cơ sở 0 {level=1 dang=D2}
Gọi thẳng fact(0). Có lời gọi con nào không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(fact(0));
```
:::solution
**Đọc từng bước.**

1. 0 được guard cho phép và thỏa n==0.
2. Máy return 1 ngay, không vào bước n*fact(n −1). Chỉ có một lần gọi fact.

**Đáp số.** 1, một lời gọi fact.
:::

:::

:::example Ví dụ 3 — Vết trước và sau lời gọi {level=2 dang=D3}
Xem các chữ B in trước và A in sau lời gọi con khi n=2.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void trace(int n) {
    System.out.print("B" + n + " ");
    if (n > 0) trace(n - 1);
    System.out.print("A" + n + " ");
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
trace(2);
```
:::solution
**Đọc từng bước.**

1. Lúc đi xuống, in B2, B1, B0 theo thứ tự các lời gọi.
2. Tới 0 không gọi tiếp, inA0; quay về 1 inA1; cuối cùng về 2 inA2.

**Đáp số.** B 2 B 1 B 0 A 0 A 1 A 2.
:::

:::

:::example Ví dụ 4 — Đếm lời gọi {level=2 dang=D4}
Vẫn tính fact(4), nhưng mỗi lần vào hàm ta tăng calls.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int calls = 0;

static long factCount(int n) {
    calls++;
    if (n == 0) return 1;
    return n * factCount(n - 1);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
long result = factCount(4);

System.out.print(result + "," + calls);
```
:::solution
**Đọc từng bước.**

1. Năm giá trị n được đưa vào là 4,3,2,1,0, nên calls=5.
2. Phần tính tích không thay đổi, vẫn trả 24. Đừng chỉ đếm bốn lần giảm n mà quên lời gọi ban đầu/cơ sở.

**Đáp số.** 24 và 5 lời gọi.
:::

:::

:::example Ví dụ 5 — Tổng 1 đến n {level=2 dang=D5}
Đổi phép ghép từ nhân sang cộng để tính 1+2+3+4.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int sum(int n) {
    if (n < 0) throw new IllegalArgumentException();
    if (n == 0) return 0;
    return n + sum(n - 1);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(sum(4));
```
:::solution
**Đọc từng bước.**

1. sum(0)=0. Trả ngược lần lượt sum 1=1, sum 2=3, sum 3=6.
2. sum 4 cộng 4 vào 6 thành 10.

**Đáp số.** 10.
:::

:::

:::example Ví dụ 6 — Đếm chữ số {level=2 dang=D6}
Đếm chữ số của 507 bằng cách bỏ chữ số cuối.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int digits(int n) {
    if (n < 0) throw new IllegalArgumentException();
    if (n < 10) return 1;
    return 1 + digits(n / 10);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.println(digits(507));

System.out.print(digits(0));
```
:::solution
**Đọc từng bước.**

1. 507/10 thành 50,50/10 thành 5. Tới một số dưới 10, trả 1 vì nó có một chữ số.
2. Hai khung phía ngoài mỗi khung cộng 1, nên 507 có 3 chữ số. Riêng 0 được quy ước có 1 chữ số.

**Đáp số.** 3 rồi 1.
:::

:::

:::example Ví dụ 7 — Từ chối miềnâm {level=3 dang=D7}
Gửi −1 vào fact để xem đường dữ liệu sai.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(fact(-1));
```
:::solution
**Đọc từng bước.**

1. Guard n<0||n>20 đúng ngay.
2. Hàm ném IllegalArgumentException trước khi gọi con; nó không cố giảm mãi một số âm.

**Đáp số.** IllegalArgumentException, không cố đệ quy vô hạn.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Cứ thấy n −1 là bảo đảm dừng. **Nên viết:** Kiểm cả miền đầu vào và mốc cơ sở mà bước ấy sẽ tới.
- **Dễ viết nhầm:** Cho giai thừa 0 trả 0 vì “không có gì”. **Nên viết:** 0!=1; phần tử khởi đầu của tích khác tổng.
- **Dễ viết nhầm:** Gộp mọi n thành một ô biến. **Nên viết:** Vẽ riêng từng khung để không mất số cần nhân lúc trả ngược.
- **Dễ viết nhầm:** Chỉ bắt StackOverflowError rồi bỏ qua. **Nên viết:** Sửa nguyên nhân hoặc dùng cách khác phù hợp độ sâu.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Winding / unwinding | Tạo lời gọi và chờ / trả kết quả và tiếp tục caller. |
| Base / recursive case | Không gọi tiếp / gọi nhỏ hơn và ghép. |
| Dừng toán học / chạy được | Có tiến tới cơ sở / còn phụ thuộc stack và miền kiểu. |

:::note Nhìn trước
Đệ quy không phải cách duy nhất. [[v1-6-5]] sẽ tính cùng việc bằng vòng lặp để bạn so sự dễ đọc và số lời gọi.
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Quy tắc | Điều kiện |
|---|---|
| 0!=1 | Cơ sở factorial |
| n!=n*(n −1)! | n>0; giới hạn long trong bài n≤20 |
| Calls fact(n) | n+1 với base 0, không gọi thừa |
| sum(0)=0; sum(n)=n+sum(n −1) | n≥0, không tràn |
| digits(n)=1 nếu n<10 | n≥0; quy ước digits 0=1 |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| recursion | đệ quy |
| base case | trường hợp cơ sở |
| recursive case | trường hợp đệ quy |
| winding | giai đoạn gọi xuống |
| unwinding | giai đoạn trả ngược |
| stack overflow | tràn ngăn xếp |

## Tự kiểm tra

:::quiz Câu 1
Fact(3) với cơ sở 0!=1 trả mấy?
:::answer 6
6. Trả ngược 1 rồi 1,2,6; mỗi khung nhân thêm n của mình.
:::

:::

:::quiz Câu 2
Fact(3) gọi cả cơ sở 0 thì vào fact mấy lần?
:::answer 4
4 lần với n=3,2,1,0. Nói rõ đang đếm lời gọi fact, chưa cộng khung main.
:::

:::

:::quiz Câu 3
Sum(0) của tổng các số dương từ 1 tới 0 được quy ước là gì?
:::answer 0
0, là tổng rỗng. Nó khác cơ sở giai thừa dùng 1.
:::

:::

:::quiz Câu 4
In n trước khi gọi f(n −1), bắt đầu 2: thứ tự số in?
:::answer 2 1 0
2,1,0 vì lệnh in chạy ngay ở lúc đi xuống.
:::

:::

:::quiz Câu 5
Nếu chuyển lệnh in ra sau lời gọi con, bắt đầu 2: thứ tự?
:::answer 0 1 2
0,1,2 vì mỗi khung chờ con xong mới in n của mình.
:::

:::

:::quiz Câu 6
Đếm chữ số 10 bằng chia 10 với cơ sở n<10 trả 1 thì kết quả?
:::answer 2
2. 10 nhờ 1, trường hợp 1 trả 1 chữ số; khung 10 cộng thêm 1.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §9.1](https://math.hws.edu/javanotes/c9/s1.html) — Đã mở: đệ quy, trường hợp cơ sở, xử lý bài toán nhỏ hơn và thuật toán đệ quy.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: bản sao giá trị tham số trong lời gọi.
