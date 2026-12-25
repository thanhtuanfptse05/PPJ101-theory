---
id: v1-13-1
section: "13.1"
vol: 1
chapter: 13
title: Lab One and Repair
titleVi: Lab 1: từ thuật toán đến chương trình
sessions: [13, 14]
clo: [CLO5, CLO6]
exams: [LAB1]
tag: core
prereq: [v1-2-5, v1-3-2]
next: [v1-13-2]
---

# 13.1 Lab 1: từ thuật toán đến chương trình (Lab One and Repair)

:::note Phạm vi và lưu ý
Lab 1 ở S13 làm cá nhân, không AI; S14 sửa theo phản hồi, mang tính hình thành và không chấm lại. Hai bài dưới đây tự đặt để luyện, không phải task sheet/test chính thức của giảng viên.
:::

## Thử ngay · Tính tiền vé cho ba người

Một vé người lớn giá 45000 đồng. Bạn mua vé cho 3 người, chưa cần đọc bàn phím hay viết vòng lặp. Hãy đoán số tiền trước khi chạy.

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        long ticketPrice = 45000;
        long total = n * ticketPrice;
        System.out.println("Tien ve: " + total);
    }
}
```

```text
Tien ve: 135000
```

1. n giữ số người: 3. ticketPrice giữ giá một vé: 45000 đồng.
2. Vì ticketPrice có kiểu long, phép nhân được thực hiện theo kiểu long; total nhận 3*45000=135000.
3. Lệnh in ghép dòng chữ Tien ve với số tiền. Không có bước nào tự đọc dữ liệu: các số đã nằm sẵn trong mã để bạn tập theo dõi.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Không mua vé nào thì có cần một công thức riêng để cho kết quả 0 không?

```text
Tien ve: 0
```

Không cần: 0*45000 đã bằng 0. Từ bài rất nhỏ này, ta sẽ thêm loại vé trẻ em, cách đọc dữ liệu và cách kiểm số lượng sai.

:::summary Bài này giúp bạn làm được gì?
Lab 1 là lúc nối đề bài với một chương trình chạy được: biết nhập gì, tính gì và in ra sao. Ta luyện tính tiền vé và đổi giây thành giờ–phút–giây. Làm từng bước nhỏ, tính đáp án trước rồi chạy thử để biết mình sai ở đọc, tính hay in.
:::

:::goals Sau bài này, bạn có thể
- Viết rõ dữ liệu vào, dữ liệu ra và giới hạn của hai bài toán.
- Đổi các bước tính thành Java có đọc số và in đúng định dạng.
- Thử dữ liệu thường, số 0, gần mốc đổi đơn vị và dữ liệu sai.
- Ghi lại ca chưa đạt và cách sửa sau buổi nhận xét.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Khi nghe “tính tiền vé”, đừng viết mã ngay. Hỏi mỗi loại vé bao nhiêu tiền, số lượng có được âm không và kết quả cần đơn vị nào. Những câu hỏi ngắn đó quyết định cách bạn chọn biến và kiểm kết quả.
:::

## 1. Lab 1 kiểm điều gì

Buổi 13, khoảng 45 phút, cá nhân, không AI. Bài thường là **tuần tự**: đọc vài số, tính, in đúng mẫu. Không khó, nhưng mất điểm vì sai định dạng, chia nguyên, hoặc không kịp chạy thử. Buổi 14 dành để xem lại và sửa bài.

Chia thời gian gợi ý:

| Phút | Việc |
|---|---|
| 0–5 | đọc đề hai lần, gạch chân input, output, mẫu in |
| 5–10 | IPO, công thức, tính tay hai ca |
| 10–30 | viết, **chạy sau mỗi vài dòng** |
| 30–40 | thử ca biên, so từng ký tự với mẫu |
| 40–45 | nộp, kiểm lại đúng file |

:::figure v1-13-1-h3
Số 0 và các mốc 59,60,3599,3600 giúp kiểm điều mà ca bình thường có thể che mất.
:::

## 2. Làm mẫu bài 1: tiền vé

**Đề luyện:** “Nhập số người lớn và số trẻ em. Giá 45000 và 25000 đồng. In `Tong: <tiền>`. Số người âm thì in `ERROR`.”

**IPO.** Input: `adults`, `children`, số nguyên ≥ 0. Process: `adults × 45000 + children × 25000`. Output: tiền, đồng.

**Tính tay.** (2, 1) → 90000 + 25000 = 115000. (0, 0) → 0. (−1, 2) → ERROR.

**Viết từng phần, chạy từng phần.** Trước tiên chỉ đọc rồi in lại, để chắc chắn phần nhập đúng:

```java run in="2 1"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int adults = sc.nextInt();
        int children = sc.nextInt();
        System.out.println("[xem] " + adults + " " + children);
    }
}
```

```text
[xem] 2 1
```

Đúng rồi mới thêm phần tính và phần kiểm, sau đó **xóa dòng `[xem]`**:

```java run in="2 1"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int adults = sc.nextInt();
        int children = sc.nextInt();
        if (adults < 0 || children < 0) {
            System.out.println("ERROR");
        } else {
            long total = adults * 45000L + children * 25000L;
            System.out.println("Tong: " + total);
        }
    }
}
```

```text
Tong: 115000
```

Vì sao dùng `long` và `45000L`? Với 50 000 người, 50000 × 45000 = 2,25 tỷ, vượt `int`:

```java run
public class Main {

    public static void main(String[] args) {
        int people = 50000;
        System.out.println(people * 45000);
        System.out.println(people * 45000L);
    }
}
```

```text
-2044967296
2250000000
```

:::figure v1-13-1-h1
Nhìn hai khoản tiền riêng rồi cộng. Mọi số đều phải dùng cùng đơn vị đồng.
:::

## 3. Làm mẫu bài 2: đổi giây

**Đề luyện:** “Nhập số giây ≥ 0. In dạng `gio:phut:giay`, phút và giây có hai chữ số.” 3674 → `1:01:14`.

**Tính tay 3674:**

| Bước | Phép tính | Kết quả |
|---|---|---|
| Giờ | 3674 / 3600 | 1 |
| Còn lại | 3674 % 3600 | 74 |
| Phút | 74 / 60 | 1 |
| Giây | 74 % 60 | 14 |

```java run in="3674"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        int hours = t / 3600;
        int rest = t % 3600;
        int minutes = rest / 60;
        int seconds = rest % 60;
        System.out.printf("%d:%02d:%02d%n", hours, minutes, seconds);
    }
}
```

```text
1:01:14
```

**Kiểm ngược**: 1 × 3600 + 1 × 60 + 14 = 3674 ✓. Phép kiểm ngược này nhanh và bắt được hầu hết lỗi đổi đơn vị.

Ca biên nằm ở chỗ đổi đơn vị: 59, 60, 3599, 3600.

```java run
public class Main {
    public static void main(String[] args) {
        int[] tests = {
            0, 59, 60, 3599, 3600
        };
        for (int t : tests) {
            System.out.printf("%d -> %d:%02d:%02d%n", t, t / 3600, t % 3600 / 60, t % 60);
        }
    }
}
```

```text
0 -> 0:00:00
59 -> 0:00:59
60 -> 0:01:00
3599 -> 0:59:59
3600 -> 1:00:00
```

:::figure v1-13-1-h2
Mỗi lần chia giữ lại phần dư chưa ghép đủ đơn vị lớn; cuối cùng cộng ngược để kiểm.
:::

## 4. Mất điểm vì những thứ nhỏ

| Lỗi | Tránh bằng cách |
|---|---|
| In thêm câu nhắc đề không yêu cầu | so output với mẫu từng ký tự |
| `Tổng :` thay vì `Tong: ` | chép mẫu từ đề |
| In 2 chữ số lẻ khi đề cần 1 | đọc lại dòng output |
| Sai tên file hoặc tên lớp | kiểm trước khi nộp |
| Còn sót dòng in thử | tìm `[xem]` trước khi nộp |
| Code không biên dịch được | luôn giữ một bản **chạy được** |

:::remember
Sắp hết giờ mà chưa xong: nộp bản **biên dịch được** làm đúng một phần, tốt hơn bản viết đủ nhưng lỗi.
:::

## 5. Sau Lab: phiếu sửa bài

Với mỗi ca sai, ghi: dữ liệu, mong gì, nhận gì, nguyên nhân, sửa ở dòng nào, chạy lại ra sao. Sau đó tự làm lại **từ trang trắng** vào hôm sau. Các bài ở đây tự soạn để luyện, không phải đề chính thức.

:::figure v1-13-1-h4
Giữ dữ liệu của ca sai, sửa theo nguyên nhân rồi chạy lại cả những ca trước đó.
:::

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Nhân a*45000 bằng int rồi mới ép long.
  **Cách nên làm:** Dùng 45000L*a để có phép nhân long từ đầu.
- **Cách dễ sai:** Lấy t/60 làm phần phút trong giờ: phút: giây.
  **Cách nên làm:** Lấy (t%3600)/60 để phần phút không thành 60 hay lớn hơn.
- **Cách dễ sai:** Nghĩ %02d tự đổi thời gian.
  **Cách nên làm:** Tính thương/phần dư trước; định dạng chỉ lo cách in.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Sai kiểu dữ liệu đầu vào / sai miền | x không phân tích văn bản int / -1 phân tích văn bản được nhưng không hợp lệ. |
| Tổng giây / phần giây | t / t%60 khi t≥0. |
| Sửa review / chấm lại | Học từ lỗi / syllabus ghi không chấm lại. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Hai loại vé trong một hóa đơn {level=1 dang=D1}
Mua 2 vé người lớn và 3 vé trẻ em. Tổng tiền là bao nhiêu?

```java run
public class Main {

    static long fare(int adults, int children) {
        if (adults < 0 || children < 0) throw new IllegalArgumentException(
            "negative count"
        );
        return adults * 45000L + children * 25000L;
    }

    public static void main(String[] args) {
        System.out.print(fare(2, 3));
    }
}
```

:::solution
```text
165000
```

**Cùng đọc mã.** Tính riêng hai nhóm rồi cộng cùng đơn vị đồng.

1. Hai vé lớn: 2*45000=90000 đồng.
2. Ba vé trẻ em: 3*25000=75000 đồng.
3. Cộng 90000+75000=165000 đồng.

**Tự đối chiếu.** Tách hai tích ra giúp bạn kiểm nếu nhập nhầm số lượng hoặc đơn giá.

**Đáp số.** `165000` đồng.
:::

:::

:::example Ví dụ 2 — Không có khách {level=1 dang=D2}
Nếu cả hai số lượng bằng 0, hàm fare trả gì?

```java run
public class Main {

    static long fare(int adults, int children) {
        if (adults < 0 || children < 0) throw new IllegalArgumentException(
            "negative count"
        );
        return adults * 45000L + children * 25000L;
    }

    public static void main(String[] args) {
        System.out.print(fare(0, 0));
    }
}
```

:::solution
```text
0
```

**Cùng đọc mã.** 0 là một biên hợp lệ, không phải dữ liệu bị thiếu.

1. a=0 làm tiền vé lớn bằng 0.
2. c=0 làm tiền vé trẻ em bằng 0.
3. Tổng bằng 0 mà không cần công thức đặc biệt.

**Tự đối chiếu.** Nếu chương trình báo lỗi chỉ vì số lượng bằng 0, hãy đọc lại miền không âm.

**Đáp số.** `0` đồng.
:::

:::

:::example Ví dụ 3 — Vì sao cần long? {level=3 dang=D3}
Mua 50000 vé lớn và không có vé trẻ em. Hãy kiểm số tiền có vừa int không.

```java run
public class Main {

    static long fare(int adults, int children) {
        if (adults < 0 || children < 0) throw new IllegalArgumentException(
            "negative count"
        );
        return adults * 45000L + children * 25000L;
    }

    public static void main(String[] args) {
        System.out.print(fare(50000, 0));
    }
}
```

:::solution
```text
2250000000
```

**Cùng đọc mã.** Phép nhân trung gian phải có kiểu đủ rộng.

1. 50000*45000=2250000000.
2. Số này lớn hơn Integer.MAX_VALUE.
3. Hàm dùng 45000L nên phép nhân được tính theo long trước khi cộng hoặc trả về.

**Tự đối chiếu.** Gán vào long sau khi hai int đã nhân không sửa được giá trị đã tràn.

**Đáp số.** `2250000000` đồng.
:::

:::

:::example Ví dụ 4 — Số lượng âm là dữ liệu sai {level=2 dang=D4}
Một người lớn được ghi thành -1, còn trẻ em là 2. Hàm cần làm gì?

```java run
public class Main {

    static long fare(int adults, int children) {
        if (adults < 0 || children < 0) throw new IllegalArgumentException(
            "negative count"
        );
        return adults * 45000L + children * 25000L;
    }

    public static void main(String[] args) {
        System.out.print(fare(-1, 2));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException: negative count
	at Main.fare(Main.java:4)
	at Main.main(Main.java:11)
```

**Cùng đọc mã.** Dữ liệu có kiểu int nhưng không có ý nghĩa hợp lệ trong bài.

1. Điều kiện adults<0 đúng.
2. Hàm ném IllegalArgumentException trước khi tính tiền.
3. Không được coi vé âm là một khoản giảm tiền.

**Tự đối chiếu.** Hãy phân biệt lỗi biên dịch với một giá trị chạy sai miền yêu cầu.

**Đáp số.** `IllegalArgumentException`.
:::

:::

:::example Ví dụ 5 — 3674 giây gồm những phần nào? {level=2 dang=D5}
Đổi 3674 giây thành ba phần và in phần nhỏ với hai chữ số.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        long t = 3674;
        long h = t / 3600,
            r = t % 3600,
            m = r / 60,
            s = r % 60;
        System.out.printf(Locale.ROOT, "%d:%02d:%02d", h, m, s);
    }
}
```

:::solution
```text
1:01:14
```

**Cùng đọc mã.** Lấy giờ trước, rồi chỉ đổi phần dư còn lại.

1. 3674/3600=1 giờ, còn 74 giây.
2. 74/60=1 phút, còn 14 giây.
3. In phút 1 thành 01; số giây 14 đã có hai chữ số.

**Tự đối chiếu.** Kiểm lại 3600+60+14=3674, rồi so định dạng 1: 01: 14.

**Đáp số.** `1:01:14`.
:::

:::

:::example Ví dụ 6 — Ngay trước và ngay sau mốc một giờ {level=2 dang=D6}
So 3599 giây với 3600 giây.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        for (long t : new long[] { 3599, 3600 })
            System.out.printf(
                Locale.ROOT,
                "%d:%02d:%02d%n",
                t / 3600,
                (t % 3600) / 60,
                t % 60
            );
    }
}
```

:::solution
```text
0:59:59
1:00:00
```

**Cùng đọc mã.** Hai ca gần nhau này sẽ bắt lỗi phần dư hoặc lệch mốc.

1. 3599 chưa đủ một giờ: có 59 phút và 59 giây.
2. 3600 vừa đủ một giờ, phần dư bằng 0.
3. Các phần phút/giây được in thành 00 ở ca thứ hai.

**Tự đối chiếu.** Nếu 3600 vẫn có 60 phút trong phần phút, bạn đã dùng sai phần cần chia.

**Đáp số.** `0:59:59` và `1:00:00`.
:::

:::

:::example Ví dụ 7 — Ghép đọc, tính và in {level=2 dang=D7}
dữ liệu đầu vào mô phỏng có hai số 2 và 3. Chương trình sẽ đi qua bước nào?

```java run
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {

    static long fare(int adults, int children) {
        if (adults < 0 || children < 0) throw new IllegalArgumentException(
            "negative count"
        );
        return adults * 45000L + children * 25000L;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner("2 3");
        try {
            int a = sc.nextInt(),
                c = sc.nextInt();
            System.out.print(fare(a, c));
        } catch (InputMismatchException | IllegalArgumentException ex) {
            System.out.print("ERROR");
        }
    }
}
```

:::solution
```text
165000
```

**Cùng đọc mã.** Đây là cùng bài vé, thêm phần đọc và đường báo lỗi.

1. Scanner đọc hai token thành a=2 và c=3.
2. fare kiểm miền rồi tính 165000.
3. Vì ca này đúng, nhánh catch không chạy; chương trình in số tiền.

**Tự đối chiếu.** Giữ ca này làm ca thường; dùng chữ x hoặc số lượng âm để tự kiểm các đường lỗi.

**Đáp số.** `165000`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Ghi mỗi đầu vào/đầu ra có ý nghĩa và đơn vị gì, giá trị nào không được nhận.
2. Tính trước một ca thường và các mốc biên trên giấy.
3. Viết từng phép tính; chọn long trước phép nhân có thể lớn.
4. Thêm đọc dữ liệu và mẫu in đúng như yêu cầu.
5. Chạy các ca đã chọn; nếu sai, ghi lại rồi sửa theo một giả thuyết cụ thể.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Đề luyện A. Tiền gửi xe {level=1}
Nhập số xe máy và số ô tô. Giá 5000 và 20000. In đúng hai dòng:

```text
So xe: 5
Tien: 40000
```

ứng với 4 xe máy, 1 ô tô.

:::solution
```java run in="4 1"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int bikes = sc.nextInt();
        int cars = sc.nextInt();
        System.out.println("So xe: " + (bikes + cars));
        System.out.println("Tien: " + (bikes * 5000L + cars * 20000L));
    }
}
```

```text
So xe: 5
Tien: 40000
```

Thiếu ngoặc ở `bikes + cars` sẽ in `So xe: 41`.
:::
:::

:::exercise Đề luyện B. Điểm trung bình có hệ số {level=2}
Nhập điểm chuyên cần (hệ số 1), giữa kỳ (hệ số 3), cuối kỳ (hệ số 6), số thực. In trung bình 2 chữ số lẻ. Điểm ngoài 0..10 thì in `ERROR`. Thử `10 7.5 8` → 8.05.

:::solution
```java run in="10 7.5 8"
import java.util.Locale;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double c = sc.nextDouble();
        if (a < 0 || a > 10 || b < 0 || b > 10 || c < 0 || c > 10) {
            System.out.println("ERROR");
        } else {
            System.out.printf(Locale.US, "%.2f%n", (a + b * 3 + c * 6) / 10);
        }
    }
}
```

```text
8.05
```

Tính tay: (10 + 22.5 + 48) / 10 = 8.05.
:::
:::

:::exercise Đề luyện C. Tiền thối {level=3}
Nhập giá món và tiền khách đưa (đồng, bội của 1000). Thiếu tiền thì in `Thieu <số>`. Đủ thì in số tờ 50000, 20000, 10000, 5000, 1000 cần thối, ít tờ nhất. Thử `37000 100000`.

:::solution
```java run in="37000 100000"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int price = sc.nextInt();
        int paid = sc.nextInt();
        if (paid < price) {
            System.out.println("Thieu " + (price - paid));
        } else {
            int change = paid - price;
            int[] notes = { 50000, 20000, 10000, 5000, 1000 };
            for (int note : notes) {
                System.out.println(note + " x " + change / note);
                change %= note;
            }
        }
    }
}
```

```text
50000 x 1
20000 x 0
10000 x 1
5000 x 0
1000 x 3
```

63000 = 50000 + 10000 + 3 × 1000. (Dùng mảng và vòng lặp cho gọn. Ở thời điểm Lab 1 chưa học, viết năm lần `/` và `%` cũng được.)
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Một vé lớn và một vé trẻ em giá tổng bao nhiêu?
:::answer 70000 đồng
45000+25000=70000 đồng. Tính riêng trước rồi cộng để tránh nhầm hai đơn giá.
:::
:::
:::quiz Câu 2
Trong 60 giây, phần giây còn lại là bao nhiêu?
:::answer 0
60%60=0; toàn bộ số giây đã ghép thành 1 phút.
:::
:::
:::quiz Câu 3
Nhập số lượng -1 có phải chắc chắn là lỗi biên dịch không?
:::answer Không
Không. -1 là số int hợp lệ; nó sai miền của bài và cần được kiểm khi chạy.
:::
:::
:::quiz Câu 4
Theo yêu cầu này, 0 giây có hợp lệ không?
:::answer Có
Có. Kết quả là 0: 00: 00; không có thời gian nhưng dữ liệu vẫn có nghĩa.
:::
:::
:::quiz Câu 5
Có được dùng AI trong Lab 1 không?
:::answer Không
Không. Đây là đánh giá cá nhân cấm AI; tài liệu môn, API, thông báo compiler/IDE và công cụ trực quan hóa vẫn theo phạm vi được cho phép.
:::
:::
:::quiz Câu 6
Sau khi sửa ca lỗi, có cần chạy lại ca trước đã đúng không?
:::answer Chạy lại hồi quy
Có. Một thay đổi mới có thể làm hỏng phần cũ; giữ cùng dữ liệu và đáp án để kiểm lại.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Bài | Công thức / điều kiện |
|---|---|
| Vé | total=45000 L*a+25000 L*c; a, c≥0 |
| Giờ | h=t/3600, t≥0 |
| Phút | m=(t%3600)/60 |
| Giây | s=t%60 |
| Khôi phục | t=3600 h+60 m+s |
| kết quả in ra | %d: %02 d: %02 d; không thêm chữ ngoài đặc tả |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| sequential algorithm | thuật toán tuần tự |
| formatted kết quả in ra | xuất định dạng |
| quotient | thương |
| remainder | phần dư |
| test bằng chứng | bằng chứng kiểm thử |
| repair log | nhật ký sửa lỗi |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Tách giây rồi kiểm ngược lại
**Khi nào dùng được?** t là số nguyên không âm. Các phép / và % là phép nguyên, với số chia dương 3600 và 60.

**Điều bạn có thể kết luận.** h=t/3600; r=t%3600; m=r/60; s=r%60. Khi đó t=3600h+60m+s, còn m và s đều từ 0 tới 59.

**Thử bỏ một điều kiện xem sao.** Nếu t âm, phần dư Java có thể âm. Nếu dùng chia thực để lấy h hoặc m thì các phần không còn là số khoảng đầy đủ.
:::

:::proof Vì sao cách này đúng?
Trước hết, mỗi giờ lấy đi đúng 3600 giây; r là số giây chưa ghép đủ một giờ nên nhỏ hơn 3600. Trong r, mỗi phút lấy 60 giây, còn s nhỏ hơn 60. Cộng lại số giây của giờ, phút và phần dư phải khôi phục đúng t. Vì vậy bạn có một cách tự kiểm công thức.
:::
:::

:::recall Nhớ lại một chút
Bạn có thể xem lại cách phân tích ở [[v1-2-1]], viết mã giả ở [[v1-2-3]], lần theo biến ở [[v1-2-4]] và đọc/in dữ liệu ở [[v1-3-2]].
:::

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
