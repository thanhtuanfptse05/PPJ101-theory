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

:::summary Tóm tắt 1 phút
Chuyển kiểu quyết định biểu diễn nào được dùng cho một giá trị. Nới rộng không luôn giữ mọi bit chính xác; thu hẹp có thể bỏ phần lẻ hoặc bit cao. Cast đổi kiểu giá trị, còn parse đọc văn bản thành số. Java kiểm kiểu tĩnh, kể cả biến khai báo bằng var; điều đó không bảo đảm chương trình đúng mọi yêu cầu.
:::
:::goals Học xong làm được
- Phân biệt chuyển kiểu nới rộng, thu hẹp và numeric promotion.
- Dự đoán kết quả khi ép int/double, char/int và đổi String với số.
- Giải thích thời điểm kiểm kiểu trong Java và Python, cùng giới hạn của mỗi cách.
:::
:::recall Dùng lại kiến thức
Kiểu nguyên thủy [[v1-3-1]], toán tử [[v1-3-2]], chuỗi [[v1-3-3]].
:::
:::intuition Bức tranh lớn
Hãy coi chuyển kiểu như đổi cách ghi một lượng. Đổi sang một “hộp” có miền lớn hơn không đồng nghĩa nó ghi chính xác từng giá trị cũ: double có miền rất rộng nhưng số bit độ chính xác hữu hạn. Thứ tự cũng quan trọng: làm tròn hoặc mất bit trước rồi đổi hộp không lấy lại được thông tin.
:::
:::figure v1-3-4-h1
Miền biểu diễn rộng hơn không có nghĩa mọi số nguyên cũ đều biểu diễn chính xác.
:::

## 1. Chuyển kiểu nới rộng và numeric promotion

:::definition Chuyển kiểu nới rộng và numeric promotion
Chuyển kiểu nới rộng (widening conversion) cho phép đi theo những quan hệ kiểu do Java quy định, như int sang long hoặc int sang double. Không đồng nhất “miền rộng hơn” với “luôn chính xác”: long sang double có thể mất các bit thấp. Numeric promotion xác định kiểu dùng cho phép toán; byte và short thường được nâng lên int khi tính. Chuyển kết quả sang long sau khi phép nhân int đã tràn không sửa được phép nhân trước đó.
:::
:::figure v1-3-4-h2
Phần lẻ bị mất ở phép chia int. Cast sau đó chỉ đổi số 3 thành 3.0; không khôi phục 3.5.
:::

## 2. Ép kiểu thu hẹp

:::definition Ép kiểu thu hẹp
Cast có dạng `(targetType) expression`. Khi giá trị double nằm trong miền int, ép sang int cắt phần lẻ về 0, không làm tròn gần nhất. Với giá trị ngoài miền, chuyển floating-point sang int tuân quy tắc chặn miền của Java; NaN chuyển thành 0. Ép int sang byte giữ 8 bit thấp nên có thể đổi dấu. Không cast boolean sang kiểu số. Math.round là thao tác làm tròn theo quy tắc riêng, không đồng nghĩa cast.
:::

## 3. Chuyển giữa char và int

:::definition Chuyển giữa char và int
char giữ một đơn vị mã UTF-16. `(int)c` lấy giá trị mã; `(char)n` giữ phần biểu diễn phù hợp của số để tạo đơn vị mã, không phân tích một chuỗi chữ số. Với chữ số ASCII đã biết, `c-'0'` cho trị số tương ứng. Không áp dụng máy móc cho mọi ký hiệu số Unicode; trường hợp tổng quát phải chọn API Character đúng yêu cầu.
:::

## 4. Chuyển giữa String và số

:::definition Chuyển giữa String và số
Integer.parseInt phân tích văn bản có cú pháp số nguyên hợp lệ và giá trị trong miền int; dữ liệu sai gây NumberFormatException. Double.parseDouble đọc dạng dấu phẩy động và có thể nhận NaN/Infinity, nên kiểm miền nếu đề cấm các giá trị này. String.valueOf tạo biểu diễn văn bản của giá trị; printf chọn định dạng hiển thị. Cast không thay parse: `(int)"12"` không hợp lệ.
:::

## 5. Kiểu tĩnh, kiểu động và var

:::definition Kiểu tĩnh, kiểu động và var
Java có kiểm tra kiểu tĩnh (static typing): kiểu của biến/biểu thức được biết khi biên dịch; gán String vào int bị từ chối trước khi chạy. Python có kiểu động (dynamic typing): tên gắn với đối tượng, đối tượng vẫn có kiểu; cùng tên có thể được gán sang đối tượng kiểu khác. Một phép cộng số với chuỗi không hợp lệ có thể gây TypeError khi thực hiện. var của Java là suy luận kiểu tĩnh từ giá trị khởi tạo, không biến Java thành kiểu động. Kiểm kiểu sớm bắt được một lớp lỗi; cả hai cách vẫn cần hợp đồng và test để đánh giá tính đúng.
:::

## Quy tắc và vì sao đúng

:::theorem Chuyển sau phép tính không khôi phục thông tin đã mất
**Điều kiện.** Biểu thức con được tính trước theo kiểu toán hạng, rồi kết quả mới được chuyển sang kiểu đích.

**Kết luận.** Cast sau phép chia nguyên hoặc sau phép nhân int bị tràn không lấy lại phần lẻ/bit đã mất. Nếu cần phép toán theo kiểu rộng hơn, phải nâng kiểu trước phép toán.

**Nếu bỏ điều kiện.** (double)(7/2) bằng 3.0, còn ((double)7)/2 bằng 3.5. Gán 50000*50000 vào long vẫn nhận kết quả của phép nhân int đã tràn.
:::
:::proof Giải thích quy tắc
Compiler xác định kiểu và thực hiện biểu thức con trước. Phép chuyển sau chỉ nhìn thấy giá trị trung gian đã tạo, không tự tính lại với một quy tắc khác.
:::
:::figure v1-3-4-h3
Đổi văn bản số thành giá trị cần parse; không thể thay bằng cast tham chiếu.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi kiểu của từng literal, biến và biểu thức con.
2. Áp dụng promotion để biết kiểu thực hiện phép toán.
3. Tính giá trị trung gian, chú ý chia nguyên và tràn.
4. Áp dụng cast hoặc chuyển kiểu khi gán theo đúng thứ tự.
5. Với văn bản, chọn parse hoặc valueOf, rồi kiểm cả cú pháp lẫn miền.
:::
:::figure v1-3-4-h4
Trục kiểu tĩnh/động nói về kiểm kiểu; nó không gắn nhãn chương trình đúng hoặc sai đặc tả.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Nới int sang double {level=2 dang=D1}
Gán int n=9 vào double x.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 9;

double x = n;

System.out.print(x);
```

:::solution 
**Nhận dạng.** Giá trị nhỏ này biểu diễn chính xác được trong cả hai kiểu.

**Giải.**

1. Số nguyên 9 nằm trong miền chính xác của double.
2. x nhận 9.0; n không đổi.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `9.0`.
:::

:::
:::example Ví dụ 2 — Thu hẹp double âm {level=2 dang=D2}
Ép -6.9 sang int.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print((int) -6.9);
```

:::solution 
**Nhận dạng.** Giá trị trong miền int nên bỏ phần lẻ theo hướng về 0.

**Giải.**

1. -6.9 thuộc miền chuyển được về int.
2. Bỏ phần lẻ cho -6; không dùng floor thành -7.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `-6`.
:::

:::
:::example Ví dụ 3 — Thu hẹp sang byte {level=2 dang=D3}
(byte)130 cho giá trị gì?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print((byte) 130);
```

:::solution 
**Nhận dạng.** Ép sang byte giữ 8 bit thấp và diễn giải theo số nguyên có dấu.

**Giải.**

1. 130 có 8 bit thấp là 10000010.
2. Theo biểu diễn có dấu 8 bit, giá trị bằng 130−256=-126.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `-126`.
:::

:::
:::example Ví dụ 4 — Đặt cast trước hoặc sau phép chia {level=2 dang=D4}
So (double)(9/4) với (double)9/4.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println((double) (9 / 4));

System.out.print((double) 9 / 4);
```

:::solution 
**Nhận dạng.** Vị trí cast thay kiểu của phép chia được thực hiện.

**Giải.**

1. Dòng đầu tính 9/4 bằng int thành 2, rồi đổi thành 2.0.
2. Dòng sau tính 9.0/4 bằng double thành 2.25.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `2.0` và `2.25`.
:::

:::
:::example Ví dụ 5 — char và trị số chữ số ASCII {level=2 dang=D5}
Lấy mã của B và trị số của ký tự 8.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println((int) 'B');

System.out.print('8' - '0');
```

:::solution 
**Nhận dạng.** Mã ký tự khác với trị số mà chữ số biểu diễn.

**Giải.**

1. B có mã 66 trong miền ASCII/UTF-16 tương ứng.
2. Ký tự 8 có mã 56; trừ mã ký tự 0 là 48 được 8.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `66` và `8`.
:::

:::
:::example Ví dụ 6 — Parse rồi đổi ngược về chuỗi {level=2 dang=D6}
Parse chuỗi "42", cộng 3, rồi tạo lại String.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = Integer.parseInt("42");

String s = String.valueOf(x + 3);

System.out.print(s);
```

:::solution 
**Nhận dạng.** Đây là phân tích văn bản rồi thực hiện phép toán số.

**Giải.**

1. parseInt tạo số int 42.
2. Cộng 3 thành 45; String.valueOf tạo chuỗi "45".

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `45`.
:::

:::
:::example Ví dụ 7 — Parse văn bản không hợp lệ {level=2 dang=D7}
Integer.parseInt("4.2") xảy ra điều gì?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(Integer.parseInt("4.2"));
```

:::solution 
**Nhận dạng.** Cú pháp số thập phân không là cú pháp số nguyên mà parseInt nhận.

**Giải.**

1. parseInt không nhận dấu chấm ở dữ liệu này.
2. Nó ném lỗi, không tự làm tròn 4.2 thành 4.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `NumberFormatException`.
:::

:::
:::example Ví dụ 8 — Mất chính xác khi nới rộng {level=3 dang=D8}
Chuyển 9007199254740993L sang double rồi về long.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
long n = 9007199254740993L;

double d = n;

System.out.print((long) d);
```

:::solution 
**Nhận dạng.** long sang double có thể mất bit thấp dù là chuyển nới rộng.

**Giải.**

1. Double chỉ có số bit chính xác hữu hạn.
2. Giá trị double gần nhất ở đây ứng với số nguyên 9007199254740992.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `9007199254740992`, khác số nguyên ban đầu.
:::

:::
:::example Ví dụ 9 — var vẫn có kiểu tĩnh {level=2 dang=D9}
Sau var n=3, có thể gán n="x" không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
var n = 3;

n = "x";
```

:::solution 
**Nhận dạng.** Compiler đã suy kiểu int từ giá trị khởi tạo.

**Giải.**

1. n có kiểu int trong phạm vi khai báo này.
2. Gán String vào n không hợp lệ về kiểu.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** Lỗi biên dịch: không thể gán String vào int.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Cast sang int là làm tròn gần nhất. **Đúng:** Trong miền xét, nó cắt phần lẻ về 0.
- **Sai:** Widening luôn giữ chính xác mọi giá trị. **Đúng:** Chuyển sang floating-point có thể mất bit chính xác.
- **Sai:** Java var là kiểu động. **Đúng:** var suy kiểu tĩnh từ giá trị khởi tạo.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Cast / parse | Đổi kiểu một giá trị / phân tích văn bản. |
| Truncate / round | Cắt phần lẻ / làm tròn theo quy tắc đã chọn. |
| Static / dynamic typing | Nhiều ràng buộc kiểm trước chạy / nhiều phép tương thích kiểm khi thực hiện. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-3-5]].
:::

## Bảng quy tắc và công thức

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

## Tự kiểm tra

:::quiz Câu 1
(int)5.9 bằng bao nhiêu?

:::answer 5
Bỏ phần lẻ về 0; không làm tròn gần nhất thành 6.
:::

:::
:::quiz Câu 2
(double)(5/2) bằng bao nhiêu?

:::answer 2.0
Phép chia int cho 2 trước khi cast sang double.
:::

:::
:::quiz Câu 3
(byte)255 bằng bao nhiêu?

:::answer -1
8 bit thấp đều bằng 1, là biểu diễn số có dấu -1.
:::

:::
:::quiz Câu 4
parseInt("abc") có trả 0 không?

:::answer Không
Nó ném NumberFormatException; chương trình phải xử lý dữ liệu sai theo hợp đồng.
:::

:::
:::quiz Câu 5
Java var có cho cùng biến nhận mọi kiểu sau đó không?

:::answer Không
Kiểu đã được suy và cố định tại lúc biên dịch.
:::

:::
:::quiz Câu 6
Kiểu tĩnh có bảo đảm không có lỗi logic không?

:::answer Không
Type checker không thay việc đối chiếu mọi yêu cầu của đề bài.
:::

:::

## Nguồn đối chiếu

- [JLS21 Ch 5](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [JLS21 Ch 4](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Integer.parseInt](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Python execution model](https://docs.python.org/3/reference/executionmodel.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
