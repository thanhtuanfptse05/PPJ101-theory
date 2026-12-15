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

:::summary Tóm tắt 1 phút
Đệ quy là lời gọi một phương thức từ chính nó, trực tiếp hoặc qua chuỗi lời gọi. Muốn kết thúc cần trường hợp cơ sở và bước làm bài toán nhỏ hơn thật sự tiến về cơ sở. Mỗi lời gọi có frame riêng; kết quả được lắp lại khi các frame lần lượt trả về.
:::
:::goals Học xong làm được
- Chỉ ra base case, recursive case và đại lượng giảm.
- Vết giai đoạn gọi xuống và trả ngược bằng stack frame.
- Giải thích lỗi thiếu cơ sở, không tiến triển và StackOverflowError.
:::
:::recall Dùng lại kiến thức
Tham số truyền giá trị và frame ở [[v1-6-2]], tính dừng của lặp ở [[v1-5-1]].
:::
:::intuition Bức tranh lớn
Để tính 4!, ta chờ 3!, nhưng 3! lại chờ 2!. Hàng đợi lời gọi xếp thành stack cho tới 0!=1, rồi trả ngược:1!,2!,3!,4!. Mỗi người chờ vẫn giữ sốn của mình để nhân sau khi nhận kết quả.
:::
:::figure v1-6-4-h1
Base case phải có đường trả mà không gọi tiếp.
:::

## 1. Định nghĩa đệ quy và trường hợp cơ sở

:::definition Định nghĩa đệ quy và trường hợp cơ sở
Recursive method gọi chính nó; lời gọi gián tiếp qua các method cũng là đệ quy. Base case trả kết quả mà không gọi tiếp trên đường đó. Recursive case gọi bài toán nhỏ hơn và ghép kết quả. “Nhỏ hơn” phải được định nghĩa bằng đại lượng có cận, không chỉ thấy n−1 trong mã rồi mặc định đúng cho mọi miền.
:::
:::figure v1-6-4-h2
Đọc từ trên xuống: frame đang chạy fact(0) ở đỉnh; fact(4) và main chờ kết quả. Các n là biến khác nhau trong từng frame.
:::

## 2. Giai đoạn gọi xuống và trả ngược

:::definition Giai đoạn gọi xuống và trả ngược
Winding tạo thêm frame, mỗi frame có tham số riêng và phép toán còn chờ. Unwinding xảy ra khi callee return: frame phía trên bị bỏ, caller tiếp tục sau lời gọi. Với return n*fact(n−1), phép nhân phải chờ fact(n−1); không phải máy nhân tất cả trước khi tới cơ sở.
:::

## 3. Tính dừng và miền đầu vào

:::definition Tính dừng và miền đầu vào
Với n nguyên không âm, n−1 tiến về 0. Nếu nhận n âm mà chỉ kiểm n==0 rồi gọi n−1, không có lập luận giảm không âm; chương trình thường hết stack trước khi quay về 0 do tràn int. Bài dùng guard n trong 0..20 để giai thừa long không tràn. Stack có giới hạn; một thuật toán dừng về toán học vẫn có thể vượt tài nguyên.
:::

## 4. Tính đúng theo quy nạp

:::definition Tính đúng theo quy nạp
Muốn chứng minh: cơ sở thực sự đúng; giả sử kết quả lời gọi nhỏ hơn đúng thì phép ghép tạo kết quả hiện tại đúng; và mọi lời gọi đi đến cơ sở. Với giai thừa:0!=1, n!=n*(n−1)! khi n>0. Kiểm thử ví dụ hỗ trợ tìm lỗi nhưng không thay lập luận cho mọi n trong miền.
:::

## 5. Lỗi đệ quy và quan sát

:::definition Lỗi đệ quy và quan sát
Thiếu base case hoặc gọi lại cùng n thường dẫn tới StackOverflowError. Đây là Error, không phải lỗi biên dịch; không khuyến khích bắt Error để “sửa” thuật toán. Dùng trace ngắn, breakpoint hoặc visualizer để nhìn frame; không chạy vô hạn chỉ để xác nhận. Thu hẹp miền, kiểm tiến triển và thay bằng lặp khi độ sâu lớn.
:::

## Quy tắc và vì sao đúng

:::theorem Tính đúng của giai thừa đệ quy
**Điều kiện.** n nguyên,0≤n≤20; đủ stack cho tối đa n+1 lời gọi fact; cài đặt base n==0 trả 1, bước n*fact(n−1).

**Kết luận.** Method trả đúng n! dưới dạng long; tạo n+1 lời gọi fact tính cả lời gọi cơ sở, độ sâu lớn nhất n+1 frame fact.

**Nếu bỏ điều kiện.** Nếu base 0 trả 0, mọi n! với n>0 cũng thành 0. Nếu bỏ giới hạn n≤20 thì long có thể tràn từ 21!, nên phép nhân không còn bằng giai thừa toán học.
:::
:::proof Giải thích quy tắc
Cơ sở 0! đúng 1. Với n>0, n−1 nằm gần cơ sở hơn; giả sử lời gọi con trả(n−1)! thì nhân n trản!. Đại lượngn giảm 1 trên miền không âm. Không tràn long trong miền 0..20.
:::
:::figure v1-6-4-h3
Các phép nhân được hoàn tất sau khi lời gọi con trả về.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Nêu miền và định nghĩa toán/bài toán.
2. Viết base case không gọi tiếp.
3. Chọn đại lượng giảm và chứng minh gọi con tiến về cơ sở.
4. Vẽ một frame cho mỗi lời gọi, giữ n và phép ghép chờ.
5. Trả ngược từng frame, kiểm n=0, n=1, đầu vào invalid và giới hạn kiểu.
:::
:::figure v1-6-4-h4
Điều kiện miền cần cho lập luận tiến về 0.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Giai thừa 4 {level=1 dang=D1}
Vết kết quả fact(4), base 0.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fact(4));
```

:::solution 
**Nhận dạng.** Áp dụng định nghĩa giai thừa.

**Giải.**

1. Gọi 4→3→2→1→0, cơ sở trả 1.
2. Trả ngược 1→1→2→6→24.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 24.

**Đáp số.** 24.
:::

:::
:::example Ví dụ 2 — Trường hợp cơ sở 0 {level=1 dang=D2}
Chạy trực tiếp base case.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fact(0));
```

:::solution 
**Nhận dạng.** Không gọi con khi n=0.

**Giải.**

1. Guard cho phép 0.
2. Điều kiện n==0 trả 1 ngay.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 1, một lời gọi fact.

**Đáp số.** 1, một lời gọi fact.
:::

:::
:::example Ví dụ 3 — Vết trước và sau lời gọi {level=2 dang=D3}
Dự đoán thứ tự in khi n=2.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void trace(int n) {
    System.out.print("B" + n + " ");
    if (n > 0) trace(n - 1);
    System.out.print("A" + n + " ");
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
trace(2);
```

:::solution 
**Nhận dạng.** Lệnh trước/sau đệ quy thuộc hai giai đoạn.

**Giải.**

1. InB 2, B 1, B 0 khi gọi xuống.
2. Cơ sở không gọi tiếp, inA 0 rồi A 1, A 2 khi trở về.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: B 2 B 1 B 0 A 0 A 1 A 2.

**Đáp số.** B 2 B 1 B 0 A 0 A 1 A 2.
:::

:::
:::example Ví dụ 4 — Đếm lời gọi {level=2 dang=D4}
Với base 0, fact(4) tạo bao nhiêu lời gọi?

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
long result = factCount(4);

System.out.print(result + "," + calls);
```

:::solution 
**Nhận dạng.** Tính cả lời gọi ban đầu và cơ sở.

**Giải.**

1. Các n là 4,3,2,1,0 nên 5 lần.
2. Kết quả giai thừa vẫn 24.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 24 và 5 lời gọi.

**Đáp số.** 24 và 5 lời gọi.
:::

:::
:::example Ví dụ 5 — Tổng 1 đến n {level=2 dang=D5}
Tính sum(4) với base 0.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int sum(int n) {
    if (n < 0) throw new IllegalArgumentException();
    if (n == 0) return 0;
    return n + sum(n - 1);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(sum(4));
```

:::solution 
**Nhận dạng.** Phép ghép cộng thay nhân.

**Giải.**

1. sum 0=0.
2. sum 1=1, sum 2=3, sum 3=6, sum 4=10.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 10.

**Đáp số.** 10.
:::

:::
:::example Ví dụ 6 — Đếm chữ số {level=2 dang=D6}
Đếm chữ số của 507, miền số không âm.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int digits(int n) {
    if (n < 0) throw new IllegalArgumentException();
    if (n < 10) return 1;
    return 1 + digits(n / 10);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(digits(507));

System.out.print(digits(0));
```

:::solution 
**Nhận dạng.** Chia nguyên 10 làm bài toán nhỏ hơn.

**Giải.**

1. 507→50→5; với n<10 trả 1.
2. 1+1+1=3; số 0 có 1 chữ số theo quy ước.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 3 rồi 1.

**Đáp số.** 3 rồi 1.
:::

:::
:::example Ví dụ 7 — Từ chối miềnâm {level=3 dang=D7}
fact(−1) theo hợp đồng được xử lý thế nào?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fact(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * fact(n - 1);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fact(-1));
```

:::solution 
**Nhận dạng.** Bảo vệ miền trước bước đệ quy.

**Giải.**

1. n−1 không trong 0..20.
2. Throw trước tạo lời gọi con.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: IllegalArgumentException, không cố đệ quy vô hạn.

**Đáp số.** IllegalArgumentException, không cố đệ quy vô hạn.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Có n−1 nghĩa luôn dừng. **Đúng:** Phải có miền, cơ sở và đại lượng giảm có cận.
- **Sai:** Base giai thừa trả 0. **Đúng:** 0!=1;0 là trung hòa tổng chứ không phải tích.
- **Sai:** Mọi biến n cùng một ô. **Đúng:** Mỗi frame giữ bản sao n riêng.
- **Sai:** Bắt StackOverflowError để chữa nguyên nhân. **Đúng:** Sửa base/tiến triển hoặc chọn lặp phù hợp tài nguyên.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Winding / unwinding | Tạo lời gọi và chờ / trả kết quả và tiếp tục caller. |
| Base / recursive case | Không gọi tiếp / gọi nhỏ hơn và ghép. |
| Dừng toán học / chạy được | Có tiến tới cơ sở / còn phụ thuộc stack và miền kiểu. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-6-5]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Quy tắc | Điều kiện |
|---|---|
| 0!=1 | Cơ sở factorial |
| n!=n*(n−1)! | n>0; giới hạn long trong bài n≤20 |
| Calls fact(n) | n+1 với base 0, không gọi thừa |
| sum(0)=0;sum(n)=n+sum(n−1) | n≥0, không tràn |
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
fact(3) bằng bao nhiêu?

:::answer 6
3*2*1, cơ sở 0!=1.
:::

:::
:::quiz Câu 2
Với base 0, fact(3) có mấy lời gọi fact?

:::answer 4
n 3,2,1,0; tính cả cơ sở.
:::

:::
:::quiz Câu 3
sum(0) theo định nghĩa tổng rỗng?

:::answer 0
Khác giai thừa 0!=1.
:::

:::
:::quiz Câu 4
In trước gọi f(n−1), n 2: thứ tự?

:::answer 2 1 0
Lệnh in trước chạy khi gọi xuống.
:::

:::
:::quiz Câu 5
In sau gọi f(n−1), n 2: thứ tự?

:::answer 0 1 2
Lệnh in sau chờ callee trả về.
:::

:::
:::quiz Câu 6
digits(10) theo chia 10 và base<10?

:::answer 2
10→1; cơ sở 1 chữ số, cộng 1.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §9.1](https://math.hws.edu/javanotes/c9/s1.html) — Đã mở: đệ quy, trường hợp cơ sở, xử lý bài toán nhỏ hơn và thuật toán đệ quy.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: bản sao giá trị tham số trong lời gọi.
