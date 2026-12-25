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

:::intuition Bức tranh lớn
Đầu vào console là một luồng chữ. Scanner phải biết đọc từng từ hay cả dòng và đổi chữ số thành số. Phép tính nhận các số đó, còn định dạng chỉ chọn cách hiển thị; định dạng không làm công thức sai trở thành đúng.
:::

## 1. Năm phép tính cơ bản

| Phép | Nghĩa | `17 ? 5` |
|---|---|---|
| `+` | cộng | 22 |
| `-` | trừ | 12 |
| `*` | nhân | 85 |
| `/` | chia | **3** |
| `%` | lấy phần dư | 2 |

`17 / 5` ra **3** chứ không phải 3.4. Hai số `int` chia nhau thì kết quả cũng là `int`: phần lẻ bị **cắt bỏ**, không làm tròn. Chỉ cần một bên là số thực thì kết quả là số thực.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(17 / 5);
        System.out.println(17 % 5);
        System.out.println(17 / 5.0);
        System.out.println(99 / 100);
    }
}
```

```text
3
2
3.4
0
```

Dòng cuối ra 0! `99 / 100` là 0.99, cắt phần lẻ còn 0. Đây là lý do nhiều bạn tính phần trăm toàn ra 0.

:::figure v1-3-2-h3
Muốn giữ phần lẻ, phải chuyển kiểu trước phép chia. Ép double sau khi chia int không khôi phục phần đã mất.
:::

**Phần dư `%` dùng để làm gì?** Rất nhiều việc:

- `n % 2 == 0`: n là số chẵn.
- `n % 10`: chữ số cuối cùng của n.
- `phut % 60`: số phút lẻ sau khi đổi ra giờ.

```java run
public class Main {

    public static void main(String[] args) {
        int minutes = 135;
        int hours = minutes / 60;
        int rest = minutes % 60;
        System.out.println(minutes + " phut = " + hours + " gio " + rest + " phut");
    }
}
```

```text
135 phut = 2 gio 15 phut
```

Cặp `/` và `%` luôn đi với nhau: “được mấy nhóm” và “còn thừa mấy”. Với số âm, dấu của phần dư theo số bị chia: `-7 % 3` là −1.

Chia số nguyên cho 0 làm chương trình dừng với `ArithmeticException: / by zero`. Chia số **thực** cho 0 thì không sập mà ra `Infinity` hoặc `NaN`.

## 2. Thứ tự tính

Giống toán: trong ngoặc trước, rồi `* / %`, rồi `+ -`. Cùng mức thì tính từ trái sang phải.

```java run
public class Main {
    public static void main(String[] args) {
        System.out.println(2 + 3 * 4);
        System.out.println((2 + 3) * 4);
        System.out.println(20 / 4 * 2);
        System.out.println(20 /(4 * 2));
    }
}
```

```text
14
20
10
2
```

`20 / 4 * 2` tính 20/4 = 5 trước, rồi × 2 = 10. Trên giấy bạn viết phân số có mẫu dài thì trong code phải có ngoặc quanh **cả tử lẫn mẫu**.

:::wrong Tính trung bình thiếu ngoặc
```java run
public class Main {

    public static void main(String[] args) {
        int a = 6,
            b = 8;
        System.out.println(a + b / 2.0);
        System.out.println((a + b) / 2.0);
    }
}
```

```text
10.0
7.0
```
Dòng đầu chỉ chia `b` cho 2 rồi cộng `a`. Kết quả 10.0 lớn hơn cả hai số, rõ ràng vô lý.
:::

## 3. Dấu + có hai nghĩa

Giữa hai số, `+` là cộng. Có một bên là chuỗi, `+` là **ghép chữ**. Máy đi từ trái sang phải nên thứ tự tạo khác biệt:

```java run
public class Main {

    public static void main(String[] args) {
        int a = 2,
            b = 5;
        System.out.println("Tong: " + a + b);
        System.out.println("Tong: " + (a + b));
        System.out.println(a + b + " la tong");
    }
}
```

```text
Tong: 25
Tong: 7
7 la tong
```

- Dòng 1: `"Tong: " + 2` thành chữ, rồi ghép tiếp `5` → `25`.
- Dòng 2: ngoặc buộc cộng số trước.
- Dòng 3: hai số đứng trước chuỗi nên được cộng bình thường.

## 4. Nhập từ bàn phím với Scanner

Ba bước, lần nào cũng giống nhau:

1. `import java.util.Scanner;` ở đầu tệp.
2. `Scanner sc = new Scanner(System.in);` tạo bộ đọc, chỉ tạo **một** lần.
3. Gọi lệnh đọc phù hợp với kiểu dữ liệu.

| Lệnh | Đọc |
|---|---|
| `sc.nextInt()` | một số nguyên |
| `sc.nextDouble()` | một số thực |
| `sc.next()` | một từ, dừng ở dấu cách |
| `sc.nextLine()` | cả phần còn lại của dòng |

```java run in="3|12.5"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("So luong: ");
        int quantity = sc.nextInt();
        System.out.print("Don gia: ");
        double price = sc.nextDouble();
        System.out.println();
        System.out.println("Thanh tien: " + quantity * price);
    }
}
```

```text
So luong: Don gia: 
Thanh tien: 37.5
```

Chương trình **dừng lại chờ** ở `nextInt()` cho tới khi bạn gõ số và nhấn Enter. Màn hình đứng im không phải là bị treo.

:::figure v1-3-2-h1
Mỗi khâu có lỗi riêng: đọc, tính hoặc định dạng.
:::

## 5. Bẫy nổi tiếng: nextInt rồi nextLine

```java run in="19|Nguyen Van An"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int age = sc.nextInt();
        String name = sc.nextLine();
        System.out.println("Tuoi [" + age + "] Ten [" + name + "]");
    }
}
```

```text
Tuoi [19] Ten []
```

Tên bị rỗng dù bạn đã gõ. Lý do: khi gõ `19` rồi Enter, bộ đệm chứa `19⏎`. `nextInt()` chỉ lấy `19`, **bỏ lại dấu Enter**. `nextLine()` đọc tới dấu Enter kế tiếp, gặp ngay cái bị bỏ lại và trả về chuỗi rỗng.

Cách sửa: thêm một `sc.nextLine();` để dọn dấu Enter thừa.

```java run in="19|Nguyen Van An"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int age = sc.nextInt();
        sc.nextLine();
        String name = sc.nextLine();
        System.out.println("Tuoi [" + age + "] Ten [" + name + "]");
    }
}
```

```text
Tuoi [19] Ten [Nguyen Van An]
```

:::remember
Sau `nextInt`, `nextDouble`, `next` mà sắp đọc **cả dòng** thì phải có một `sc.nextLine();` ở giữa.
:::

:::figure v1-3-2-h2
nextInt đọc token số, còn nextLine đọc phần còn lại của dòng. Sau một token ở cuối dòng, nextLine có thể trả chuỗi rỗng.
:::

Gõ chữ vào chỗ cần số sẽ gây `InputMismatchException`. Có thể hỏi trước bằng `sc.hasNextInt()`: trả về `true` nếu thứ sắp đọc là số nguyên.

```java run in="abc"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (sc.hasNextInt()) {
            System.out.println("Nhan " + sc.nextInt());
        } else {
            System.out.println("Khong phai so: " + sc.next());
        }
    }
}
```

```text
Khong phai so: abc
```

## 6. In đẹp với printf

`printf` điền giá trị vào các chỗ trống trong mẫu:

```java run
public class Main {

    public static void main(String[] args) {
        String item = "Tra dao";
        int qty = 3;
        double total = 87.5;
        System.out.printf("%s x%d = %.2f%n", item, qty, total);
        System.out.printf("|%6d|%n", qty);
        System.out.printf("|%-10s|%n", item);
        System.out.printf("Giam %d%%%n", 15);
    }
}
```

```text
Tra dao x3 = 87.50
|     3|
|Tra dao   |
Giam 15%
```

| Mẫu | Điền | Ghi chú |
|---|---|---|
| `%d` | số nguyên | đưa `double` vào sẽ lỗi |
| `%.2f` | số thực | giữ 2 chữ số lẻ, có làm tròn |
| `%s` | chuỗi | |
| `%6d` | số nguyên | chiếm 6 chỗ, căn phải |
| `%-10s` | chuỗi | chiếm 10 chỗ, căn trái |
| `%n` | xuống dòng | `printf` không tự xuống dòng |
| `%%` | dấu % | |

Số giá trị phía sau phải khớp với số chỗ trống, đúng thứ tự, đúng kiểu. Máy cài tiếng Việt có thể in `87,50`. Muốn chắc chắn ra dấu chấm thì viết `System.out.printf(Locale.US, "%.2f%n", total);`.

:::figure v1-3-2-h4
Tách kiểm dữ liệu khỏi công thức. Dữ liệu không hợp lệ cần báo lỗi theo đặc tả, không biến thành một đáp số mặc định.
:::

## 7. Ghép lại: chương trình tính tiền hoàn chỉnh

Chương trình này gom mọi thứ trong bài: nhập, kiểm dữ liệu, tính và in đúng mẫu. Lưu vào `CostCalculator.java`, chạy `java CostCalculator.java`, gõ `3 12.5` rồi Enter. Nó nhận số lượng nguyên từ 0 đến 100 và giá không âm, còn lại in `INVALID`.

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

Đọc từ dưới lên cho dễ: dòng cuối nhân và in với hai chữ số lẻ. Các `if` phía trên đều là chốt chặn: `hasNextInt()` hỏi trước khi đọc, sai thì in `INVALID` rồi `return` để dừng luôn. Phần `if` sẽ học kỹ ở chương 4.

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Ưu tiên và dấu ngoặc {level=2 dang=D1}
So sánh 2+5*3 với (2+5)*3.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(2 + 5 * 3);
        System.out.print((2 + 5) * 3);
    }
}
```

:::solution
```text
17
21
```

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

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        System.out.println(17 / 4);
        System.out.printf(Locale.ROOT, "%.2f", 17 / 4.0);
    }
}
```

:::solution
```text
4
4.25
```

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

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print(-17 / 5 + " " + (-17 % 5));
    }
}
```

:::solution
```text
-3 -2
```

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

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner in = new Scanner("18" + System.lineSeparator() + "Lan");
        int age = in.nextInt();
        in.nextLine();
        String name = in.nextLine();
        System.out.print(age + " " + name);
    }
}
```

:::solution
```text
18 Lan
```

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

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        System.out.printf(Locale.ROOT, "%4d %.2f %d%%", 12, 7.5, 10);
    }
}
```

:::solution
```text
  12 7.50 10%
```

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

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner in = new Scanner("abc");
        System.out.print(in.hasNextInt() ? Integer.toString(in.nextInt()) : "INVALID");
    }
}
```

:::solution
```text
INVALID
```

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

```java run
import java.util.Locale;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner in = new Scanner("3 12.5").useLocale(Locale.ROOT);
        int n = in.nextInt();
        double p = in.nextDouble();
        System.out.printf(Locale.ROOT, "%.2f", n * p);
    }
}
```

:::solution
```text
37.50
```

**Nhận dạng.** Đề đã cho hai số hợp lệ.

**Giải.**

1. `nextInt()` lấy 3, sau đó `nextDouble()` lấy 12,5.
2. Nhân hai số được 37,5. Mẫu `%.2f` thêm số 0 ở cuối.

**Kiểm tra.** Cộng giá của ba món bằng tay rồi đối chiếu. Nếu nhập tự do, dùng bản có kiểm tra ở trên.

**Đáp số.** `37.50`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Ghi loại dữ liệu cần đọc và mẫu phải in.
2. Kiểm tra dữ liệu trước khi dùng, đặc biệt là mẫu số.
3. Quyết định cần chia nguyên hay chia có phần lẻ.
4. Tính xong mới định dạng để in.
5. Thử một lần đúng và một lần nhập sai.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Hình chữ nhật {level=1}
Đọc chiều dài và chiều rộng (số thực). In chu vi và diện tích, hai chữ số lẻ. Thử `4.5 2`.

:::solution
```java run in="4.5 2"
import java.util.Locale;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double w = sc.nextDouble();
        double h = sc.nextDouble();
        System.out.printf(Locale.US, "Chu vi %.2f%n", 2 * (w + h));
        System.out.printf(Locale.US, "Dien tich %.2f%n", w * h);
    }
}
```

```text
Chu vi 13.00
Dien tich 9.00
```

Hai số cách nhau bằng dấu cách hay Enter đều được. `Scanner` coi cả hai là chỗ ngăn cách.
:::
:::

:::exercise Bài 2. Đổi tiền {level=2}
Có 287 nghìn. Cần ít nhất bao nhiêu tờ 100, 50, 20, 10, và còn lẻ bao nhiêu?

:::hint
`287 / 100` cho số tờ 100, `287 % 100` cho số tiền còn lại. Dùng số tiền còn lại cho tờ kế tiếp.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int money = 287;
        int n100 = money / 100;
        money = money % 100;
        int n50 = money / 50;
        money = money % 50;
        int n20 = money / 20;
        money = money % 20;
        int n10 = money / 10;
        money = money % 10;
        System.out.println(
            "100: " +
                n100 +
                ", 50: " +
                n50 +
                ", 20: " +
                n20 +
                ", 10: " +
                n10 +
                ", le " +
                money
        );
    }
}
```

```text
100: 2, 50: 1, 20: 1, 10: 1, le 7
```

Kiểm: 200 + 50 + 20 + 10 + 7 = 287.
:::
:::

:::exercise Bài 3. Phiếu điểm {level=2}
Đọc họ tên (cả dòng), rồi điểm Toán và điểm Java (số nguyên). In tên và trung bình một chữ số lẻ. Thử `Tran Thi Binh`, `7`, `8`.

:::hint
Đọc tên **trước** thì không vướng dấu Enter thừa. Nhớ chia cho `2.0`.
:::

:::solution
```java run in="Tran Thi Binh|7 8"
import java.util.Locale;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.nextLine();
        int math = sc.nextInt();
        int java = sc.nextInt();
        double avg = (math + java) / 2.0;
        System.out.printf(Locale.US, "%s: %.1f%n", name, avg);
    }
}
```

```text
Tran Thi Binh: 7.5
```
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Kiểm ngược phép chia bằng cách nhân lại
**Điều kiện.** Hai số `a` và `b` là `int`, `b` khác 0. Để kiểm bằng số nguyên toán học, loại riêng trường hợp `Integer.MIN_VALUE` chia cho −1 vì thương vượt giới hạn.

**Kết luận.** Đặt `q = a / b` và `r = a % b`. Khi đó `a = q * b + r`, độ lớn của phần dư nhỏ hơn độ lớn của số chia. Dư khác 0 cùng dấu với `a`. Khi tính bằng Java, lưu ý giới hạn của từng phép tính trung gian.

**Nếu bỏ điều kiện.** Chia số nguyên cho 0 sẽ báo lỗi. Với số âm, đừng làm tròn xuống. `-7 / 2` cho −3 và `-7 % 2` cho −1.
:::

:::proof Giải thích quy tắc
Máy bỏ phần lẻ của thương về phía 0. Lấy số ban đầu trừ phần đã chia hết chính là phần dư.
:::
:::

:::recall Dùng lại kiến thức
Biến ở [[v1-3-1]], IPO ở [[v1-2-1]].
:::

## Nguồn đối chiếu

- [Scanner 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Scanner.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Formatter 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Reading](https://java-programming.mooc.fi/part-1/3-reading/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 2.5](https://math.hws.edu/javanotes/c2/s5.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [JLS15.7/15.17](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
