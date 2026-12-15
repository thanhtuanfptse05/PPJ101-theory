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

:::summary Tóm tắt 1 phút
Biểu thức tính giá trị; câu lệnh dùng kết quả hoặc tạo hiệu ứng. Scanner đọc token hoặc dòng, còn printf định dạng theo kiểu và locale. Chia nguyên, thứ tự ưu tiên và phần xuống dòng còn lại là ba nguồn lỗi phổ biến. Một chương trình tính toán đúng cần cả công thức, miền input và output đúng định dạng.
:::
:::goals Học xong làm được
- Tính biểu thức theo kiểu và mức ưu tiên, kể cả phép chia và dư với số âm.
- Đọc số và văn bản bằng Scanner mà không bỏ mất dòng.
- Xuất đúng định dạng, chọn test thường/biên/sai và tái hiện được kết quả.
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

## 1. Biểu thức, câu lệnh và toán tử

:::definition Biểu thức, câu lệnh và toán tử
Biểu thức (expression) có giá trị và kiểu; câu lệnh (statement) thực hiện một hành động hoặc điều khiển luồng. Các toán tử số học gồm +, -, *, /, %; toán tử một ngôi gồm +, -, ++, --. Phép gán = ghi giá trị vào biến. Gán kết hợp như +=, -=, *=, /=, %= vừa tính vừa gán. So sánh và logic học ở chương 4; không dùng = để hỏi hai giá trị có bằng nhau hay không.
:::
:::figure v1-3-2-h2
nextInt đọc token số, còn nextLine đọc phần còn lại của dòng. Sau một token ở cuối dòng, nextLine có thể trả chuỗi rỗng.
:::

## 2. Ưu tiên, kết hợp và thứ tự đánh giá

:::definition Ưu tiên, kết hợp và thứ tự đánh giá
Ngoặc chọn nhóm cần tính. Các phép một ngôi có mức ưu tiên cao hơn nhân/chia/dư; nhân/chia/dư cao hơn cộng/trừ; phép gán có mức ưu tiên thấp. Các phép nhân/chia cùng mức được nhóm từ trái sang phải, tương tự cộng/trừ. Java đánh giá toán hạng trái trước phải, nhưng vẫn tôn trọng mức ưu tiên: 2+3*4 bằng 14. Tránh đặt nhiều ++ trong một biểu thức khó đọc; tách bước để dễ lập bảng vết.
:::

## 3. Chia nguyên, chia thực và phần dư

:::definition Chia nguyên, chia thực và phần dư
Hai toán hạng int tạo phép chia nguyên cắt về 0: 7/2 bằng 3, -7/2 bằng -3. Khi phép toán được nâng lên double, kết quả là số dấu phẩy động. Phép dư nguyên tuân theo a=(a/b)*b+a%b khi b khác 0, với lưu ý tràn số. Dư khác 0 cùng dấu với số bị chia. Chia hoặc dư nguyên cho 0 ném ArithmeticException. Chia số dấu phẩy động cho 0 có thể cho Infinity hoặc NaN thay vì ngoại lệ.
:::

## 4. Scanner: token, dòng và kiểm dữ liệu

:::definition Scanner: token, dòng và kiểm dữ liệu
`new Scanner(System.in)` đọc luồng console. nextInt, nextDouble và next đọc token; nextLine đọc phần còn lại của dòng rồi tiêu thụ dấu kết thúc dòng. Sau nextInt, phần cuối dòng có thể vẫn còn. Nếu muốn đọc tên ở dòng mới, hãy gọi nextLine để bỏ phần còn lại, rồi gọi nextLine lần nữa để lấy tên; một cách khác là đọc cả dòng rồi parse. Dùng hasNextInt/hasNextDouble hoặc try/catch để xử lý dữ liệu sai; hết input cũng cần quy ước. Locale ảnh hưởng cách Scanner đọc dấu thập phân; các ví dụ dùng Locale.ROOT cho dấu chấm.
:::

## 5. print, println và printf

:::definition print, println và printf
printf dùng mẫu định dạng: %d cho số nguyên, %f cho số dấu phẩy động, %s cho văn bản, %c cho char, %n để xuống dòng và %% để in dấu phần trăm. %.2f hiển thị hai chữ số sau dấu thập phân; %6d tạo độ rộng tối thiểu 6, không cắt số dài hơn. Dùng System.out.printf(Locale.ROOT,...) để dấu thập phân ổn định trong test. printf không tự xuống dòng nếu mẫu không có %n. Kiểu đối số không khớp mẫu có thể gây IllegalFormatConversionException.
:::

## 6. Chương trình tính tiền hoàn chỉnh

:::definition Chương trình tính tiền hoàn chỉnh
Mẫu nhận số lượng nguyên trong 0..100 và đơn giá không âm, hữu hạn. Chương trình kiểm dữ liệu trước khi tính và chỉ in tổng với hai chữ số sau dấu thập phân. Dữ liệu sai cho output INVALID. Đây là ví dụ luyện tự đặt, không thay đề Lab 1. Mã đầy đủ dưới đây giữ nguyên để bạn lưu thành CostCalculator.java, biên dịch rồi chạy.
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

:::theorem Đẳng thức chia có dư theo Java
**Điều kiện.** a và b là int, b khác 0. Khi diễn giải tích bằng số nguyên toán học, tách riêng trường hợp a=Integer.MIN_VALUE và b=-1 vì kết quả thương int bị tràn.

**Kết luận.** q=a/b cắt về 0; r=a%b thỏa a=q*b+r, |r|<|b|. Dư r bằng 0 hoặc cùng dấu với a. Khi kiểm bằng mã Java, phải chú ý tràn ở phép tính trung gian.

**Nếu bỏ điều kiện.** -7/2 bằng -3 và -7%2 bằng -1. Quy ước floor cho thương -4, dư 1 không mô tả phép chia nguyên Java. Chia cho 0 vi phạm điều kiện.
:::
:::proof Giải thích quy tắc
Java chọn thương nguyên bằng cách bỏ phần lẻ theo hướng về 0. Dư là phần còn lại sau khi lấy a trừ b*q. Với số âm, quy tắc này khác phép chia lấy thương floor.
:::
:::figure v1-3-2-h3
Muốn giữ phần lẻ, phải chuyển kiểu trước phép chia. Ép double sau khi chia int không khôi phục phần đã mất.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định IPO, miền dữ liệu và kiểu của từng biểu thức.
2. Chọn đọc token hay đọc dòng; đặt locale phù hợp với quy ước input.
3. Viết công thức có ngoặc rõ ràng và nâng kiểu trước phép chia nếu cần phần lẻ.
4. Tính output dự kiến trước, rồi chọn mẫu định dạng khớp kiểu.
5. Chạy ca thường, 0, ngoài miền, token sai và input thiếu.
:::
:::figure v1-3-2-h4
Tách kiểm dữ liệu khỏi công thức. Dữ liệu không hợp lệ cần báo lỗi theo đặc tả, không biến thành một đáp số mặc định.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Ưu tiên và dấu ngoặc {level=2 dang=D1}
So sánh 2+5*3 với (2+5)*3.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(2 + 5 * 3);

System.out.print((2 + 5) * 3);
```

:::solution 
**Nhận dạng.** Ngoặc và mức ưu tiên quyết định nhóm phép tính.

**Giải.**

1. Không ngoặc: 5*3=15, rồi 2+15=17.
2. Có ngoặc: 2+5=7, rồi 7*3=21.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `17` và `21`.
:::

:::
:::example Ví dụ 2 — Chia nguyên và chia thực {level=2 dang=D2}
Tổng là 17, số lượng là 4; so hai cách tính trung bình.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(17 / 4);

System.out.printf(Locale.ROOT, "%.2f", 17 / 4.0);
```

:::solution 
**Nhận dạng.** Kiểu toán hạng quyết định phép chia có giữ phần lẻ hay không.

**Giải.**

1. 17/4 dùng int nên cho 4.
2. 17/4.0 dùng phép chia thực cho 4.25; định dạng hai chữ số thập phân.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `4` và `4.25`.
:::

:::
:::example Ví dụ 3 — Chia và dư với số âm {level=2 dang=D3}
Dự đoán -17/5 và -17%5.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(-17 / 5 + " " + (-17 % 5));
```

:::solution 
**Nhận dạng.** Phép chia int cắt về 0, dư được suy từ đẳng thức chia.

**Giải.**

1. Thương -17/5 là -3.
2. Dư bằng -17−(-3*5)=-2.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** Thương `-3`, dư `-2`.
:::

:::
:::example Ví dụ 4 — Đọc số rồi tên ở dòng sau {level=2 dang=D4}
Input mô phỏng gồm 18 ở dòng đầu và Lan ở dòng tiếp theo.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner in = new Scanner("18" + System.lineSeparator() + "Lan");

int age = in.nextInt();

in.nextLine();

String name = in.nextLine();

System.out.print(age + " " + name);
```

:::solution 
**Nhận dạng.** Cần phân biệt token đã đọc với phần còn lại của dòng.

**Giải.**

1. nextInt đọc 18; nextLine đầu tiên tiêu thụ phần cuối dòng.
2. nextLine tiếp theo đọc toàn bộ tên Lan.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `18 Lan`.
:::

:::
:::example Ví dụ 5 — Định dạng tiền và phần trăm {level=2 dang=D5}
In mã số 12 với độ rộng 4, giá 7,5 với hai số lẻ và tỷ lệ 10%.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.printf(Locale.ROOT, "%4d %.2f %d%%", 12, 7.5, 10);
```

:::solution 
**Nhận dạng.** Định dạng thay cách hiển thị, không thay công thức hoặc giá trị.

**Giải.**

1. %4d đặt hai dấu cách trước số 12 để đủ độ rộng tối thiểu 4.
2. %.2f in 7.50; %% in ký hiệu phần trăm.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `  12 7.50 10%` (có hai dấu cách đầu).
:::

:::
:::example Ví dụ 6 — Token sai kiểu {level=2 dang=D6}
Scanner nhận abc tại vị trí cần int; cách kiểm sẽ xử lý thế nào?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner in = new Scanner("abc");

System.out.print(in.hasNextInt() ? Integer.toString(in.nextInt()) : "INVALID");
```

:::solution 
**Nhận dạng.** hasNextInt kiểm token trước khi gọi phương thức đọc số.

**Giải.**

1. hasNextInt trả false.
2. Nhánh INVALID được chọn; không coi abc là số 0.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `INVALID`.
:::

:::
:::example Ví dụ 7 — Tính tổng từ input hợp lệ {level=2 dang=D7}
Mua 3 món giá 12.5; số lượng phải trong 0..100 và đơn giá không âm.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner in = new Scanner("3 12.5").useLocale(Locale.ROOT);

int n = in.nextInt();

double p = in.nextDouble();

System.out.printf(Locale.ROOT, "%.2f", n * p);
```

:::solution 
**Nhận dạng.** Đọc đúng kiểu rồi áp dụng công thức quantity*price.

**Giải.**

1. Đọc 3 và 12.5 theo Locale.ROOT.
2. 3*12.5=37.5; in hai chữ số sau dấu thập phân.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `37.50`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Ép double sau phép chia nguyên để lấy lại phần lẻ. **Đúng:** Nâng kiểu ít nhất một toán hạng trước phép chia.
- **Sai:** nextInt tự tiêu thụ toàn bộ dòng. **Đúng:** Nó đọc token; phải xử lý phần còn lại nếu sau đó dùng nextLine.
- **Sai:** printf luôn xuống dòng. **Đúng:** Thêm %n khi output yêu cầu xuống dòng.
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
9/4 trong Java với hai literal int bằng bao nhiêu?

:::answer 2
Chia nguyên cắt phần lẻ về 0. Muốn 2.25 phải nâng kiểu trước phép chia.
:::

:::
:::quiz Câu 2
-9%4 bằng bao nhiêu?

:::answer -1
Thương -9/4 là -2; dư -9−(-2*4)=-1, cùng dấu với số bị chia.
:::

:::
:::quiz Câu 3
nextLine ngay sau nextInt luôn đọc được tên ở dòng kế tiếp không?

:::answer Không
Phần còn lại của dòng hiện tại có thể còn; cần quản lý đúng vị trí đọc.
:::

:::
:::quiz Câu 4
%.2f yêu cầu loại dữ liệu nào?

:::answer Số dấu phẩy động tương thích
Đưa int cho %f có thể gây lỗi định dạng; mẫu không tự đổi mọi kiểu.
:::

:::
:::quiz Câu 5
hasNextInt trả false cho abc có làm abc trở thành 0 không?

:::answer Không
Nó kiểm khả năng đọc token; chương trình phải xử lý nhánh sai theo đặc tả.
:::

:::
:::quiz Câu 6
Mua 2 món giá 8.25, dùng %.2f theo Locale.ROOT thì in gì?

:::answer 16.50
2*8.25=16.5; mẫu %.2f hiển thị hai chữ số sau dấu chấm nên có thêm số 0 cuối.
:::

:::

## Nguồn đối chiếu

- [Scanner 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Scanner.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Formatter 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Reading](https://java-programming.mooc.fi/part-1/3-reading/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 2.5](https://math.hws.edu/javanotes/c2/s5.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [JLS15.7/15.17](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
