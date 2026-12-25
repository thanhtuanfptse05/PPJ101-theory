---
id: v1-6-3
section: "6.3"
vol: 1
chapter: 6
title: Method Contracts and Decomposition
titleVi: Hợp đồng phương thức và Javadoc
sessions: [28]
clo: [CLO5, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-6-2]
next: [v1-6-4]
---

# 6.3 Hợp đồng phương thức và Javadoc (Method Contracts and Decomposition)

## Thử ngay · Viết một chỗ tính tiền có kiểm đầu vào

Mỗi món giá 12 nghìn. Bạn muốn phương thức chỉ làm việc tính tiền và từ chối số lượng âm. Với 3 món, chương trình trả bao nhiêu?

```java
public class Main {

    public static void main(String[] args) {
        int quantity = 3;
        int total = totalPrice(quantity);
        System.out.println("Thanh tien: " + total);
    }

    static int totalPrice(int quantity) {
        if (quantity < 0) {
            throw new IllegalArgumentException("So luong phai khong am");
        }
        return quantity * 12000;
    }
}
```

```text
Thanh tien: 36000
```

1. Main gửi quantity=3 vào totalPrice.
2. Phương thức hỏi quantity<0; 3 không âm nên đi tiếp.
3. Nó nhân 3*12000=36000 và return kết quả. Main mới là nơi in số tiền.
4. Từ mã có thể đọc ra lời hứa: nhận số lượng không âm, trả tổng bằng số lượng nhân 12000; số âm thì báo lỗi rõ ràng.

**Thử sửa.** Đổi `int quantity = 3;` thành `int quantity = 0;`. Không mua món nào có phải là đầu vào sai theo mã này không?

```text
Thanh tien: 0
```

0 không nhỏ hơn 0 nên vẫn hợp lệ. Phép nhân cho 0 và phương thức trả 0. Nếu bạn muốn chỉ nhận số dương, cần thay cả yêu cầu lẫn phép kiểm; không nên âm thầm coi 0 là lỗi khi hợp đồng đang cho phép nó.

:::summary Tóm tắt 1 phút
Một phương thức dễ dùng cần nói rõ nhận dữ liệu gì, trả gì và khi nào báo lỗi. Đó là một hợp đồng nhỏ giữa chỗ gọi và chỗ xử lý. Bài này giúp bạn tách nhập/xuất khỏi tính toán, ghi lời hứa cạnh mã bằng Javadoc và chọn test để kiểm lời hứa ấy.
:::

:::goals Học xong làm được
- Tách một chương trình dài thành các phần việc rõ ràng.
- Nêu đầu vào hợp lệ và kết quả mong đợi của từng phương thức.
- Viết Javadoc có ý nghĩa và test từng phần lẫn cách ghép chúng.
:::

:::intuition Bức tranh lớn
Một máy tính hóa đơn không nên bất chợt hỏi tên khách khi bạn chỉ đang muốn tính 3*12000. Nếu phần tính chỉ nhận số lượng/giá và trả tổng, bạn có thể gọi thử bằng vài số ngay lập tức. Nhập liệu và in menu nên là phần việc khác.
:::

## 1. Mỗi phương thức làm một việc

Đây là chương trình dồn hết vào `main`: đọc, kiểm tra, tính và in lẫn vào nhau.

```java run in="3 40"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        int p = sc.nextInt();
        if (q <= 0 || p <= 0) {
            System.out.println("Sai");
        } else {
            int t = q * p;
            if (t >= 100) {
                t = t - t / 10;
            }
            System.out.println("Phai tra " + t);
        }
    }
}
```

```text
Phai tra 108
```

Nó chạy đúng. Nhưng muốn thử riêng phần giảm giá với 10 bộ số thì phải gõ bàn phím 10 lần. Hãy tách phần **tính** ra:

```java run in="3 40"
import java.util.Scanner;

public class Main {

    static boolean isValid(int quantity, int price) {
        return quantity > 0 && price > 0;
    }

    static int totalAfterDiscount(int quantity, int price) {
        int total = quantity * price;
        if (total >= 100) {
            total = total - total / 10;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int quantity = sc.nextInt();
        int price = sc.nextInt();
        if (isValid(quantity, price)) {
            System.out.println("Phai tra " + totalAfterDiscount(quantity, price));
        } else {
            System.out.println("Sai");
        }
    }
}
```

```text
Phai tra 108
```

`main` giờ đọc như một câu chuyện: nhập, kiểm, tính, in. Và `totalAfterDiscount` thử được mà không cần bàn phím:

```java run
public class Main {

    static int totalAfterDiscount(int quantity, int price) {
        int total = quantity * price;
        if (total >= 100) {
            total = total - total / 10;
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println(totalAfterDiscount(9, 11) + " mong 99");
        System.out.println(totalAfterDiscount(10, 10) + " mong 90");
        System.out.println(totalAfterDiscount(3, 40) + " mong 108");
    }
}
```

```text
99 mong 99
90 mong 90
108 mong 108
```

:::remember Khi nào nên tách?
- Mô tả phương thức mà phải dùng chữ “**và**” (đọc **và** tính **và** in): tách.
- Cùng một đoạn code xuất hiện hai lần: tách.
- Tách ra mà không đặt nổi tên có nghĩa: đừng tách.
:::

:::figure v1-6-3-h1
Phần tính chỉ cần quantity, unitPrice; việc đọc hoặc in nằm ở hai phía ngoài.
:::

## 2. Hợp đồng: hai bên hứa gì với nhau

Bạn dùng `Math.sqrt(9)` mà không cần đọc code của nó, vì biết **nhận gì** và **trả gì**. Lời hứa đó là **hợp đồng** (contract) của phương thức:

- **Tiền điều kiện** (precondition): người gọi phải bảo đảm gì? “`count` phải lớn hơn 0”.
- **Hậu điều kiện** (postcondition): phương thức hứa trả gì? “trả về `sum / count`, giữ phần lẻ”.

Nếu người gọi vi phạm thì sao? Đừng âm thầm trả một số bừa. Hãy báo ngay bằng ngoại lệ:

```java run
public class Main {

    static double average(int sum, int count) {
        if (count <= 0) {
            throw new IllegalArgumentException("count phai > 0, nhan " + count);
        }
        return (double) sum / count;
    }

    public static void main(String[] args) {
        System.out.println(average(15, 2));
        System.out.println(average(15, 0));
    }
}
```

```text
7.5
Exception in thread "main" java.lang.IllegalArgumentException: count phai > 0, nhan 0
	at Main.average(Main.java:5)
	at Main.main(Main.java:12)
```

`throw` ném ra một lỗi và dừng phương thức ngay. Thông báo nói rõ sai gì và nhận được gì, nên người dùng sửa được liền. So với việc trả về 0: nơi gọi tưởng trung bình đúng là 0 và lỗi trôi đi rất xa.

:::figure v1-6-3-h2
Bên trái là điều caller phải đưa đúng; bên phải là điều phương thức hứa trả.
:::

## 3. Hàm thuần thì dễ kiểm tra

Phương thức chỉ dựa vào tham số và chỉ trả kết quả, không in, không đọc bàn phím, không sửa gì bên ngoài, gọi là **hàm thuần** (pure function). Cùng đầu vào luôn cho cùng đầu ra.

| Phương thức | Thuần? | Vì sao |
|---|---|---|
| `int square(int x)` trả `x * x` | có | chỉ dùng tham số |
| `void printMenu()` | không | in ra màn hình |
| `int readAge(Scanner sc)` | không | phụ thuộc người gõ |
| `void doubleAll(int[] a)` | không | sửa mảng của người gọi |

Không phải hàm nào cũng thuần được, chương trình phải in ra chứ. Nhưng hãy để **phần tính toán** thuần, và gom phần nhập xuất vào `main` hoặc vài hàm riêng.

## 4. Javadoc: viết hợp đồng cho người khác đọc

Chú thích bắt đầu bằng `/**`, đặt **ngay trước** phương thức:

```java run
public class Main {

    /**
     * Tính tiền gửi xe theo số giờ.
     *
     * @param hours số giờ gửi, phải từ 0 trở lên
     * @return tiền tính bằng nghìn đồng: 5 cho 2 giờ đầu, mỗi giờ sau thêm 2
     * @throws IllegalArgumentException nếu hours âm
     */
    static int parkingFee(int hours) {
        if (hours < 0) {
            throw new IllegalArgumentException("hours am: " + hours);
        }
        if (hours == 0) {
            return 0;
        }
        return 5 + Math.max(0, hours - 2) * 2;
    }

    public static void main(String[] args) {
        System.out.println(
            parkingFee(0) +
                " " +
                parkingFee(1) +
                " " +
                parkingFee(2) +
                " " +
                parkingFee(5)
        );
    }
}
```

```text
0 5 5 11
```

- Câu đầu: phương thức làm gì, bằng lời.
- `@param tên`: ý nghĩa, đơn vị, giới hạn của từng tham số.
- `@return`: trả về gì. Phương thức `void` thì không có.
- `@throws`: khi nào ném lỗi.

Rê chuột vào tên phương thức trong IDE là thấy nội dung này. Chú thích tốt nói điều code **không** nói được (đơn vị, giới hạn, lý do), không phải đọc lại code: `// cong 1 vao i` là chú thích vô ích.

:::figure v1-6-3-h3
Comment nằm ngay trước khai báo mới được Javadoc nhận đúng chỗ.
:::

## 5. Ghép các phương thức

Đầu ra của hàm trước là đầu vào của hàm sau. Ghép được khi thứ trả ra **đúng loại, đúng đơn vị** mà bước sau cần:

```java run
public class Main {

    static int subtotal(int qty, int price) {
        return qty * price;
    }

    static int discount(int amount) {
        return amount >= 200 ? amount / 10 : 0;
    }

    static int shipping(int amount) {
        return amount >= 150 ? 0 : 20;
    }

    static int finalPrice(int qty, int price) {
        int amount = subtotal(qty, price);
        int reduced = amount - discount(amount);
        return reduced + shipping(reduced);
    }

    public static void main(String[] args) {
        System.out.println(finalPrice(5, 50));
        System.out.println(finalPrice(1, 50));
    }
}
```

```text
225
70
```

Với (5, 50): 250, giảm 25 còn 225, miễn phí giao, trả 225. Với (1, 50): 50, không giảm, phí 20, trả 70.

Nếu kết quả cuối sai, gọi riêng từng hàm nhỏ để biết sai ở khâu nào. Sắp xếp lại code mà giữ nguyên kết quả gọi là **refactor**: sau mỗi lần sửa, chạy lại đúng các ca cũ.

:::figure v1-6-3-h4
Test từng hàm và test khi ghép bổ sung nhau; một loại không thay hoàn toàn loại kia.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Tự thêm @pre rồi coi là tag Javadoc chuẩn. **Nên viết:** Viết điều kiện bằng câu mô tả và dùng tag chuẩn cho param/return/throws.
- **Dễ viết nhầm:** Có comment là đủ ngăn dữ liệu sai. **Nên viết:** Viết phép kiểm khi cần báo lỗi ở runtime hoặc buộc caller giữ tiền điều kiện.
- **Dễ viết nhầm:** calculate vừa đọc Scanner, vừa tính, vừa in menu. **Nên viết:** Tách khi cần để biết mỗi phần nhận gì và kiểm thử riêng được.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Precondition / postcondition | Caller cung cấp / callee bảo đảm có điều kiện. |
| Unit / integration | Một thành phần / cách ghép các thành phần. |
| Doc comment / block comment | /** dùng cho tài liệu / /* chỉ comment thông thường. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Hàm tính không nhập/xuất {level=1 dang=D1}
Tính tiền 3 món, mỗi món 1200 bằng một phương thức chỉ lo tính.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long subtotal(int quantity, int unitPrice) {
        if (quantity < 0 || unitPrice < 0) throw new IllegalArgumentException(
            "negative"
        );
        return (long) quantity * unitPrice;
    }

    public static void main(String[] args) {
        System.out.print(subtotal(3, 1200));
    }
}
```

:::solution
```text
3600
```

**Đọc từng bước.**

1. quantity=3 và unitPrice=1200 đều không âm nên qua kiểm.
2. Ép số lượng sang long trước khi nhân cho tổng 3600; caller nhận rồi in.

**Đáp số.** 3600.
:::

:::

:::example Ví dụ 2 — Tiền điều kiện được kiểm {level=2 dang=D2}
Gửi số lượng −1 để thử đường bị từ chối.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long subtotal(int q, int price) {
        if (q < 0 || price < 0) throw new IllegalArgumentException();
        return (long) q * price;
    }

    public static void main(String[] args) {
        System.out.print(subtotal(-1, 1200));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException
	at Main.subtotal(Main.java:4)
	at Main.main(Main.java:9)
```

**Đọc từng bước.**

1. −1<0 đúng nên phương thức ném IllegalArgumentException ngay.
2. Phép nhân không chạy. Test đạt nếu yêu cầu vốn nói số lượng âm phải bị báo lỗi.

**Đáp số.** IllegalArgumentException.
:::

:::

:::example Ví dụ 3 — Tách chiết khấu {level=2 dang=D3}
Tổng 12000 được giảm 10% vì đã tới mốc 10000.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long payable(long s) {
        if (s < 0) throw new IllegalArgumentException();
        return s >= 10000 ? s - s / 10 : s;
    }

    public static void main(String[] args) {
        long subtotal = 12000;
        System.out.print(payable(subtotal));
    }
}
```

:::solution
```text
10800
```

**Đọc từng bước.**

1. 12000>=10000 đúng, phần giảm tính bằng 12000/10=1200.
2. Trả 12000−1200=10800. Cách xử lý tổng không âm đã được ghi trong hợp đồng.

**Đáp số.** 10800.
:::

:::

:::example Ví dụ 4 — Javadoc đầy đủ {level=2 dang=D4}
Đọc Javadoc rồi tính diện tích với hai cạnh 4 và 7.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    /** Returns the rectangle area. Preconditions: sides are nonnegative.
     * @param width nonnegative width
     * @param height nonnegative height
     * @return product of the two sides
     * @throws IllegalArgumentException if a side is negative
     */
    public static long area(int width, int height) {
        if (width < 0 || height < 0) throw new IllegalArgumentException();
        return (long) width * height;
    }

    public static void main(String[] args) {
        System.out.print(area(4, 7));
    }
}
```

:::solution
```text
28
```

**Đọc từng bước.**

1. Hai cạnh đều không âm nên là dữ liệu hợp lệ như comment mô tả.
2. Phương thức nhân 4*7 và trả 28; @return giải thích con số này là diện tích, không phải chu vi.

**Đáp số.** 28.
:::

:::

:::example Ví dụ 5 — Hợp đồng count>0 {level=2 dang=D5}
Trung bình của tổng 9 từ hai mục.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static double average(long sum, int count) {
        if (count <= 0) throw new IllegalArgumentException();
        return (double) sum / count;
    }

    public static void main(String[] args) {
        System.out.print(average(9, 2));
    }
}
```

:::solution
```text
4.5
```

**Đọc từng bước.**

1. count=2>0 nên được gọi average.
2. sum được đổi sang double trước phép chia, nên 9/2 cho 4.5 chứ không bị cắt thành 4.

**Đáp số.** 4.5.
:::

:::

:::example Ví dụ 6 — Ghép hai phương thức {level=2 dang=D6}
Ghép tính tiền 3 món giá 4000 với phần giảm giá.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long subtotal(int q, int p) {
        if (q < 0 || p < 0) throw new IllegalArgumentException();
        return (long) q * p;
    }

    static long payable(long s) {
        if (s < 0) throw new IllegalArgumentException();
        return s >= 10000 ? s - s / 10 : s;
    }

    public static void main(String[] args) {
        System.out.print(payable(subtotal(3, 4000)));
    }
}
```

:::solution
```text
10800
```

**Đọc từng bước.**

1. subtotal trả 12000, là số không âm nên hợp lệ để gửi tiếp vào payable.
2. payable áp dụng giảm 10%, trả 10800. Ta kiểm cả kết quả từng phần và đường ghép.

**Đáp số.** 10800.
:::

:::

:::example Ví dụ 7 — Refactor và test giữ nguyên {level=3 dang=D7}
Tách biểu thức thành phương thức mới nhưng muốn giữ kết quả cũ.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int squarePlusTwice(int n) {
        return n * (n + 2);
    }

    public static void main(String[] args) {
        for (int n : new int[] { 0, 1, 5 }) {
            int old = n * n + 2 * n;
            int ref = squarePlusTwice(n);
            System.out.println(old == ref);
        }
    }
}
```

:::solution
```text
true
true
true
```

**Đọc từng bước.**

1. Với 0,1,5, tính bản cũ n*n+2*n rồi tính bản mới n*(n+2).
2. Ba lần so đều true. Đây là bằng chứng trên các ca đã thử, không phải tự chứng minh mọi phép biến đổi máy đều an toàn khi số lớn có thể tràn.

**Đáp số.** Ba true; bằng chứng trên các test đã chọn.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Viết IPO, rồi liệt kê từng phần việc nhỏ và dữ liệu cần dùng.
2. Với mỗi phần, ghi dữ liệu hợp lệ, kết quả, ngoại lệ và việc sửa gì bên ngoài.
3. Đặt Javadoc ngay trước phương thức public.
4. Tự tính expected cho ca thường, ca biên và ca sai rồi test riêng từng phần.
5. Ghép lại, kiểm xem dữ liệu giữa các phần có khớp hợp đồng và chạy test toàn đường.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Viết hợp đồng {level=1}
Viết Javadoc và code cho `static int daysInWeeks(int weeks)` trả về số ngày trong `weeks` tuần. Số âm thì ném lỗi.

:::solution
```java run
public class Main {

    /**
     * Đổi số tuần ra số ngày.
     *
     * @param weeks số tuần, từ 0 trở lên
     * @return weeks nhân 7
     * @throws IllegalArgumentException nếu weeks âm
     */
    static int daysInWeeks(int weeks) {
        if (weeks < 0) {
            throw new IllegalArgumentException("weeks am: " + weeks);
        }
        return weeks * 7;
    }

    public static void main(String[] args) {
        System.out.println(daysInWeeks(0) + " " + daysInWeeks(3));
    }
}
```

```text
0 21
```
:::
:::

:::exercise Bài 2. Tách chương trình BMI {level=2}
BMI = cân nặng / (chiều cao × chiều cao). Dưới 18.5 là `gay`, dưới 25 là `binh thuong`, còn lại `thua can`. Viết hai hàm thuần `bmi(kg, m)` và `label(bmi)`, thử với (50, 1.7), (65, 1.7), (80, 1.7).

:::hint
Hàm `label` nhận **kết quả** của `bmi`, không nhận cân nặng. Trong `main` ghép: `label(bmi(65, 1.7))`.
:::

:::solution
```java run
import java.util.Locale;

public class Main {

    static double bmi(double kg, double m) {
        if (m <= 0) {
            throw new IllegalArgumentException("chieu cao phai > 0");
        }
        return kg / (m * m);
    }

    static String label(double value) {
        if (value < 18.5) return "gay";
        if (value < 25) return "binh thuong";
        return "thua can";
    }

    public static void main(String[] args) {
        double[] weights = { 50, 65, 80 };
        for (double kg : weights) {
            double b = bmi(kg, 1.7);
            System.out.printf(Locale.US, "%.1f %s%n", b, label(b));
        }
    }
}
```

```text
17.3 gay
22.5 binh thuong
27.7 thua can
```
:::
:::

:::exercise Bài 3. Tìm chỗ vi phạm hợp đồng {level=3}
`fee` nhận **mét**, nhưng `main` đưa **km**. Kết quả sai mà không có lỗi nào hiện ra. Sửa thế nào để lần sau khó sai hơn?

```java
static int fee(int distance) {
    return distance / 1000 * 5;
}
// main: khoảng cách 8 km
System.out.println(fee(8));
```

:::solution
Đặt **đơn vị vào tên tham số** và ghi trong Javadoc. Người gọi nhìn thấy ngay:

```java run
public class Main {
    /** @param meters quãng đường tính bằng mét */
    static int fee(int meters) {
        return meters / 1000 * 5;
    }
    static int kmToMeters(int km) {
        return km * 1000;
    }
    public static void main(String[] args) {
        System.out.println(fee(kmToMeters(8)));
    }
}
```

```text
40
```

Bản cũ trả 0 vì `8 / 1000` là 0. Lỗi đơn vị không bị máy phát hiện, nên tên gọi là hàng rào đầu tiên.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Hợp đồng cho số lượng 0 trở lên: subtotal(0,500) trả gì?
:::answer 0
0. Số lượng 0 hợp lệ; không có món thì tổng tiền 0.
:::

:::

:::quiz Câu 2
average(7,2) với ép sang double trước chia trả gì?
:::answer 3.5
3.5. Phải đổi kiểu trước phép chia để giữ phần lẻ.
:::

:::

:::quiz Câu 3
average kiểm count<=0 rồi throw: gọi với count 0 sẽ ra sao?
:::answer IllegalArgumentException
IllegalArgumentException. Đây là cách thực hiện hợp đồng đã nêu, không phải tự bịa một trung bình cho dữ liệu rỗng.
:::

:::

:::quiz Câu 4
Cạnh không âm có cho phép area(0,8) không?
:::answer Có,0
Có và diện tích 0. Nếu muốn chỉ nhận cạnh dương, bạn đang đặt một hợp đồng khác.
:::

:::

:::quiz Câu 5
Doc comment có tự làm chương trình kiểm count không?
:::answer Không
Không. Comment chỉ mô tả; muốn kiểm phải có mã. Phép chia số thực 1.0/0 vẫn cho Infinity nếu không chặn.
:::

:::

:::quiz Câu 6
square thuần gọi hai lần cùng 3 có trả 9 cả hai lần không?
:::answer 9,9
Có. Không có trạng thái ẩn làm đổi kết quả; cùng input nhận cùng output.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Hợp đồng | Cần ghi |
|---|---|
| Purpose | Một trách nhiệm cụ thể |
| @param | Miền và ý nghĩa tham số |
| @return | Ý nghĩa, đơn vị, empty policy |
| @throws | Khi nào phát sinh ngoại lệ |
| Precondition | Văn bản mô tả; kiểm runtime nếu cần |
| Sinh tài liệu | javadoc -d api Demo.java |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| functional decomposition | phân rã chức năng |
| cohesion | tính gắn kết trách nhiệm |
| precondition | tiền điều kiện |
| postcondition | hậu điều kiện |
| pure function | hàm thuần |
| method contract | hợp đồng phương thức |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Ghép các phần bằng lời hứa rõ ràng
**Cần thỏa những gì?** Trước khi gọi B, A bảo đảm dữ liệu hợp lệ cho B. B thực hiện đúng kết quả và các thay đổi trạng thái đã hứa; A dùng kết quả trong giới hạn lời hứa đó.

**Khi đó điều gì xảy ra?** Bạn có thể hiểu phần A dựa trên hợp đồng của B, không phải chép lại mọi dòng của B vào đầu. Tuy nhiên vẫn cần test để tìm lỗi cài đặt hoặc giả thiết bị hiểu sai.

**Nếu viết khác đi.** Nếu A gửi count=0 trong khi average chỉ nhận count>0, A không thể đòi kết quả trung bình hợp lệ. Viết precondition trong comment không tự làm count khác 0.
:::

:::proof Giải thích quy tắc
Lời hứa có dạng “nếu bạn đưa dữ liệu như thế này, tôi trả kết quả như thế kia”. Phải kiểm vế “nếu” trước. Một kết quả của phần trước chỉ dùng an toàn khi nó thực sự thỏa đầu vào của phần sau.
:::
:::

:::recall Dùng lại kiến thức
Xem IPO ở [[v1-2-1]], phương thức ở [[v1-6-1]] và cách dữ liệu đi qua lời gọi ở [[v1-6-2]].
:::

## Nguồn đối chiếu

- [Javadoc 21 specification](https://docs.oracle.com/en/java/javase/21/docs/specs/javadoc/doc-comment-spec.html) — Đã mở: vị trí doc comments, nội dung mô tả và tags.
- [Javanotes 9 §4.2](https://math.hws.edu/javanotes/c4/s2.html) — Đã mở: static methods và định nghĩa chương trình.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: tham số, đối số và truyền theo giá trị.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test và bằng chứng sửa lỗi.
