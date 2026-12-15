---
id: v1-6-5
section: "6.5"
vol: 1
chapter: 6
title: Recursion versus Iteration
titleVi: Đệ quy so với lặp
sessions: [30]
clo: [CLO3]
exams: [PT2, PE]
tag: core
prereq: [v1-6-4]
next: [v1-6-6]
---

# 6.5 Đệ quy so với lặp (Recursion versus Iteration)

## Thử ngay · Cùng cộng tiền bằng hai cách

Ngày 1 bỏ ống 1 nghìn, ngày 2 bỏ 2 nghìn,... tới ngày 4. Một cách dùng hàm gọi lại, cách kia dùng for. Hai cách có cho cùng tổng không?

```java
public class Main {

    public static void main(String[] args) {
        int days = 4;
        int recursive = total(days);
        int loop = 0;
        for (int day = 1; day <= days; day++) {
            loop += day;
        }
        System.out.println("De quy: " + recursive);
        System.out.println("Vong lap: " + loop);
    }

    static int total(int n) {
        if (n == 0) return 0;
        return n + total(n - 1);
    }
}
```

```text
De quy: 10
Vong lap: 10
```

1. Hàm total dùng kết quả phần nhỏ hơn: 4+total(3), rồi 3+total(2), cho tới 0. Trả ngược được 10.
2. Vòng for giữ một biến loop: 0→1→3→6→10 khi cộng từng ngày 1,2,3,4.
3. Cả hai cùng tính tổng 1+2+3+4 nên đều in 10.
4. Chúng giữ việc đang làm theo hai cách khác nhau: hàm gọi lại giữ các khung chờ, for giữ tổng đã có trong một biến.

**Thử sửa.** Đổi `int days = 4;` thành `int days = 0;`. Khi không có ngày nào, hai cách còn cùng kết quả không?

```text
De quy: 0
Vong lap: 0
```

Với 0, total trả 0 ngay còn for không chạy thân lần nào. Hai kết quả vẫn là tổng rỗng 0. Khi đổi từ đệ quy sang lặp, bạn phải giữ luôn trường hợp 0 như thế, không chỉ thử vài số dương.

:::summary Tóm tắt 1 phút
Một bài có thể viết bằng đệ quy hoặc bằng vòng lặp. Cùng kết quả không có nghĩa là máy làm cùng số việc hoặc giữ cùng số biến/khung. Bạn sẽ so hai cách bằng dữ liệu nhỏ, đếm rõ tổng số lời gọi và số khung cùng tồn tại, rồi chọn cách dễ hiểu và phù hợp giới hạn máy.
:::

:::goals Học xong làm được
- Đối chiếu bản đệ quy và bản lặp trên cùng dữ liệu.
- Phân biệt tổng số lần gọi với độ sâu cùng lúc.
- Nhìn ra bài toán con bị tính lại và biết vì sao dữ liệu sâu cần cân nhắc stack.
:::

:::recall Dùng lại kiến thức
Đệ quy và cách trả ngược có ở [[v1-6-4]]. Cách vòng lặp giữ trạng thái có ở [[v1-5-1]].
:::

:::intuition Bức tranh lớn
Để nhân các số 1..5, bạn có thể giữ năm tờ giấy chờ trả kết quả, hoặc giữ một con số tích hiện tại và nhân lần lượt. Cách đầu gần định nghĩa đệ quy, cách sau gần vòng lặp. Có việc tự chia nhánh nên đệ quy rất rõ, nhưng có việc chỉ cần một biến tích lũy.
:::

:::figure v1-6-5-h1
Cùng n! nhưng một bản giữ khung chờ, một bản giữ tích đang có.
:::

## 1. Cùng kết quả, khác trạng thái

:::definition Cùng kết quả, khác trạng thái
Chuyển cách viết đúng phải giữ cả đầu vào được nhận, trường hợp 0/1, kết quả, cách báo dữ liệu sai và những gì được in hoặc sửa bên ngoài. Với giai thừa, bản lặp bắt đầu r=1 rồi nhân 1..n. Bản đệ quy lấy n nhân kết quả (n −1). Trong miền không tràn, chúng cùng trả n!. Nếu có lệnh in, thứ tự in vẫn cần so riêng.
:::

:::figure v1-6-5-h2
15 là tổng số lần gọi fib(5), còn 5 là số khung fib nhiều nhất cùng tồn tại theo cơ sở của bài.
:::

## 2. Lời gọi và độ sâu không giống nhau

:::definition Lời gọi và độ sâu không giống nhau
Một hàm có thể được gọi 15 lần tổng cộng nhưng chưa bao giờ có 15 khung cùng tồn tại. Tổng số lời gọi (call count) đếm mọi lần vào hàm. Độ sâu (stack depth) đếm nhiều nhất có bao nhiêu khung cùng đang chờ/chạy. Một nhánh thẳng có hai số này gần nhau; nhiều nhánh có thể làm tổng rất lớn dù mỗi đường xuống không quá sâu. Luôn nói có tính main hay chỉ tính hàm đang xét.
:::

## 3. Chi phí và stack

:::definition Chi phí và stack
Nếu mỗi phép nhân số nhỏ xem như một bước, giai thừa tuyến tính cần số bước tăng theo n. Bản lặp chỉ giữ vài biến phụ; bản đệ quy thông thường cần thêm khung theo n. Java không hứa tự tối ưu lời gọi ở cuối hàm (tail call) để biến mọi đệ quy thành dùng bộ nhớ cố định. Vì thế đừng chỉ đổi cách đặt return rồi khẳng định hết nguy cơ tràn stack.
:::

## 4. Lặp lại công việc trong Fibonacci

:::definition Lặp lại công việc trong Fibonacci
Dãy Fibonacci bắt đầu 0,1; số sau là tổng hai số trước. Bản fib(n −1)+fib(n −2) rất gần định nghĩa, nhưng fib(3) có thể bị tính lại ở nhiều nhánh của fib(5). Độ sâu không tăng nhanh như tổng số lời gọi. Bản lặp giữ hai số gần nhất để tránh làm lại. Ghi nhớ kết quả cũ (memoization) là một hướng mở rộng, chưa phải yêu cầu cài đặt chính ở đây.
:::

## 5. Khi nào chọn đệ quy

:::definition Khi nào chọn đệ quy
Với đọc luồng số, đếm hoặc cộng liên tiếp, vòng lặp thường trực tiếp và dễ xem. Với cấu trúc tự giống phần nhỏ hơn hoặc chia nhánh, đệ quy có thể diễn đạt rõ. Chọn dựa trên bài toán, dữ liệu sâu tới đâu, dễ test không và máy có đủ thời gian/bộ nhớ không; đừng kết luận một kiểu luôn tốt hơn mọi bài.
:::

## Điều cần nhớ khi viết mã

:::theorem Hai bản factorial cần giữ cùng lời hứa
**Cần thỏa những gì?** n nguyên trong 0..20; bản đệ quy có fact(0)=1, bản lặp khởi r=1 và nhân 1..n; đủ stack, không tràn số.

**Khi đó điều gì xảy ra?** Cả hai trả n!. Bản đệ quy base 0 vào fact n+1 lần; bản lặp có n lượt nhân. Đây là hai cách giữ trạng thái cho cùng phép tính.

**Nếu viết khác đi.** Khởi r=0 thì bản lặp thành 0 và không còn tương đương. Hai bản cùng số cuối nhưng in thứ tự khác cũng chưa chắc là cùng hành vi mà người dùng quan sát.
:::

:::proof Giải thích quy tắc
Sau khi bản lặp nhân tới i, r là 1*2*...*i. Nhân tới n được n!, giống kết quả đệ quy. Nhưng vòng lặp giữ tích đã có, còn đệ quy giữ các phép nhân đang chờ trong khung; vì thế cách dùng tài nguyên khác nhau.
:::

:::figure v1-6-5-h3
fib(3) xuất hiện ở nhiều nhánh nên một phần việc bị làm lại.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. So xem hai bản nhận cùng miền và báo lỗi giống nhau không.
2. Tìm giá trị nào đang chờ trong bản đệ quy và biến nào sẽ giữ nó ở bản lặp.
3. Kiểm giá trị ban đầu, cơ sở, cận và thứ tự cập nhật.
4. Nếu đếm, tách tổng lời gọi khỏi số khung đồng thời.
5. Thử 0,1, vài dữ liệu thường và cả thứ tự output nếu có in.
:::

:::figure v1-6-5-h4
Chọn cách viết theo loại việc và dữ liệu thực tế, không chỉ vì mã ngắn.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — So hai bản factorial {level=1 dang=D1}
Tính factorial 5 bằng cả hai cách.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}

static long factLoop(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    long r = 1;
    for (int i = 1; i <= n; i++) r *= i;
    return r;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.println(fact(5));

System.out.print(factLoop(5));
```
:::solution
**Đọc từng bước.**

1. Đệ quy lần lượt nhờ phần nhỏ hơn rồi trả 120.
2. Vòng lặp giữ tích 1→1→2→6→24→120. Hai dòng kết quả cùng 120.

**Đáp số.** Cảhai 120.
:::

:::

:::example Ví dụ 2 — Test cơ sở đồng nhất {level=1 dang=D2}
Đừng bỏ qua trường hợp 0 và 1 khi so hai bản.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}

static long factLoop(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    long r = 1;
    for (int i = 1; i <= n; i++) r *= i;
    return r;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
for (int n : new int[] { 0, 1 }) System.out.println(fact(n) == factLoop(n));
```
:::solution
**Đọc từng bước.**

1. Với 0, đệ quy trả 1 còn vòng lặp không nhân nên r giữ 1.
2. Với 1, cả hai cũng trả 1. Hai lần so đều true.

**Đáp số.** Hai true.
:::

:::

:::example Ví dụ 3 — Đếm factorial {level=2 dang=D3}
Cùng tính factorial 4, ta đếm số lần gọi và số lượt nhân.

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
long a = factCount(4);

int mult = 0;

long b = 1;

for (int i = 1; i <= 4; i++) {
    b *= i;
    mult++;
}

System.out.print(a + "," + b + "," + calls + "," + mult);
```
:::solution
**Đọc từng bước.**

1. Đệ quy vào với 4,3,2,1,0 nên calls=5.
2. Vòng lặp nhân i=1,2,3,4 nên mult=4. Cả hai kết quả vẫn 24.

**Đáp số.** Kết quả 24,24; calls 5, mult 4.
:::

:::

:::example Ví dụ 4 — Fibonacci ngây thơ {level=2 dang=D4}
Đếm cả lời gọi lặp lại trong fib(5) bản đơn giản.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int calls = 0;

static int fib(int n) {
    calls++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
int result = fib(5);

System.out.print(result + "," + calls);
```
:::solution
**Đọc từng bước.**

1. Giá trị theo dãy là 5. Với số lời gọi, mỗi trường hợp cơ sở cần 1 lần vào hàm.
2. C2=1+1+1=3; C3=1+3+1=5; C4=1+5+3=9; C5=1+9+5=15.
3. Con số 15 là công việc tổng, không phải số khung ở một thời điểm.

**Đáp số.** Giá trị 5; 15 lời gọi.
:::

:::

:::example Ví dụ 5 — Fibonacci lặp {level=2 dang=D5}
Dùng hai biến để đi dọc dãy Fibonacci thay vì gọi hai nhánh.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int fibLoop(int n) {
    if (n < 0) throw new IllegalArgumentException();
    int a = 0,
        b = 1;
    for (int i = 0; i < n; i++) {
        int next = a + b;
        a = b;
        b = next;
    }
    return a;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(fibLoop(6));
```
:::solution
**Đọc từng bước.**

1. Bắt đầu a=0, b=1. Tạo next=a+b, chuyển a sang b cũ, b sang next.
2. Sau 6 lượt, a lần lượt đi tới số Fibonacci thứ 6 là 8. Không phải gọi lại để tính các số cũ.

**Đáp số.** 8.
:::

:::

:::example Ví dụ 6 — Đo độ sâu riêng {level=2 dang=D6}
Đo cả calls và độ sâu của fib(5).

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int calls = 0,
    maxDepth = 0;

static int fib(int n, int depth) {
    calls++;
    maxDepth = Math.max(maxDepth, depth);
    if (n <= 1) return n;
    return fib(n - 1, depth + 1) + fib(n - 2, depth + 1);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
fib(5, 1);

System.out.print(calls + "," + maxDepth);
```
:::solution
**Đọc từng bước.**

1. Mỗi lần vào hàm tăng calls; tham số depth tăng riêng theo đường đang đi xuống.
2. Đường 5→4→3→2→1 có 5 khung. Các nhánh khác làm calls tổng thành 15 nhưng không làm sâu hơn 5.

**Đáp số.** 15 calls,5 frame fib tối đa.
:::

:::

:::example Ví dụ 7 — Tác dụng phụ làm khác output {level=3 dang=D7}
Cùng in các số 1,2,3 nhưng có thể khác thứ tự.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void rec(int n) {
    if (n == 0) return;
    rec(n - 1);
    System.out.print(n + " ");
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
rec(3);

System.out.print("/");

for (int i = 3; i >= 1; i--) System.out.print(i + " ");
```
:::solution
**Đọc từng bước.**

1. rec(3) gọi con trước rồi mới in, nên lúc trả ngược in 1,2,3.
2. Vòng for giảm in 3,2,1 ngay từng lượt. Hai cách không giống hành vi output dù dùng cùng ba số.

**Đáp số.** Hai thứ tự khác; không thể gọi tương đương hành vi.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Dùng số lời gọi để nói luôn có ngần ấy khung cùng lúc. **Nên viết:** Vẽ một đường gọi để đếm sâu, rồi tính riêng tổng mọi nhánh.
- **Dễ viết nhầm:** Tin rằng tail recursion trong Java chắc chắn dùng stack cố định. **Nên viết:** Không dựa vào một tối ưu mà ngôn ngữ không bảo đảm; thử và chọn cách phù hợp dữ liệu.
- **Dễ viết nhầm:** Chỉ so con số cuối sau khi đổi cách viết có in hoặc sửa dữ liệu. **Nên viết:** So cả thứ tự và các thay đổi mà người dùng quan sát được.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Recursion / iteration | Frame giữ việc chờ / biến giữ trạng thái lặp. |
| Call count / depth | Tổng lời gọi / frame hoạt động đồng thời tối đa. |
| Fib naive / fib loop | Tính lại nhiều nhánh / lưu hai giá trị gần nhất. |

:::note Nhìn trước
[[v1-6-6]] sẽ gom việc đọc, vẽ lời gọi và kiểm test thành một bài luyện cặp đôi dễ kiểm lại.
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Bài toán | Kết quả / chi phí trong mô hình cơ bản |
|---|---|
| fact recursive base 0 | n+1 calls, stackO(n) khi không tối ưu đặc biệt |
| fact loop | n lượt, số biến phụO(1) |
| Fib | F 0=0, F 1=1, Fn=F(n −1)+F(n −2) |
| Fib call count naive | C 0=C 1=1, Cn=1+C(n −1)+C(n −2) |
| Tương đương | Cùng hợp đồng, kết quả và tác dụng phụ quan sát |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| iteration | lặp |
| call count | tổng số lời gọi |
| stack depth | độ sâu ngăn xếp |
| tail call | lời gọi ởđuôi |
| repeated subproblem | bài toán con tính lại |
| space complexity | độ phức tạp bộ nhớ |

## Tự kiểm tra

:::quiz Câu 1
Factorial lặp bắt đầu r=1, n=0 thì trả gì?
:::answer 1
1. Vòng không nhân lượt nào nên giữ đúng cơ sở 0!.
:::

:::

:::quiz Câu 2
Fact(2) dùng base 0 có mấy lần gọi fact?
:::answer 3
Ba lần với 2,1,0. Lời gọi cơ sở vẫn là một lần vào hàm.
:::

:::

:::quiz Câu 3
Dãy Fibonacci 0,1,1,2,... thì fib(4) là gì?
:::answer 3
3. Đánh số từ 0 nên các vị trí 0..4 là 0,1,1,2,3.
:::

:::

:::quiz Câu 4
Bản fib hai nhánh gọi fib(4) tổng bao nhiêu lần?
:::answer 9
9, theo 1+C3+C2=1+5+3. Đừng nhầm với độ sâu chỉ vài khung.
:::

:::

:::quiz Câu 5
Vòng factorial từ 1 tới 3 nhân mấy lượt?
:::answer 3
Ba lượt, kể cả lượt nhân 1 không làm số thay đổi.
:::

:::

:::quiz Câu 6
Cộng 1..4 bằng lặp và bằng đệ quy base 0 có cùng 10 không?
:::answer true, cùng 10
Có trong miền không tràn này. Một bản cộng dồn, bản kia cộng khi nhận kết quả con.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §9.1](https://math.hws.edu/javanotes/c9/s1.html) — Đã mở: đệ quy, trường hợp cơ sở, xử lý bài toán nhỏ hơn và thuật toán đệ quy.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: bản sao giá trị tham số trong lời gọi.
