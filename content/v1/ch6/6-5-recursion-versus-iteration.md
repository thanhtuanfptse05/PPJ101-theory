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

:::summary Tóm tắt 1 phút
Đệ quy và lặp có thể tính cùng kết quả nhưng dùng trạng thái và tài nguyên khác nhau. Ta sẽ đổi một số định nghĩa đệ quy tuyến tính sang vòng lặp, đếm số lời gọi thực tế và nhận ra công việc lặp lại trong Fibonacci ngây thơ. Chọn cách viết dựa vào cấu trúc bài toán, độ rõ và giới hạn stack.
:::
:::goals Học xong làm được
- Ghép định nghĩa đệ quy với bản lặp tương đương.
- Đếm số lời gọi, độ sâu và lượng công việc.
- Giải thích tại sao Java không nên dựa vào tối ưu tail-call để tránh hết stack.
:::
:::recall Dùng lại kiến thức
Base, giảm và stack [[v1-6-4]]; bất biến vòng lặp [[v1-5-1]].
:::
:::intuition Bức tranh lớn
Đệ quy lưu “việc còn chờ” bằng frame; lặp có thể lưu kết quả đang có bằng biến. Với giai thừa, một biến tích là đủ thay chuỗi phép nhân đang chờ. Với một cấu trúc chia nhánh tự tương tự, đệ quy có thể rõ hơn, nhưng nếu gọi lại cùng bài toán nhiều lần thì phí công.
:::
:::figure v1-6-5-h1
Đừng suy ra cùng kết quả nghĩa cùng chi phí.
:::

## 1. Cùng kết quả, khác trạng thái

:::definition Cùng kết quả, khác trạng thái
Một chuyển đổi đúng phải giữ miền, base case, quy tắc tính, tác dụng phụ quan sát được và cách xử lý invalid. Bản lặp factorial khởi r=1 rồi nhân 1..n; bản đệ quy nhân n với kết quả(n−1). Chúng cùng kết quả trong miền không tràn nhưng thứ tự in/log có thể khác nếu thân có tác dụng phụ.
:::
:::figure v1-6-5-h2
Với cơ sở n≤1, chuỗi sâu 5→4→3→2→1 có 5 frame.
:::

## 2. Lời gọi và độ sâu không giống nhau

:::definition Lời gọi và độ sâu không giống nhau
Số lời gọi (call count) là tổng số lần method được vào; độ sâu lớn nhất là số frame hoạt động đồng thời. Đệ quy tuyến tính một nhánh có hai đại lượng cùng bậc; đệ quy phân nhánh có nhiều lời gọi hơn độ sâu rất nhiều. Khi tính số frame phải nói có tính main hay không; bài học đếm riêng frame method đang xét.
:::

## 3. Chi phí và stack

:::definition Chi phí và stack
Giả sử phép tính số nhỏ hằng thời gian: factorial tuyến tính làm số phép nhân tăng theo n. Lặp dùng số biến phụ cố định; đệ quy dùng stack tăng theo n nếu không có tối ưu đặc biệt. Java không bảo đảm tối ưu tail-call theo đặc tả ngôn ngữ; không dựa vào viết tail recursion để khẳng định bộ nhớO(1).
:::

## 4. Lặp lại công việc trong Fibonacci

:::definition Lặp lại công việc trong Fibonacci
Với fib(0)=0, fib(1)=1, fib(n)=fib(n−1)+fib(n−2), lời gọi fib(3) xuất hiện lại ở nhiều nhánh của fib(5). Bản ngây thơ có lượng gọi tăng nhanh; độ sâu vẫn tuyến tính n. Bản lặp lưu hai số gần nhất tránh tính lại. Memoization là hướng mở rộng ngoài yêu cầu cài đặt chính ở đây.
:::

## 5. Khi nào chọn đệ quy

:::definition Khi nào chọn đệ quy
Đệ quy tự nhiên khi cấu trúc lời giải tự tương tự, ví dụ xử lý phần còn lại hoặc phân nhánh; lặp thường rõ cho đếm/stream tuyến tính. Tính dừng toán học không bảo đảm đủ stack với dữ liệu lớn. So sánh cả readability, testability, thời gian và bộ nhớ, không chỉ số dòng mã.
:::

## Quy tắc và vì sao đúng

:::theorem Tương đương kết quả factorial trong miền đã chốt
**Điều kiện.** Cả hai bản nhận n nguyên 0..20, factorial đệ quy base 0=1; bản lặp r=1 và nhân i từ 1 đến n; có đủ stack và không tràn.

**Kết luận.** Hai bản trả cùng n! cho mọi n trong miền; bản đệ quy gọi fact n+1 lần, bản lặp có n lượt nhân.

**Nếu bỏ điều kiện.** Bản lặp khởi r=0 không tương đương; bản đệ quy in trước/sau lời gọi còn bản lặp in thứ tự khác có thể cùng số cuối nhưng khác hành vi quan sát.
:::
:::proof Giải thích quy tắc
Sau i lần nhân, r=i! là bất biến bản lặp. Kết thúc i=n cho n!, trùng định nghĩa đệ quy đã chứng minh. Miền không tràn là điều kiện để phép nhân máy khớp toán học.
:::
:::figure v1-6-5-h3
Một bài toán con xuất hiện ở nhiều nhánh làm số lời gọi tăng nhanh.
:::

## Quy trình áp dụng

:::strategy Các bước
1. So hợp đồng hai bản trước so output.
2. Tìm trạng thái đệ quy đang chờ và biến lặp thay thế.
3. Chốt base, init, cận và thứ tự cập nhật.
4. Đếm call count và độ sâu riêng, không gộp.
5. Kiểm 0,1, nhiều giá trị; đối chiếu invalid và tác dụng phụ.
:::
:::figure v1-6-5-h4
Không có quy tắc “đệ quy luôn tốt” hay “lặp luôn nhanh hơn” cho mọi bài.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — So hai bản factorial {level=1 dang=D1}
Đệ quy và lặp ở n=5.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(fact(5));

System.out.print(factLoop(5));
```

:::solution 
**Nhận dạng.** Cùng hợp đồng và miền.

**Giải.**

1. Đệ quy trả 5*4*3*2*1=120.
2. Lặp tích 1→1→2→6→24→120.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: Cảhai 120.

**Đáp số.** Cảhai 120.
:::

:::
:::example Ví dụ 2 — Test cơ sở đồng nhất {level=1 dang=D2}
So n=0 và 1.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int n : new int[] { 0, 1 }) System.out.println(fact(n) == factLoop(n));
```

:::solution 
**Nhận dạng.** Chuyển đổi phải giữ base case.

**Giải.**

1. n 0: cảhai trả 1 không nhân.
2. n 1: cảhai trả 1.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: Hai true.

**Đáp số.** Hai true.
:::

:::
:::example Ví dụ 3 — Đếm factorial {level=2 dang=D3}
Đếm lời gọi và số phép nhân của lặp tại 4.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int calls = 0;

static long factCount(int n) {
    calls++;
    if (n == 0) return 1;
    return n * factCount(n - 1);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Call count không đồng nhất sốnhân của mọi cài đặt.

**Giải.**

1. Đệ quy base 0 vào 5 lần.
2. Lặp nhân 4 lần kểcả nhân 1.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: Kết quả 24,24; calls 5, mult 4.

**Đáp số.** Kết quả 24,24; calls 5, mult 4.
:::

:::
:::example Ví dụ 4 — Fibonacci ngây thơ {level=2 dang=D4}
Tính fib(5) và đếm calls.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int calls = 0;

static int fib(int n) {
    calls++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int result = fib(5);

System.out.print(result + "," + calls);
```

:::solution 
**Nhận dạng.** Mỗi non-base tạo hai lời gọi.

**Giải.**

1. fib 5=5 theo dãy 0,1,1,2,3,5.
2. CallsC 0=C 1=1, Cn=1+C(n−1)+C(n−2):C 2=3, C 3=5, C 4=9, C 5=15.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: Giá trị 5;15 lời gọi.

**Đáp số.** Giá trị 5;15 lời gọi.
:::

:::
:::example Ví dụ 5 — Fibonacci lặp {level=2 dang=D5}
Lưu hai số gần nhất để tính fib(6).

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fibLoop(6));
```

:::solution 
**Nhận dạng.** Bản lặp tránh tính lại bài toán con.

**Giải.**

1. a=0, b=1; mỗi bước(next=a+b, a=b, b=next).
2. Sau 6 bước a=8; các cặp tiến theo dãy.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 8.

**Đáp số.** 8.
:::

:::
:::example Ví dụ 6 — Đo độ sâu riêng {level=2 dang=D6}
Đo fib(5) đồng thời sâu nhất, bắtđầu depth 1.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
fib(5, 1);

System.out.print(calls + "," + maxDepth);
```

:::solution 
**Nhận dạng.** Tổng calls và max depth là hai thống kê.

**Giải.**

1. Mỗi lời gọi tăng calls; cập nhật max depth.
2. Nhánh 5→4→3→2→1 sâu 5, dù tổng 15 calls.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 15 calls,5 frame fib tối đa.

**Đáp số.** 15 calls,5 frame fib tối đa.
:::

:::
:::example Ví dụ 7 — Tác dụng phụ làm khác output {level=3 dang=D7}
So in khi trả ngược với vòng tăng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void rec(int n) {
    if (n == 0) return;
    rec(n - 1);
    System.out.print(n + " ");
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
rec(3);

System.out.print("/");

for (int i = 3; i >= 1; i--) System.out.print(i + " ");
```

:::solution 
**Nhận dạng.** Cùng tập giá trị không nghĩa cùng thứ tự.

**Giải.**

1. rec gọi xuống trước rồi in sau:1,2,3.
2. Vòng giảm in 3,2,1.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: Hai thứ tự khác; không thể gọi tương đương hành vi.

**Đáp số.** Hai thứ tự khác; không thể gọi tương đương hành vi.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Nhầm tổng calls với max depth. **Đúng:** Đếm số lần vào và frame đồng thời riêng.
- **Sai:** Tail recursion trong Java luônO(1)stack. **Đúng:** Không có bảo đảm tối ưu tail-call, phải kiểm tài nguyên.
- **Sai:** Chỉ sosánh output cuối khi refactor cóin. **Đúng:** Giữ cả thứ tự và tác dụng phụ thuộc hợp đồng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Recursion / iteration | Frame giữ việc chờ / biến giữ trạng thái lặp. |
| Call count / depth | Tổng lời gọi / frame hoạt động đồng thời tối đa. |
| Fib naive / fib loop | Tính lại nhiều nhánh / lưu hai giá trị gần nhất. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-6-6]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Bài toán | Kết quả / chi phí trong mô hình cơ bản |
|---|---|
| fact recursive base 0 | n+1 calls, stackO(n) khi không tối ưu đặc biệt |
| fact loop | n lượt, số biến phụO(1) |
| Fib | F 0=0, F 1=1, Fn=F(n−1)+F(n−2) |
| Fib call count naive | C 0=C 1=1, Cn=1+C(n−1)+C(n−2) |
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
fact(0) bản lặp khởi 1 trảgì?

:::answer 1
Tổng 0 lượt nhân vẫn giữ phần tử trung hòa 1.
:::

:::
:::quiz Câu 2
Calls factorial 2 base 0?

:::answer 3
n 2,1,0.
:::

:::
:::quiz Câu 3
Fib 4 vớiF 0=0, F 1=1?

:::answer 3
Dãy 0,1,1,2,3.
:::

:::
:::quiz Câu 4
Calls fib 4 ngây thơ?

:::answer 9
C 4=1+C 3+C 2=1+5+3.
:::

:::
:::quiz Câu 5
N=3, vòng factorial nhân mấy lượt?

:::answer 3
i 1,2,3, kểcả nhân 1.
:::

:::
:::quiz Câu 6
Sum loop 1..4 có bằng sumrec 4?

:::answer true, cùng 10
Giữ cùng hợp đồng n không âm và không tràn.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §9.1](https://math.hws.edu/javanotes/c9/s1.html) — Đã mở: đệ quy, trường hợp cơ sở, xử lý bài toán nhỏ hơn và thuật toán đệ quy.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: bản sao giá trị tham số trong lời gọi.
