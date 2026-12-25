---
id: v1-3-4
section: "3.4"
vol: 1
chapter: 3
title: Conversions and Typing
titleVi: Chuyển kiểu và kiểm tra kiểu
sessions: [15]
clo: [CLO2, CLO3, CLO6]
exams: [PT1, PE]
tag: core
prereq: [v1-3-3]
next: [v1-3-5]
---

# 3.4 Chuyển kiểu và kiểm tra kiểu (Conversions and Typing)

## Thử ngay · Vì sao điểm trung bình bị mất nửa điểm?

Bạn được 7 và 8. Đã chọn `double` để lưu số có phần lẻ, vậy dòng này sẽ in 7.5 hay 7.0?

```java
public class Main {

    public static void main(String[] args) {
        int total = 7 + 8;
        double average = total / 2;
        System.out.println(average);
    }
}
```

```text
7.0
```

1. `total` đang là số nguyên 15. Số 2 bên phải cũng là số nguyên.
2. Java tính `15 / 2` trước. Phép chia nguyên bỏ phần lẻ, chỉ còn 7.
3. Bây giờ mới tới lúc lưu vào `double`. Giá trị máy có trong tay chỉ còn 7 nên nó lưu 7,0.

**Thử sửa.** Đổi `total / 2` thành `total / 2.0`. Bạn đoán màn hình sẽ in gì?

```text
7.5
```

Dấu chấm trong `2.0` làm phép chia ngay từ đầu đã giữ được phần lẻ. Bạn có thể kiểm ngược bằng cách nhân trung bình với số điểm để lấy lại tổng.

:::summary Tóm tắt 1 phút
Trước khi hỏi kết quả được lưu ở đâu, hãy xem hai số tham gia phép tính thuộc kiểu gì. Đổi kiểu quá muộn có thể làm mất phần lẻ. Còn nếu thứ bạn nhận được là chữ, hãy đọc nó thành số trước khi tính.
:::

:::goals Học xong làm được
- Chọn chỗ cần đổi kiểu trước phép chia hoặc nhân.
- Đổi chữ số thành số để tính rồi chuyển kết quả thành chữ.
- Giải thích vì sao khai báo bằng `var` vẫn có thể bị báo sai kiểu.
:::

:::intuition Bức tranh lớn
Hãy coi chuyển kiểu như đổi cách ghi một lượng. Đổi sang một “hộp” có miền lớn hơn không đồng nghĩa nó ghi chính xác từng giá trị cũ: double có miền rất rộng nhưng số bit độ chính xác hữu hạn. Thứ tự cũng quan trọng: làm tròn hoặc mất bit trước rồi đổi hộp không lấy lại được thông tin.
:::

:::figure v1-3-4-h1
Miền biểu diễn rộng hơn không có nghĩa mọi số nguyên cũ đều biểu diễn chính xác.
:::

## 1. Đổi sang kiểu rộng hơn: tự động

Đổ nước từ ly nhỏ sang ly lớn thì không lo tràn. Java cho phép tự động đổi theo chiều này:

`byte → short → int → long → float → double`

```java run
public class Main {

    public static void main(String[] args) {
        int whole = 7;
        double real = whole;
        long big = whole;
        System.out.println(real);
        System.out.println(big);
    }
}
```

```text
7.0
7
```

`7` thành `7.0`, giá trị không đổi. Gọi là chuyển kiểu nới rộng (widening).

## 2. Đổi sang kiểu hẹp hơn: phải tự nhận trách nhiệm

Chiều ngược lại có thể mất dữ liệu nên Java bắt bạn viết rõ kiểu trong ngoặc. Đó là **ép kiểu** (cast):

```java run
public class Main {

    public static void main(String[] args) {
        double score = 8.9;
        int cut = (int) score;
        long rounded = Math.round(score);
        System.out.println("Ep kieu: " + cut);
        System.out.println("Lam tron: " + rounded);
        System.out.println("So am: " + (int) -8.9);
    }
}
```

```text
Ep kieu: 8
Lam tron: 9
So am: -8
```

`(int)` **cắt bỏ** phần lẻ, không làm tròn: 8.9 thành 8, −8.9 thành −8. Muốn làm tròn đúng nghĩa thì dùng `Math.round`.

Ép về kiểu quá nhỏ cho ra số vô nghĩa:

```java run
public class Main {

    public static void main(String[] args) {
        int n = 300;
        byte b = (byte) n;
        System.out.println(b);
    }
}
```

```text
44
```

`byte` chỉ có 256 giá trị nên 300 quay vòng còn 300 − 256 = 44.

## 3. Trong biểu thức, bên hẹp theo bên rộng

Khi hai kiểu gặp nhau trong một phép tính, Java đổi bên hẹp sang bên rộng rồi mới tính. Quan trọng: việc này xét **từng phép tính một**, không xét cả dòng.

```java run
public class Main {
    public static void main(String[] args) {
        int total = 7;
        int count = 2;
        double a = total / count;
        double b =(double) total / count;
        double c =(double)(total / count);
        double d = total * 1.0 / count;
        System.out.println(a + " " + b + " " + c + " " + d);
    }
}
```

```text
3.0 3.5 3.0 3.5
```

| Biểu thức | Máy làm | Kết quả |
|---|---|---|
| `total / count` | 7 / 2 = **3**, rồi đổi thành 3.0 | 3.0 |
| `(double) total / count` | đổi 7 thành 7.0, rồi 7.0 / 2 | 3.5 |
| `(double) (total / count)` | 7 / 2 = **3** trước, đổi sau | 3.0 |
| `total * 1.0 / count` | 7.0 / 2 | 3.5 |

:::remember
Phần lẻ đã mất thì đổi kiểu sau đó không lấy lại được. Phải ép kiểu **trước** phép chia.
:::

:::figure v1-3-4-h2
Phần lẻ bị mất ở phép chia int. Cast sau đó chỉ đổi số 3 thành 3.0; không khôi phục 3.5.
:::

:::wrong Kiểu byte và short tự lên int
```java bad
public class Main {

    public static void main(String[] args) {
        byte a = 10;
        byte b = 20;
        byte sum = a + b;
        System.out.println(sum);
    }
}
```

```text
Main.java:6: error: incompatible types: possible lossy conversion from int to byte
        byte sum = a + b;
                     ^
1 error
```
Cộng hai `byte` cho ra `int`. Muốn cất lại vào `byte` phải viết `(byte) (a + b)`. Đơn giản nhất: cứ dùng `int` cho số nguyên.
:::

## 4. Chữ sang số và ngược lại

`"42"` là hai ký tự, không phải số 42. Không ép kiểu được, phải **phân tích** (parse):

```java run
public class Main {

    public static void main(String[] args) {
        String text = "42";
        int n = Integer.parseInt(text);
        double d = Double.parseDouble("3.5");
        System.out.println(text + 1);
        System.out.println(n + 1);
        System.out.println(n * d);
        String back = String.valueOf(n);
        System.out.println(back.length());
    }
}
```

```text
421
43
147.0
2
```

`text + 1` ghép chữ thành `421`. `n + 1` mới là phép cộng.

Chuỗi không phải số thì ném `NumberFormatException`:

```java run
public class Main {

    public static void main(String[] args) {
        int n = Integer.parseInt("12a");
        System.out.println(n);
    }
}
```

```text
Exception in thread "main" java.lang.NumberFormatException: For input string: "12a"
	... (các dòng bên trong thư viện Java)
	at Main.main(Main.java:4)
```

`" 12"` có dấu cách, `"12.0"` có dấu chấm, `""` rỗng: tất cả đều bị `parseInt` từ chối. Nên `trim()` trước khi đổi.

:::figure v1-3-4-h3
Đổi văn bản số thành giá trị cần parse; không thể thay bằng cast tham chiếu.
:::

| Từ → sang | Cách |
|---|---|
| `int` → `double` | tự động |
| `double` → `int` | `(int) x` hoặc `Math.round(x)` |
| `String` → `int` | `Integer.parseInt(s)` |
| `String` → `double` | `Double.parseDouble(s)` |
| số → `String` | `String.valueOf(x)` hoặc `"" + x` |
| `'7'` → `7` | `c - '0'` |

## 5. Số thực chỉ gần đúng

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        System.out.println(0.1 + 0.2 == 0.3);
        System.out.println(Math.abs(0.1 + 0.2 - 0.3) < 1e-9);
    }
}
```

```text
0.30000000000000004
false
true
```

Máy lưu số thực ở hệ nhị phân, và 0.1 trong hệ nhị phân là số vô hạn tuần hoàn (giống 1/3 = 0.333...), nên phải làm tròn. **Đừng so hai số `double` bằng `==`**. Hãy hỏi chúng có đủ gần nhau không. Với tiền, dùng `long` và tính theo đồng.

## 6. Java kiểm kiểu trước khi chạy

`var` để Java tự đoán kiểu từ giá trị ban đầu, nhưng kiểu vẫn cố định:

```java bad
public class Main {

    public static void main(String[] args) {
        var n = 3;
        n = "ba";
        System.out.println(n);
    }
}
```

```text
Main.java:5: error: incompatible types: String cannot be converted to int
        n = "ba";
            ^
1 error
```

Đây là **kiểu tĩnh** (static typing): kiểu gắn với **biến**, kiểm lúc biên dịch. Python dùng **kiểu động** (dynamic typing): kiểu gắn với **giá trị**, kiểm khi chạy, nên `n = 3` rồi `n = "ba"` là hợp lệ.

| | Java (tĩnh) | Python (động) |
|---|---|---|
| Phát hiện sai kiểu | khi biên dịch | khi chạy tới dòng đó |
| Khai báo kiểu | bắt buộc (hoặc `var`) | không |
| Biến đổi kiểu được không | không | có |

:::figure v1-3-4-h4
Trục kiểu tĩnh/động nói về kiểm kiểu; nó không gắn nhãn chương trình đúng hoặc sai đặc tả.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Cast sang int là làm tròn gần nhất. **Đúng:** Trong miền xét, nó cắt phần lẻ về 0.
- **Sai:** Đổi sang kiểu có khoảng giá trị rộng hơn luôn giữ nguyên từng chữ số. **Đúng:** Khi đổi một số nguyên rất lớn sang `double`, kết quả có thể bị làm tròn.
- **Sai:** Java var là kiểu động. **Đúng:** var suy kiểu tĩnh từ giá trị khởi tạo.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Cast / parse | Đổi kiểu một giá trị / phân tích văn bản. |
| Truncate / round | Cắt phần lẻ / làm tròn theo quy tắc đã chọn. |
| Static / dynamic typing | Nhiều ràng buộc kiểm trước chạy / nhiều phép tương thích kiểm khi thực hiện. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Nới int sang double {level=2 dang=D1}
Gán int n=9 vào double x.

```java run
public class Main {

    public static void main(String[] args) {
        int n = 9;
        double x = n;
        System.out.print(x);
    }
}
```

:::solution
```text
9.0
```

**Nhận dạng.** Đưa một số nguyên nhỏ sang kiểu có phần lẻ.

**Giải.**

1. `n` là 9. Java tự chuyển số này sang `double` khi gán.
2. Biến mới giữ đúng giá trị đó, khi in ra có phần thập phân bằng 0.

**Kiểm tra.** Số 9 nằm trong khoảng mà `double` giữ chính xác.

**Đáp số.** `9.0`.
:::

:::

:::example Ví dụ 2 — Thu hẹp double âm {level=2 dang=D2}
Ép -6.9 sang int.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print((int) -6.9);
    }
}
```

:::solution
```text
-6
```

**Nhận dạng.** Hãy nhìn hướng bỏ phần lẻ của số âm.

**Giải.**

1. Số đang nằm giữa −7 và −6.
2. Bỏ phần thập phân về phía 0, ta tới −6.

**Kiểm tra.** Nếu chọn −7 là bạn đã làm tròn xuống thay vì ép kiểu.

**Đáp số.** `-6`.
:::

:::

:::example Ví dụ 3 — Thu hẹp sang byte {level=2 dang=D3}
(byte)130 cho giá trị gì?

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print((byte) 130);
    }
}
```

:::solution
```text
-126
```

**Nhận dạng.** 130 lớn hơn giới hạn trên của `byte` là 127.

**Giải.**

1. Ép sang `byte` chỉ giữ 8 bit thấp. Tám bit của 130 là `10000010`.
2. Bit đầu bằng 1, do đó giá trị có dấu tương ứng là 130 trừ 256.

**Kiểm tra.** Lấy −126 cộng 256 được 130, hai số có cùng 8 bit thấp.

**Đáp số.** `-126`.
:::

:::

:::example Ví dụ 4 — Đặt cast trước hoặc sau phép chia {level=2 dang=D4}
So (double)(9/4) với (double)9/4.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println((double) (9 / 4));
        System.out.print((double) 9 / 4);
    }
}
```

:::solution
```text
2.0
2.25
```

**Nhận dạng.** So lúc đổi kiểu với lúc chia.

**Giải.**

1. Dòng đầu tính 9 chia nguyên cho 4 được 2 rồi mới đổi thành `double`.
2. Dòng sau đổi số 9 trước, vì vậy chia được cả phần lẻ.

**Kiểm tra.** Chỉ kết quả thứ hai nhân 4 mới bằng 9.

**Đáp số.** `2.0` và `2.25`.
:::

:::

:::example Ví dụ 5 — char và trị số chữ số ASCII {level=2 dang=D5}
Lấy mã của B và trị số của ký tự 8.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println((int) 'B');
        System.out.print('8' - '0');
    }
}
```

:::solution
```text
66
8
```

**Nhận dạng.** Hai dòng đều tạo số nhưng câu hỏi khác nhau.

**Giải.**

1. Dòng đầu hỏi mã UTF-16 của chữ B, kết quả 66.
2. Dòng sau hỏi chữ số 8 đứng cách chữ số 0 mấy vị trí, kết quả 8.

**Kiểm tra.** Đừng dùng mã của chữ 8 làm giá trị số 8.

**Đáp số.** `66` và `8`.
:::

:::

:::example Ví dụ 6 — Parse rồi đổi ngược về chuỗi {level=2 dang=D6}
Đọc chuỗi "42", cộng 3, rồi tạo lại String.

```java run
public class Main {

    public static void main(String[] args) {
        int x = Integer.parseInt("42");
        String s = String.valueOf(x + 3);
        System.out.print(s);
    }
}
```

:::solution
```text
45
```

**Nhận dạng.** Đổi chữ thành số trước khi cộng.

**Giải.**

1. `parseInt` đọc hai chữ số thành số 42.
2. Cộng thêm 3 rồi dùng `String.valueOf` để tạo chuỗi mang kết quả.

**Kiểm tra.** Nếu cộng thẳng vào chuỗi ban đầu thì Java sẽ nối chữ.

**Đáp số.** `45`.
:::

:::

:::example Ví dụ 7 — Parse văn bản không hợp lệ {level=2 dang=D7}
Integer.parseInt("4.2") xảy ra điều gì?

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print(Integer.parseInt("4.2"));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.NumberFormatException: For input string: "4.2"
	... (các dòng bên trong thư viện Java)
	at Main.main(Main.java:4)
```

**Nhận dạng.** Hàm đọc số nguyên gặp dấu chấm.

**Giải.**

1. Chuỗi có phần thập phân nên sai định dạng mà `parseInt` chấp nhận.
2. Lỗi xảy ra khi đọc, trước khi có giá trị để in.

**Kiểm tra.** Nếu đề cho phép số có phần lẻ, hãy dùng bộ đọc số thực.

**Đáp số.** `NumberFormatException`.
:::

:::

:::example Ví dụ 8 — Mất chính xác khi nới rộng {level=3 dang=D8}
Chuyển 9007199254740993L sang double rồi về long.

```java run
public class Main {

    public static void main(String[] args) {
        long n = 9007199254740993L;
        double d = n;
        System.out.print((long) d);
    }
}
```

:::solution
```text
9007199254740992
```

**Nhận dạng.** Số lớn đến mức hai số nguyên kề nhau không còn được lưu phân biệt.

**Giải.**

1. Số ban đầu lớn hơn 2 mũ 53 đúng một đơn vị. Ở khoảng này, hai giá trị `double` kề nhau cách nhau 2.
2. Số nằm giữa được làm tròn về 9 007 199 254 740 992. Đổi về `long` không khôi phục phần mất.

**Kiểm tra.** So chữ số cuối của số ban đầu với số in ra.

**Đáp số.** `9007199254740992`, khác số nguyên ban đầu.
:::

:::

:::example Ví dụ 9 — var vẫn có kiểu tĩnh {level=2 dang=D9}
Sau var n=3, có thể gán n="x" không?

```java bad
public class Main {

    public static void main(String[] args) {
        var n = 3;
        n = "x";
    }
}
```

:::solution
```text
Main.java:5: error: incompatible types: String cannot be converted to int
        n = "x";
            ^
1 error
```

**Nhận dạng.** `var` suy kiểu một lần ở chỗ khai báo.

**Giải.**

1. Số 3 khiến Java chọn kiểu `int` cho `n`.
2. `"x"` thuộc kiểu `String` nên không gán vào ô đó được.

**Kiểm tra.** Thay `var` bằng `int` sẽ thấy ngay cùng lỗi.

**Đáp số.** Lỗi biên dịch: không thể gán String vào int.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Ghi kiểu bên cạnh từng số.
2. Khoanh phép tính sẽ chạy trước.
3. Nếu cần phần lẻ hoặc số lớn, đổi một bên trước khi tính.
4. Thử nhân ngược hoặc so với kết quả tính tay.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Phần trăm đúng {level=1}
Làm đúng 17 trên 40 câu. In phần trăm với một chữ số lẻ. Kết quả là 42.5%.

:::solution
```java run
import java.util.Locale;
public class Main {
    public static void main(String[] args) {
        int right = 17;
        int total = 40;
        double percent = right * 100.0 / total;
        System.out.printf(Locale.US, "%.1f%%%n", percent);
    }
}
```

```text
42.5%
```

`right / total * 100` cho 0, vì `17 / 40` đã bằng 0.
:::
:::

:::exercise Bài 2. Đoán kết quả {level=2}
Đoán từng dòng rồi mới chạy: `5 / 2`, `5 / 2.0`, `(int) 5.99`, `'A' + 1`, `(char) ('A' + 1)`, `"5" + 2`, `1 / 2 * 10.0`.

:::solution
```java run
public class Main {
    public static void main(String[] args) {
        System.out.println(5 / 2);
        System.out.println(5 / 2.0);
        System.out.println((int) 5.99);
        System.out.println('A' + 1);
        System.out.println((char)('A' + 1));
        System.out.println("5" + 2);
        System.out.println(1 / 2 * 10.0);
    }
}
```

```text
2
2.5
5
66
B
52
0.0
```

Dòng cuối ra 0.0: tính từ trái, `1 / 2` là 0 trước, rồi nhân 10.0. `'A' + 1` là 65 + 1 = 66 vì `char` được đổi lên `int`.
:::
:::

:::exercise Bài 3. Cộng dữ liệu dạng chữ {level=2}
Cho `String line = "12,7,30";`. Tính tổng ba số.

:::hint
`line.split(",")` cho mảng `{"12", "7", "30"}`. Mỗi phần cần `Integer.parseInt`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        String line = "12,7,30";
        int sum = 0;
        for (String part : line.split(",")) {
            sum += Integer.parseInt(part.trim());
        }
        System.out.println(sum);
    }
}
```

```text
49
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
`(int) 5.9` được mấy?

:::answer 5
Bỏ phần lẻ nên còn 5, không làm tròn thành 6.
:::

:::
:::quiz Câu 2
`(double) (5 / 2)` cho gì?

:::answer 2.0
Phần trong ngoặc đã chia nguyên được 2 trước khi đổi.
:::

:::
:::quiz Câu 3
`(byte) 255` cho gì?

:::answer -1
Tám bit thấp đều là 1, biểu diễn −1 trong `byte`.
:::

:::
:::quiz Câu 4
`Integer.parseInt("abc")` có trả 0 không?

:::answer Không
Nó gây `NumberFormatException` vì không đọc được số nguyên.
:::

:::
:::quiz Câu 5
Khai báo `var` có cho biến nhận mọi kiểu về sau không?

:::answer Không
Kiểu đã được xác định lúc dịch.
:::

:::
:::quiz Câu 6
Kiểm tra kiểu khi dịch có loại được mọi lỗi tính sai không?

:::answer Không
Bạn vẫn có thể dùng phép cộng thay vì phép nhân mà cả hai bên đều đúng kiểu.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Thao tác | Quy tắc |
|---|---|
| (int)x | Cắt về 0 khi x trong miền; trường hợp ngoài miền/NaN theo JLS |
| (byte)n | Giữ 8 bit thấp |
| Numeric promotion | Xác định kiểu trước phép toán |
| parseInt | String → int hoặc NumberFormatException |
| String.valueOf | Giá trị → văn bản |
| var | Suy luận kiểu tĩnh từ initializer |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| widening conversion | chuyển kiểu nới rộng |
| narrowing conversion | chuyển kiểu thu hẹp |
| cast | ép kiểu |
| parsing | phân tích văn bản |
| static typing | kiểu tĩnh |
| dynamic typing | kiểu động |
| numeric promotion | thăng hạng số học |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Muốn giữ phần lẻ, hãy đổi kiểu trước khi chia
**Điều kiện.** Phép tính bên trong có kiểu do các giá trị tham gia quyết định. Việc chuyển kết quả xảy ra sau phép tính đó.

**Kết luận.** Phần lẻ bị bỏ hoặc phần vượt quá giới hạn số nguyên không thể lấy lại bằng cách đổi kiểu kết quả. Chọn kiểu đủ rộng trước phép tính.

**Nếu bỏ điều kiện.** `(double) (7 / 2)` cho 3,0 còn `(double) 7 / 2` cho 3,5. Tương tự, đưa `50000 * 50000` vào `long` vẫn quá muộn.
:::

:::proof Giải thích quy tắc
Máy chỉ nhận được kết quả của bước trước. Đổi kiểu giá trị này không yêu cầu máy quay lại thực hiện phép chia.
:::
:::

:::recall Dùng lại kiến thức
Kiểu nguyên thủy [[v1-3-1]], toán tử [[v1-3-2]], chuỗi [[v1-3-3]].
:::

## Nguồn đối chiếu

- [JLS21 Ch 5](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [JLS21 Ch 4](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Integer.parseInt](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Python execution model](https://docs.python.org/3/reference/executionmodel.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
