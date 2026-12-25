---
id: v1-6-1
section: "6.1"
vol: 1
chapter: 6
title: Method Basics and Overloading
titleVi: Khai báo, gọi và nạp chồng
sessions: [26]
clo: [CLO1, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-5-4]
next: [v1-6-2]
---

# 6.1 Khai báo, gọi và nạp chồng (Method Basics and Overloading)

## Thử ngay · Tính tiền nhiều hộp bánh bằng một tên gọi

Mỗi hộp bánh giá 15 nghìn. Thay vì nhân lại ở nhiều chỗ, bạn muốn có một chỗ tên cost để hỏi tiền của 3 hộp. Dòng cuối sẽ in bao nhiêu?

```java
public class Main {

    public static void main(String[] args) {
        int boxes = 3;
        int total = cost(boxes);
        System.out.println("Phai tra: " + total);
    }

    static int cost(int count) {
        return count * 15000;
    }
}
```

```text
Phai tra: 45000
```

1. `boxes=3` là dữ liệu đầu vào của lần tính này.
2. `cost(boxes)` gọi phần việc có tên cost và gửi giá trị 3.
3. Bên trong cost, biến count nhận 3; count*15000 được 45000. `return` gửi con số ấy về chỗ đã gọi.
4. `total` nhận 45000, rồi main quyết định in nó. cost không tự in ra.

**Thử sửa.** Đổi `int boxes = 3;` thành `int boxes = 0;`. Nếu không lấy hộp nào, cost trả lại số nào?

```text
Phai tra: 0
```

Gửi 0 thì count nhận 0; phép nhân cho 0 và return gửi 0 về. Bạn vừa dùng lại cùng một phần việc với dữ liệu khác. Phần việc có tên như cost gọi là phương thức (method).

:::summary Tóm tắt 1 phút
Khi một phần việc cần dùng lại hoặc làm chương trình dễ đọc hơn, hãy đặt nó vào phương thức. Bạn gửi dữ liệu vào qua tham số và có thể nhận một kết quả qua return. Bài này còn giải thích vì sao hai phương thức cùng tên có thể hợp lệ khi nhận loại dữ liệu khác nhau.
:::

:::goals Học xong làm được
- Viết và gọi được một phương thức nhỏ có tên dễ hiểu.
- Phân biệt trả kết quả về với in kết quả ra màn hình.
- Đọc được cách Java chọn một trong các phương thức cùng tên.
:::

:::intuition Bức tranh lớn
Hãy coi cost là quầy tính tiền: bạn đưa số hộp, quầy trả tổng tiền. Người dùng quầy không cần chép lại công thức mỗi lần. Điều quan trọng là tên quầy, nó nhận gì và nó trả gì; thân phương thức là nơi thực hiện cách tính.
:::

## 1. Vì sao cần phương thức?

Bạn cần in một đường kẻ ở ba chỗ. Chép lại lệnh in ba lần thì được, nhưng đổi ý thì phải sửa ba chỗ. **Phương thức** (method, hay gọi là hàm) là một đoạn code được **đặt tên**. Viết một lần, gọi bằng tên bao nhiêu lần cũng được.

```java run
public class Main {

    static void line() {
        System.out.println("----------");
    }

    public static void main(String[] args) {
        line();
        System.out.println("HOA DON");
        line();
    }
}
```

```text
----------
HOA DON
----------
```

Hai việc tách biệt:

- **Khai báo** (viết ra cách làm): khối `static void line() { ... }`. Nó nằm trong lớp nhưng **ngoài** `main`. Chỉ khai báo thì chưa có gì chạy.
- **Gọi** (bảo máy làm): `line();`. Lúc này máy mới nhảy vào thân phương thức, chạy xong thì quay về đúng chỗ vừa gọi.

Bấm **Chạy từng dòng** để thấy máy nhảy lên rồi quay về.

:::wrong Viết phương thức bên trong main
```java bad
public class Main {
    static void unused() {
    }
    public static void main(String[] args) {
        static void line() {
            System.out.println("---");
        }
        line();
    }
}
```

```text
Main.java:5: error: illegal start of expression
        static void line() {
        ^
Main.java:8: error: invalid method declaration; return type required
        line();
        ^
Main.java:10: error: class, interface, enum, or record expected
}
^
3 errors
```
Java không cho phép lồng phương thức. Thông báo lỗi hơi khó hiểu (`illegal start of expression`), nên hễ thấy nó ở dòng khai báo phương thức thì đếm lại ngoặc nhọn của `main`.
:::

## 2. Tham số: đưa dữ liệu vào

Phương thức hữu ích hơn khi nhận dữ liệu. Trong ngoặc tròn ghi kiểu và tên của thứ sẽ nhận:

```java run
public class Main {

    static void greet(String name, int times) {
        for (int i = 0; i < times; i++) {
            System.out.println("Chao " + name);
        }
    }

    public static void main(String[] args) {
        greet("An", 2);
        greet("Binh", 1);
    }
}
```

```text
Chao An
Chao An
Chao Binh
```

- `String name, int times` là **tham số** (parameter): hộp trống chờ dữ liệu.
- `"An", 2` là **đối số** (argument): giá trị thật bỏ vào lúc gọi.

Bỏ vào theo **thứ tự**: giá trị thứ nhất vào hộp thứ nhất. Thiếu, thừa hoặc sai kiểu đều bị báo lỗi:

```java bad
public class Main {

    static void greet(String name, int times) {
        System.out.println(name + times);
    }

    public static void main(String[] args) {
        greet(2, "An");
    }
}
```

```text
Main.java:8: error: incompatible types: int cannot be converted to String
        greet(2, "An");
              ^
Note: Some messages have been simplified; recompile with -Xdiags:verbose to get full output
1 error
```

## 3. return: lấy kết quả ra

Một phương thức có thể trả lại một giá trị cho nơi gọi. Khi đó thay `void` bằng **kiểu của kết quả**, và dùng `return`:

```java run
public class Main {

    static int area(int w, int h) {
        int s = w * h;
        return s;
    }

    public static void main(String[] args) {
        int room = area(4, 5);
        System.out.println("Phong: " + room);
        System.out.println("Hai phong: " + (area(4, 5) + area(3, 3)));
    }
}
```

```text
Phong: 20
Hai phong: 29
```

Hãy đọc `area(4, 5)` như một **chỗ giữ số**: máy chạy vào trong, tính ra 20, rồi thay cả cụm `area(4, 5)` bằng `20`. Vì vậy dùng nó được ở bất kỳ đâu cần một số `int`.

`return` làm hai việc: đưa giá trị ra **và** kết thúc phương thức ngay lập tức. Lệnh viết sau `return` không bao giờ chạy.

:::figure v1-6-1-h1
square nhận 4, tính 4*4 và trả 16; main có thể tiếp tục dùng 16.
:::

## 4. In ra và trả về là hai chuyện khác nhau

Đây là chỗ nhầm nhiều nhất khi mới học phương thức:

```java run
public class Main {

    static void printSquare(int x) {
        System.out.println(x * x);
    }

    static int square(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        printSquare(3);
        int total = square(3) + square(4);
        System.out.println(total);
    }
}
```

```text
9
25
```

`printSquare` cho **người** xem số 9. `square` đưa số 9 cho **chương trình** dùng tiếp. Thử cộng kết quả của phương thức `void` thì máy từ chối:

```java bad
public class Main {

    static void printSquare(int x) {
        System.out.println(x * x);
    }

    public static void main(String[] args) {
        int total = printSquare(3) + 1;
        System.out.println(total);
    }
}
```

```text
Main.java:8: error: 'void' type not allowed here
        int total = printSquare(3) + 1;
                               ^
1 error
```

Ngược lại, gọi `square(3);` một mình rồi thôi thì không có gì hiện ra: kết quả được trả về nhưng không ai nhận.

:::remember
Đề nói “viết phương thức **tính / trả về**...” thì dùng `return`. Đề nói “viết phương thức **in**...” thì dùng `void` và `println`. Khi phân vân, chọn `return`: nơi gọi muốn in thì tự in.
:::

:::figure v1-6-1-h4
Return đưa giá trị cho nơi gọi; println ghi chữ lên màn hình.
:::

## 5. Mọi đường đi đều phải có return

```java bad
public class Main {

    static int max(int a, int b) {
        if (a > b) {
            return a;
        }
    }

    public static void main(String[] args) {
        System.out.println(max(3, 5));
    }
}
```

```text
Main.java:7: error: missing return statement
    }
    ^
1 error
```

Nếu `a > b` sai thì phương thức kết thúc mà không trả gì. `missing return statement` chính là lời nhắc đó. Thêm `return b;` ở cuối là xong. Không cần `else`, vì trường hợp `a > b` đã thoát ra từ trước.

## 6. Nạp chồng: cùng tên, khác tham số

Java cho phép nhiều phương thức **cùng tên** nếu danh sách kiểu tham số khác nhau. Đây là **nạp chồng** (overloading).

```java run
public class Main {

    static int add(int a, int b) {
        return a + b;
    }

    static int add(int a, int b, int c) {
        return a + b + c;
    }

    static double add(double a, double b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(1, 2));
        System.out.println(add(1, 2, 3));
        System.out.println(add(1.5, 2));
    }
}
```

```text
3
6
3.5
```

Máy chọn bản nào dựa vào **số lượng và kiểu** của đối số, quyết định ngay lúc biên dịch. Lời gọi cuối có một số thực nên chọn bản `double`, số 2 tự thành 2.0.

`System.out.println` bạn dùng hằng ngày cũng được nạp chồng: có bản cho `int`, bản cho `String`, bản cho `boolean`...

:::figure v1-6-1-h2
Nhìn tên cùng các kiểu trong ngoặc để phân biệt overload, không nhìn tên a, b.
:::

Chỉ khác **kiểu trả về** hoặc chỉ khác **tên tham số** thì không được:

```java bad
public class Main {

    static int half(int x) {
        return x / 2;
    }

    static double half(int y) {
        return y / 2.0;
    }

    public static void main(String[] args) {
        System.out.println(half(5));
    }
}
```

```text
Main.java:7: error: method half(int) is already defined in class Main
    static double half(int y) {
                  ^
1 error
```

Nhìn `half(5)`, máy không có cách nào biết bạn muốn bản nào.

:::figure v1-6-1-h3
3 là int nên bản nhận int được chọn nếu có; việc chọn diễn ra trước lúc chạy.
:::

Tên phương thức nên là **động từ**: `calculateTotal`, `printMenu`. Phương thức trả `boolean` thì đặt như câu hỏi: `isEven`, `hasTicket`.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Đặt khai báo phương thức bên trong main. **Nên viết:** Đặt nó trong lớp, ngang cấp với main.
- **Dễ viết nhầm:** Đổi tên x thành y để tạo overload. **Nên viết:** Phải khác kiểu, thứ tự kiểu hoặc số lượng tham số.
- **Dễ viết nhầm:** In kết quả nhưng caller cần cộng tiếp nó. **Nên viết:** Return giá trị; main nhận rồi tự chọn có in hay không.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Parameter / argument | Biến nhận trong khai báo / biểu thức gửi khi gọi. |
| Return / print | Đưa giá trị cho caller / ghi chữ ra console. |
| Overload / khác return | Khác chữ ký hợp lệ / chỉ khác return không đủ. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Gọi phương thức void {level=1 dang=D1}
Viết một lời chào dùng lại cho nhiều người.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void greet(String name) {
        System.out.print("Hello " + name);
    }

    public static void main(String[] args) {
        greet("Lan");
    }
}
```

:::solution
```text
Hello Lan
```

**Đọc từng bước.**

1. greet nhận chuỗi Lan vào name.
2. Thân phương thức ghép Hello với name rồi in. Vì dùng void, nó không gửi một giá trị về cho main.

**Đáp số.** Hello Lan.
:::

:::

:::example Ví dụ 2 — Giá trị trả về dùng tiếp {level=1 dang=D2}
Lấy bình phương 4 rồi cộng thêm 1 trong main.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int square(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        int result = square(4) + 1;
        System.out.print(result);
    }
}
```

:::solution
```text
17
```

**Đọc từng bước.**

1. square(4) tính 4*4 và return 16.
2. Biểu thức ở main tiếp tục 16+1 thành 17 rồi gán result. Đây là lý do cần return chứ không chỉ print.

**Đáp số.** 17.
:::

:::

:::example Ví dụ 3 — Hai tham số {level=2 dang=D3}
Gửi hai số 9 và 4 vào phương thức tìm số nhỏ hơn.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int min(int a, int b) {
        return a < b ? a : b;
    }

    public static void main(String[] args) {
        System.out.print(min(9, 4));
    }
}
```

:::solution
```text
4
```

**Đọc từng bước.**

1. Đối số đầu 9 vào a, đối số sau 4 vào b; vị trí phải giữ đúng.
2. 9<4 sai nên biểu thức chọn b=4 và trả về.

**Đáp số.** 4.
:::

:::

:::example Ví dụ 4 — Khớp chính xác {level=2 dang=D4}
Có hai phương thức show nhận hai kiểu khác nhau.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void show(int x) {
        System.out.print("int");
    }

    static void show(double x) {
        System.out.print("double");
    }

    public static void main(String[] args) {
        show(3);
        System.out.print(",");
        show(3.0);
    }
}
```

:::solution
```text
int,double
```

**Đọc từng bước.**

1. Literal 3 có kiểu int nên show(3) in int.
2. Literal 3.0 có kiểu double nên show(3.0) in double. Dấu phẩy ở main chỉ ngăn hai kết quả cho dễ nhìn.

**Đáp số.** int, double.
:::

:::

:::example Ví dụ 5 — Mở rộng kiểu cơ bản {level=2 dang=D5}
Không có show(int); chỉ có bản long và double.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void show(long x) {
        System.out.print("long");
    }

    static void show(double x) {
        System.out.print("double");
    }

    public static void main(String[] args) {
        show(3);
    }
}
```

:::solution
```text
long
```

**Đọc từng bước.**

1. Số 3 kiểu int có thể chuyển rộng sang cả long lẫn double.
2. Trong cặp này, Java chọn show(long) cụ thể hơn nên in long. Không phải giá trị 3 tự đổi kiểu ngẫu nhiên.

**Đáp số.** long.
:::

:::

:::example Ví dụ 6 — Khác số tham số {level=2 dang=D6}
Cùng tên add nhưng lần này ta gửi hai số, lần sau gửi ba số.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int add(int a, int b) {
        return a + b;
    }

    static int add(int a, int b, int c) {
        return a + b + c;
    }

    public static void main(String[] args) {
        System.out.println(add(2, 5));
        System.out.print(add(2, 5, 4));
    }
}
```

:::solution
```text
7
11
```

**Đọc từng bước.**

1. add(2,5) khớp bản hai tham số và trả 7.
2. add(2,5,4) khớp bản ba tham số và trả 11. Số đối số giúp phân biệt ngay.

**Đáp số.** 7 rồi 11.
:::

:::

:::example Ví dụ 7 — Return type không đủ {level=3 dang=D7}
Hai khai báo f nhận cùng một int nhưng trả hai kiểu khác nhau có được không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java bad
public class Main {

    static int f(int x) {
        return x;
    }

    static double f(int x) {
        return x;
    }

    public static void main(String[] args) {
        System.out.print(f(1));
    }
}
```

:::solution
```text
Main.java:7: error: method f(int) is already defined in class Main
    static double f(int x) {
                  ^
1 error
```

**Đọc từng bước.**

1. Cả hai đều có chữ ký f(int); kiểu trả int hay double không làm đầu vào khác đi.
2. Compiler báo trùng trước khi chương trình chạy. Cần đổi danh sách tham số hoặc chọn một cách trả về phù hợp.

**Đáp số.** Lỗi biên dịch trùng f(int).
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Nói phần việc bằng một câu ngắn, chẳng hạn tính tiền từ số hộp.
2. Chọn tên dễ đoán, dữ liệu cần nhận và kết quả cần trả.
3. Định nghĩa phương thức ngoài main rồi gọi bằng dữ liệu mẫu.
4. Nếu có nhiều bản cùng tên, viết ra từng danh sách kiểu đầu vào để so.
5. Thử kết quả return riêng; để main quyết định cần in gì.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Chẵn hay lẻ {level=1}
Viết `static boolean isEven(int n)`. Dùng nó để in các số chẵn từ 1 đến 10 trên một dòng.

:::solution
```java run
public class Main {

    static boolean isEven(int n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (isEven(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }
}
```

```text
2 4 6 8 10
```

`n % 2 == 0` đã là `true` hoặc `false`, nên trả thẳng. Không cần `if (...) return true; else return false;`.
:::
:::

:::exercise Bài 2. Đổi nhiệt độ {level=2}
Viết `toF(double c)` trả về độ F theo công thức F = C × 9 / 5 + 32. In bảng cho 0, 10, 20, 30, 37 độ C.

:::hint
Tham số là `double` nên phép chia giữ phần lẻ.
:::

:::solution
```java run
import java.util.Locale;
public class Main {
    static double toF(double c) {
        return c * 9 / 5 + 32;
    }
    public static void main(String[] args) {
        int[] temps = {
            0, 10, 20, 30, 37
        };
        for (int c : temps) {
            System.out.printf(Locale.US, "%d C = %.1f F%n", c, toF(c));
        }
    }
}
```

```text
0 C = 32.0 F
10 C = 50.0 F
20 C = 68.0 F
30 C = 86.0 F
37 C = 98.6 F
```

Nếu viết `9 / 5 * c` thì `9 / 5` bằng 1 và mọi kết quả đều sai.
:::
:::

:::exercise Bài 3. Ba phương thức ghép lại {level=3}
Viết `max(int a, int b)`, rồi viết `max(int a, int b, int c)` **bằng cách gọi lại** bản hai tham số. Viết thêm `middle(a, b, c)` trả số đứng giữa.

:::hint
Số lớn nhất trong ba số là `max(max(a, b), c)`. Số ở giữa bằng tổng ba số trừ đi lớn nhất và nhỏ nhất.
:::

:::solution
```java run
public class Main {

    static int max(int a, int b) {
        return a > b ? a : b;
    }

    static int max(int a, int b, int c) {
        return max(max(a, b), c);
    }

    static int middle(int a, int b, int c) {
        int min = -max(-a, -b, -c);
        return a + b + c - max(a, b, c) - min;
    }

    public static void main(String[] args) {
        System.out.println(max(4, 9, 2));
        System.out.println(middle(4, 9, 2));
    }
}
```

```text
9
4
```

Mẹo `min(a,b,c) = -max(-a,-b,-c)`: đổi dấu thì thứ tự đảo ngược.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
square(5) trả gì nếu thân là return x*x?
:::answer 25
25. Phương thức gửi con số 25 về nơi gọi; chỉ có in khi một lệnh print sử dụng nó.
:::

:::

:::quiz Câu 2
Có f(int), f(double); f(2.0) chọn bản nào?
:::answer double
Bản double vì 2.0 có kiểu double. Java không tự bỏ phần kiểu để ép xuống int.
:::

:::

:::quiz Câu 3
add(1,2,3) gửi mấy đối số?
:::answer 3
Ba đối số 1,2,3. Bản ba tham số nhận lần lượt từng giá trị và ví dụ trả tổng 6.
:::

:::

:::quiz Câu 4
Một phương thức void có làm toán hạng trong phép cộng được không?
:::answer Không
Không, vì nó không cung cấp giá trị. Bạn vẫn có thể gọi nó như một câu lệnh để thực hiện việc in hoặc tác dụng khác.
:::

:::

:::quiz Câu 5
Đổi tên tham số a thành x có làm doubleIt(4) đổi kết quả không?
:::answer Không,8
Không. Cả hai tên đều nhận giá trị 4; nếu thân vẫn nhân 2 thì kết quả vẫn 8.
:::

:::

:::quiz Câu 6
Có f(long), f(double), gửi int 1 thì ví dụ này chọn gì?
:::answer long
Bản long. Trong cặp kiểu nguyên thủy này, quy tắc chọn phương thức cụ thể hơn chọn long.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Thành phần | Quy tắc |
|---|---|
| Khai báo | static ReturnType name(Type p){...} |
| Gọi | name(argument) |
| Chữ ký cơ bản | Tên + danh sách kiểu tham số theo thứ tự |
| void | Không trả giá trị |
| Overload | Chọn lúc biên dịch từ đối số |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| method | phương thức |
| method signature | chữ ký phương thức |
| parameter | tham số |
| argument | đối số |
| return value | giá trị trả về |
| overloading | nạp chồng |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Chọn phương thức cùng tên bằng dữ liệu gửi vào
**Cần thỏa những gì?** Các phương thức không generic trong ví dụ có cùng tên, khác chữ ký; lời gọi có một phương thức phù hợp cụ thể nhất theo quy tắc Java.

**Khi đó điều gì xảy ra?** Java quyết định gọi bản nào dựa vào số lượng và kiểu đối số lúc biên dịch. Kiểu của biến nhận kết quả không tự giúp phân biệt hai phương thức chỉ khác kiểu trả về.

**Nếu viết khác đi.** int f(int) và double f(int) trong cùng lớp vẫn trùng chữ ký f(int). Không thể giữ cả hai rồi hy vọng Java chọn nhờ biến nhận là int hay double.
:::

:::proof Giải thích quy tắc
Trước khi chạy lời gọi, compiler cần biết chính xác thân phương thức nào sẽ chạy. Tên và các kiểu đầu vào là cách nhận diện trong trường hợp này; thay kiểu đầu ra không tạo thêm một danh sách đầu vào khác.
:::
:::

:::recall Dùng lại kiến thức
Phân rã việc lớn thành việc nhỏ đã có ở [[v1-2-2]]. Các kiểu int, double ở [[v1-3-1]] giúp bạn hiểu phương thức nhận/trả dữ liệu gì.
:::

## Nguồn đối chiếu

- [Oracle · Defining Methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html) — Đã mở: định nghĩa, chữ ký và overloading; kiểm chạy Java 21.
- [Javanotes 9 §4.2](https://math.hws.edu/javanotes/c4/s2.html) — Đã mở: static methods và định nghĩa chương trình.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, phạm vi và nạp chồng.
