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
:::recall Dùng lại kiến thức
Token ở [[v1-1-4]]; phép gán và trạng thái ở [[v1-2-4]].
:::
:::intuition Bức tranh lớn
Hãy hình dung một biến là ô có nhãn và quy tắc chứa dữ liệu. Ô kiểu int chỉ chứa giá trị nguyên trong miền cho phép, không chứa một chuỗi tùy ý. Khi chép một số từ ô a sang ô b, hai ô vẫn độc lập: cập nhật a sau đó không tự cập nhật b.
:::
:::figure v1-3-1-h1
Tên và kiểu không tự đổi khi gán một giá trị mới.
:::

## 1. Tạo một biến rồi dùng lại

:::definition Tạo một biến rồi dùng lại
`int score;` báo cho Java tên và kiểu của biến (variable). Đó là **khai báo** (declaration). Lệnh `score = 8;` đặt giá trị vào biến. Viết `int score = 8;` để vừa khai báo vừa cho giá trị đầu tiên, gọi là **khởi tạo** (initialization).

Bạn có thể đổi số đang lưu, nhưng một ô đã khai báo là `int` không thể nhận văn bản.
:::
:::figure v1-3-1-h2
String không có trong ba nhóm nguyên thủy này.
:::

## 2. Dùng kiểu nào để lưu dữ liệu?

:::definition Dùng kiểu nào để lưu dữ liệu?
Hãy bắt đầu với `int` cho số đếm, `double` cho số đo có phần lẻ và `boolean` cho câu trả lời đúng hoặc sai. Khi cần tra giới hạn, Java có tám kiểu nguyên thủy (primitive types).

| Kiểu | Dùng để lưu | Giới hạn hoặc độ rộng |
|---|---|---|
| `byte` | Số nguyên nhỏ | 8 bit, −128 đến 127 |
| `short` | Số nguyên | 16 bit, −32 768 đến 32 767 |
| `int` | Số nguyên thường dùng | 32 bit, −2 147 483 648 đến 2 147 483 647 |
| `long` | Số nguyên lớn | 64 bit, −9 223 372 036 854 775 808 đến 9 223 372 036 854 775 807 |
| `char` | Một đơn vị mã UTF-16 | 16 bit, 0 đến 65 535 |
| `float` | Số gần đúng | 32 bit |
| `double` | Số gần đúng | 64 bit |
| `boolean` | Đúng hoặc sai | `true` hoặc `false` |

Bit là một chữ số 0 hoặc 1 mà máy dùng để biểu diễn dữ liệu. Hai giá trị của `boolean` không cho biết nó luôn chiếm bao nhiêu bit trong bộ nhớ. `String` là lớp dùng cho văn bản, thuộc nhóm tham chiếu.
:::

## 3. Cách viết số và chữ trong code

:::definition Cách viết số và chữ trong code
`8`, `8L`, `8.0` và `8.0F` là các giá trị viết trực tiếp (literal). Số nguyên thập phân bình thường dùng `int`. Thêm `L` để chỉ `long`. Số có dấu chấm mặc định là `double`, thêm `F` nếu muốn `float`. Dùng nháy đơn cho `'A'` và nháy kép cho `"An"`.

Để tính tiền chính xác, có thể chọn đơn vị nhỏ nhất và lưu số nguyên. `BigDecimal` cũng dùng cho số thập phân chính xác, bạn chưa cần học sâu ở bài này.
:::

## 4. Tên nào giúp bạn đọc lại bài?

:::definition Tên nào giúp bạn đọc lại bài?
`totalMinutes` gợi cả ý nghĩa lẫn đơn vị. Tên biến và phương thức thường bắt đầu bằng chữ thường, tên lớp bắt đầu bằng chữ hoa. Đó là quy ước giúp dễ đọc. Dùng từ khóa hoặc chỉ riêng `_` làm tên lại là lỗi trong Java 21.

`final int MAX_ITEMS = 100;` đặt giới hạn một lần, không cho gán lại. Nếu `final` dùng với một mảng, bạn vẫn có thể sửa phần tử, chỉ không thể đổi biến sang mảng khác.
:::

## 5. Chưa gán thì có sẵn số 0 không?

:::definition Chưa gán thì có sẵn số 0 không?
Với biến khai báo trong `main`, bạn phải gán trước khi đọc. Trình dịch phải chắc rằng mọi đường chạy tới lần đọc đều đã gán giá trị (definite assignment). Xem thêm [[v1-6-2]].

Biến của lớp hoặc đối tượng (field) và phần tử mảng được cấp giá trị mặc định. Số bắt đầu ở 0, `boolean` là `false`, `char` có mã 0 và tham chiếu là `null`.
:::

## 6. Tăng điểm và giới hạn của kiểu số

:::definition Tăng điểm và giới hạn của kiểu số
Khi đứng riêng, `score++` và `++score` đều tăng một. Khi lấy kết quả để dùng, dấu tăng phía sau cho giá trị cũ, phía trước cho giá trị mới. `+=` cộng rồi gán lại, có bước đổi về kiểu biến bên trái.

Số quá lớn có thể **tràn** (overflow) mà không báo lỗi. Muốn nhân hai số lớn bằng `long`, hãy đổi ít nhất một số sang `long` trước khi nhân.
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

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Chọn kiểu và literal {level=2 dang=D1}
Lưu số lượt 12, tổng lớn 3000000000, nhiệt độ 23,5 và cờ đã xong.

```java
int count = 12;

long total = 3000000000L;

double temp = 23.5;

boolean done = true;

System.out.print(count + " " + total + " " + temp + " " + done);
```

:::solution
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

```java
int count = 4;

count = count + 3;

count--;

System.out.print(count);
```

:::solution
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

```java
int a = 6,
    b = a;

a = 10;

System.out.print(a + " " + b);
```

:::solution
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

```java
int n;

System.out.print(n);
```

:::solution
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

```java
final int limit = 5;

limit = 6;
```

:::solution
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

```java
int x = Integer.MAX_VALUE;

System.out.print(x + 1);
```

:::solution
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

```java
long a = 50000 * 50000;

long b = 50000L * 50000;

System.out.println(a);

System.out.print(b);
```

:::solution
**Nhận dạng.** Kiểu của phép nhân được chọn trước khi lưu kết quả.

**Giải.**

1. Dòng đầu nhân hai `int` nên 2 500 000 000 vượt giới hạn. Trừ đi 4 294 967 296 cho ra số âm được lưu.
2. Dòng sau có `L` nên phép nhân dùng `long` ngay từ đầu.

**Kiểm tra.** Năm mươi nghìn bình phương phải dương. Dòng âm là dấu hiệu cần kiểm tra tràn số.

**Đáp số.** Hai dòng `-1794967296` và `2500000000`.
:::

:::

## Bẫy thường gặp và đối chiếu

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

## Nguồn đối chiếu

- [JLS21 Ch 4](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 2.2](https://math.hws.edu/javanotes/c2/s2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Variables](https://java-programming.mooc.fi/part-1/4-variables/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Integer 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
