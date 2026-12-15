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

:::summary Tóm tắt 1 phút
Biến có tên, kiểu và giá trị tại một thời điểm. Java có tám kiểu nguyên thủy; chọn kiểu theo miền và thao tác cần dùng. Khai báo, khởi tạo và cập nhật là các việc khác nhau. Biến cục bộ phải được gán trước khi đọc; tràn số và độ chính xác không được bỏ qua khi lập luận về kết quả.
:::
:::goals Học xong làm được
- Liệt kê tám kiểu nguyên thủy và chọn kiểu phù hợp.
- Khai báo, khởi tạo, cập nhật và đặt tên đúng quy ước.
- Vết bản sao giá trị nguyên thủy và nhận ra tràn hoặc thiếu khởi tạo.
:::
:::recall Dùng lại kiến thức
Token ở [[v1-1-4]]; phép gán và trạng thái ở [[v1-2-4]].
:::
:::intuition Bức tranh lớn
Hãy hình dung một biến là ô có nhãn và quy tắc chứa dữ liệu. Ô kiểu int chỉ chứa giá trị nguyên trong miền cho phép, không chứa một chuỗi tùy ý. Khi chép một số từ ô a sang ô b, hai ô vẫn độc lập: cập nhật a sau đó không tự cập nhật b.
:::
:::figure v1-3-1-h1
Tên và kiểu không tự đổi khi gán một giá trị mới.
:::

## 1. Biến, khai báo và khởi tạo

:::definition Biến, khai báo và khởi tạo
Biến (variable) là vị trí giữ một giá trị thuộc kiểu xác định trong mô hình chương trình. `int count;` là khai báo; `count=3;` là phép gán; `int count=3;` vừa khai báo vừa khởi tạo. Vế phải được tính trước khi giá trị được ghi vào biến. Đọc thành lời: biến có thể đổi giá trị nhưng kiểu của nó không tự đổi theo lần gán mới.
:::
:::figure v1-3-1-h2
String không có trong ba nhóm nguyên thủy này.
:::

## 2. Tám kiểu nguyên thủy

:::definition Tám kiểu nguyên thủy
Java có tám kiểu nguyên thủy (primitive types). Bốn kiểu nguyên có dấu là byte (8 bit, từ -128 đến 127), short (16 bit, từ -32768 đến 32767), int (32 bit, từ -2147483648 đến 2147483647) và long (64 bit, từ -9223372036854775808 đến 9223372036854775807). char là số nguyên không dấu 16 bit trong miền 0..65535, dùng cho một đơn vị mã UTF-16. float và double biểu diễn số dấu phẩy động gần đúng theo định dạng 32 và 64 bit. boolean chỉ có true và false; không suy từ đó một kích thước lưu trữ chung cho mọi ngữ cảnh. String là lớp, thuộc nhóm kiểu tham chiếu.
:::

## 3. Literal và cách chọn kiểu

:::definition Literal và cách chọn kiểu
Literal là giá trị viết trực tiếp trong source. Literal số nguyên thập phân thông thường có kiểu int; thêm hậu tố L để viết long. Literal dấu phẩy động mặc định là double; thêm F khi cần float. char dùng nháy đơn, String dùng nháy kép. Chọn int cho bộ đếm vừa miền, long cho tổng hoặc tích lớn, double cho đo lường gần đúng và boolean cho điều kiện. Với tiền cần chính xác, thường chọn đơn vị tiền nguyên nhỏ nhất hoặc BigDecimal; BigDecimal không là trọng tâm PPJ101.
:::

## 4. Tên có ý nghĩa và biến final

:::definition Tên có ý nghĩa và biến final
Biến/phương thức thường dùng lowerCamelCase, lớp dùng UpperCamelCase. Tên nên diễn đạt vai trò và đơn vị, như totalMinutes. `final int MAX_ITEMS=100;` cấm gán lại biến sau khi đã gán hợp lệ. Nếu biến final chứa tham chiếu, đối tượng được trỏ tới vẫn có thể thay đổi nội dung; final không đồng nghĩa immutable. Tên phải hợp lệ và không trùng từ khóa. Dấu gạch dưới đơn lẻ `_` không là tên hợp lệ trong Java 21. Vi phạm quy ước kiểu chữ có thể chỉ làm mã khó đọc, chứ không nhất thiết gây lỗi biên dịch.
:::

## 5. Giá trị mặc định và chắc chắn đã gán

:::definition Giá trị mặc định và chắc chắn đã gán
Field và phần tử mảng được khởi tạo mặc định: số là 0, boolean là false, char là đơn vị mã 0, tham chiếu là null. Biến cục bộ (local variable) phải được compiler xác nhận chắc chắn đã gán (definite assignment) trước khi đọc. Vì vậy `int n; System.out.println(n);` không hợp lệ. Không lấy quy tắc mặc định của field để suy ra local cũng tự bằng 0. Phạm vi của biến cục bộ được học tiếp ở [[v1-6-2]].
:::

## 6. Cập nhật, tiền tố/hậu tố và tràn

:::definition Cập nhật, tiền tố/hậu tố và tràn
`count=count+1`, `count++` và `++count` đều tăng biến. Nếu dùng trong biểu thức, hậu tố trả giá trị trước tăng, còn tiền tố trả giá trị sau tăng. Gán kết hợp như `+=` có chuyển kiểu về kiểu vế trái, nên không được thay chữ máy móc mà bỏ qua kiểu. int và long có miền hữu hạn; phép toán nguyên bị tràn không tự ném ngoại lệ. Nếu cần phép nhân long, phải làm ít nhất một toán hạng trở thành long trước khi nhân.
:::

## Quy tắc và vì sao đúng

:::theorem Gán giá trị nguyên thủy tạo hai biến độc lập
**Điều kiện.** a và b là biến nguyên thủy; a đã có giá trị và phép gán b=a hợp lệ về kiểu trong miền đang xét.

**Kết luận.** b nhận bản sao giá trị hiện tại của a. Gán lại a sau đó không tự đổi b; phép gán không tạo quan hệ “b luôn bằng a”.

**Nếu bỏ điều kiện.** Với hai biến tham chiếu cùng mảng, phép gán vẫn sao chép giá trị, nhưng hai giá trị tham chiếu cùng trỏ một đối tượng. Sửa phần tử qua a khi ấy có thể được quan sát qua b.
:::
:::proof Giải thích quy tắc
Phép gán chép một giá trị ở thời điểm lệnh chạy. Giá trị nguyên thủy không chứa một đối tượng dùng chung, nên hai ô biến không có cơ chế cập nhật lẫn nhau.
:::
:::figure v1-3-1-h3
b nhận bản sao của a tại lúc gán. Khi a đổi từ 4 sang 9, b vẫn là 4; đây không phải một công thức tự cập nhật.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định miền giá trị và đơn vị từ IPO.
2. Chọn kiểu đủ miền và tên diễn đạt đúng vai trò.
3. Khai báo, gán giá trị rồi mới đọc biến cục bộ.
4. Vết từng phép cập nhật; tách giá trị biểu thức khỏi giá trị biến nếu có ++ hoặc --.
5. Kiểm cả phép toán trung gian, các biên lớn và yêu cầu độ chính xác.
:::
:::figure v1-3-1-h4
Phải xem phép tính trung gian, không chỉ kiểu biến nhận cuối.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Chọn kiểu và literal {level=2 dang=D1}
Lưu số lượt 12, tổng lớn 3000000000, nhiệt độ 23,5 và cờ đã xong.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int count = 12;

long total = 3000000000L;

double temp = 23.5;

boolean done = true;

System.out.print(count + " " + total + " " + temp + " " + done);
```

:::solution 
**Nhận dạng.** Chọn kiểu từ ý nghĩa và miền dữ liệu, rồi chọn literal phù hợp.

**Giải.**

1. Dùng int cho số lượt, long cho tổng lớn, double cho nhiệt độ và boolean cho cờ.
2. Literal 3000000000 cần hậu tố L vì vượt miền int.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** Output: `12 3000000000 23.5 true`.
:::

:::
:::example Ví dụ 2 — Khai báo rồi cập nhật {level=2 dang=D2}
count ban đầu là 4, thêm 3 rồi giảm 1.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int count = 4;

count = count + 3;

count--;

System.out.print(count);
```

:::solution 
**Nhận dạng.** Các lệnh thay đổi lần lượt cùng một ô biến.

**Giải.**

1. Gán count=4 trước khi đọc.
2. Sau cộng 3, count=7; sau giảm 1, count=6.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `6`.
:::

:::
:::example Ví dụ 3 — Hai biến nguyên thủy {level=2 dang=D3}
Thực hiện a=6, b=a rồi a=10.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 6,
    b = a;

a = 10;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** b nhận giá trị tại thời điểm gán, không giữ một liên kết cập nhật.

**Giải.**

1. Sau b=a, cả hai cùng mang số 6 nhưng là hai biến khác nhau.
2. Gán a=10 chỉ đổi a; b vẫn bằng 6.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** a bằng `10`, b bằng `6`.
:::

:::
:::example Ví dụ 4 — Đọc biến cục bộ chưa gán {level=2 dang=D4}
Biến cục bộ n chưa khởi tạo có tự được đọc như số 0 không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n;

System.out.print(n);
```

:::solution 
**Nhận dạng.** Đây là kiểm tra definite assignment của compiler.

**Giải.**

1. Khai báo n chưa cung cấp giá trị được phép đọc.
2. Lệnh in đọc n trước khi compiler thấy một phép gán chắc chắn.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** Lỗi biên dịch: n có thể chưa được khởi tạo.
:::

:::
:::example Ví dụ 5 — Gán lại final {level=2 dang=D5}
Khai báo final limit=5 rồi cố gán limit=6.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
final int limit = 5;

limit = 6;
```

:::solution 
**Nhận dạng.** Biến final đã nhận giá trị nên không được gán lần nữa.

**Giải.**

1. Lần khai báo đã gán limit=5.
2. Lệnh gán 6 vi phạm ràng buộc final.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** Compiler từ chối phép gán lại.
:::

:::
:::example Ví dụ 6 — Tràn tại cực đại int {level=2 dang=D6}
Cộng 1 vào Integer.MAX_VALUE.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = Integer.MAX_VALUE;

System.out.print(x + 1);
```

:::solution 
**Nhận dạng.** Phép cộng được thực hiện trong miền int hữu hạn.

**Giải.**

1. Giá trị lớn nhất là 2^31−1.
2. Cộng thêm 1 làm kết quả cuộn sang -2^31; phép toán này không tự ném ngoại lệ.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `-2147483648`.
:::

:::
:::example Ví dụ 7 — Nâng kiểu trước phép nhân {level=3 dang=D7}
So long a=50000*50000 với long b=50000L*50000.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
long a = 50000 * 50000;

long b = 50000L * 50000;

System.out.println(a);

System.out.print(b);
```

:::solution 
**Nhận dạng.** Kiểu toán hạng quyết định kiểu phép nhân trước khi gán kết quả.

**Giải.**

1. Biểu thức đầu nhân hai int và tràn trước khi chuyển kết quả sang long.
2. Biểu thức sau có toán hạng long nên giữ được tích 2500000000.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** Hai dòng `-1794967296` và `2500000000`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** String là kiểu nguyên thủy thứ chín. **Đúng:** String là lớp và là kiểu tham chiếu.
- **Sai:** Field có mặc định 0 nên biến cục bộ cũng tự là 0. **Đúng:** Local phải chắc chắn đã gán trước khi đọc.
- **Sai:** Gán kết quả vào long là tránh mọi tràn. **Đúng:** Nâng kiểu toán hạng trước phép toán có nguy cơ tràn.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Khai báo / khởi tạo | Giới thiệu biến / gán giá trị ban đầu. |
| final / immutable | Không gán lại biến / đối tượng không đổi nội dung. |
| int / long | 32 bit / 64 bit có dấu; cả hai đều có thể tràn. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-3-2]].
:::

## Bảng quy tắc và công thức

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

## Tự kiểm tra

:::quiz Câu 1
Java có bao nhiêu kiểu nguyên thủy?

:::answer 8
Gồm bốn kiểu nguyên có dấu, char, float, double và boolean; không tính String.
:::

:::
:::quiz Câu 2
char có lưu giá trị âm không?

:::answer Không
char không dấu, thuộc miền 0..65535 và biểu diễn đơn vị mã UTF-16.
:::

:::
:::quiz Câu 3
Giá trị lớn nhất của byte là bao nhiêu?

:::answer 127
byte là số nguyên có dấu 8 bit, có miền từ -128 đến 127.
:::

:::
:::quiz Câu 4
a=2; b=a; a++; thì b bằng bao nhiêu?

:::answer 2
b giữ bản sao giá trị cũ, không tăng theo a.
:::

:::
:::quiz Câu 5
long x=50000*50000 có tránh tràn int không?

:::answer Không
Hai toán hạng int được nhân trước khi gán sang long. Dùng 50000L để nâng kiểu trước phép nhân.
:::

:::
:::quiz Câu 6
Sau final int n=3, có gán n=4 được không?

:::answer Không
Biến final đã gán hợp lệ không được gán lại.
:::

:::

## Nguồn đối chiếu

- [JLS21 Ch 4](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 2.2](https://math.hws.edu/javanotes/c2/s2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Variables](https://java-programming.mooc.fi/part-1/4-variables/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Integer 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
