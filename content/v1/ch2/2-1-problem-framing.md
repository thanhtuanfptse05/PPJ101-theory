---
id: v1-2-1
section: "2.1"
vol: 1
chapter: 2
title: Problem Framing
titleVi: Đặc tả bài toán bằng IPO
sessions: [5]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-1-4]
next: [v1-2-2]
---

# 2.1 Đặc tả bài toán bằng IPO (Problem Framing)

## Thử ngay · Rạp phim phải trả lại bao nhiêu tiền?

Bạn mua hai vé giá 35 nghìn mỗi vé, đưa 100 nghìn. Máy thu ngân cần in tiền trả lại. Hãy tính nhẩm trước khi nhìn vào code.

```java
public class Main {

    public static void main(String[] args) {
        int tickets = 2;
        int paid = 100;
        int change = paid - tickets * 35;
        System.out.println(change);
    }
}
```

```text
30
```

- `tickets` là số vé. `paid` là tiền bạn đưa, tính theo nghìn đồng.
- Máy nhân số vé với 35 trước. Hai vé hết 70 nghìn.
- `change` giữ phần tiền còn lại sau khi lấy 100 trừ 70. Lệnh cuối in phần đó.

**Thử sửa.** Đổi `int paid = 100;` thành `int paid = 70;`. Bạn đoán màn hình sẽ in gì?

```text
0
```

Bạn trả vừa đủ. Nếu đưa ít hơn tiền vé thì sao? Phép trừ vẫn thực hiện được nhưng cửa hàng phải quyết định sẽ báo thiếu tiền thế nào. Đó là điều cần hỏi khi đọc đề.

:::summary Tóm tắt 1 phút
Trước khi viết code, nói rõ máy được cho gì, phải tính gì và cần in gì. Ba câu trả lời tạo thành bảng IPO. Đừng quên đơn vị, dữ liệu được phép và cách báo khi nhập sai.
:::

:::goals Học xong làm được
- Viết lại đề dài thành ba phần dễ kiểm tra.
- Phân biệt dữ liệu phải nhập với con số được đề cho cố định.
- Tự tạo ví dụ để kiểm cả lúc vừa đủ và lúc nhập sai.
:::

:::intuition Bức tranh lớn
Nếu nhờ người khác tính “tiền vé” mà không nói giá mỗi vé, số vé âm có hợp lệ không và kết quả làm tròn thế nào, họ phải đoán. IPO là cách thay những chỗ đoán bằng thông tin rõ ràng.
:::

## 1. Đọc đề bằng ba câu hỏi

Trước khi viết code, trả lời ba câu, gọi tắt là **IPO**:

- **Input**: cho tôi cái gì?
- **Process**: tôi phải làm gì với nó?
- **Output**: phải đưa ra cái gì, dạng nào?

Đề: “Rạp bán vé 35 nghìn. Khách mua vài vé và đưa tiền. In tiền thừa.”

| | Trả lời |
|---|---|
| Input | số vé (số nguyên), tiền khách đưa (nghìn đồng) |
| Process | tiền vé = số vé × 35; tiền thừa = tiền đưa − tiền vé |
| Output | một số: tiền thừa, tính bằng nghìn đồng |

Có bảng này thì code gần như chép lại:

```java run in="2 100"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        // Input
        Scanner sc = new Scanner(System.in);
        int tickets = sc.nextInt();
        int paid = sc.nextInt();
        // Process
        int cost = tickets * 35;
        int change = paid - cost;
        // Output
        System.out.println("Tien thua: " + change);
    }
}
```

```text
Tien thua: 30
```

:::remember Mẹo tìm input và output
Tìm **động từ** trong đề: “cho”, “nhập”, “biết” báo hiệu input. “Tính”, “in”, “cho biết” báo hiệu output. Con số nằm sẵn trong đề và không đổi (giá 35) là **hằng số**, không phải input.
:::

:::figure v1-2-1-h1
Output phải trả lời đúng yêu cầu, không chỉ là một số vừa tính được.
:::

## 2. Đơn vị: chỗ sai âm thầm

Khách nhập `100` nghĩa là 100 nghìn hay 100 đồng? Ghi đơn vị vào **mọi** dòng của bảng IPO, và đưa đơn vị vào tên biến: `paidThousand`, `minutes`, `lengthCm`.

Đề cho độ dài bằng cm mà hỏi diện tích bằng m² thì có thêm một bước đổi:

```java run
public class Main {

    public static void main(String[] args) {
        double lengthCm = 250;
        double widthCm = 120;
        double areaM2 = (lengthCm / 100) * (widthCm / 100);
        System.out.println(areaM2 + " m2");
    }
}
```

```text
3.0 m2
```

1 m² bằng 10 000 cm² chứ không phải 100. Đổi từng cạnh trước rồi nhân thì khó nhầm hơn.

## 3. Điều kiện trước và điều phải đúng sau

Chương trình tính tiền thừa ở trên ngầm cho rằng khách đưa **đủ** tiền. Nếu không:

```java run in="3 100"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int tickets = sc.nextInt();
        int paid = sc.nextInt();
        System.out.println("Tien thua: " + (paid - tickets * 35));
    }
}
```

```text
Tien thua: -5
```

“Tiền thừa: −5” là câu vô nghĩa. Điều phải đúng **trước** khi tính gọi là **tiền điều kiện** (precondition). Ở đây: số vé ≥ 0 và tiền đưa ≥ tiền vé. Điều phải đúng **sau** khi tính gọi là **hậu điều kiện** (postcondition): tiền thừa ≥ 0, và tiền thừa + tiền vé = tiền đưa.

Khi tiền điều kiện có thể sai, phải kiểm **trước** khi tính:

```java run in="3 100"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int tickets = sc.nextInt();
        int paid = sc.nextInt();
        int cost = tickets * 35;
        if (tickets < 0) {
            System.out.println("So ve khong hop le");
        } else if (paid < cost) {
            System.out.println("Con thieu " + (cost - paid));
        } else {
            System.out.println("Tien thua: " + (paid - cost));
        }
    }
}
```

```text
Con thieu 5
```

:::figure v1-2-1-h3
Tiền điều kiện phải đúng trước bước tính, không kiểm sau khi đã chia.
:::

## 4. Đặt ca thử trước khi viết code

Tự nghĩ dữ liệu, **tự tính** kết quả, ghi ra giấy:

| Số vé | Tiền đưa | Mong đợi | Vì sao chọn |
|---|---|---|---|
| 2 | 100 | thừa 30 | trường hợp thường |
| 2 | 70 | thừa 0 | **vừa đủ**: mốc giữa đủ và thiếu |
| 2 | 69 | thiếu 1 | ngay dưới mốc |
| 0 | 50 | thừa 50 | không mua gì |
| −1 | 50 | báo sai | dữ liệu vô lý |

Dòng 2, 3 là **ca biên** (boundary case). Nếu lỡ viết `paid <= cost` thì chỉ dòng 2 phát hiện ra.

:::figure v1-2-1-h2
Phân biệt biên 0 với số âm trước khi đặt test.
:::

:::figure v1-2-1-h4
Tự tính một bên, để máy tính bên còn lại rồi so sánh.
:::

## 5. Đề thiếu thông tin thì sao?

“Tính trung bình các điểm” chưa nói: bao nhiêu điểm? làm tròn mấy chữ số? không có điểm nào thì sao? Đừng đoán thầm. Có hai cách:

1. Hỏi người ra đề.
2. Không hỏi được thì **chọn một cách hợp lý và ghi rõ**: “Giả định: kết quả giữ 2 chữ số lẻ, không có điểm thì in `Khong co du lieu`.”

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Ghi công thức vào ô đầu vào. **Đúng:** Đầu vào là dữ liệu đã có. Công thức nằm ở phần xử lý.
- **Sai:** Bỏ đơn vị và cách làm tròn. **Đúng:** Ghi đơn vị cho từng số và số chữ số cần in sau dấu chấm.
- **Sai:** Chép kết quả vừa chạy làm đáp án chuẩn. **Đúng:** Tính đáp án từ đề trước rồi mới chạy.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Đặc tả / thuật toán | Cần đạt gì / làm theo bước nào. |
| Precondition / validation | Giả thiết của thao tác / mã kiểm và xử lý vi phạm. |
| Biên / sai miền | Điểm tận cùng vẫn hợp lệ / nằm ngoài miền. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Diện tích có đơn vị {level=2 dang=D1}
Dài 3 m, rộng 40 cm. Viết IPO và kết quả.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        double width = 40 / 100.0;
        System.out.printf(Locale.ROOT, "%.1f", 3 * width);
    }
}
```

:::solution
```text
1.2
```

**Nhận dạng.** Hai cạnh đang đo bằng hai đơn vị khác nhau.

**Giải.**

1. Đổi 40 cm thành 0,4 m. Trong Java, `100.0` giữ được phần lẻ khi chia.
2. Nhân 3 m với 0,4 m để được diện tích. `%.1f` in một chữ số thập phân.

**Kiểm tra.** Chiều rộng dưới một mét nên diện tích phải nhỏ hơn 3 m².

**Đáp số.** 1,2 m².
:::

:::

:::example Ví dụ 2 — Tiền vé và biên 0 {level=2 dang=D2}
Giá 35 nghìn/vé, nhập n nguyên 0..100. Kiểm n=0 và 4.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(35 * 0);
        System.out.print(35 * 4);
    }
}
```

:::solution
```text
0
140
```

**Nhận dạng.** Số vé bằng 0 vẫn nằm trong khoảng đề cho.

**Giải.**

1. Thay số vé bằng 0. Không mua vé thì không mất tiền.
2. Thay bằng 4. Mỗi vé 35 nghìn nên bốn vé hết 140 nghìn.

**Kiểm tra.** Chia 140 cho 4 được đúng giá mỗi vé.

**Đáp số.** Lần lượt in `0` và `140`, đơn vị nghìn đồng.
:::

:::

:::example Ví dụ 3 — Đổi phút thành giờ và phút {level=2 dang=D3}
Nhập tổng phút nguyên không âm; kiểm 137.

```java run
public class Main {
    public static void main(String[] args) {
        int t = 137;
        System.out.print(t / 60 + " " + t % 60);
    }
}
```

:::solution
```text
2 17
```

**Nhận dạng.** Một giờ chứa 60 phút.

**Giải.**

1. `137 / 60` đếm được hai giờ trọn vẹn.
2. `137 % 60` lấy số phút còn thừa sau khi trừ 120.

**Kiểm tra.** Hai giờ và 17 phút ghép lại thành 137 phút.

**Đáp số.** 2 giờ 17 phút.
:::

:::

:::example Ví dụ 4 — Trung bình phải giữ phần lẻ {level=2 dang=D4}
Ba điểm là 6, 7 và 9. Hãy in trung bình với hai chữ số thập phân.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        System.out.printf(Locale.ROOT, "%.2f", (6 + 7 + 9) / 3.0);
    }
}
```

:::solution
```text
7.33
```

**Nhận dạng.** Điểm trung bình có thể có phần lẻ.

**Giải.**

1. Cộng 6, 7 và 9 được 22. Chia cho `3.0` để tránh bị mất phần lẻ.
2. `%.2f` in hai chữ số sau dấu chấm. Chữ số tiếp sau là 3 nên giữ nguyên.

**Kiểm tra.** Kết quả phải nằm giữa điểm nhỏ nhất và lớn nhất.

**Đáp số.** Màn hình in `7.33`.
:::

:::

:::example Ví dụ 5 — Báo input không hợp lệ {level=2 dang=D5}
Điểm chỉ từ 0 đến 10. Với -1, đặc tả in INVALID.

```java run
public class Main {

    public static void main(String[] args) {
        int score = -1;
        System.out.print(score < 0 || score > 10 ? "INVALID" : "VALID");
    }
}
```

:::solution
```text
INVALID
```

**Nhận dạng.** Kiểm tra cả hai đầu của khoảng cho phép.

**Giải.**

1. Điểm −1 thấp hơn 0. Chỉ cần một trong hai điều kiện sai miền đúng là phải báo lỗi.
2. Dấu hỏi chọn chữ đứng ngay sau nó khi điều kiện đúng.

**Kiểm tra.** Nếu chỉ kiểm tra điểm lớn hơn 10, trường hợp này sẽ bị bỏ sót.

**Đáp số.** INVALID.
:::

:::

:::example Ví dụ 6 — Đặc tả làm tròn {level=2 dang=D6}
Một món 125 nghìn giảm 12%, hiển thị 1 chữ số.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        System.out.printf(Locale.ROOT, "%.1f", 125 * (1 - .12));
    }
}
```

:::solution
```text
110.0
```

**Nhận dạng.** Phân biệt số tiền giảm với số còn phải trả.

**Giải.**

1. Giảm 12% nghĩa là trả 88% giá ban đầu.
2. Lấy 125 nhân 0,88 rồi hiển thị một chữ số thập phân.

**Kiểm tra.** Tiền giảm là 15. Cộng ngược với 110 sẽ được 125.

**Đáp số.** `110.0` nghìn đồng.
:::

:::

:::example Ví dụ 7 — Thiếu dữ kiện cần ghi rõ {level=2 dang=D7}
Đề chỉ nói “tính học phí sau ưu đãi” nhưng thiếu mức ưu đãi.

:::solution
**Nhận dạng.** Có nhiều cách hiểu về ưu đãi.

**Giải.**

1. Xác định giá gốc và yêu cầu cho biết giảm một số tiền hay một tỷ lệ.
2. Hỏi thêm điều kiện được giảm và cách làm tròn trước khi tính.

**Kiểm tra.** Hai người dùng hai mức giảm khác nhau sẽ ra hai đáp án khác nhau dù làm đúng phép tính.

**Đáp số.** Cần bổ sung quy tắc ưu đãi mới có đáp án duy nhất.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Gạch dưới các số đã cho và khoanh điều đề hỏi.
2. Ghi đầu vào và đầu ra kèm đơn vị.
3. Viết các bước tính bằng lời.
4. Đánh dấu chỗ cần kiểm tra trước khi tính.
5. Tính tay một ca thường, một ca sát giới hạn và một ca sai.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Lập bảng IPO {level=1}
“Một người đi xe máy, xăng tốn 2 lít cho 100 km, giá 23 nghìn một lít. Cho quãng đường, tính tiền xăng.” Ghi IPO kèm đơn vị, tính tay cho 150 km.

:::solution
- **Input**: quãng đường (km), số thực, ≥ 0. Hằng số: 2 lít/100 km, 23 nghìn/lít.
- **Process**: lít = km × 2 / 100; tiền = lít × 23.
- **Output**: tiền (nghìn đồng).
- Tính tay: 150 km → 3 lít → 69.

```java run
public class Main {
    public static void main(String[] args) {
        double km = 150;
        double liters = km * 2 / 100;
        double cost = liters * 23;
        System.out.println(cost);
    }
}
```

```text
69.0
```
:::
:::

:::exercise Bài 2. Giờ thi kết thúc {level=2}
Cho giờ bắt đầu (giờ, phút) và thời lượng tính bằng phút. In giờ kết thúc trong cùng ngày. Lập IPO và ba ca thử, rồi viết code. Ví dụ 9 giờ 50, thi 85 phút → 11:15.

:::hint
Đổi hết ra phút: 9 × 60 + 50 = 590. Cộng 85 được 675. Đổi ngược lại bằng `/ 60` và `% 60`.
:::

:::solution
Ca thử: 9:50 + 85 → 11:15; 7:00 + 60 → 8:00 (tròn giờ); 7:30 + 0 → 7:30.

```java run
public class Main {

    public static void main(String[] args) {
        int hour = 9,
            minute = 50,
            duration = 85;
        int total = hour * 60 + minute + duration;
        System.out.printf("%d:%02d%n", total / 60, total % 60);
    }
}
```

```text
11:15
```

`%02d` in số có ít nhất hai chữ số, nên 5 phút hiện thành `05`.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Giá vé cố định có phải nhập mỗi lần không?

:::answer Không
Đề đã cho giá, bạn có thể dùng lại con số đó.
:::

:::
:::quiz Câu 2
Số vé bằng 0 có luôn là sai không?

:::answer Không
Nếu đề cho phép số vé không âm thì 0 vẫn hợp lệ.
:::

:::
:::quiz Câu 3
125 phút là bao nhiêu giờ và bao nhiêu phút?

:::answer 2 giờ 5 phút
Hai lần 60 phút còn dư 5 phút.
:::

:::
:::quiz Câu 4
Chia trước khi kiểm tra mẫu số có rủi ro gì?

:::answer Có thể lỗi hoặc kết quả không có nghĩa
Chia số nguyên cho 0 sẽ khiến chương trình báo lỗi.
:::

:::
:::quiz Câu 5
Một lần thử chỉ ghi dữ liệu nhập đã đủ chưa?

:::answer Chưa
Cần ghi cả kết quả mong đợi và lý do chọn dữ liệu.
:::

:::
:::quiz Câu 6
Muốn lấy trung bình của 2 và 3, nên chia theo cách nào?

:::answer Chia thực, kết quả 2,5
Tổng là 5. Chia cho `2.0` để giữ phần lẻ.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Bài toán | Quy tắc và điều kiện |
|---|---|
| Diện tích | dài×rộng cùng đơn vị, kích thước không âm theo đề |
| Trung bình | tổng/số lượng, số lượng>0, chọn phép chia thực |
| Chia thời gian | giờ=t div 60; phút=t mod 60, t≥0 |
| Test | input + expected + actual + lý do chọn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| input | đầu vào |
| output | đầu ra |
| constraint | ràng buộc |
| specification | đặc tả |
| precondition | tiền điều kiện |
| postcondition | hậu điều kiện |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Khi nào có thể đối chiếu hai kết quả?
**Điều kiện.** Hai bên dùng cùng đơn vị, cùng phạm vi dữ liệu, cùng cách tính và cách in. Các số phải nằm trong khả năng lưu của kiểu dữ liệu.

**Kết luận.** Với dữ liệu hợp lệ, kiểm xem kết quả có đúng yêu cầu sau khi tính hay không. Với dữ liệu sai, kiểm cách báo lỗi mà đề yêu cầu.

**Nếu bỏ điều kiện.** Lấy 3 nhân thẳng với 40 rồi ghi mét vuông là sai vì 40 đang tính bằng xentimét.
:::

:::proof Giải thích quy tắc
Phép nhân chỉ thấy hai con số. Bạn phải đưa chúng về cùng đơn vị trước khi nhờ máy nhân.
:::
:::

:::recall Dùng lại kiến thức
Ôn sự khác nhau giữa chạy được và đúng yêu cầu ở [[v1-1-4]].
:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
