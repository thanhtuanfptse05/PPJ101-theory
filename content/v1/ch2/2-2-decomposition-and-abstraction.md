---
id: v1-2-2
section: "2.2"
vol: 1
chapter: 2
title: Decomposition and Abstraction
titleVi: Phân rã và trừu tượng hóa
sessions: [6]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-2-1]
next: [v1-2-3]
---

# 2.2 Phân rã và trừu tượng hóa (Decomposition and Abstraction)

## Thử ngay · Đặt đồ ăn lúc có mã giảm giá

Hai phần cơm giá 30 nghìn mỗi phần. Quán giảm 10 nghìn tiền món rồi thu thêm 5 nghìn phí giao. Bạn phải trả bao nhiêu?

```java
public class Main {

    public static void main(String[] args) {
        int food = 2 * 30;
        int afterDiscount = food - 10;
        int total = afterDiscount + 5;
        System.out.println(total);
    }
}
```

```text
55
```

| Dòng vừa tính | Bạn đã biết gì? | Nghìn đồng |
|---|---|---:|
| `food` | Tổng giá món ăn | 60 |
| `afterDiscount` | Tiền món sau khi giảm | 50 |
| `total` | Tiền phải trả gồm phí giao | 55 |

**Thử sửa.** Đổi `food - 10` thành `food - 20`. Bạn đoán màn hình sẽ in gì?

```text
45
```

Tiền món ban đầu vẫn giữ nguyên. Khoản giảm tăng thêm 10 nghìn nên số tiền cuối cùng giảm đúng 10 nghìn. Chia phép tính ra từng dòng giúp bạn tìm được chỗ cần sửa.

:::summary Tóm tắt 1 phút
Gặp đề dài, hãy đặt tên cho từng kết quả nhỏ. Xong một việc, lấy kết quả đó làm nguyên liệu cho việc sau. Đọc từ trên xuống để kiểm tra xem các bước có khớp nhau không.
:::

:::goals Học xong làm được
- Chia bài toán thành những việc có thể kiểm riêng.
- Nhận ra thông tin nào ảnh hưởng tới đáp án.
- Tìm chỗ hai phần dùng sai đơn vị khi ghép lại.
:::

:::intuition Bức tranh lớn
Đặt món ăn có thể tách thành nhận yêu cầu, tính tiền và xuất hóa đơn. Mỗi phần giải quyết một câu hỏi. Người tính tiền không cần biết bàn phím nhập ra sao, nhưng cần biết số lượng đã hợp lệ và đơn giá cùng đơn vị.
:::

## 1. Việc lớn chia thành việc nhỏ

“Tính tiền đơn hàng có mã giảm giá và phí giao” nghe rối. Nhưng nó chỉ là bốn câu hỏi nhỏ, câu nào cũng dễ:

1. Tiền hàng là bao nhiêu? → số lượng × đơn giá
2. Được giảm bao nhiêu? → 10% nếu từ 200 trở lên
3. Phí giao bao nhiêu? → 15, miễn phí nếu còn từ 150 trở lên
4. Tổng phải trả? → (1) − (2) + (3)

Chia nhỏ như vậy gọi là **phân rã** (decomposition). Mỗi câu hỏi thành một phần tự kiểm tra được:

```java run
public class Main {
    static int subtotal(int quantity, int price) {
        return quantity * price;
    }
    static int discount(int amount) {
        return amount >= 200 ? amount * 10 / 100 : 0;
    }
    static int shipping(int amount) {
        return amount >= 150 ? 0 : 15;
    }
    public static void main(String[] args) {
        int goods = subtotal(3, 80);
        int off = discount(goods);
        int ship = shipping(goods - off);
        System.out.println("Tien hang " + goods);
        System.out.println("Giam " + off);
        System.out.println("Phi giao " + ship);
        System.out.println("Phai tra " +(goods - off + ship));
    }
}
```

```text
Tien hang 240
Giam 24
Phi giao 0
Phai tra 216
```

Ba khối `static int ...` là **phương thức**, học kỹ ở chương 6. Lúc này chỉ cần thấy: mỗi việc có tên riêng, và phần dưới đọc như một danh sách việc cần làm.

:::figure v1-2-2-h1
Đọc từ nhiệm vụ chung đến chi tiết, không nhầm cây thiết kế với thứ tự mọi nhánh chạy.
:::

:::remember Chia tới đâu thì dừng?
Dừng khi mỗi phần viết được trong vài dòng code và bạn **tính tay được** kết quả của nó.
:::

## 2. Bỏ qua chi tiết không cần

Đề: “Cô Lan, 45 tuổi, mua 3 hộp cơm **màu xanh** giá 80 nghìn vào **chiều thứ Hai**.” Muốn tính tiền thì tuổi, màu sắc và ngày không liên quan. Giữ lại phần cần thiết, bỏ phần còn lại gọi là **trừu tượng hóa** (abstraction).

Cái nào cần còn tùy câu hỏi. Nếu đề thêm “thứ Hai giảm 5%” thì ngày trở thành quan trọng.

Trừu tượng hóa còn có nghĩa thứ hai: khi dùng một phần đã làm xong, chỉ cần biết **nó làm gì**, không cần nhớ **nó làm thế nào**. Bạn dùng `Math.sqrt(16)` mà không biết công thức bên trong, và điều đó hoàn toàn ổn.

:::figure v1-2-2-h2
Người gọi cần hiểu hợp đồng, không phải mọi biến trung gian.
:::

## 3. Làm rõ dần từng bước

Bắt đầu bằng câu chung chung, rồi viết rõ hơn từng câu, cho tới khi dịch thẳng được sang code. Cách này gọi là **tinh chỉnh từng bước** (stepwise refinement).

Đề: “In số lớn nhất trong ba số.”

| Lần 1 | Lần 2 | Lần 3 |
|---|---|---|
| Đọc ba số | Đọc a, b, c | `a`, `b`, `c` có sẵn |
| Tìm số lớn nhất | Coi `a` là lớn nhất | `max = a` |
| | So với b, lớn hơn thì thay | nếu `b > max` thì `max = b` |
| | So với c, lớn hơn thì thay | nếu `c > max` thì `max = c` |
| In ra | In số lớn nhất | in `max` |

```java run
public class Main {

    public static void main(String[] args) {
        int a = 7,
            b = 12,
            c = 9;
        int max = a;
        if (b > max) {
            max = b;
        }
        if (c > max) {
            max = c;
        }
        System.out.println("Lon nhat: " + max);
    }
}
```

```text
Lon nhat: 12
```

## 4. Các phần nói chuyện với nhau thế nào

Hai phần ghép được khi thứ phần trước **đưa ra** đúng là thứ phần sau **cần nhận**: cùng ý nghĩa, cùng kiểu, cùng **đơn vị**. Thỏa thuận này gọi là **hợp đồng** giữa hai phần.

Ví dụ đo bằng phút nhưng phần sau tính theo giờ:

```java run
public class Main {

    public static void main(String[] args) {
        int minutes = 90;
        int pricePerHour = 20;
        System.out.println("Quen doi don vi: " + minutes * pricePerHour);
        double hours = minutes / 60.0;
        System.out.println("Doi ra gio truoc: " + hours * pricePerHour);
    }
}
```

```text
Quen doi don vi: 1800
Doi ra gio truoc: 30.0
```

Từng phần đều “đúng”, nhưng nối sai thì ra 1800 thay vì 30. Để dễ phát hiện, hãy **in kết quả trung gian** ở mỗi chỗ nối.

:::figure v1-2-2-h3
Bước chuyển đổi tạo điều kiện trung gian đúng cho phần tính sau.
:::

## 5. Ba lỗi khi phân rã

- **Bỏ sót một phần.** Đề có “phí giao” mà không có phần nào tính. Đọc lại đề, gạch từng yêu cầu đã có phần phụ trách.
- **Hai phần cùng làm một việc.** Cả phần giảm giá và phần tổng đều trừ tiền → trừ hai lần.
- **Sai thứ tự phụ thuộc.** Phí giao tính trên số tiền **sau** giảm, nên phải tính giảm giá trước.

:::figure v1-2-2-h4
Khi ghép, thử lại từ đầu đến cuối để phát hiện chỗ hai phần hiểu khác nhau.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Tách mỗi dòng thành một nhiệm vụ. **Đúng:** Mỗi phần cần làm được một việc, biết nhận gì và trả gì.
- **Sai:** Hai phần chạy đúng riêng nên ghép chắc đúng. **Đúng:** Kiểm tra xem hai phần có dùng cùng kiểu dữ liệu và đơn vị hay không.
- **Sai:** Trừu tượng là bỏ mọi chi tiết. **Đúng:** Giữ những chi tiết có thể làm thay đổi kết quả.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Phân rã / trừu tượng | Chia phần / chọn mức nhìn. |
| Thiết kế / thực thi | Tinh chỉnh mô tả / chạy lệnh trên input. |
| Hợp đồng / implementation | Cam kết quan sát được / cách thực hiện cam kết. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Hóa đơn có giảm giá {level=2 dang=D1}
Mua 3 món 40 nghìn, giảm 10%, không thuế.

```java run
public class Main {

    public static void main(String[] args) {
        double subtotal = 3 * 40;
        double discount = subtotal * .1;
        System.out.print(subtotal - discount);
    }
}
```

:::solution
```text
108.0
```

**Nhận dạng.** Tách tiền trước giảm và khoản được giảm.

**Giải.**

1. Ba món giá 40 nghìn thành 120 nghìn.
2. 10% của 120 là 12. Lấy 120 trừ 12.

**Kiểm tra.** Cộng lại khoản giảm để kiểm tra giá gốc.

**Đáp số.** `108.0`, tức 108 nghìn.
:::

:::

:::example Ví dụ 2 — Đổi đơn vị trước tính {level=2 dang=D2}
Tính diện tích tấm dài 150 cm, rộng 2 m.

```java run
public class Main {

    public static void main(String[] args) {
        double meters = 150 / 100.0;
        System.out.print(meters * 2);
    }
}
```

:::solution
```text
3.0
```

**Nhận dạng.** Đổi về mét rồi mới nhân.

**Giải.**

1. Chia 150 cho 100 được 1,5 m.
2. Nhân 1,5 m với 2 m.

**Kiểm tra.** Gấp đôi 1,5 đúng bằng 3.

**Đáp số.** `3.0`, tức 3 m².
:::

:::

:::example Ví dụ 3 — Tách thời gian {level=2 dang=D3}
Đổi 3671 giây thành giờ, phút, giây.

```java run
public class Main {
    public static void main(String[] args) {
        int t = 3671;
        int h = t / 3600;
        int rest = t % 3600;
        System.out.print(h + ":" + rest / 60 + ":" + rest % 60);
    }
}
```

:::solution
```text
1:1:11
```

**Nhận dạng.** Sau mỗi lần chia, giữ phần dư để làm tiếp.

**Giải.**

1. 3 671 giây chứa một giờ trọn, còn 71 giây.
2. 71 giây chứa một phút trọn, còn 11 giây.

**Kiểm tra.** Cộng 3 600, 60 và 11 để lấy lại số ban đầu.

**Đáp số.** 1: 1: 11.
:::

:::

:::example Ví dụ 4 — Giữ input cũ khi đổi chỗ {level=2 dang=D4}
Đổi a=4, b=9 nhưng không làm mất giá trị.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 4,
            b = 9;
        int temp = a;
        a = b;
        b = temp;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
9 4
```

**Nhận dạng.** Giữ số cũ trước khi ghi đè.

**Giải.**

1. `temp` giữ 4. Khi lấy `b` gán cho `a`, cả hai đang cùng bằng 9.
2. Lấy 4 từ `temp` đưa vào `b`.

**Kiểm tra.** Hai số cũ vẫn đủ và thứ tự đã đảo.

**Đáp số.** `a = 9`, `b = 4`.
:::

:::

:::example Ví dụ 5 — Trừu tượng vừa đủ {level=2 dang=D5}
Tính trung bình điểm 8,6; danh sách còn tên và màu áo.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print((8 + 6) / 2.0);
    }
}
```

:::solution
```text
7.0
```

**Nhận dạng.** Xác định dữ liệu mà phép tính thực sự dùng.

**Giải.**

1. Chỉ cần hai điểm 8 và 6. Cộng được 14.
2. Chia 14 cho số điểm là 2.

**Kiểm tra.** Thay màu áo không thay đổi phép cộng.

**Đáp số.** Điểm trung bình là 7.
:::

:::

:::example Ví dụ 6 — Hai cách làm cùng hợp đồng {level=3 dang=D6}
Tổng 1..5 bằng cộng trực tiếp và công thức.

```java run
public class Main {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 5; i++) sum += i;
        System.out.println(sum);
        System.out.print(5 * 6 / 2);
    }
}
```

:::solution
```text
15
15
```

**Nhận dạng.** Hai cách có thể thực hiện cùng một việc.

**Giải.**

1. Vòng lặp lần lượt cộng 1, 2, 3, 4 và 5.
2. Công thức nhân 5 với 6 rồi chia đôi.

**Kiểm tra.** Ghép 1 với 5, 2 với 4, thêm 3 ở giữa cũng được 15.

**Đáp số.** Cả hai in 15 khi thử với 5.
:::

:::

:::example Ví dụ 7 — Chẩn đoán giao tiếp sai {level=2 dang=D7}
Bước A trả phần trăm 10 nhưng B nhân trực tiếp như tỉ lệ.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(200 * 10);
        System.out.print(200 * (10 / 100.0));
    }
}
```

:::solution
```text
2000
20.0
```

**Nhận dạng.** Hai phần đang hiểu khác nhau về 10%.

**Giải.**

1. Nhân thẳng với 10 sẽ cho 2 000, lớn hơn cả giá gốc.
2. Đổi 10% thành 0,1 bằng cách chia cho `100.0` rồi nhân 200.

**Kiểm tra.** Mười phần bằng nhau của 200 thì mỗi phần là 20.

**Đáp số.** Giảm 20. Cần thống nhất cách biểu diễn phần trăm.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Viết điều cần tìm ở dòng cuối.
2. Lần ngược xem cần những kết quả nhỏ nào.
3. Đặt tên cho từng kết quả và ghi đơn vị.
4. Tự thử từng phần rồi thử lại toàn bộ.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Chia việc {level=1}
“Tính tiền taxi: 2 km đầu 12 nghìn/km, từ km thứ 3 trở đi 10 nghìn/km, trễ giờ cộng 20 nghìn.” Liệt kê các phần nhỏ, mỗi phần nhận gì và trả gì. Tính tay cho 5 km, có trễ giờ.

:::solution
1. Tiền 2 km đầu: nhận số km → min(km, 2) × 12
2. Tiền phần sau: nhận số km → max(km − 2, 0) × 10
3. Phụ phí: nhận có trễ không → 20 hoặc 0
4. Cộng ba kết quả

5 km, trễ: 24 + 30 + 20 = **74**.

```java run
public class Main {

    public static void main(String[] args) {
        int km = 5;
        boolean late = true;
        int first = Math.min(km, 2) * 12;
        int rest = Math.max(km - 2, 0) * 10;
        int extra = late ? 20 : 0;
        System.out.println(
            first + " + " + rest + " + " + extra + " = " + (first + rest + extra)
        );
    }
}
```

```text
24 + 30 + 20 = 74
```
:::
:::

:::exercise Bài 2. Thông tin nào cần? {level=1}
“Lớp SE1901 phòng 305 có 32 bạn, trong đó 14 nữ, học lúc 7 giờ 30. Chia thành nhóm 5 người thì được mấy nhóm đủ và dư mấy bạn?” Dữ liệu nào cần, dữ liệu nào bỏ?

:::solution
Chỉ cần **32** và **5**. Mã lớp, phòng, số nữ, giờ học đều bỏ. 32 / 5 = 6 nhóm đủ, dư 32 % 5 = 2 bạn.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Chia đều số dòng có bảo đảm chia đúng việc không?

:::answer Không
Một phép tính có thể bị cắt làm đôi dù hai phần dài bằng nhau.
:::

:::
:::quiz Câu 2
Bước sau có cần hiểu đúng kết quả bước trước không?

:::answer Có
Nếu một bên tính đồng còn bên kia hiểu là nghìn đồng, hóa đơn sẽ sai.
:::

:::
:::quiz Câu 3
250 cm bằng bao nhiêu mét?

:::answer 2,5 m
Lấy 250 chia cho 100.
:::

:::
:::quiz Câu 4
Có thể bỏ đơn vị khi chọn dữ liệu không?

:::answer Không nếu đơn vị ảnh hưởng kết quả
Cùng một con số nhưng mét và xentimét là hai độ dài khác nhau.
:::

:::
:::quiz Câu 5
Vì sao cần biến tạm khi đổi chỗ hai số theo cách trên?

:::answer Giữ giá trị a cũ
Nếu ghi đè trước thì bạn không còn số cũ để đưa sang ô kia.
:::

:::
:::quiz Câu 6
Giảm 15% của 80 thì số tiền được giảm là bao nhiêu?

:::answer 12
Nhân 80 với 15 rồi chia cho 100.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Quy tắc | Điều kiện |
|---|---|
| A; B | Hậu điều kiện A đáp ứng tiền điều kiện B |
| Tỉ lệ | ratio=percent/100 |
| Đổi cm→m | meters=centimeters/100, dùng phép chia thực |
| Đổi chỗ | temp=a; a=b; b=temp |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| decomposition | phân rã |
| abstraction | trừu tượng hóa |
| stepwise refinement | tinh chỉnh từng bước |
| interface | giao diện/hợp đồng dùng |
| implementation | cách cài đặt |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Khi nào có thể nối bước A với bước B?
**Điều kiện.** A nhận đúng dữ liệu ban đầu (P) và làm xong sẽ cho đúng thứ B cần (R). Từ R, B làm xong sẽ cho kết quả mong muốn (Q). Không có thay đổi ngoài dự kiến phá các điều kiện đó.

**Kết luận.** Đi từ P qua A rồi B sẽ được Q nếu cả hai bước đều hoàn thành. Để bảo đảm luôn có kết quả, còn phải chỉ ra cả hai đều dừng.

**Nếu bỏ điều kiện.** A đưa số đo bằng xentimét nhưng B lại hiểu là mét. Khi đó điều kiện ở giữa đã sai.
:::

:::proof Giải thích quy tắc
A tạo ra R. Đó chính là điều kiện để dùng cách tính của B. Vì vậy sau B ta có Q.
:::
:::

:::recall Dùng lại kiến thức
IPO và hợp đồng ở [[v1-2-1]].
:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
- [Javanotes4.1 Black Boxes](https://math.hws.edu/javanotes/c4/s1.html) — Đã mở phần giao diện/cài đặt và abstraction.
