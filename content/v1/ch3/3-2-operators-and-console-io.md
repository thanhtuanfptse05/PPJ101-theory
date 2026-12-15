---
id: v1-3-2
section: "3.2"
vol: 1
chapter: 3
title: Operators and Console IO
titleVi: Toán tử, Scanner và xuất định dạng
sessions: [11]
clo: [CLO1, CLO6]
exams: [PT1, PE]
tag: core
prereq: [v1-3-1]
next: [v1-3-3]
---

# 3.2 Toán tử, Scanner và xuất định dạng (Operators and Console IO)

## Thử ngay · Chia bánh cho cả nhóm

Bạn có 17 chiếc bánh và 4 người. Chia đều, không cắt bánh. Mỗi người được mấy chiếc và còn thừa mấy chiếc?

```java
public class Main {

    public static void main(String[] args) {
        int cakes = 17;
        int people = 4;
        System.out.println(cakes / people);
        System.out.println(cakes % people);
    }
}
```

```text
4
1
```

- Hai biến đều là số nguyên. Dấu `/` trả về số bánh nguyên mỗi người nhận được.
- Bốn người nhận bốn chiếc mỗi người, tức đã dùng 16 chiếc. Dấu `%` lấy phần còn lại, ở đây là một chiếc.
- Ghép lại để kiểm tra. Bốn phần bằng nhau cộng với một chiếc lẻ đúng bằng 17.

**Thử sửa.** Đổi `int people = 4;` thành `int people = 5;`. Bạn đoán màn hình sẽ in gì?

```text
3
2
```

Năm người nhận ba chiếc mỗi người. Còn hai chiếc, chưa đủ để chia thêm một lượt. Nếu đề cho cắt bánh, bạn cần phép chia có phần lẻ.

:::summary Tóm tắt 1 phút
Cùng dấu chia nhưng hai số nguyên sẽ cho thương nguyên. Muốn nhận dữ liệu từ bàn phím, dùng `Scanner`. Muốn kết quả luôn có đúng số chữ số sau dấu chấm, dùng `printf`.
:::
:::goals Học xong làm được
- Chọn phép chia đúng mục đích.
- Đọc số và cả dòng chữ mà không bỏ sót tên.
- Viết chương trình tính tiền có kiểm tra dữ liệu và in đúng định dạng.
:::
:::recall Dùng lại kiến thức
Biến ở [[v1-3-1]], IPO ở [[v1-2-1]].
:::
:::intuition Bức tranh lớn
Đầu vào console là một luồng chữ. Scanner phải biết đọc từng từ hay cả dòng và đổi chữ số thành số. Phép tính nhận các số đó, còn định dạng chỉ chọn cách hiển thị; định dạng không làm công thức sai trở thành đúng.
:::
:::figure v1-3-2-h1
Mỗi khâu có lỗi riêng: đọc, tính hoặc định dạng.
:::

## 1. Phép tính và câu lệnh khác nhau thế nào?

:::definition Phép tính và câu lệnh khác nhau thế nào?
`cakes / people` là **biểu thức** (expression) cho một giá trị có kiểu. Đặt nó trong lệnh in, bạn có một **câu lệnh** (statement) yêu cầu máy làm một việc. Các dấu thực hiện phép tính gọi là **toán tử** (operator).

Dùng `+`, `-`, `*`, `/` và `%` để cộng, trừ, nhân, chia và lấy dư. Dấu cộng hoặc trừ có thể đứng trước một số. `++` và `--` tăng hoặc giảm một. `=` ghi giá trị, `==` hỏi hai giá trị có bằng nhau không. `+=`, `-=`, `*=`, `/=` và `%=` tính rồi gán lại.
:::
:::figure v1-3-2-h2
nextInt đọc token số, còn nextLine đọc phần còn lại của dòng. Sau một token ở cuối dòng, nextLine có thể trả chuỗi rỗng.
:::

## 2. Máy tính phần nào trước?

:::definition Máy tính phần nào trước?
`2 + 3 * 4` được hiểu là `2 + (3 * 4)` nên ra 14. Muốn cộng trước, dùng ngoặc. Sau ngoặc, chú ý dấu một ngôi, rồi nhân, chia và lấy dư, sau đó mới đến cộng và trừ. Phép gán đứng sau các phép tính ấy.

Các phép nhân, chia và lấy dư cùng mức được nhóm từ trái qua phải. Cộng và trừ cũng vậy. Java tính phần bên trái của một phép toán trước phần bên phải. Hãy tách lệnh tăng biến thành dòng riêng khi khó theo dõi.
:::

## 3. Lấy phần nguyên hay giữ cả phần lẻ?

:::definition Lấy phần nguyên hay giữ cả phần lẻ?
`7 / 2` cho 3 và `-7 / 2` cho −3 vì phép chia nguyên bỏ phần lẻ về phía 0. Đổi thành `7 / 2.0` để nhận 3,5. Dư khác 0 có cùng dấu với số bị chia.

Nếu mẫu bằng 0, chia hoặc lấy dư với số nguyên gây `ArithmeticException`. Với số dấu phẩy động, phép chia cho 0 có thể cho vô cực (`Infinity`) hoặc giá trị không phải số (`NaN`).
:::

## 4. Nhập từ bàn phím bằng Scanner

:::definition Nhập từ bàn phím bằng Scanner
`new Scanner(System.in)` tạo bộ đọc từ bàn phím. `nextInt()` đọc số nguyên, `nextDouble()` đọc số có thể có phần lẻ, `next()` đọc một mẩu văn bản. Mỗi lần như vậy lấy một phần dữ liệu (token). `nextLine()` lấy phần còn lại của dòng rồi chuyển sang dòng mới.

Nếu dòng đầu chỉ có tuổi, dòng sau là họ tên, hãy đọc tuổi, bỏ phần còn lại của dòng tuổi rồi đọc cả dòng tên. Ví dụ 4 làm đúng ba việc đó. Bạn cũng có thể đọc cả dòng rồi chuyển thành số.

Dùng `hasNextInt()` hoặc `hasNextDouble()` để kiểm tra trước, kể cả khi hết dữ liệu. Một cách khác là xử lý lỗi bằng `try` và `catch`. `Locale.ROOT` giúp thống nhất dấu chấm thập phân trong các ví dụ.
:::

## 5. In đúng mẫu đề yêu cầu

:::definition In đúng mẫu đề yêu cầu
`print` in tại chỗ, `println` in rồi xuống dòng. `printf` điền dữ liệu vào mẫu. Chẳng hạn `%.2f` giữ hai chữ số sau dấu chấm khi hiển thị, còn `%6d` dành ít nhất sáu chỗ cho số nguyên và không cắt số dài hơn.

Dùng `%d` cho số nguyên, `%f` cho số dấu phẩy động, `%s` cho văn bản, `%c` cho ký tự, `%%` để in dấu phần trăm và `%n` để xuống dòng. Không có `%n` thì `printf` không tự xuống dòng. Kiểu không khớp mẫu có thể gây `IllegalFormatConversionException`.
:::

## 6. Tự chạy chương trình tính tiền

:::definition Tự chạy chương trình tính tiền
Lưu cả khối dưới đây vào `CostCalculator.java`. Chạy `java CostCalculator.java`, gõ `3 12.5` rồi nhấn Enter. Hãy tìm dòng nhân số lượng với giá trước, sau đó đọc ngược lên để hiểu từng lần kiểm tra.

Chương trình yêu cầu số lượng nguyên từ 0 đến 100 và giá không âm, hữu hạn. Nếu dữ liệu sai, lệnh `return` dừng sau khi in `INVALID`. Nếu hợp lệ, máy in tổng với hai chữ số thập phân. Đây là bài tự luyện cho Lab 1.
:::
```java
import java.util.*;

public class CostCalculator {

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in).useLocale(Locale.ROOT);
        if (!in.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int quantity = in.nextInt();
        if (!in.hasNextDouble()) {
            System.out.println("INVALID");
            return;
        }
        double price = in.nextDouble();
        if (quantity < 0 || quantity > 100 || !Double.isFinite(price) || price < 0) {
            System.out.println("INVALID");
            return;
        }
        System.out.printf(Locale.ROOT, "%.2f%n", quantity * price);
    }
}
```

## Quy tắc và vì sao đúng

:::theorem Kiểm ngược phép chia bằng cách nhân lại
**Điều kiện.** Hai số `a` và `b` là `int`, `b` khác 0. Để kiểm bằng số nguyên toán học, loại riêng trường hợp `Integer.MIN_VALUE` chia cho −1 vì thương vượt giới hạn.

**Kết luận.** Đặt `q = a / b` và `r = a % b`. Khi đó `a = q * b + r`, độ lớn của phần dư nhỏ hơn độ lớn của số chia. Dư khác 0 cùng dấu với `a`. Khi tính bằng Java, lưu ý giới hạn của từng phép tính trung gian.

**Nếu bỏ điều kiện.** Chia số nguyên cho 0 sẽ báo lỗi. Với số âm, đừng làm tròn xuống. `-7 / 2` cho −3 và `-7 % 2` cho −1.
:::
:::proof Giải thích quy tắc
Máy bỏ phần lẻ của thương về phía 0. Lấy số ban đầu trừ phần đã chia hết chính là phần dư.
:::
:::figure v1-3-2-h3
Muốn giữ phần lẻ, phải chuyển kiểu trước phép chia. Ép double sau khi chia int không khôi phục phần đã mất.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi loại dữ liệu cần đọc và mẫu phải in.
2. Kiểm tra dữ liệu trước khi dùng, đặc biệt là mẫu số.
3. Quyết định cần chia nguyên hay chia có phần lẻ.
4. Tính xong mới định dạng để in.
5. Thử một lần đúng và một lần nhập sai.
:::
:::figure v1-3-2-h4
Tách kiểm dữ liệu khỏi công thức. Dữ liệu không hợp lệ cần báo lỗi theo đặc tả, không biến thành một đáp số mặc định.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Ưu tiên và dấu ngoặc {level=2 dang=D1}
So sánh 2+5*3 với (2+5)*3.

```java
System.out.println(2 + 5 * 3);

System.out.print((2 + 5) * 3);
```

:::solution
**Nhận dạng.** Chú ý vị trí của ngoặc.

**Giải.**

1. Dòng đầu nhân 5 với 3 rồi cộng 2.
2. Dòng sau cộng 2 với 5 trước, sau đó mới nhân 3.

**Kiểm tra.** Viết lại hai phép tính rút gọn thành `2 + 15` và `7 * 3`.

**Đáp số.** `17` và `21`.
:::

:::
:::example Ví dụ 2 — Chia nguyên và chia thực {level=2 dang=D2}
Tổng là 17, số lượng là 4; so hai cách tính trung bình.

```java
System.out.println(17 / 4);

System.out.printf(Locale.ROOT, "%.2f", 17 / 4.0);
```

:::solution
**Nhận dạng.** Nhìn xem mẫu số có phần thập phân hay không.

**Giải.**

1. `17 / 4` dùng hai số nguyên nên mất phần lẻ.
2. `4.0` làm phép chia thứ hai giữ phần lẻ. Mẫu `%.2f` cho hai chữ số sau dấu chấm.

**Kiểm tra.** Nhân 4,25 với 4 thu lại đúng 17.

**Đáp số.** `4` và `4.25`.
:::

:::
:::example Ví dụ 3 — Chia và dư với số âm {level=2 dang=D3}
Dự đoán -17/5 và -17%5.

```java
System.out.print(-17 / 5 + " " + (-17 % 5));
```

:::solution
**Nhận dạng.** Chia số âm rồi bỏ phần lẻ về phía 0.

**Giải.**

1. −17 chia 5 được −3,4. Thương nguyên là −3.
2. Dư là phần còn lại khi lấy −17 trừ đi tích −3 nhân 5.

**Kiểm tra.** −15 cộng −2 trả lại −17.

**Đáp số.** Thương `-3`, dư `-2`.
:::

:::
:::example Ví dụ 4 — Đọc số rồi tên ở dòng sau {level=2 dang=D4}
Input mô phỏng gồm 18 ở dòng đầu và Lan ở dòng tiếp theo.

```java
Scanner in = new Scanner("18" + System.lineSeparator() + "Lan");

int age = in.nextInt();

in.nextLine();

String name = in.nextLine();

System.out.print(age + " " + name);
```

:::solution
**Nhận dạng.** `nextInt()` và `nextLine()` dừng ở hai vị trí khác nhau.

**Giải.**

1. Sau số 18 vẫn còn cuối dòng. Lệnh `nextLine()` đầu tiên đọc hết phần đó.
2. Lệnh `nextLine()` tiếp theo lấy chữ Lan. Lệnh in thêm một khoảng trắng giữa tuổi và tên.

**Kiểm tra.** Che lệnh đọc bỏ cuối dòng. Khi đó tên sẽ nhận chuỗi rỗng.

**Đáp số.** `18 Lan`.
:::

:::
:::example Ví dụ 5 — Định dạng tiền và phần trăm {level=2 dang=D5}
In mã số 12 với độ rộng 4, giá 7,5 với hai số lẻ và tỷ lệ 10%.

```java
System.out.printf(Locale.ROOT, "%4d %.2f %d%%", 12, 7.5, 10);
```

:::solution
**Nhận dạng.** Ghép từng phần của mẫu với từng giá trị.

**Giải.**

1. `%4d` cần ít nhất bốn chỗ nên thêm hai khoảng trắng trước 12. `%.2f` in 7,50 với dấu chấm.
2. `%d` nhận 10. Cặp `%%` tạo đúng một dấu phần trăm.

**Kiểm tra.** Có ba giá trị cần điền vì `%%` không tiêu thụ thêm giá trị.

**Đáp số.** `  12 7.50 10%` (có hai dấu cách đầu).
:::

:::
:::example Ví dụ 6 — Token sai kiểu {level=2 dang=D6}
Scanner nhận abc tại vị trí cần int; cách kiểm sẽ xử lý thế nào?

```java
Scanner in = new Scanner("abc");

System.out.print(in.hasNextInt() ? Integer.toString(in.nextInt()) : "INVALID");
```

:::solution
**Nhận dạng.** Kiểm tra trước khi đọc.

**Giải.**

1. `abc` không thể đọc thành số nguyên nên `hasNextInt()` trả về `false`.
2. Máy chỉ lấy phần sau dấu hai chấm. Nó không gọi `nextInt()` ở nhánh còn lại.

**Kiểm tra.** Chữ sai chưa được lấy ra khỏi bộ đọc. Muốn nhập tiếp cần xử lý nó.

**Đáp số.** `INVALID`.
:::

:::
:::example Ví dụ 7 — Tính tổng từ input hợp lệ {level=2 dang=D7}
Mua 3 món giá 12.5; số lượng phải trong 0..100 và đơn giá không âm.

```java
Scanner in = new Scanner("3 12.5").useLocale(Locale.ROOT);

int n = in.nextInt();

double p = in.nextDouble();

System.out.printf(Locale.ROOT, "%.2f", n * p);
```

:::solution
**Nhận dạng.** Đề đã cho hai số hợp lệ.

**Giải.**

1. `nextInt()` lấy 3, sau đó `nextDouble()` lấy 12,5.
2. Nhân hai số được 37,5. Mẫu `%.2f` thêm số 0 ở cuối.

**Kiểm tra.** Cộng giá của ba món bằng tay rồi đối chiếu. Nếu nhập tự do, dùng bản có kiểm tra ở trên.

**Đáp số.** `37.50`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Ép double sau phép chia nguyên để lấy lại phần lẻ. **Đúng:** Nâng kiểu ít nhất một toán hạng trước phép chia.
- **Sai:** nextInt tự tiêu thụ toàn bộ dòng. **Đúng:** Nó chỉ đọc số. Hãy để ý phần còn lại của dòng trước khi gọi `nextLine()`.
- **Sai:** printf luôn xuống dòng. **Đúng:** Thêm `%n` vào mẫu khi muốn xuống dòng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| next / nextLine | Một token / phần còn lại của dòng. |
| / / % | Thương / phần dư. |
| Định dạng / giá trị | Văn bản hiển thị / dữ liệu dùng trong phép tính. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-3-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Nội dung | Quy tắc |
|---|---|
| Ưu tiên | Ngoặc → một ngôi → nhân/chia/dư → cộng/trừ → gán |
| Chia int | Cắt về 0; chia cho 0 ném ngoại lệ |
| Chia thực | Có toán hạng float/double; không khôi phục bằng cast sau chia int |
| Dư | a=(a/b)*b+a%b, xét điều kiện và tràn |
| Scanner | Token khác phần còn lại của dòng |
| printf | Mẫu khớp kiểu; %.2f, %d, %s, %n, %% |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| operator | toán tử |
| operand | toán hạng |
| precedence | độ ưu tiên |
| remainder | phần dư |
| token input | nhập theo token |
| formatted output | xuất định dạng |
| locale | quy ước vùng |

## Tự kiểm tra

:::quiz Câu 1
`9 / 4` cho bao nhiêu khi cả hai số là `int`?

:::answer 2
Phép chia nguyên bỏ phần lẻ. Dùng `4.0` làm mẫu nếu cần 2,25.
:::

:::
:::quiz Câu 2
`-9 % 4` bằng bao nhiêu?

:::answer -1
−9 trừ tích của −2 và 4 còn −1.
:::

:::
:::quiz Câu 3
`nextLine()` ngay sau `nextInt()` luôn lấy được họ tên trên dòng kế không?

:::answer Không
Có thể lần đọc đó mới lấy hết phần còn lại của dòng chứa số.
:::

:::
:::quiz Câu 4
Mẫu `%.2f` dùng với loại số nào?

:::answer Số dấu phẩy động, chẳng hạn `double`
Một số `double` phù hợp. Nếu đưa thẳng `int` vào, chương trình có thể báo lỗi.
:::

:::
:::quiz Câu 5
`hasNextInt()` trả về sai có biến chữ abc thành 0 không?

:::answer Không
Nó chỉ kiểm tra khả năng đọc. Bạn phải chọn cách xử lý dữ liệu sai.
:::

:::
:::quiz Câu 6
Hai món giá 8,25 mỗi món. In tổng với `%.2f` và `Locale.ROOT` sẽ thấy gì?

:::answer 16.50
Tổng là 16,5 và mẫu yêu cầu hai chữ số thập phân.
:::

:::

## Nguồn đối chiếu

- [Scanner 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Scanner.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Formatter 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Reading](https://java-programming.mooc.fi/part-1/3-reading/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 2.5](https://math.hws.edu/javanotes/c2/s5.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [JLS15.7/15.17](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
