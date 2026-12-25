---
id: v1-3-1
section: "3.1"
vol: 1
chapter: 3
title: Primitive Types and Variables
titleVi: Kiểu nguyên thủy và biến
sessions: [10]
clo: [CLO1, CLO3, CLO6]
exams: [PT1, PE]
tag: core
prereq: [v1-2-5]
next: [v1-3-2]
---

# 3.1 Kiểu nguyên thủy và biến (Primitive Types and Variables)

## Thử ngay · Lưu điểm trước và sau một lượt chơi

Bạn có 8 điểm, sau đó nhặt thêm 3 đồng xu. Mỗi đồng xu được 1 điểm. Làm thế nào để cuối lượt vẫn in được cả điểm cũ và điểm mới?

```java
public class Main {

    public static void main(String[] args) {
        int score = 8;
        int before = score;
        score = score + 3;
        System.out.println(before);
        System.out.println(score);
    }
}
```

```text
8
11
```

1. `int` báo rằng ta muốn giữ một số nguyên. Đặt tên cho ô đầu là `score` và ghi số 8 vào đó.
2. `before` là một ô khác. Ta chép **số 8 ở thời điểm này** vào ô thứ hai.
3. Lấy 8 cộng 3 rồi ghi 11 vào ô `score`. Lệnh này không đụng đến `before`.
4. In ô thứ hai trước rồi mới in ô đầu.

**Thử sửa.** Đổi `score + 3` thành `score - 3`. Bạn đoán màn hình sẽ in gì?

```text
8
5
```

Bị trừ điểm cũng không làm thay đổi số đã chép. Bạn thử tự viết thêm một lệnh in hiệu giữa điểm mới và điểm cũ.

:::summary Tóm tắt 1 phút
Biến là chỗ giữ một giá trị để dùng lại bằng tên. Chọn kiểu để Java biết ô đó có thể giữ những gì. Khi gán một số từ ô này sang ô kia, hai ô giữ hai bản riêng.
:::

:::goals Học xong làm được
- Khai báo biến và đặt tên theo ý nghĩa.
- Chọn kiểu cho số đếm, số đo và câu trả lời đúng hoặc sai.
- Nhận ra lúc một phép nhân cho kết quả quá lớn.
:::

:::intuition Bức tranh lớn
Hãy hình dung một biến là ô có nhãn và quy tắc chứa dữ liệu. Ô kiểu int chỉ chứa giá trị nguyên trong miền cho phép, không chứa một chuỗi tùy ý. Khi chép một số từ ô a sang ô b, hai ô vẫn độc lập: cập nhật a sau đó không tự cập nhật b.
:::

## 1. Biến là chiếc hộp có tên

Chương trình cần **nhớ** dữ liệu để dùng lại. Biến (variable) là một chiếc hộp trong bộ nhớ: có **tên** để gọi, có **kiểu** để biết chứa được gì, và bên trong có **giá trị**.

```java
int score = 8;
```

Đọc từ trái sang phải: tạo hộp chứa số nguyên (`int`), đặt tên `score`, bỏ số 8 vào.

- **Khai báo** (declaration): `int score;` mới tạo hộp, chưa bỏ gì vào.
- **Gán** (assignment): `score = 8;` bỏ giá trị vào hộp.
- **Khởi tạo** (initialization): `int score = 8;` làm cả hai trong một dòng. Đây là cách nên dùng.

Dấu `=` **không** có nghĩa là “bằng” như trong toán. Nó là mệnh lệnh: “tính vế phải, rồi cất vào hộp bên trái”. Vì vậy câu này hoàn toàn hợp lý:

```java run
public class Main {

    public static void main(String[] args) {
        int score = 8;
        score = score + 3;
        System.out.println(score);
        score = 100;
        System.out.println(score);
    }
}
```

```text
11
100
```

`score = score + 3`: lấy 8 ra, cộng 3 được 11, cất 11 vào đúng hộp đó. Số 8 cũ bị ghi đè, mất hẳn. Lần sau chỉ viết `score`, không viết lại `int`, vì hộp đã có rồi.

:::wrong Khai báo hai lần cùng một tên
```java bad
public class Main {

    public static void main(String[] args) {
        int score = 8;
        int score = 10;
        System.out.println(score);
    }
}
```

```text
Main.java:5: error: variable score is already defined in method main(String[])
        int score = 10;
            ^
1 error
```
`already defined` nghĩa là tên này đã được khai báo. Muốn đổi giá trị thì bỏ chữ `int` ở dòng hai.
:::

:::figure v1-3-1-h1
Tên và kiểu không tự đổi khi gán một giá trị mới.
:::

## 2. Chọn kiểu nào?

Khi mới học, bốn kiểu này đủ cho gần hết bài tập:

| Kiểu | Chứa | Ví dụ | Dùng cho |
|---|---|---|---|
| `int` | số nguyên | `42` | đếm, số lượng, tuổi |
| `double` | số có phần lẻ | `3.14` | điểm trung bình, cân nặng |
| `boolean` | đúng hoặc sai | `true` | trạng thái: đã trả tiền chưa? |
| `String` | chuỗi chữ | `"An"` | tên, địa chỉ |

```java run
public class Main {

    public static void main(String[] args) {
        int students = 45;
        double average = 7.25;
        boolean passed = true;
        char grade = 'B';
        String name = "Tuan";
        System.out.println(name + " | si so " + students + " | TB " + average);
        System.out.println("Dat: " + passed + " | hang " + grade);
    }
}
```

```text
Tuan | si so 45 | TB 7.25
Dat: true | hang B
```

Để ý dấu nháy: `'B'` nháy đơn là **một** ký tự (`char`), `"Tuan"` nháy kép là chuỗi (`String`).

Java có đúng **tám kiểu nguyên thủy** (primitive type). Bảng để tra:

| Kiểu | Kích thước | Khoảng giá trị |
|---|---|---|
| `byte` | 8 bit | −128 đến 127 |
| `short` | 16 bit | −32 768 đến 32 767 |
| `int` | 32 bit | khoảng −2,1 tỷ đến 2,1 tỷ |
| `long` | 64 bit | khoảng ±9,2 tỷ tỷ |
| `float` | 32 bit | số thực, đúng khoảng 7 chữ số |
| `double` | 64 bit | số thực, đúng khoảng 15 chữ số |
| `char` | 16 bit | một đơn vị ký tự, mã 0 đến 65 535 |
| `boolean` | không quy định | `true`, `false` |

`String` viết hoa chữ S và **không** nằm trong tám kiểu này. Nó là một lớp, học ở [[v1-3-3]].

:::figure v1-3-1-h2
String không có trong ba nhóm nguyên thủy này.
:::

## 3. Java giữ kiểu rất chặt

Hộp đã khai báo kiểu nào thì chỉ nhận giá trị kiểu đó:

```java bad
public class Main {

    public static void main(String[] args) {
        int age = "hai muoi";
        int price = 12.5;
        System.out.println(age + price);
    }
}
```

```text
Main.java:4: error: incompatible types: String cannot be converted to int
        int age = "hai muoi";
                  ^
Main.java:5: error: incompatible types: possible lossy conversion from double to int
        int price = 12.5;
                    ^
2 errors
```

Hai lỗi, hai lý do:

- `String cannot be converted to int`: chữ không thể biến thành số.
- `possible lossy conversion from double to int`: bỏ 12.5 vào hộp số nguyên sẽ mất phần .5, nên Java bắt bạn xác nhận.

Đây là điểm mạnh: lỗi bị bắt **trước khi chạy**, không phải lúc khách đang dùng.

Về cách viết số trực tiếp trong code (literal): số nguyên mặc định là `int`, số có dấu chấm mặc định là `double`. Số nguyên quá 2,1 tỷ phải thêm chữ `L`: `3000000000L`. Có thể thêm gạch dưới cho dễ đọc: `1_000_000`.

## 4. Phải bỏ giá trị vào trước khi đọc

```java bad
public class Main {

    public static void main(String[] args) {
        int total;
        System.out.println(total);
    }
}
```

```text
Main.java:5: error: variable total might not have been initialized
        System.out.println(total);
                           ^
1 error
```

Biến khai báo trong `main` **không** tự có số 0. Đọc một hộp chưa bỏ gì vào là lỗi biên dịch. Cách tránh: luôn khởi tạo ngay khi khai báo.

(Phần tử mảng và trường của đối tượng thì có giá trị mặc định. Bạn sẽ gặp ở chương 7 và 8.)

## 5. Chép giá trị, không phải nối hai hộp

Gán biến này cho biến kia là **chép giá trị tại thời điểm đó**. Sau đó hai hộp không liên quan gì nhau:

```java run
public class Main {

    public static void main(String[] args) {
        int a = 5;
        int b = a;
        a = 99;
        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
```

```text
a = 99
b = 5
```

| Sau dòng | a | b |
|---|---|---|
| `int a = 5;` | 5 | chưa có |
| `int b = a;` | 5 | 5 |
| `a = 99;` | 99 | **5** |

Hiểu điều này thì đổi chỗ hai biến không còn khó. Cần một hộp tạm, giống như đổi nước giữa hai ly phải có ly thứ ba:

```java run
public class Main {

    public static void main(String[] args) {
        int x = 1;
        int y = 2;
        int temp = x;
        x = y;
        y = temp;
        System.out.println(x + " " + y);
    }
}
```

```text
2 1
```

Nếu viết thẳng `x = y; y = x;` thì cả hai đều thành 2, vì giá trị cũ của `x` đã bị ghi đè trước khi kịp cất.

:::figure v1-3-1-h3
b nhận bản sao của a tại lúc gán. Khi a đổi từ 4 sang 9, b vẫn là 4; đây không phải một công thức tự cập nhật.
:::

## 6. Viết gọn: +=, ++, --

| Viết gọn | Tương đương |
|---|---|
| `x += 5;` | `x = x + 5;` |
| `x -= 5;` | `x = x - 5;` |
| `x *= 2;` | `x = x * 2;` |
| `x++;` | `x = x + 1;` |
| `x--;` | `x = x - 1;` |

Đứng riêng một dòng thì `x++` và `++x` giống nhau. Khác nhau khi nằm **trong** một biểu thức:

```java run
public class Main {

    public static void main(String[] args) {
        int a = 5;
        int b = a++;
        int c = 5;
        int d = ++c;
        System.out.println("a=" + a + " b=" + b);
        System.out.println("c=" + c + " d=" + d);
    }
}
```

```text
a=6 b=5
c=6 d=6
```

- `a++`: đưa giá trị **cũ** (5) ra dùng, rồi mới tăng. Vậy `b = 5`.
- `++c`: tăng **trước**, rồi đưa giá trị mới (6) ra. Vậy `d = 6`.

Đề trắc nghiệm rất thích chỗ này. Khi tự viết code thì để `x++` riêng một dòng cho khỏi nhầm.

## 7. Số quá lớn thì tràn

`int` chỉ chứa tới 2 147 483 647. Cộng thêm 1 không báo lỗi mà **quay vòng** về số âm nhỏ nhất, như công tơ mét xe máy nhảy từ 99999 về 00000:

```java run
public class Main {

    public static void main(String[] args) {
        int max = 2_147_483_647;
        System.out.println(max + 1);
        int days = 1_000_000 * 3_000;
        System.out.println(days);
        long ok = 1_000_000L * 3_000;
        System.out.println(ok);
    }
}
```

```text
-2147483648
-1294967296
3000000000
```

Đây gọi là **tràn số** (overflow). Chỉ dùng `long` cho biến nhận là chưa đủ: `long x = 1_000_000 * 3_000;` vẫn sai, vì hai số `int` nhân với nhau đã tràn **trước** khi cất vào `long`. Phải thêm `L` vào một số trong phép nhân.

:::figure v1-3-1-h4
Phải xem phép tính trung gian, không chỉ kiểu biến nhận cuối.
:::

## 8. Đặt tên và hằng số

Tên biến bắt đầu bằng chữ thường, các từ sau viết hoa chữ đầu: `totalPrice`, `studentCount`. Tên phải nói được bên trong chứa gì: `minutes` tốt hơn `m`. Không bắt đầu bằng chữ số, không có dấu cách, không trùng từ khóa như `class`, `int`.

Giá trị không bao giờ đổi thì thêm `final` và viết HOA:

```java bad
public class Main {

    public static void main(String[] args) {
        final double VAT = 0.1;
        VAT = 0.08;
        System.out.println(VAT);
    }
}
```

```text
Main.java:5: error: cannot assign a value to final variable VAT
        VAT = 0.08;
        ^
1 error
```

`final` khóa hộp sau lần gán đầu tiên. Nhờ vậy không ai vô tình đổi thuế suất giữa chương trình.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** String là kiểu nguyên thủy thứ chín. **Đúng:** String là lớp và là kiểu tham chiếu.
- **Sai:** Biến số khai báo trong `main` tự có sẵn số 0. **Đúng:** Bạn phải gán cho biến đó một giá trị trước khi đọc.
- **Sai:** Cứ lưu kết quả vào `long` là tránh được tràn số. **Đúng:** Đổi một bên sang `long` trước khi nhân và kiểm xem tích có vừa kiểu này không.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Khai báo / khởi tạo | Giới thiệu biến / gán giá trị ban đầu. |
| final / immutable | Không gán lại biến / đối tượng không đổi nội dung. |
| int / long | 32 bit / 64 bit có dấu chấm phẩy cả hai đều có thể tràn. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Chọn kiểu và literal {level=2 dang=D1}
Lưu số lượt 12, tổng lớn 3000000000, nhiệt độ 23,5 và cờ đã xong.

```java run
public class Main {

    public static void main(String[] args) {
        int count = 12;
        long total = 3000000000L;
        double temp = 23.5;
        boolean done = true;
        System.out.print(count + " " + total + " " + temp + " " + done);
    }
}
```

:::solution
```text
12 3000000000 23.5 true
```

**Nhận dạng.** Chọn theo dữ liệu cần lưu.

**Giải.**

1. Số lượt nhỏ dùng `int`. Ba tỷ vượt giới hạn của `int` nên cần `long` cùng chữ `L`.
2. Nhiệt độ có phần lẻ dùng `double`. Trạng thái đã xong dùng `boolean`.

**Kiểm tra.** Xem bốn phần in theo thứ tự khai báo. Chữ `L` chỉ hướng dẫn Java, không xuất hiện khi in.

**Đáp số.** `12 3000000000 23.5 true`
:::

:::

:::example Ví dụ 2 — Khai báo rồi cập nhật {level=2 dang=D2}
count ban đầu là 4, thêm 3 rồi giảm 1.

```java run
public class Main {

    public static void main(String[] args) {
        int count = 4;
        count = count + 3;
        count--;
        System.out.print(count);
    }
}
```

:::solution
```text
6
```

**Nhận dạng.** Cộng rồi giảm.

**Giải.**

1. Bắt đầu ở 4. Lấy 4 cộng 3 được 7, ghi lại vào `count`.
2. Hai dấu trừ liền nhau làm giảm một, từ 7 còn 6.

**Kiểm tra.** Tổng thay đổi là thêm 2 so với ban đầu.

**Đáp số.** `6`.
:::

:::

:::example Ví dụ 3 — Hai biến nguyên thủy {level=2 dang=D3}
Thực hiện a=6, b=a rồi a=10.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 6,
            b = a;
        a = 10;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
10 6
```

**Nhận dạng.** Hai biến số giữ hai bản riêng.

**Giải.**

1. Khi sao chép, `a` đang giữ 6 nên `b` nhận 6.
2. Lệnh tiếp theo chỉ ghi 10 vào `a`.

**Kiểm tra.** Giống hai ô điểm đầu bài, số cũ vẫn còn ở ô thứ hai.

**Đáp số.** a bằng `10`, b bằng `6`.
:::

:::

:::example Ví dụ 4 — Đọc biến cục bộ chưa gán {level=2 dang=D4}
Biến cục bộ n chưa khởi tạo có tự được đọc như số 0 không?

```java bad
public class Main {

    public static void main(String[] args) {
        int n;
        System.out.print(n);
    }
}
```

:::solution
```text
Main.java:5: error: variable n might not have been initialized
        System.out.print(n);
                         ^
1 error
```

**Nhận dạng.** Tìm lần đầu đọc biến.

**Giải.**

1. `int n;` chỉ khai báo tên và kiểu.
2. Lệnh in cần một số cụ thể nhưng chưa có dòng nào cho `n` giá trị.

**Kiểm tra.** Nếu muốn bắt đầu bằng 0, hãy tự ghi `int n = 0;`.

**Đáp số.** Lỗi biên dịch: n có thể chưa được khởi tạo.
:::

:::

:::example Ví dụ 5 — Gán lại final {level=2 dang=D5}
Khai báo final limit=5 rồi cố gán limit=6.

```java bad
public class Main {

    public static void main(String[] args) {
        final int limit = 5;
        limit = 6;
    }
}
```

:::solution
```text
Main.java:5: error: cannot assign a value to final variable limit
        limit = 6;
        ^
1 error
```

**Nhận dạng.** Tìm dấu hiệu cấm gán lại.

**Giải.**

1. `final` đi cùng `limit`. Giá trị đầu tiên là 5.
2. Lệnh gán 6 cố thay giá trị đã có nên trình dịch từ chối.

**Kiểm tra.** Lỗi xảy ra dù cả 5 và 6 đều nằm trong khoảng số nguyên.

**Đáp số.** Lỗi biên dịch vì gán lại biến `final`.
:::

:::

:::example Ví dụ 6 — Tràn tại cực đại int {level=2 dang=D6}
Cộng 1 vào Integer.MAX_VALUE.

```java run
public class Main {

    public static void main(String[] args) {
        int x = Integer.MAX_VALUE;
        System.out.print(x + 1);
    }
}
```

:::solution
```text
-2147483648
```

**Nhận dạng.** Đang ở số lớn nhất có thể giữ.

**Giải.**

1. `Integer.MAX_VALUE` là 2 147 483 647.
2. Cộng 1 vượt giới hạn. Khi chỉ giữ 32 bit, kết quả quay về số nhỏ nhất của `int`.

**Kiểm tra.** Đối chiếu với đầu dưới của hàng `int` trong bảng.

**Đáp số.** `-2147483648`.
:::

:::

:::example Ví dụ 7 — Nâng kiểu trước phép nhân {level=3 dang=D7}
So long a=50000*50000 với long b=50000L*50000.

```java run
public class Main {

    public static void main(String[] args) {
        long a = 50000 * 50000;
        long b = 50000L * 50000;
        System.out.println(a);
        System.out.print(b);
    }
}
```

:::solution
```text
-1794967296
2500000000
```

**Nhận dạng.** Kiểu của phép nhân được chọn trước khi lưu kết quả.

**Giải.**

1. Dòng đầu nhân hai `int` nên 2 500 000 000 vượt giới hạn. Trừ đi 4 294 967 296 cho ra số âm được lưu.
2. Dòng sau có `L` nên phép nhân dùng `long` ngay từ đầu.

**Kiểm tra.** Năm mươi nghìn bình phương phải dương. Dòng âm là dấu hiệu cần kiểm tra tràn số.

**Đáp số.** Hai dòng `-1794967296` và `2500000000`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Xác định miền giá trị và đơn vị từ IPO.
2. Chọn kiểu đủ miền và tên diễn đạt đúng vai trò.
3. Khai báo, gán giá trị rồi mới đọc biến cục bộ.
4. Vết từng phép cập nhật; tách giá trị biểu thức khỏi giá trị biến nếu có ++ hoặc --.
5. Kiểm cả phép toán trung gian, các biên lớn và yêu cầu độ chính xác.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Thẻ học sinh {level=1}
Khai báo biến lưu họ tên, tuổi, chiều cao (mét), có phải đoàn viên không. In mỗi thứ một dòng.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        String name = "Nguyen Van An";
        int age = 19;
        double height = 1.72;
        boolean member = true;
        System.out.println("Ten: " + name);
        System.out.println("Tuoi: " + age);
        System.out.println("Cao: " + height);
        System.out.println("Doan vien: " + member);
    }
}
```

```text
Ten: Nguyen Van An
Tuoi: 19
Cao: 1.72
Doan vien: true
```

Chiều cao dùng `double` vì có phần lẻ. Dùng dấu chấm `1.72`, không dùng dấu phẩy.
:::
:::

:::exercise Bài 2. Đoán rồi kiểm {level=2}
Không chạy máy, ghi giá trị cuối của `a`, `b`, `c`:

```java
int a = 3;

int b = a;

a += 4;

b = a++;

int c = a - b;
```

:::hint
Lập bảng ba cột, mỗi dòng code một hàng. Cẩn thận ở `b = a++`.
:::

:::solution
| Sau dòng | a | b | c |
|---|---|---|---|
| `int a = 3;` | 3 | | |
| `int b = a;` | 3 | 3 | |
| `a += 4;` | 7 | 3 | |
| `b = a++;` | 8 | 7 | |
| `int c = a - b;` | 8 | 7 | 1 |

```java run
public class Main {

    public static void main(String[] args) {
        int a = 3;
        int b = a;
        a += 4;
        b = a++;
        int c = a - b;
        System.out.println(a + " " + b + " " + c);
    }
}
```

```text
8 7 1
```
:::
:::

:::exercise Bài 3. Giây trong một năm {level=2}
Tính số mili giây trong 365 ngày. Nếu ra số âm hoặc số lạ thì giải thích và sửa.

:::hint
365 × 24 × 60 × 60 × 1000 là hơn 31 tỷ. `int` chứa được bao nhiêu?
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int wrong = 365 * 24 * 60 * 60 * 1000;
        long right = 365L * 24 * 60 * 60 * 1000;
        System.out.println(wrong);
        System.out.println(right);
    }
}
```

```text
1471228928
31536000000
```

Chữ `L` đặt ở số **đầu tiên**. Java nhân từ trái sang phải, nên đặt `L` ở cuối thì phần đầu có thể đã tràn rồi.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Java có bao nhiêu kiểu nguyên thủy?

:::answer 8
Bốn kiểu số nguyên có dấu, hai kiểu số gần đúng, `char` và `boolean`.
:::

:::
:::quiz Câu 2
`char` có lưu số âm không?

:::answer Không
Mã của nó nằm từ 0 đến 65 535.
:::

:::
:::quiz Câu 3
Số lớn nhất của `byte` là bao nhiêu?

:::answer 127
Đây là kiểu số nguyên có dấu 8 bit, bắt đầu ở −128.
:::

:::
:::quiz Câu 4
Chép 2 từ `a` sang `b` rồi tăng `a`. `b` còn bao nhiêu?

:::answer 2
Hai ô giữ hai bản riêng.
:::

:::
:::quiz Câu 5
Gán tích `50000 * 50000` sang `long` có tránh tràn không?

:::answer Không
Phép nhân đã diễn ra trước. Cần dùng `50000L` ngay trong phép tính.
:::

:::
:::quiz Câu 6
Đã khai báo `final int n = 3;` thì còn gán 4 cho `n` được không?

:::answer Không
Từ khóa `final` ngăn việc gán lại.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Nội dung | Quy tắc |
|---|---|
| byte, short, int, long | Số nguyên có dấu 8, 16, 32, 64 bit |
| char | 0..65535; một đơn vị mã UTF-16 |
| float, double | Số dấu phẩy động gần đúng 32, 64 bit |
| boolean | true hoặc false |
| Biến cục bộ | Gán trước khi đọc |
| Cập nhật | Phân biệt giá trị của x++ và ++x khi dùng trong biểu thức |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| primitive type | kiểu nguyên thủy |
| variable | biến |
| declaration | khai báo |
| initialization | khởi tạo |
| literal | giá trị viết trực tiếp |
| overflow | tràn số |
| definite assignment | chắc chắn đã gán |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Gán giá trị nguyên thủy tạo hai biến độc lập
**Điều kiện.** a và b là biến nguyên thủy; a đã có giá trị và phép gán b=a hợp lệ về kiểu trong miền đang xét.

**Kết luận.** b nhận bản sao giá trị hiện tại của a. Gán lại a sau đó không tự đổi b; phép gán không tạo quan hệ “b luôn bằng a”.

**Nếu bỏ điều kiện.** Với hai biến tham chiếu cùng mảng, phép gán vẫn sao chép giá trị, nhưng hai giá trị tham chiếu cùng trỏ một đối tượng. Sửa phần tử qua a khi ấy có thể được quan sát qua b.
:::

:::proof Giải thích quy tắc
Phép gán chép một giá trị ở thời điểm lệnh chạy. Giá trị nguyên thủy không chứa một đối tượng dùng chung, nên hai ô biến không có cơ chế cập nhật lẫn nhau.
:::
:::

:::recall Dùng lại kiến thức
Token ở [[v1-1-4]]; phép gán và trạng thái ở [[v1-2-4]].
:::

## Nguồn đối chiếu

- [JLS21 Ch 4](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 2.2](https://math.hws.edu/javanotes/c2/s2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Variables](https://java-programming.mooc.fi/part-1/4-variables/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Integer 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
