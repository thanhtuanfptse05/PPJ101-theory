---
id: v1-1-4
section: "1.4"
vol: 1
chapter: 1
title: Language Levels and Translation
titleVi: Từ vựng, cú pháp, ngữ nghĩa và dịch
sessions: [4]
clo: [CLO1, CLO2, CLO4]
exams: [PT1]
tag: core
prereq: [v1-1-3]
next: [v1-2-1]
---

# 1.4 Từ vựng, cú pháp, ngữ nghĩa và dịch (Language Levels and Translation)

## Thử ngay · Tính tiền hai ly nước có thêm topping

Mỗi ly giá 20 nghìn, mỗi phần topping giá 5 nghìn. Cả hai ly đều thêm topping. Bạn thử tính bằng tay trước. Đoạn này đã tính đủ chưa?

```java
public class Main {

    public static void main(String[] args) {
        int bill = 2 * 20 + 5;
        System.out.println(bill);
    }
}
```

```text
45
```

`int bill` tạo chỗ lưu số nguyên với tên `bill`. Máy tính vế phải rồi mới lưu vào đó. Phép nhân làm trước nên hai ly có giá 40 nghìn. Máy chỉ cộng 5 nghìn **một lần**. Dòng cuối in số đã lưu.

**Thử sửa.** Đổi `2 * 20 + 5` thành `2 * (20 + 5)`. Bạn đoán màn hình sẽ in gì?

```text
50
```

Nhờ dấu ngoặc, máy cộng cả topping vào giá một ly trước rồi nhân đôi. Cả hai phiên bản đều chạy được. Bạn phải đọc đề mới biết bản nào tính đúng hóa đơn.

:::summary Tóm tắt 1 phút
Java kiểm tra cách bạn viết lệnh và loại dữ liệu bạn dùng. Đến lúc chạy, chương trình vẫn có thể gặp lỗi hoặc in sai tiền. Ta sẽ xem máy kiểm tra được gì và phần nào phải tự thử.
:::

:::goals Học xong làm được
- Nhìn một dòng code và tách được tên, giá trị và phép tính.
- Phân biệt viết sai, dùng sai kiểu, lỗi khi chạy và tính sai yêu cầu.
- Giải thích đường đi từ tệp Java tới máy ảo.
:::

:::intuition Bức tranh lớn
Một câu có thể đúng chính tả và trật tự từ nhưng diễn đạt điều vô nghĩa. Mã cũng có nhiều tầng như vậy. Compiler không biết mong muốn trong đầu bạn; nó chỉ kiểm các quy tắc của ngôn ngữ. Muốn biết đúng bài toán hay chưa phải so hành vi với đặc tả.
:::

## 1. Java tách code thành từng mảnh

Khi đọc câu “Mẹ mua cá”, bạn tách thành từng từ rồi mới hiểu cả câu. Trình dịch `javac` cũng vậy. Việc đầu tiên là cắt code thành các mảnh nhỏ có nghĩa, gọi là **token**:

`int score = 18;` gồm năm token:

| Token | Loại |
|---|---|
| `int` | từ khóa (keyword): từ Java dành riêng |
| `score` | tên do bạn đặt (identifier) |
| `=` | toán tử (operator) |
| `18` | giá trị viết trực tiếp (literal) |
| `;` | dấu phân cách (separator) |

Dấu cách, xuống dòng và ghi chú **không** phải token. Vì vậy `int score=18;` và `int   score  =  18 ;` như nhau với máy.

Quy tắc đặt tên: gồm chữ, số, `_`, `$`; **không bắt đầu bằng số**; không trùng từ khóa.

| Tên | Hợp lệ? | Vì sao |
|---|---|---|
| `total2` | có | |
| `2total` | không | bắt đầu bằng số |
| `my score` | không | có dấu cách |
| `class` | không | từ khóa |
| `Total` và `total` | có, là **hai** tên khác nhau | phân biệt hoa thường |

## 2. Bốn tầng kiểm tra, bốn loại lỗi

So với tiếng Việt cho dễ nhớ:

| Tầng | Câu tiếng Việt sai kiểu này | Trong Java | Ai phát hiện |
|---|---|---|---|
| **Từ vựng** (lexical) | “Mẹ mxa cá” | `"Xin chao` thiếu nháy đóng | `javac` |
| **Cú pháp** (syntax) | “Mẹ cá mua” | `int n = 2 + ;` | `javac` |
| **Ngữ nghĩa tĩnh** | “Mẹ mua thứ Hai” | `int n = "hai";` | `javac` |
| **Khi chạy** (runtime) | đi mua mà chợ đóng cửa | `10 / 0` | máy ảo, lúc chạy tới |
| **Logic** | mua cá trong khi định mua gà | cộng thay vì nhân | **chỉ có bạn** |

Xem từng loại. Lỗi cú pháp:

```java bad
public class Main {
    public static void main(String[] args) {
        int n = 2 +;
        System.out.println(n);
    }
}
```

```text
Main.java:3: error: illegal start of expression
        int n = 2 +;
                   ^
1 error
```

Lỗi ngữ nghĩa tĩnh: viết đúng ngữ pháp nhưng vô nghĩa về kiểu:

```java bad
public class Main {

    public static void main(String[] args) {
        int n = "hai";
        System.out.println(n);
    }
}
```

```text
Main.java:4: error: incompatible types: String cannot be converted to int
        int n = "hai";
                ^
1 error
```

Lỗi khi chạy: biên dịch **thành công**, chạy tới dòng đó mới sập. Các dòng phía trên vẫn kịp in:

```java run
public class Main {

    public static void main(String[] args) {
        int people = 0;
        System.out.println("Bat dau");
        System.out.println(10 / people);
        System.out.println("Khong bao gio toi day");
    }
}
```

```text
Bat dau
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.main(Main.java:6)
```

Lỗi logic: không ai báo gì, chỉ có kết quả sai:

```java run
public class Main {

    public static void main(String[] args) {
        int width = 5,
            height = 3;
        int area = width + height;
        System.out.println("Dien tich: " + area);
    }
}
```

```text
Dien tich: 8
```

:::figure v1-1-4-h1
Một tầng phía trái đúng chưa bảo đảm tầng phía phải đúng.
:::

:::remember
Biên dịch thành công chỉ có nghĩa là code **viết đúng luật**. Nó không nói code **làm đúng việc**. Chỉ có so với kết quả tính tay mới biết.
:::

## 3. Cú pháp dưới dạng cây

Máy không đọc `2 + 3 * 4` từ trái sang phải. Nó dựng một **cây** theo thứ tự ưu tiên, rồi tính từ lá lên gốc:

```text
      +
     / \
    2   *
       / \
      3   4
```

Phép nhân ở dưới nên được tính trước: 3 × 4 = 12, rồi 2 + 12 = 14. Thêm ngoặc `(2 + 3) * 4` thì cây đổi: phép cộng xuống dưới, kết quả 20.

:::figure v1-1-4-h2
Dấu cộng ở gốc có lá trái 2 và nhánh phải là phép nhân. Tính hai lá 3,4 dưới nhánh nhân trước, rồi cộng 2 để được 14.
:::

Quy tắc ghép token thường được viết dạng công thức (văn phạm), ví dụ:

```text
Expr ::= Term { "+" Term }
Term ::= số { "*" số }
```

Đọc là: một biểu thức gồm một Term, theo sau là **không hoặc nhiều** lần “dấu + rồi một Term”. `2 + 3 * 4` khớp, còn `2 + + 3` thì không.

## 4. Từ Main.java tới lúc chạy

```text
Main.java ──javac──▶ Main.class ──java──▶ JVM chạy
(bạn viết)           (bytecode)           (đọc, dịch tiếp, thực hiện)
```

1. **Biên dịch**: `javac` kiểm ba tầng đầu rồi dịch sang **bytecode**, ngôn ngữ của máy ảo, chưa phải của CPU.
2. **Chạy**: JVM nạp `Main.class` và thực hiện từng lệnh (interpretation). Đoạn nào chạy đi chạy lại nhiều lần thì bộ dịch **JIT** chuyển luôn sang mã máy cho nhanh.

:::figure v1-1-4-h3
JIT nằm trong thời gian chạy; javac là bước biên dịch nguồn trước đó.
:::

Nhờ bytecode nằm giữa, cùng một file `.class` chạy được trên Windows, macOS và Linux, miễn là có JVM.

| | C (gcc) | Java | Python (CPython) |
|---|---|---|---|
| Dịch ra | mã máy của một loại CPU | bytecode `.class` | bytecode nội bộ |
| Bước dịch riêng | có | có (`javac`) | tự làm ngầm khi chạy |
| Chạy trên | CPU trực tiếp | JVM | máy ảo Python |
| Bắt lỗi kiểu | khi dịch | khi dịch | khi chạy |

:::figure v1-1-4-h4
Các ô là những mô hình để so sánh, không phải các bước của một chuỗi thực thi.
:::

Muốn nhìn bytecode, sau khi `javac Main.java` gõ `javap -c Main`. Bạn sẽ thấy các lệnh như `iadd` (cộng hai số nguyên). Không cần thuộc, chỉ cần biết nó tồn tại.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Mọi lỗi khi dịch đều là lỗi cú pháp. **Đúng:** Còn có lỗi từ vựng, tên và kiểu/ngữ nghĩa tĩnh.
- **Sai:** Java chỉ thông dịch, không biên dịch. **Đúng:** `javac` tạo bytecode. Máy ảo có thể thông dịch hoặc dịch tiếp thành mã máy.
- **Sai:** Python kiểm kiểu khi chạy nên không thể có bước dịch. **Đúng:** Hệ kiểu và mô hình dịch là hai tiêu chí khác nhau.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Syntax / static semantics | Hình dạng cấu trúc / ràng buộc tên và kiểu. |
| Bytecode / native code | Lệnh máy ảo / lệnh cho kiến trúc CPU cụ thể. |
| javac / JIT | Compiler trước chạy / compiler trong runtime. |
| Runtime error / logic error | Thất bại lúc chạy / sai đặc tả dù có thể chạy bình thường. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tách token khai báo {level=2 dang=D1}
Phân loại `int score = 18;`.

```java run
public class Main {

    public static void main(String[] args) {
        int score = 18;
        System.out.print(score);
    }
}
```

:::solution
```text
18
```

**Nhận dạng.** Tách theo vai trò của từng mảnh.

**Giải.**

1. `int` nói loại số, `score` đặt tên cho chỗ lưu số.
2. `=` đưa giá trị `18` vào đó và `;` kết thúc khai báo.

**Kiểm tra.** Đếm lại mà bỏ qua khoảng trắng.

**Đáp số.** 5 token.
:::

:::

:::example Ví dụ 2 — Cây cú pháp và ưu tiên {level=2 dang=D2}
Dự đoán giá trị 2+3*4.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print(2 + 3 * 4);
    }
}
```

:::solution
```text
14
```

**Nhận dạng.** Tìm phép toán được làm trước.

**Giải.**

1. `3 * 4` được tính trước vì nhân được ưu tiên hơn cộng.
2. Lấy 2 cộng với 12.

**Kiểm tra.** Viết lại thành `2 + (3 * 4)` để kiểm.

**Đáp số.** 14.
:::

:::

:::example Ví dụ 3 — Literal chưa kết thúc {level=2 dang=D3}
Đoạn sau thiếu gì ở literal chuỗi?

```java bad
public class Main {
    public static void main(String[] args) {
        String s = "oops;
    }
}
```

:::solution
```text
Main.java:3: error: unclosed string literal
        String s = "oops;
                   ^
1 error
```

**Nhận dạng.** Chuỗi mở ra mà chưa đóng.

**Giải.**

1. Máy gặp dấu nháy trước chữ oops nên bắt đầu đọc chữ.
2. Thêm nháy kép trước dấu chấm phẩy để được `String s = "oops";`.

**Kiểm tra.** Bản đã sửa có một cặp nháy khớp nhau.

**Đáp số.** Thông báo `unclosed string literal` nghĩa là thiếu nháy kết thúc.
:::

:::

:::example Ví dụ 4 — Lỗi cú pháp {level=2 dang=D4}
Vì sao `+ )` không phải biểu thức hợp lệ ở đây?

```java bad
public class Main {
    public static void main(String[] args) {
        int n = 2 +);
    }
}
```

:::solution
```text
Main.java:3: error: illegal start of expression
        int n = 2 +);
                   ^
1 error
```

**Nhận dạng.** Dấu cộng cần một giá trị phía sau.

**Giải.**

1. Bạn đã có số 2 ở bên trái.
2. Bên phải chỉ có ngoặc đóng. Hãy thay nó bằng một số hoặc biểu thức hợp lệ.

**Kiểm tra.** Kiểm tra thêm xem còn ngoặc nào chưa khớp không.

**Đáp số.** Lỗi cú pháp, chưa chạy.
:::

:::

:::example Ví dụ 5 — Lỗi ngữ nghĩa tĩnh {level=2 dang=D5}
`int n="7";` có phải chỉ thiếu dấu chấm phẩy không?

```java bad
public class Main {

    public static void main(String[] args) {
        int n = "7";
    }
}
```

:::solution
```text
Main.java:4: error: incompatible types: String cannot be converted to int
        int n = "7";
                ^
1 error
```

**Nhận dạng.** Nhìn dấu nháy quanh số 7.

**Giải.**

1. `"7"` là chữ còn `int` đòi số nguyên.
2. Để ghi trực tiếp số, dùng `int n = 7;`.

**Kiểm tra.** Dấu chấm phẩy đã có sẵn, thêm một dấu nữa không giải quyết được.

**Đáp số.** Sai kiểu khi biên dịch.
:::

:::

:::example Ví dụ 6 — Runtime sau compile {level=2 dang=D6}
Xét phép chia nguyên cho 0 thông qua biến.

```java run
public class Main {

    public static void main(String[] args) {
        int x = 8,
            y = 0;
        System.out.print(x / y);
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.main(Main.java:6)
```

**Nhận dạng.** Hai số có thể chia về mặt kiểu dữ liệu.

**Giải.**

1. `x` và `y` đều là số nguyên nên máy chấp nhận lệnh.
2. Khi thực sự tính, `y` bằng 0. Phép chia dừng trước khi `print` có giá trị để in.

**Kiểm tra.** Xét riêng trường hợp mẫu số bằng 0 trước khi chia.

**Đáp số.** `ArithmeticException`
:::

:::

:::example Ví dụ 7 — Lỗi logic qua kiểm compile {level=2 dang=D7}
Yêu cầu chu vi hình chữ nhật cạnh 4,7 nhưng mã tính tích.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 4,
            b = 7;
        System.out.println(a * b);
        System.out.print(2 * (a + b));
    }
}
```

:::solution
```text
28
22
```

**Nhận dạng.** Hãy tự đi quanh bốn cạnh hình chữ nhật.

**Giải.**

1. Dòng đầu nhân hai cạnh, thu được diện tích 28.
2. Dòng sau cộng hai cạnh kề rồi nhân đôi để tính chu vi.

**Kiểm tra.** Cộng theo đường đi 4 + 7 + 4 + 7 cũng bằng 22.

**Đáp số.** Dùng kết quả dòng thứ hai, chu vi bằng 22.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Chỉ ra token và vị trí lỗi đầu tiên.
2. Kiểm cấu trúc câu lệnh, ngoặc và dấu chấm phẩy.
3. Kiểm tên, kiểu, phạm vi và chuyển kiểu.
4. Nếu biên dịch được, chạy lại với dữ liệu gây lỗi và ghi xem từng biến thay đổi ra sao.
5. So hành vi với đặc tả; sửa rồi dịch, chạy và thử lại.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đếm token {level=1}
`total = price * 2 + 5;` có mấy token? Phân loại từng cái.

:::solution
Tám token: `total` (tên), `=` (toán tử), `price` (tên), `*` (toán tử), `2` (literal), `+` (toán tử), `5` (literal), `;` (dấu phân cách).
:::
:::

:::exercise Bài 2. Lỗi thuộc loại nào? {level=2}
Phân loại từng dòng: (a) `int x = 5 5;` (b) `String s = 10;` (c) `int[] a = {1, 2}; System.out.println(a[2]);` (d) tính trung bình ba số nhưng chia cho 2 (e) `char c = 'ab;`

:::solution
(a) cú pháp: hai giá trị liền nhau không có toán tử. (b) ngữ nghĩa tĩnh: số không phải `String`. (c) khi chạy: ô số 2 không tồn tại, `javac` không phát hiện. (d) logic. (e) từ vựng: ký tự viết sai và thiếu nháy đóng.
:::
:::

:::exercise Bài 3. Vẽ cây {level=2}
Vẽ cây cho `10 - 4 - 3` và `(1 + 2) * (3 + 4)`, rồi tính.

:::hint
Các phép trừ cùng mức thì gom từ trái: `(10 - 4) - 3`.
:::

:::solution
```text
    -               *
   / \            /   \
  -   3          +     +
 / \            / \   / \
10  4          1   2 3   4
```

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(10 - 4 - 3);
        System.out.println((1 + 2) * (3 + 4));
    }
}
```

```text
3
21
```

Nếu gom từ phải, `10 - (4 - 3)` sẽ ra 9.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Token 18 thuộc loại nào?

:::answer Literal
Đó là một giá trị được viết trực tiếp, không phải tên biến.
:::

:::
:::quiz Câu 2
`int n="hi";` sai ở tầng nào?

:::answer Ngữ nghĩa tĩnh/kiểu
Có dạng khai báo nhưng kiểu String không phù hợp biến int.
:::

:::
:::quiz Câu 3
Giá trị (2+3)*4?

:::answer 20
Ngoặc làm phép cộng thành nhánh con được tính trước: 5*4=20.
:::

:::
:::quiz Câu 4
JIT chạy trước hay trong thời gian thực thi?

:::answer Trong thời gian thực thi
Khác javac chạy trước; cách triển khai quyết định việc JIT và tối ưu.
:::

:::
:::quiz Câu 5
`javap -c` giúp xem gì?

:::answer Bytecode đã giải mã
Không phải công cụ chứng minh mã đáp ứng đặc tả bài toán.
:::

:::
:::quiz Câu 6
Biên dịch thành công có loại hết lỗi logic không?

:::answer Không
Một công thức sai vẫn có thể đúng cú pháp và kiểu; cần kết quả tự tính trước để kiểm.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Tầng | Câu hỏi kiểm tra |
|---|---|
| Lexical | Đây có phải token hợp lệ? |
| Syntactic | Các token ghép đúng cấu trúc chưa? |
| Static semantics | Tên, kiểu và phạm vi có hợp lệ? |
| Dynamic semantics | Trạng thái thay đổi thế nào khi chạy? |
| Logic | Hành vi có thỏa đặc tả? |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| lexical element | phần tử từ vựng |
| syntax | cú pháp |
| semantics | ngữ nghĩa |
| compiler | trình biên dịch |
| interpreter | trình thông dịch |
| JIT compilation | biên dịch ngay lúc chạy |
| abstract syntax tree | cây cú pháp trừu tượng |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Đạt một tầng chưa bảo đảm tầng sau
**Điều kiện.** Xét chuỗi xử lý Java chuẩn và phân loại theo quy tắc, không chỉ theo một từ trong thông báo lỗi.

**Kết luận.** Token hợp lệ chưa bảo đảm cấu trúc hợp cú pháp; cấu trúc đúng chưa bảo đảm kiểu đúng; biên dịch thành công chưa bảo đảm không có lỗi runtime hoặc lỗi logic.

**Nếu bỏ điều kiện.** `int n="7";` có dạng khai báo nhưng sai kiểu. Chia số nguyên cho một biến có giá trị 0 có thể qua bước dịch rồi gây `ArithmeticException` khi chạy.
:::

:::proof Giải thích quy tắc
Mỗi tầng kiểm một nhóm ràng buộc khác nhau. Đặc tả bài toán nằm ngoài hệ thống kiểu của Java nên cần test và lập luận riêng.
:::
:::

:::recall Dùng lại kiến thức
Đã chạy chương trình đầu tiên ở [[v1-1-3]].
:::

## Nguồn đối chiếu

- [JLS21 lexical](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Javanotes1.3](https://math.hws.edu/javanotes/c1/s3.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Javanotes2.1](https://math.hws.edu/javanotes/c2/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javap21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
