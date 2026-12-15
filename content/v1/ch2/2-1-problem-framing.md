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
:::recall Dùng lại kiến thức
Ôn sự khác nhau giữa chạy được và đúng yêu cầu ở [[v1-1-4]].
:::
:::intuition Bức tranh lớn
Nếu nhờ người khác tính “tiền vé” mà không nói giá mỗi vé, số vé âm có hợp lệ không và kết quả làm tròn thế nào, họ phải đoán. IPO là cách thay những chỗ đoán bằng thông tin rõ ràng.
:::
:::figure v1-2-1-h1
Output phải trả lời đúng yêu cầu, không chỉ là một số vừa tính được.
:::

## 1. Máy nhận gì và cần in gì?

:::definition Máy nhận gì và cần in gì?
Quầy vé nhận số vé và tiền khách đưa. Đó là **đầu vào** (input). Người thu ngân muốn biết số tiền trả lại. Đó là **đầu ra** (output). Giá 35 nghìn được đề giữ cố định nên có thể viết sẵn trong chương trình.

Hãy ghi rõ mình tính bằng đồng hay nghìn đồng. Nếu một bạn nhập 100 và một bạn nhập 100000, máy cần biết hai bạn đang dùng đơn vị nào.
:::
:::figure v1-2-1-h2
Phân biệt biên 0 với số âm trước khi đặt test.
:::

## 2. Máy cần làm những việc gì?

:::definition Máy cần làm những việc gì?
Nhân số vé với giá, sau đó lấy tiền nhận trừ tiền vé. Đó là phần **xử lý** (processing). Viết ba phần đầu vào, xử lý và đầu ra cạnh nhau, ta có IPO (Input, Processing, Output).

Quầy chỉ bán số vé nguyên, không âm. Giới hạn như thế gọi là **ràng buộc** (constraint). Một bản mô tả đủ rõ để hai người cùng biết phải kiểm tra gì gọi là đặc tả (specification).
:::

## 3. Điều gì cần đúng trước và sau khi tính?

:::definition Điều gì cần đúng trước và sau khi tính?
Đoạn tính tiền thừa giả sử khách đã đưa đủ tiền. Yêu cầu trước khi bắt đầu gọi là **tiền điều kiện** (precondition). Nếu muốn nhận cả trường hợp thiếu tiền, hãy kiểm tra và báo thiếu trước.

Sau khi tính xong, tiền thừa phải không âm và cộng lại với tiền vé phải đúng bằng số khách đưa. Điều phải đúng sau khi làm xong gọi là **hậu điều kiện** (postcondition).
:::

## 4. Tự đặt một lần thử

:::definition Tự đặt một lần thử
Ghi dữ liệu, kết quả bạn tính bằng tay và lý do chọn dữ liệu ấy. Đó là một ca kiểm thử (test case). Sau khi chạy mới ghi kết quả thực tế (actual) cạnh kết quả mong đợi (expected).

Thử lần lượt khách đưa dư, đưa vừa đủ và đưa thiếu. Trường hợp vừa đủ nằm ngay ở ranh giới giữa đủ và thiếu nên gọi là **ca biên** (boundary case).
:::

## Quy tắc và vì sao đúng

:::theorem Khi nào có thể đối chiếu hai kết quả?
**Điều kiện.** Hai bên dùng cùng đơn vị, cùng phạm vi dữ liệu, cùng cách tính và cách in. Các số phải nằm trong khả năng lưu của kiểu dữ liệu.

**Kết luận.** Với dữ liệu hợp lệ, kiểm xem kết quả có đúng yêu cầu sau khi tính hay không. Với dữ liệu sai, kiểm cách báo lỗi mà đề yêu cầu.

**Nếu bỏ điều kiện.** Lấy 3 nhân thẳng với 40 rồi ghi mét vuông là sai vì 40 đang tính bằng xentimét.
:::
:::proof Giải thích quy tắc
Phép nhân chỉ thấy hai con số. Bạn phải đưa chúng về cùng đơn vị trước khi nhờ máy nhân.
:::
:::figure v1-2-1-h3
Tiền điều kiện phải đúng trước bước tính, không kiểm sau khi đã chia.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Gạch dưới các số đã cho và khoanh điều đề hỏi.
2. Ghi đầu vào và đầu ra kèm đơn vị.
3. Viết các bước tính bằng lời.
4. Đánh dấu chỗ cần kiểm tra trước khi tính.
5. Tính tay một ca thường, một ca sát giới hạn và một ca sai.
:::
:::figure v1-2-1-h4
Tự tính một bên, để máy tính bên còn lại rồi so sánh.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Diện tích có đơn vị {level=2 dang=D1}
Dài 3 m, rộng 40 cm. Viết IPO và kết quả.

```java
double width = 40 / 100.0;

System.out.printf(Locale.ROOT, "%.1f", 3 * width);
```

:::solution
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

```java
System.out.println(35 * 0);

System.out.print(35 * 4);
```

:::solution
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

```java
int t = 137;
System.out.print(t / 60 + " " + t % 60);
```

:::solution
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

```java
System.out.printf(Locale.ROOT, "%.2f", (6 + 7 + 9) / 3.0);
```

:::solution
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

```java
int score = -1;

System.out.print(score < 0 || score > 10 ? "INVALID" : "VALID");
```

:::solution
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

```java
System.out.printf(Locale.ROOT, "%.1f", 125 * (1 - .12));
```

:::solution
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

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-2-2]].
:::

## Bảng quy tắc và công thức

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

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
