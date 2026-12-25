---
id: v1-9-1
section: "9.1"
vol: 1
chapter: 9
title: Separation of Concerns
titleVi: Tách giao diện và logic nghiệp vụ
sessions: [43]
clo: [CLO4]
exams: [PT3]
tag: core
prereq: [v1-8-4]
next: [v1-9-2]
---

# 9.1 Tách giao diện và logic nghiệp vụ (Separation of Concerns)

## Thử ngay · Tính tiền ở một nơi, in kết quả ở một nơi

Bạn bán vé 12 nghìn một chiếc. Ta để phần tính tiền trong một lớp nhỏ, còn main chỉ đưa dữ liệu vào và in. Nếu đổi câu thông báo, phép tính có cần đổi theo không?

```java
public class Main {

    public static void main(String[] args) {
        int quantity = 3;
        PriceCalculator calculator = new PriceCalculator();
        int money = calculator.total(12, quantity);
        System.out.println("Tiền vé: " + money);
    }
}

class PriceCalculator {

    int total(int price, int count) {
        return price * count;
    }
}
```

```text
Tiền vé: 36
```

calculator.total nhận giá 12 và số vé 3. Nó trả 12 * 3 = 36, không tự in hay hỏi người dùng.

main giữ số trả về trong money rồi in cùng nhãn Tiền vé. Nhờ tách hai việc, bạn có thể thử riêng phép tính mà không cần gõ đầu vào.

**Thử sửa.** Đổi `int quantity = 3;` thành `int quantity = 0;`. Không mua vé thì phép tính trả gì và ai chịu trách nhiệm in?

```text
Tiền vé: 0
```

Số vé 0 làm phép nhân trả 0. Phần in vẫn hoạt động như trước. Bài này hướng dẫn tách dữ liệu vào, quy tắc tính và cách trình bày để mỗi phần dễ kiểm hơn.

:::summary Bài này giúp bạn làm gì?
Một chương trình dễ sửa khi việc nhập/in không bị trộn với quy tắc tính toán. Bạn sẽ tách hai phần, nối chúng bằng tham số và kết quả rõ ràng. Sau đó thử riêng từng phần rồi thử cả luồng.
:::

:::goals Học xong, bạn tự làm được
- Nhận ra dòng nào nhập/in và dòng nào làm việc của bài toán.
- Tách một phép tính thành phương thức tự kiểm được.
- Giữ việc kiểm dữ liệu đúng nơi, không bỏ sót quy tắc.
:::

:::intuition Hình dung trước khi đọc tên gọi
Đổi chữ trên nút của máy bán vé không nên đổi giá vé. Tương tự, sửa câu nhắc nhập không nên làm bạn phải sửa công thức tính. Hãy chia mã theo lý do khiến mỗi phần cần thay đổi.
:::

## 1. Một file làm mọi việc thì khổ thế nào

Đây là kiểu code ai mới học cũng viết: đọc, kiểm, tính, in dính vào nhau.

```java run in="3 50"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so ve va gia: ");
        int q = sc.nextInt();
        int p = sc.nextInt();
        System.out.println();
        if (q > 0) {
            int t = q * p;
            if (q >= 3) {
                t = t - t / 10;
                System.out.println("Duoc giam 10%");
            }
            System.out.println("Tong: " + t);
        }
    }
}
```

```text
Nhap so ve va gia: 
Duoc giam 10%
Tong: 135
```

Nó chạy được. Nhưng ba yêu cầu sau đều khó:

- **Thử** công thức giảm giá với 20 bộ số → phải gõ bàn phím 20 lần.
- **Dùng lại** công thức cho màn hình khác → phải chép code.
- **Đổi** câu chữ hiển thị → phải mò trong đoạn đang tính tiền, dễ sửa nhầm.

## 2. Tách thành hai phần

- **Giao diện** (UI): nói chuyện với người. Nhập, in, câu nhắc.
- **Logic** (nghiệp vụ): các quy tắc. Tính toán, kiểm tra. **Không** có `Scanner`, **không** có `println`.

Tách như vậy gọi là **tách mối quan tâm** (separation of concerns).

```java run in="3 50"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        ConsoleUI ui = new ConsoleUI(new Scanner(System.in), new TicketService());
        ui.run();
    }
}

class TicketService {

    int total(int quantity, int price) {
        if (quantity <= 0 || price < 0) {
            throw new IllegalArgumentException("So ve hoac gia khong hop le");
        }
        int total = quantity * price;
        if (quantity >= 3) {
            total -= total / 10;
        }
        return total;
    }
}

class ConsoleUI {

    private final Scanner sc;
    private final TicketService service;

    ConsoleUI(Scanner sc, TicketService service) {
        this.sc = sc;
        this.service = service;
    }

    void run() {
        System.out.print("Nhap so ve va gia: ");
        int quantity = sc.nextInt();
        int price = sc.nextInt();
        System.out.println();
        System.out.println("Tong: " + service.total(quantity, price));
    }
}
```

```text
Nhap so ve va gia: 
Tong: 135
```

Đọc `main`: nó chỉ **tạo** các phần và **nối** chúng lại. `ConsoleUI` giữ một `TicketService` và nhờ nó tính, chứ không biết công thức.

:::figure v1-9-1-h1
Chỉ UI biết câu nhắc; logic biết quy tắc tính.
:::

Bây giờ thử công thức không cần bàn phím:

```java run
public class Main {

    public static void main(String[] args) {
        TicketService s = new TicketService();
        System.out.println(s.total(2, 50) + " mong 100");
        System.out.println(s.total(3, 50) + " mong 135");
        System.out.println(s.total(1, 0) + " mong 0");
    }
}

class TicketService {

    int total(int quantity, int price) {
        if (quantity <= 0 || price < 0) {
            throw new IllegalArgumentException("So ve hoac gia khong hop le");
        }
        int total = quantity * price;
        if (quantity >= 3) {
            total -= total / 10;
        }
        return total;
    }
}
```

```text
100 mong 100
135 mong 135
0 mong 0
```

:::figure v1-9-1-h2
Cùng service có thể được gọi từ UI và test mà không chờ nhập.
:::

:::remember Câu hỏi để biết code thuộc phần nào
“Nếu chuyển từ màn hình đen sang ứng dụng điện thoại, dòng này còn dùng được không?” Còn dùng → **logic**. Phải viết lại → **giao diện**.
:::

## 3. Ai chịu trách nhiệm kiểm tra dữ liệu?

Có **hai loại** sai, mỗi loại một nơi xử lý:

| Người dùng gõ | Sai kiểu gì | Ai xử lý |
|---|---|---|
| `abc` | không phải số | **Giao diện**: bắt lỗi, xin nhập lại |
| `-1` | là số, nhưng vi phạm quy tắc | **Logic**: từ chối |

```java run in="abc|-1|4"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TicketService service = new TicketService();
        while (true) {
            String line = sc.nextLine();
            try {
                int q = Integer.parseInt(line.trim());
                System.out.println("Tong " + service.total(q));
                break;
            } catch (NumberFormatException e) {
                System.out.println("'" + line + "' khong phai so, nhap lai");
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage() + ", nhap lai");
            }
        }
    }
}

class TicketService {

    int total(int quantity) {
        if (quantity <= 0) {
            throw new IllegalArgumentException("So ve phai lon hon 0");
        }
        return quantity * 50;
    }
}
```

```text
'abc' khong phai so, nhap lai
So ve phai lon hon 0, nhap lai
Tong 200
```

`try` là “thử làm”, `catch` là “nếu gặp lỗi loại này thì làm thế này”. Bài [[v1-10-1]] học kỹ.

Logic vẫn phải kiểm dù giao diện đã kiểm rồi, vì có thể có nơi khác gọi thẳng vào logic. (Thứ tự hai `catch` là bắt buộc: `NumberFormatException` là một loại của `IllegalArgumentException` nên loại cụ thể phải đứng trước.)

:::figure v1-9-1-h3
Phân biệt sai biểu diễn với sai ràng buộc nghiệp vụ.
:::

:::wrong Trả về 0 khi dữ liệu sai
Nếu `total(-1)` trả 0, nơi gọi tưởng “tổng tiền là 0 đồng” và in ra bình thường. Lỗi biến thành số liệu sai. Hãy ném ngoại lệ để không ai bỏ qua được.
:::

## 4. Gắn kết cao, phụ thuộc thấp

- **Gắn kết** (cohesion): những thứ trong một lớp có cùng phục vụ **một** việc không? Nên **cao**. Lớp `Utils` chứa cả tính thuế lẫn đọc bàn phím là gắn kết thấp.
- **Phụ thuộc** (coupling): lớp này phải biết bao nhiêu chi tiết của lớp kia? Nên **thấp**. `ConsoleUI` chỉ biết có phương thức `total(...)`, đổi công thức bên trong thì UI không phải sửa gì.

Chia nhiều lớp hơn không tự động tốt hơn. Mỗi lớp phải trả lời được câu “bạn lo việc gì?”.

:::figure v1-9-1-h4
Tách theo trách nhiệm rồi dùng cùng dữ liệu kiểm thay đổi.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Để phương thức tính tự hỏi người dùng và in. **Hãy sửa thế này:** Đưa dữ liệu vào bằng tham số, lấy kết quả trả về; UI lo đọc/in.
- **Dễ viết nhầm:** Chỉ UI kiểm miền nên service tin mọi đối số. **Hãy sửa thế này:** Service còn có thể được gọi từ nơi khác; hãy tự kiểm quy tắc của nó.
- **Dễ viết nhầm:** Có lỗi là trả 0 cho xong. **Hãy sửa thế này:** Chọn cách báo lỗi rõ, không trộn lỗi với kết quả hợp lệ.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| UI / logic | Đọc-parse-format / quy tắc và state miền. |
| Sai cú pháp đầu vào / sai miền | abc không phải int / -1 là int nhưng không hợp lệ. |
| Pure / stateful | Không side effect / kết quả phụ thuộc state được hợp đồng hóa. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Logic tính độc lập {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static long total(int price, int qty) {
        if (price < 0 || qty < 0) throw new IllegalArgumentException();
        return (long) price * qty;
    }

    public static void main(String[] args) {
        System.out.print(total(12, 3));
    }
}
```

:::solution
```text
36
```

total nhận 12 và 3 rồi nhân được 36. Phương thức chỉ trả số; lệnh in nằm bên gọi. Bạn có thể kiểm phép tính mà không nhập từ bàn phím.

**Kết quả để đối chiếu.** Chương trình in: `36`.
:::

:::

:::example Ví dụ 2 — Parse rồi gọi logic {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Scanner;

public class Main {

    static long total(int p, int q) {
        if (p < 0 || q < 0) throw new IllegalArgumentException();
        return (long) p * q;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner("12 3");
        int p = sc.nextInt(),
            q = sc.nextInt();
        System.out.print(total(p, q));
    }
}
```

:::solution
```text
36
```

Scanner đọc 12 và 3 từ chuỗi mẫu. UI chuyển chúng thành hai số rồi gọi total như ví dụ trước. Cùng dữ liệu nên cùng kết quả 36.

**Kết quả để đối chiếu.** Chương trình in: `36`.
:::

:::

:::example Ví dụ 3 — Dữ liệu sai biểu diễn {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        String raw = "abc";
        try {
            int q = Integer.parseInt(raw);
            System.out.print(q);
        } catch (NumberFormatException e) {
            System.out.print("INVALID NUMBER");
        }
    }
}
```

:::solution
```text
INVALID NUMBER
```

abc không biểu diễn một số nguyên nên parseInt báo NumberFormatException. catch nhận đúng lỗi ấy và in INVALID NUMBER. Bạn không nên gán giả thành 0 để tiếp tục tính như dữ liệu hợp lệ.

**Kết quả để đối chiếu.** Chương trình in: `INVALID NUMBER`.
:::

:::

:::example Ví dụ 4 — Dữ liệu sai nghiệp vụ {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static long total(int p, int q) {
        if (p < 0 || q < 0) throw new IllegalArgumentException();
        return (long) p * q;
    }

    public static void main(String[] args) {
        System.out.print(total(12, -1));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException
	at Main.total(Main.java:4)
	at Main.main(Main.java:9)
```

-1 vẫn là một số int, nên vấn đề không nằm ở bước đọc chữ. Nhưng số lượng âm trái hợp đồng của total. Service tự kiểm và từ chối trước khi tạo một tổng âm.

**Kết quả để đối chiếu.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::

:::example Ví dụ 5 — Thay định dạng không đổi giá trị {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Locale;

public class Main {

    static long total(int p, int q) {
        return (long) p * q;
    }

    public static void main(String[] args) {
        long value = total(9, 4);
        System.out.println(value);
        System.out.printf(Locale.ROOT, "Total: %d units", value);
    }
}
```

:::solution
```text
36
Total: 36 units
```

Phép tính chỉ chạy một lần và cho value bằng 36. Hai lệnh in dùng cùng số ấy, một dòng không nhãn, một dòng có nhãn. Cách trình bày đổi nhưng giá trị không đổi.

**Kết quả để đối chiếu.** Chương trình in: `36` rồi `Total: 36 units`.
:::

:::

:::example Ví dụ 6 — Tạo state test độc lập {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Counter a = new Counter();
        a.add(2);
        Counter b = new Counter();
        b.add(5);
        System.out.println(a.value());
        System.out.print(b.value());
    }
}

class Counter {

    private int n;

    void add(int x) {
        n += x;
    }

    int value() {
        return n;
    }
}
```

:::solution
```text
2
5
```

a và b được tạo riêng. a.add(2) giữ số 2 trong a; b bắt đầu từ 0 rồi thêm 5. Dữ liệu của ca a không bị dùng làm điểm bắt đầu cho b.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `5`.
:::

:::

:::example Ví dụ 7 — UI nhận logic qua constructor {level=3 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Service service = new Service();
        UI ui = new UI(new Scanner("6 7"), service);
        ui.run();
    }
}

class Service {

    int multiply(int a, int b) {
        return a * b;
    }
}

class UI {

    private Scanner in;
    private Service s;

    UI(Scanner in, Service s) {
        this.in = in;
        this.s = s;
    }

    void run() {
        System.out.print(s.multiply(in.nextInt(), in.nextInt()));
    }
}
```

:::solution
```text
42
```

UI được đưa một Scanner và một Service qua hàm tạo. run đọc 6 và 7, gọi service nhân thành 42 rồi in. UI không tự viết lại công thức, nên mỗi lớp giữ đúng việc của mình.

**Kết quả để đối chiếu.** Chương trình in: `42`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Đánh dấu riêng những dòng đọc/in và những dòng xử lý bài toán.
2. Đưa phần xử lý vào phương thức hoặc lớp với tham số và kết quả rõ.
3. Để UI lo đọc và định dạng; logic tự giữ quy tắc đầu vào của nó.
4. Thử logic bằng lời gọi trực tiếp, rồi thử thêm luồng qua UI.
5. Sửa một câu hiển thị và chạy lại để thấy giá trị tính vẫn giữ.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Dòng nào thuộc phần nào? {level=1}
Phân loại UI hay logic: (a) `System.out.println("Chon 1-3: ")` (b) `if (gpa >= 3.6) return "Xuat sac";` (c) `sc.nextInt()` (d) `System.out.printf("%.2f", total)` (e) kiểm mã sách có trùng không.

:::solution
UI: a, c, d. Logic: b, e. Câu (d): việc **tính** `total` là logic, còn hiện mấy chữ số lẻ là chuyện của giao diện.
:::
:::

:::exercise Bài 2. Tách chương trình {level=2}
Tách đoạn này thành `GradeService` và phần nhập xuất, rồi viết ba ca thử cho `GradeService`.

```java
Scanner sc = new Scanner(System.in);

double s = sc.nextDouble();

if (s < 0 || s > 10) System.out.println("Sai");
else if (s >= 8) System.out.println("Gioi");
else if (s >= 5) System.out.println("Dat");
else System.out.println("Truot");
```

:::hint
Logic **trả về** chuỗi xếp loại thay vì in. Điểm ngoài 0..10 thì ném `IllegalArgumentException`.
:::

:::solution
```java run in="7.5"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        GradeService service = new GradeService();
        System.out.println(service.classify(8) + " mong Gioi");
        System.out.println(service.classify(7.9) + " mong Dat");
        System.out.println(service.classify(4.9) + " mong Truot");
        Scanner sc = new Scanner(System.in);
        try {
            System.out.println("Ban: " + service.classify(sc.nextDouble()));
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}

class GradeService {

    String classify(double score) {
        if (score < 0 || score > 10) {
            throw new IllegalArgumentException("Diem phai tu 0 den 10");
        }
        if (score >= 8) return "Gioi";
        if (score >= 5) return "Dat";
        return "Truot";
    }
}
```

```text
Gioi mong Gioi
Dat mong Dat
Truot mong Truot
Ban: Dat
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Scanner nên ở UI hay nằm trong công thức giá vé?

:::answer UI
Ở UI, vì nó lo giao tiếp đầu vào chứ không phải quy tắc giá.
:::
:::
:::quiz Câu 2
Service nhận số lượng âm thì có cần tự kiểm không?

:::answer Có
Có. Nơi gọi khác có thể bỏ qua UI, nên logic phải giữ điều kiện riêng của mình.
:::
:::
:::quiz Câu 3
Giá 7, số lượng 5 thì total trả gì?

:::answer 35
Trả 35. Đổi nhãn hiển thị không thay phép nhân này.
:::
:::
:::quiz Câu 4
Đổi chữ Total thành Tổng có cần sửa thuật toán không?

:::answer Không
Không, nếu chỉ là cách trình bày và hai phần đã được tách đúng.
:::
:::
:::quiz Câu 5
Hai test dùng chung một đối tượng đã bị sửa có thể gặp gì?

:::answer Test phụ thuộc thứ tự
Test sau có thể bị dữ liệu do test trước để lại làm ảnh hưởng, nên phụ thuộc thứ tự chạy.
:::
:::
:::quiz Câu 6
Tách mỗi dòng thành một lớp có chắc dễ đọc hơn không?

:::answer Không
Không. Mỗi lớp phải có trách nhiệm có ý nghĩa, không chỉ chia cho nhiều.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Việc | Đặt ở đâu? |
|---|---|
| Đọc, chuyển chuỗi, định dạng | UI |
| Công thức và điều kiện bài toán | Lớp xử lý hoặc đối tượng miền |
| Tạo và nối các đối tượng | main hoặc nơi khởi động |
| Test logic độc lập | Gọi phương thức với dữ liệu cố định |
| Test cả luồng | Đầu vào qua UI, xử lý, rồi so kết quả in |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| separation of concerns | tách mối quan tâm |
| user interface | giao diện người dùng |
| program logic | logic chương trình |
| cohesion | độ kết dính |
| coupling | mức ghép nối |
| pure function | hàm thuần |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Phần tính không tự đọc/in hay dựa vào dữ liệu ẩn ngoài hợp đồng; UI đưa vào cùng dữ liệu hợp lệ.

**Điều bạn có thể tin vào.** Đổi câu nhắc hay định dạng không tự đổi giá trị tính toán trả về.

**Nếu làm sai điều kiện.** Nếu service lại tự gọi nextInt hoặc lén lấy phụ phí từ một biến UI, cùng lời gọi có thể cho hành vi khó tái hiện.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Công thức chỉ dùng các đối số đã nêu. Khi bạn chỉ đổi câu thông báo mà giữ nguyên các số đưa vào, không có dữ liệu hoặc quy tắc tính nào thay đổi, nên kết quả vẫn như cũ.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-8-4]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part6.2](https://java-programming.mooc.fi/part-6/2-separating-user-interface-from-program-logic/) — Đã tìm và đọc trang đúng URL: tách UI và logic, truyền Scanner và logic cho UI.
- [MOOC.fi Part6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở: tách mối quan tâm và trách nhiệm; phần này là tổng hợp ngắn.
