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
:::recall Dùng lại kiến thức
Đã chạy chương trình đầu tiên ở [[v1-1-3]].
:::
:::intuition Bức tranh lớn
Một câu có thể đúng chính tả và trật tự từ nhưng diễn đạt điều vô nghĩa. Mã cũng có nhiều tầng như vậy. Compiler không biết mong muốn trong đầu bạn; nó chỉ kiểm các quy tắc của ngôn ngữ. Muốn biết đúng bài toán hay chưa phải so hành vi với đặc tả.
:::
:::figure v1-1-4-h1
Một tầng phía trái đúng chưa bảo đảm tầng phía phải đúng.
:::

## 1. Java đọc một dòng thành những phần nào?

:::definition Java đọc một dòng thành những phần nào?
Trong `int score = 18;`, hãy tách năm mảnh. `int` là từ khóa (keyword), `score` là tên bạn đặt (identifier), `=` là toán tử gán (operator), `18` là giá trị viết trực tiếp (literal), `;` là dấu phân cách (separator). Mỗi mảnh gọi là một **token**. Dấu cách và ghi chú giúp người đọc, chúng không được tính thành token.

Bạn có thể dùng nhiều chữ Unicode theo quy tắc JavaIdentifierStart và JavaIdentifierPart. Khi mới viết, dùng chữ cái Latin, chữ số và dấu gạch dưới. Tránh bắt đầu bằng số, dùng từ khóa hoặc dùng riêng `_`. `total` và `Total` là hai tên khác nhau.
:::
:::figure v1-1-4-h2
Dấu cộng ở gốc có lá trái 2 và nhánh phải là phép nhân. Tính hai lá 3,4 dưới nhánh nhân trước, rồi cộng 2 để được 14.
:::

## 2. Vì sao viết đủ dấu vẫn có thể sai?

:::definition Vì sao viết đủ dấu vẫn có thể sai?
`a + (b + 2)` có đủ hai phía của dấu cộng. `a + )` thiếu phần sau. Quy tắc ghép các mảnh là **cú pháp** (syntax). Vẽ phép cộng ngoài cùng ở trên, hai phần nó cần ở dưới, bạn có một cây cú pháp.

Nếu đề cho `Expr ::= Term { "+" Term }`, đọc là bắt đầu bằng một phần rồi có thể nối thêm nhiều phần bằng dấu cộng. `Term ::= number
:::

## 3. Lỗi xảy ra lúc nào?

:::definition Lỗi xảy ra lúc nào?
`int n = "hi";` có đủ các phần nhưng không thể đặt chữ vào biến số nguyên. Java kiểm tra tên, kiểu và phạm vi sử dụng trước khi chạy. Đó là **ngữ nghĩa tĩnh** (static semantics).

Khi chạy, từng lệnh thay đổi giá trị hoặc gây ra lỗi, chẳng hạn chia số nguyên cho 0. Các quy tắc mô tả điều này gọi là **ngữ nghĩa động** (dynamic semantics). Còn tính thiếu một phần topping là **lỗi logic** (logic error). Máy vẫn làm đúng lệnh bạn viết.
:::

## 4. Máy làm gì với tệp Java?

:::definition Máy làm gì với tệp Java?
`javac` dịch mã bạn viết thành các lệnh cho máy ảo (bytecode) trong tệp `.class`. Việc chuyển chương trình từ dạng này sang dạng khác gọi là biên dịch (compilation).

Máy ảo Java nạp và kiểm tra các lệnh đó. Nó có thể đọc và thực hiện từng lệnh (interpretation). Với đoạn chạy nhiều lần, bộ dịch lúc chạy (JIT) có thể chuyển sang mã máy để chạy nhanh hơn. Cách tối ưu tùy máy ảo.
:::

## 5. Java khác C và Python ở bước nào?

:::definition Java khác C và Python ở bước nào?
C với GCC thường được dịch và liên kết thành mã máy. Java thường đi qua tệp `.class` rồi chạy trên JVM. CPython thường dịch Python thành bytecode riêng rồi thực hiện bằng máy ảo của nó.

Đó là các cách triển khai phổ biến. Một ngôn ngữ có thể có nhiều bộ công cụ. Thời điểm kiểm tra kiểu dữ liệu là câu hỏi riêng ở [[v1-3-4]].
:::

## 6. Tự xem lệnh sau khi dịch

:::definition Tự xem lệnh sau khi dịch
Sau khi chạy `javac Demo.java`, gõ `javap -c Demo`. Với hai biến số nguyên, bạn có thể thấy `iload` lấy số và `iadd` cộng hai số. Nếu hai số đều là hằng, trình dịch có thể tính sẵn nên bạn không thấy `iadd`.

`javap` cho xem lệnh trong tệp lớp. Bạn không thể dựa vào nó để khôi phục đầy đủ lời chú thích và tên biến ban đầu.
:::

## Quy tắc và vì sao đúng

:::theorem Đạt một tầng chưa bảo đảm tầng sau
**Điều kiện.** Xét chuỗi xử lý Java chuẩn và phân loại theo quy tắc, không chỉ theo một từ trong thông báo lỗi.

**Kết luận.** Token hợp lệ chưa bảo đảm cấu trúc hợp cú pháp; cấu trúc đúng chưa bảo đảm kiểu đúng; biên dịch thành công chưa bảo đảm không có lỗi runtime hoặc lỗi logic.

**Nếu bỏ điều kiện.** `int n="7";` có dạng khai báo nhưng sai kiểu. Chia số nguyên cho một biến có giá trị 0 có thể qua bước dịch rồi gây `ArithmeticException` khi chạy.
:::
:::proof Giải thích quy tắc
Mỗi tầng kiểm một nhóm ràng buộc khác nhau. Đặc tả bài toán nằm ngoài hệ thống kiểu của Java nên cần test và lập luận riêng.
:::
:::figure v1-1-4-h3
JIT nằm trong thời gian chạy; javac là bước biên dịch nguồn trước đó.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chỉ ra token và vị trí lỗi đầu tiên.
2. Kiểm cấu trúc câu lệnh, ngoặc và dấu chấm phẩy.
3. Kiểm tên, kiểu, phạm vi và chuyển kiểu.
4. Nếu biên dịch được, chạy lại với dữ liệu gây lỗi và ghi xem từng biến thay đổi ra sao.
5. So hành vi với đặc tả; sửa rồi dịch, chạy và thử lại.
:::
:::figure v1-1-4-h4
Các ô là những mô hình để so sánh, không phải các bước của một chuỗi thực thi.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Tách token khai báo {level=2 dang=D1}
Phân loại `int score = 18;`.

```java
int score = 18;

System.out.print(score);
```

:::solution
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

```java
System.out.print(2 + 3 * 4);
```

:::solution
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

```java
String s = "oops;
```

:::solution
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

```java
int n = 2 +);
```

:::solution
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

```java
int n = "7";
```

:::solution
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

```java
int x = 8,
    y = 0;

System.out.print(x / y);
```

:::solution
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

```java
int a = 4,
    b = 7;

System.out.println(a * b);

System.out.print(2 * (a + b));
```

:::solution
**Nhận dạng.** Hãy tự đi quanh bốn cạnh hình chữ nhật.

**Giải.**

1. Dòng đầu nhân hai cạnh, thu được diện tích 28.
2. Dòng sau cộng hai cạnh kề rồi nhân đôi để tính chu vi.

**Kiểm tra.** Cộng theo đường đi 4 + 7 + 4 + 7 cũng bằng 22.

**Đáp số.** Dùng kết quả dòng thứ hai, chu vi bằng 22.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-2-1]].
:::

## Bảng quy tắc và công thức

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

## Nguồn đối chiếu

- [JLS21 lexical](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Javanotes1.3](https://math.hws.edu/javanotes/c1/s3.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Javanotes2.1](https://math.hws.edu/javanotes/c2/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javap21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
