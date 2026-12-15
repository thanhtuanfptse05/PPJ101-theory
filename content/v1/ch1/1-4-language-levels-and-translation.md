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

:::summary Tóm tắt 1 phút
Từ vựng chia mã thành token; cú pháp ghép token thành cấu trúc; ngữ nghĩa quy định ràng buộc kiểu và hành vi. Java thường được javac dịch sang bytecode, rồi JVM thực thi bằng interpreter/JIT. Phân loại đúng tầng giúp tìm đúng nguyên nhân. Lỗi logic vẫn có thể vượt qua mọi bước kiểm tra biên dịch.
:::
:::goals Học xong làm được
- Nhận diện keyword, identifier, literal, operator và separator.
- Đọc ngữ pháp con và phân biệt hợp cú pháp với hợp ngữ nghĩa.
- Theo dõi token → cây cú pháp → bytecode → thực thi.
- So sánh mô hình Java/C/Python theo implementation, không gắn nhãn tuyệt đối cho ngôn ngữ.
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

## 1. Phần tử từ vựng và định danh

:::definition Phần tử từ vựng và định danh
Token là đơn vị dùng để ghép cú pháp: keyword như class/int; identifier như count; literal như 18/"ok"; operator như+; separator như;, (, ). Khoảng trắng và comment không là token ngữ pháp. Java cho phép nhiều ký tự Unicode trong identifier theo JavaIdentifierStart/Part. Quy ước bài học dùng chữ ASCII, chữ số, underscore; không bắt đầu bằng chữ số, không dùng từ khóa hoặc `_` đứng một mình. Java phân biệt hoa/thường: total khác Total.
:::
:::figure v1-1-4-h2
Dấu cộng ở gốc có lá trái 2 và nhánh phải là phép nhân. Tính hai lá 3,4 dưới nhánh nhân trước, rồi cộng 2 để được 14.
:::

## 2. Cú pháp và ngữ pháp con

:::definition Cú pháp và ngữ pháp con
Cú pháp (syntax) quy định cách ghép token. Ngữ pháp minh họa: `Expr ::= Term { "+" Term }`; `Term ::= number | name | "(" Expr ")"`. Đây chỉ là mô hình rút gọn, không thay toàn bộ JLS. `a + (b + 2)` có thể ghép theo quy tắc này, còn `a + )` không có toán hạng hợp lệ sau dấu cộng. Cây cú pháp thể hiện quan hệ toán tử và các thành phần con.
:::

## 3. Ngữ nghĩa tĩnh, động và lỗi logic

:::definition Ngữ nghĩa tĩnh, động và lỗi logic
Ngữ nghĩa tĩnh (static semantics) ràng buộc tên, kiểu và phạm vi lúc biên dịch. `int n="hi";` có cấu trúc khai báo nhưng sai kiểu. Ngữ nghĩa động (dynamic semantics) mô tả trạng thái thay đổi khi chạy, bao gồm thứ tự đánh giá và ngoại lệ. Lỗi logic là hành vi không đáp ứng đặc tả, ví dụ dùng diện tích thay chu vi. Trong bài, “semantic error” ở giai đoạn biên dịch được gọi rõ là lỗi ngữ nghĩa tĩnh/kiểu để tránh lẫn lỗi logic.
:::

## 4. Compilation, interpretation, bytecode và JIT

:::definition Compilation, interpretation, bytecode và JIT
Compilation dịch một biểu diễn chương trình sang biểu diễn khác; đích không nhất thiết là mã máy. javac tạo bytecode trong file class. JVM nạp, kiểm tra và thực thi; interpreter xử lý lệnh qua bộ điều phối. JIT (just-in-time compiler) của một implementation có thể dịch bytecode lúc chạy thành mã máy, thường tối ưu phần chạy nhiều. JIT không phải javac và không phải mọi JVM đều tối ưu giống nhau.
:::

## 5. So sánh mô hình dịch phổ biến

:::definition So sánh mô hình dịch phổ biến
Với công cụ thông dụng như GCC, C thường được biên dịch và liên kết thành mã máy cho nền tảng. Java thường theo chuỗi javac → bytecode → JVM. CPython thường dịch nguồn thành bytecode nội bộ rồi đánh giá bằng VM. Vì vậy gọi Python “thông dịch” không có nghĩa không có bước biên dịch. Mỗi ngôn ngữ có thể có nhiều implementation; kiểu tĩnh/động là một tiêu chí khác, xem [[v1-3-4]].
:::

## 6. Quan sát bytecode bằng javap

:::definition Quan sát bytecode bằng javap
Sau `javac Demo.java`, dùng `javap -c Demo` để xem các lệnh bytecode được giải mã. Cộng hai biến int có thể dùng iload và iadd; compiler có thể gộp hằng nên không phải mỗi dấu+ trong nguồn luôn sinh một iadd. javap không khôi phục nguyên vẹn comment hoặc mọi tên biến cục bộ. Công cụ giúp nối cấu trúc nguồn với thao tác máy ảo.
:::

## Quy tắc và vì sao đúng

:::theorem Đạt một tầng chưa bảo đảm tầng sau
**Điều kiện.** Xét chuỗi xử lý Java chuẩn và phân loại theo quy tắc, không chỉ theo một từ trong diagnostic.

**Kết luận.** Token hợp lệ chưa bảo đảm cấu trúc hợp cú pháp; cấu trúc đúng chưa bảo đảm kiểu đúng; biên dịch thành công chưa bảo đảm không có lỗi runtime hoặc lỗi logic.

**Nếu bỏ điều kiện.** `int n="7";` có dạng khai báo nhưng sai kiểu. `int x=2,y=0; System.out.println(x/y);` biên dịch được nhưng ném ArithmeticException khi chạy.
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
4. Nếu biên dịch được, dùng input tái hiện và vết trạng thái.
5. So hành vi với đặc tả; sửa rồi compile/run/test lại.
:::
:::figure v1-1-4-h4
Các ô là những mô hình để so sánh, không phải các bước của một chuỗi thực thi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tách token khai báo {level=2 dang=D1}
Phân loại `int score = 18;`.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int score = 18;

System.out.print(score);
```

:::solution 
**Nhận dạng.** Một khai báo gồm năm token ngữ pháp.

**Giải.**

1. int là keyword; score là identifier.
2. = là operator;18 là literal; dấu; là separator.

**Kiểm tra.** Đối chiếu năm token với JLS 3; kiểmJava xác nhận khai báo cógiátrị 18.

**Đáp số.** 5 token; khoảng trắng không là token.
:::

:::
:::example Ví dụ 2 — Cây cú pháp và ưu tiên {level=2 dang=D2}
Dự đoán giá trị 2+3*4.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(2 + 3 * 4);
```

:::solution 
**Nhận dạng.** Phép nhân nằm ở nhánh con phải của phép cộng.

**Giải.**

1. Tính 3*4=12 do ưu tiên phép nhân.
2. Gốc cộng 2 với 12.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** 14.
:::

:::
:::example Ví dụ 3 — Literal chưa kết thúc {level=2 dang=D3}
Đoạn sau thiếu gì ở literal chuỗi?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "oops;
```

:::solution 
**Nhận dạng.** Lỗi từ vựng xuất hiện trước khi ghép đủ câu lệnh.

**Giải.**

1. String literal cần nháy kép đóng trước hết dòng.
2. Bổ sung nháy và ngoặc còn thiếu để tạo câu lệnh hợp lệ.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Compiler báo unclosed string literal.
:::

:::
:::example Ví dụ 4 — Lỗi cú pháp {level=2 dang=D4}
Vì sao `+ )` không phải biểu thức hợp lệ ở đây?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 2 +);
```

:::solution 
**Nhận dạng.** Dấu cộng cần toán hạng tiếp theo.

**Giải.**

1. Sau+ phải có một biểu thức phù hợp.
2. Dấu) không thể tự làm toán hạng ở vị trí này.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Lỗi cú pháp; chưa chạy.
:::

:::
:::example Ví dụ 5 — Lỗi ngữ nghĩa tĩnh {level=2 dang=D5}
`int n="7";` có phải chỉ thiếu dấu; không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = "7";
```

:::solution 
**Nhận dạng.** Cấu trúc khai báo có đủ nhưng kiểu không tương thích.

**Giải.**

1. Câu đã có dấu; và cấu trúc khai báo.
2. Giá trịString không thể gán trực tiếp vào biến int.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Lỗi kiểu lúc biên dịch.
:::

:::
:::example Ví dụ 6 — Runtime sau compile {level=2 dang=D6}
Xét phép chia nguyên cho 0 thông qua biến.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 8,
    y = 0;

System.out.print(x / y);
```

:::solution 
**Nhận dạng.** Phân biệt kiểm kiểu với điều kiện dữ liệu lúc chạy.

**Giải.**

1. x, y có kiểu int hợp lệ; phép chia có kiểu hợp lệ.
2. Khi chạy, y=0 khiến phép chia nguyên ném ngoại lệ.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** ArithmeticException.
:::

:::
:::example Ví dụ 7 — Lỗi logic qua kiểm compile {level=2 dang=D7}
Yêu cầu chu vi hình chữ nhật cạnh 4,7 nhưng mã tính tích.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 4,
    b = 7;

System.out.println(a * b);

System.out.print(2 * (a + b));
```

:::solution 
**Nhận dạng.** Đặc tả bài toán khác với công thức đang cài đặt.

**Giải.**

1. 4*7=28 hợp cú pháp và kiểu int, nhưng là diện tích.
2. Chu vi đúng 2*(4+7)=22; test chỉ ra chênh lệch.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Lỗi logic; kết quả cần sửa thành 22.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Mọi lỗi lúc compile đều là lỗi cú pháp. **Đúng:** Còn có lỗi từ vựng, tên và kiểu/ngữ nghĩa tĩnh.
- **Sai:** Java chỉ thông dịch, không biên dịch. **Đúng:** javac dịch bytecode; JVM có thể dùng interpreter/JIT.
- **Sai:** Python kiểu động nên không có compiler ở mọi implementation. **Đúng:** Hệ kiểu và mô hình dịch là hai tiêu chí khác nhau.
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
Giá trị(2+3)*4?

:::answer 20
Ngoặc làm phép cộng thành nhánh con được tính trước:5*4=20.
:::

:::
:::quiz Câu 4
JIT chạy trước hay trong thời gian thực thi?

:::answer Trong thời gian thực thi
Khác javac chạy trước; implementation quyết định việc JIT và tối ưu.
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
Một công thức sai vẫn có thể đúng cú pháp và kiểu; cần expected độc lập để kiểm.
:::

:::

## Nguồn đối chiếu

- [JLS21 lexical](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Javanotes1.3](https://math.hws.edu/javanotes/c1/s3.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Javanotes2.1](https://math.hws.edu/javanotes/c2/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javap21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
