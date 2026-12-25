---
id: v1-2-5
section: "2.5"
vol: 1
chapter: 2
title: Constructive Participation One
titleVi: CP1: từ đặc tả đến kiểm tra chéo
sessions: [9]
clo: [CLO5]
exams: [PT1, PE, CP1]
tag: core
prereq: [v1-2-4]
next: [v1-3-1]
---

# 2.5 CP1: từ đặc tả đến kiểm tra chéo (Constructive Participation One)

:::note Phạm vi và lưu ý
CP1 ở S9 theo bảng đánh giá; làm cặp đôi, kiểm tra chéo và giảng viên điều tiết. Syllabus không kèm CQ1.1–CQ1.5 hoặc tiêu chí chấm điểm chính thức. Các tình huống dưới đây được viết mới để luyện quy trình, không phải đáp án đề giảng viên.
:::

## Thử ngay · Kiểm tra giúp bạn một dòng tính phí giao

Đơn từ 100 nghìn trở lên được miễn phí giao. Bạn cùng nhóm viết đoạn dưới đây. Nếu đơn đúng 100 nghìn, code của bạn ấy có làm đúng lời hứa không?

```java
public class Main {

    public static void main(String[] args) {
        int order = 100;
        int fee = 15;
        if (order > 100) {
            fee = 0;
        }
        System.out.println(fee);
    }
}
```

```text
15
```

1. Đọc đề trước. “Từ 100” bao gồm cả 100 nên bạn mong được miễn phí.
2. Máy bắt đầu với phí 15 nghìn. Nó hỏi 100 có **lớn hơn** 100 không. Câu trả lời là không.
3. Máy bỏ qua lệnh đặt phí về 0 nên vẫn in 15. Bây giờ bạn có thể chỉ ra chính xác chỗ sai.

**Thử sửa.** Đổi `order > 100` thành `order >= 100`. Bạn đoán màn hình sẽ in gì?

```text
0
```

Dấu bằng cho phép đơn đúng 100 nghìn đi vào nhánh miễn phí. Khi góp ý, bạn có thể đưa cả đề, con số gây lỗi và một dòng cần sửa. Hãy thử lại với đơn thấp hơn và cao hơn mốc này.

:::summary Tóm tắt 1 phút
Ở CP1, bạn luyện cách giải thích bài của mình và kiểm tra bài của bạn khác. Một nhận xét có ích chỉ ra trường hợp cụ thể, điều lẽ ra phải xảy ra và điều thực sự xảy ra. Sau khi sửa, hãy chạy lại đúng trường hợp đó.
:::

:::goals Học xong làm được
- Chuẩn bị bài để bạn cùng cặp có thể làm lại.
- Chỉ ra một lỗi bằng số liệu cụ thể.
- Lưu lại điều đã sửa và phần mình đã làm.
:::

:::intuition Bức tranh lớn
Người khác không thể kiểm một thuật toán chỉ qua lời “mình nghĩ là đúng”. Họ cần đề, input cụ thể, các trạng thái và expected. Checklist giúp biến cuộc trao đổi thành câu hỏi kiểm được: nhánh biên có đi đến đây không, đơn vị có khớp không?
:::

## 1. CP1 là buổi gì

Buổi 9, bạn làm theo cặp trong khoảng 30–45 phút: phân tích một bài toán bằng công cụ của chương 2, rồi đổi bài với cặp khác để kiểm chéo. Trọng tâm là **cách nghĩ**, chưa phải code đẹp.

Hồ sơ của một cặp gồm sáu phần:

1. Yêu cầu, viết lại bằng lời của mình.
2. Bảng IPO kèm đơn vị và ràng buộc.
3. Danh sách các việc nhỏ.
4. Mã giả hoặc lưu đồ.
5. Bảng vết cho **một** bộ dữ liệu.
6. Ít nhất ba ca thử có kết quả tính tay.

:::figure v1-2-5-h1
Nếu test kiểm bài khác với IPO thì hồ sơ không thể chứng minh yêu cầu ban đầu.
:::

## 2. Một hồ sơ mẫu

**Đề luyện:** “Quán net tính 8 nghìn/giờ. Chơi từ 5 giờ trở lên giảm 10 nghìn. Cho số giờ (nguyên), in số tiền.”

**IPO**

| | |
|---|---|
| Input | `hours`: số nguyên, giờ, ≥ 0 |
| Process | tiền = hours × 8; nếu hours ≥ 5 thì trừ 10 |
| Output | tiền, nghìn đồng; `hours` âm thì in `Sai` |

**Mã giả**

```text
ĐỌC hours
NẾU hours < 0
    IN "Sai"
NGƯỢC LẠI
    money ← hours * 8
    NẾU hours >= 5
        money ← money - 10
    IN money
```

**Ca thử, tính tay trước**

| hours | Mong đợi | Vì sao chọn |
|---|---|---|
| 2 | 16 | thường, chưa giảm |
| 4 | 32 | ngay dưới mốc |
| 5 | 30 | **đúng mốc** |
| 0 | 0 | không chơi |
| −1 | Sai | dữ liệu vô lý |

**Bảng vết với hours = 5**

| Bước | hours | money | Điều kiện |
|---|---|---|---|
| đọc | 5 | | |
| `hours < 0` | 5 | | sai |
| `money ← hours * 8` | 5 | 40 | |
| `hours >= 5` | 5 | 40 | đúng |
| `money ← money - 10` | 5 | 30 | |

Kiểm bằng Java:

```java run
public class Main {

    public static void main(String[] args) {
        int[] tests = { 2, 4, 5, 0, -1 };
        for (int hours : tests) {
            if (hours < 0) {
                System.out.println(hours + " gio: Sai");
            } else {
                int money = hours * 8;
                if (hours >= 5) {
                    money = money - 10;
                }
                System.out.println(hours + " gio: " + money);
            }
        }
    }
}
```

```text
2 gio: 16
4 gio: 32
5 gio: 30
0 gio: 0
-1 gio: Sai
```

Chơi 5 giờ (30) lại **rẻ hơn** chơi 4 giờ (32). Code không sai, đề là như vậy. Phát hiện điều lạ trong yêu cầu và ghi lại để hỏi chính là thứ CP1 muốn thấy.

:::figure v1-2-5-h3
Tiêu chí, ca kiểm và kết luận nối được với nhau.
:::

## 3. Hai người chia việc thế nào

- **Người giải thích** đọc mã giả từng dòng, nói vì sao có dòng đó.
- **Người kiểm** đóng vai máy, cầm bút lập bảng vết, cố tìm dữ liệu làm nó sai.
- Sau 10 phút **đổi vai**. Cả hai đều phải giải thích được toàn bộ.

:::figure v1-2-5-h2
Đổi vai giúp mỗi thành viên hiểu toàn bộ quy trình.
:::

## 4. Góp ý bài của cặp khác

| Đừng viết | Hãy viết |
|---|---|
| “Sai điều kiện” | “hours = 5: mong 30, mã giả cho 40, vì viết `> 5` thay vì `>= 5`” |
| “Thiếu test” | “Chưa có ca đúng mốc 5” |
| “IPO chưa rõ” | “Chưa ghi hours là giờ hay phút” |

Một góp ý tốt có đủ: **dữ liệu nào, mong gì, nhận gì, nghi chỗ nào**.

Khi **nhận** góp ý: chạy lại đúng dữ liệu đó trước. Đúng là lỗi thì sửa, rồi chạy lại **tất cả** ca cũ (kiểm thử hồi quy). Không đồng ý thì trả lời bằng câu trong đề, không bằng “mình nghĩ thế”.

## 5. Kết luận vừa đủ

Năm ca đều đúng thì viết: “Đã thử 5 ca gồm cả mốc 5 và dữ liệu âm, đều khớp với tính tay.” Đừng viết “chương trình đúng hoàn toàn”: bạn mới thử năm giá trị.

:::figure v1-2-5-h4
Giữ bằng chứng trước/sau thay vì chỉ nộp file cuối.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Chỉ ghi những gì đã nhập. **Đúng:** Ghi riêng đáp án tự tính và kết quả thực tế.
- **Sai:** Chỉ nhận xét chung là bài tốt hay chưa tốt. **Đúng:** Gắn vị trí, dữ kiện và hướng sửa.
- **Sai:** Điểm bạn khác cho là điểm cuối. **Đúng:** Giảng viên kiểm tra và quyết định điểm.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Tự kiểm / kiểm tra chéo | Nhóm gốc kiểm / nhóm khác đặt câu hỏi. |
| Hồi quy / ca mới | Giữ ca cũ để tránh tái lỗi / thêm ca lộ lỗi khác. |
| Đóng góp / sở hữu file | Công việc và khả năng giải thích / chỉ người giữ file. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — IPO cho tiền vé {level=2 dang=D1}
Giá 20 nghìn, n nguyên 0..50. Hoàn thiện một hàng test n=3.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print(20 * 3);
    }
}
```

:::solution
```text
60
```

**Nhận dạng.** Thử một số nằm giữa hai giới hạn.

**Giải.**

1. Số lượng 3 nằm trong khoảng 0 đến 50.
2. Mỗi vé 20 nghìn. Nhân 3 với 20 để biết tổng.

**Kiểm tra.** Chia số tiền cho 3 để lấy lại giá vé.

**Đáp số.** Ghi 3 vé, mong đợi 60 nghìn, trường hợp thông thường.
:::

:::

:::example Ví dụ 2 — Test biên bằng 0 {level=2 dang=D2}
Bạn cùng nhóm thêm n=0 cho cùng bài.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print(20 * 0);
    }
}
```

:::solution
```text
0
```

**Nhận dạng.** Thử đúng đầu dưới của khoảng.

**Giải.**

1. Đề cho phép mua 0 vé nên không được tự ý báo sai.
2. 0 nhân với 20 vẫn bằng 0.

**Kiểm tra.** Nếu chương trình bắt buộc lớn hơn 0, lần thử này sẽ phát hiện lỗi.

**Đáp số.** 0 vé, tiền bằng 0.
:::

:::

:::example Ví dụ 3 — Test ngoài miền {level=2 dang=D3}
Nhập `n = -2` cần báo INVALID.

```java run
public class Main {

    public static void main(String[] args) {
        int n = -2;
        System.out.print(n < 0 || n > 50 ? "INVALID" : Integer.toString(20 * n));
    }
}
```

:::solution
```text
INVALID
```

**Nhận dạng.** Số âm nằm ngoài phạm vi bán vé.

**Giải.**

1. −2 nhỏ hơn 0 nên điều kiện phát hiện lỗi đã đúng.
2. Máy chọn thông báo lỗi thay vì tính tiền cho số vé âm.

**Kiểm tra.** So chữ in với đúng thông báo đề yêu cầu.

**Đáp số.** `INVALID`
:::

:::

:::example Ví dụ 4 — Review thiếu bước lưu giá trị {level=2 dang=D4}
Đoạn này có đổi được chỗ của 1 và 7 không?

```java run
public class Main {

    public static void main(String[] args) {
        int a = 1,
            b = 7;
        a = b;
        b = a;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
7 7
```

**Nhận dạng.** Tìm thời điểm làm mất số 1.

**Giải.**

1. Sau khi chép `b` sang `a`, cả hai đều là 7.
2. Lệnh sau chỉ chép lại 7 vào `b`, vì không có chỗ giữ số 1.

**Kiểm tra.** Sau đổi chỗ phải còn đủ cả hai số.

**Đáp số.** Máy in `7 7` trong khi cần `7 1`.
:::

:::

:::example Ví dụ 5 — Sửa và kiểm lại {level=2 dang=D5}
Sửa bài đổi chỗ vừa kiểm tra.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 1,
            b = 7;
        int t = a;
        a = b;
        b = t;
        System.out.println(a + " " + b);
        a = 4;
        b = 4;
        t = a;
        a = b;
        b = t;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
7 1
4 4
```

**Nhận dạng.** Thử cả hai số khác nhau và hai số giống nhau.

**Giải.**

1. Giữ 1 trong `t`, cho `a` nhận 7 và cho `b` nhận 1 từ `t`.
2. Lặp lại với hai số 4. Đổi hai số giống nhau không làm thay đổi kết quả.

**Kiểm tra.** Riêng cặp 4 và 4 không bắt được lỗi cũ, nên cần giữ cả lần thử đầu.

**Đáp số.** Hai dòng `7 1` và `4 4`.
:::

:::

:::example Ví dụ 6 — Review lỗi đơn vị {level=2 dang=D6}
Chiều dài 250 cm, chiều rộng 4 m. Bạn ghi 1 000 m² có đúng không?

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print((250 / 100.0) * 4);
    }
}
```

:::solution
```text
10.0
```

**Nhận dạng.** Kiểm cả lời giải trên giấy của người chấm.

**Giải.**

1. Độ dài 250 cm là 2,5 m.
2. Nhân 2,5 m với 4 m được 10 mét vuông.

**Kiểm tra.** Đáp án 1 000 đã quên bước đổi xentimét sang mét.

**Đáp số.** 10 m².
:::

:::

:::example Ví dụ 7 — Ghi kết luận vừa đủ {level=2 dang=D7}
Nhóm đã kiểm 3 ca thường/biên/sai, có thể ghi “chứng minh đúng mọi input” không?

:::solution
**Nhận dạng.** Giới hạn kết luận theo những gì đã thử.

**Giải.**

1. Ghi riêng từng trường hợp thường, sát giới hạn và sai dữ liệu.
2. Với từng trường hợp, so điều máy in với kết quả đã tính trước.

**Kiểm tra.** Hỏi xem còn đường nào của chương trình chưa chạy qua hay không.

**Đáp số.** Có thể xác nhận ba trường hợp đã thử nếu cả ba đều khớp.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Đọc hướng dẫn của buổi học và chia vai.
2. Chuẩn bị cách giải và các trường hợp cần thử.
3. Đổi bài với cặp khác rồi ghi góp ý cụ thể.
4. Sửa và kiểm lại cả ví dụ cũ lẫn ví dụ mới.
5. Ghi đóng góp và tập giải thích quyết định của nhóm.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Kiểm bài của cặp khác {level=2}
Đề: “Sách mượn quá 7 ngày bị phạt 2 nghìn cho mỗi ngày **quá hạn**.” Cặp bạn nộp mã giả dưới đây. Tìm một dữ liệu làm nó sai và viết góp ý.

```text
ĐỌC ngày
NẾU ngày > 7
    phạt ← ngày * 2
NGƯỢC LẠI
    phạt ← 0
IN phạt
```

:::hint
Mượn 8 ngày thì quá hạn mấy ngày?
:::

:::solution
“ngày = 8: mong phạt 2 (quá 1 ngày), mã giả cho 16. Đang nhân cả 8 ngày thay vì số ngày quá hạn. Đề nghị: `phạt ← (ngày - 7) * 2`.”

```java run
public class Main {

    public static void main(String[] args) {
        int[] tests = { 5, 7, 8, 10 };
        for (int days : tests) {
            int fine = days > 7 ? (days - 7) * 2 : 0;
            System.out.println(days + " ngay: phat " + fine);
        }
    }
}
```

```text
5 ngay: phat 0
7 ngay: phat 0
8 ngay: phat 2
10 ngay: phat 6
```
:::
:::

:::exercise Bài 2. Làm trọn một hồ sơ {level=3}
“Trường tặng sổ cho bạn có điểm từ 8, và tặng thêm bút nếu đồng thời không vắng buổi nào.” Làm đủ sáu phần. Hãy so với gợi ý bên dưới sau khi xong.

:::solution
Input: điểm (0–10), số buổi vắng (≥ 0). Output: `So va but`, `So`, hoặc `Khong co`.

Ca thử quan trọng: (8, 0) → sổ và bút; (8, 1) → sổ; (7.9, 0) → không có; (10, 0) → sổ và bút. Trường hợp (7.9, 0) bắt lỗi của bạn nào tặng bút chỉ vì không vắng.

```java run
public class Main {

    static String gift(double score, int absent) {
        if (score < 8) {
            return "Khong co";
        }
        if (absent == 0) {
            return "So va but";
        }
        return "So";
    }

    public static void main(String[] args) {
        System.out.println(gift(8, 0));
        System.out.println(gift(8, 1));
        System.out.println(gift(7.9, 0));
    }
}
```

```text
So va but
So
Khong co
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Bài luyện ở đây có phải đề CQ1 chính thức không?

:::answer Không
Đề cương không kèm đề đó. Ví dụ ở đây do người biên soạn tự đặt.
:::

:::
:::quiz Câu 2
Nếu không mua vé nào, giá mỗi vé 20 nghìn, tổng là bao nhiêu?

:::answer 0
Đề cho phép số vé bằng 0.
:::

:::
:::quiz Câu 3
Ai quyết định điểm CP cuối cùng?

:::answer Giảng viên
Giảng viên có thể kiểm tra lại góp ý của các nhóm.
:::

:::
:::quiz Câu 4
Sửa xong có nên xóa trường hợp từng gây lỗi không?

:::answer Không
Giữ lại để sau này phát hiện lỗi cũ quay trở lại.
:::

:::
:::quiz Câu 5
Chỉ hiểu tệp do mình viết đã đủ chưa?

:::answer Chưa
Bạn còn cần biết phần mình nhận dữ liệu gì và đưa kết quả cho ai.
:::

:::
:::quiz Câu 6
Có thể lấy chính số mà chương trình bị nghi sai vừa in làm đáp án chuẩn không?

:::answer Không
Hãy tính riêng từ yêu cầu. Nếu chép kết quả của máy, bạn sẽ chép cả lỗi.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Hồ sơ | Cần có |
|---|---|
| IPO | Input, output, miền, đơn vị |
| Thuật toán | Bước rõ, kết thúc, giữ đặc tả |
| Vết | Trạng thái theo thời điểm đã chốt |
| Test | Input/expected/actual/lý do |
| Review | Tiêu chí/kết luận/bằng chứng/người kiểm |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| constructive participation | tham gia xây dựng |
| peer review | đánh giá chéo |
| checklist | danh sách tiêu chí |
| regression test | kiểm thử hồi quy |
| contribution evidence | bằng chứng đóng góp |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Kết luận nào có đủ căn cứ?
**Điều kiện.** Cả nhóm xem cùng phiên bản, đối chiếu cùng yêu cầu và ghi lại dữ liệu hoặc dòng code liên quan.

**Kết luận.** Bạn có thể xác nhận phần đã kiểm và chỉ ra chỗ cần sửa.

**Nếu bỏ điều kiện.** Chỉ thử mua hai vé thì chưa biết chương trình xử lý thế nào khi không mua vé nào.
:::

:::proof Giải thích quy tắc
Hai dữ liệu có thể dẫn đến hai nhánh khác nhau. Đã đi qua một nhánh không nói lên kết quả ở nhánh còn lại.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-2-1]], [[v1-2-2]], [[v1-2-3]], [[v1-2-4]].
:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
