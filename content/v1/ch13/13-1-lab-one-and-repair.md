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
:::recall Nhớ lại một chút
Bạn có thể xem lại cách phân tích ở [[v1-2-1]], viết mã giả ở [[v1-2-3]], lần theo biến ở [[v1-2-4]] và đọc/in dữ liệu ở [[v1-3-2]].
:::
:::intuition Hiểu bằng một tình huống gần gũi
Khi nghe “tính tiền vé”, đừng viết mã ngay. Hỏi mỗi loại vé bao nhiêu tiền, số lượng có được âm không và kết quả cần đơn vị nào. Những câu hỏi ngắn đó quyết định cách bạn chọn biến và kiểm kết quả.
:::
:::figure v1-13-1-h1
Nhìn hai khoản tiền riêng rồi cộng. Mọi số đều phải dùng cùng đơn vị đồng.
:::

## 1. Viết rõ bài đang yêu cầu gì

:::definition Viết rõ bài đang yêu cầu gì
Bài vé nhận số người lớn a và trẻ em c, cả hai không âm. Giá tương ứng là 45000 và 25000 đồng; kết quả là tổng tiền đồng nguyên. Các bước là đọc, kiểm, nhân, cộng và in. Đó là phân tích đầu vào–xử lý–đầu ra (IPO).

Bài thời gian nhận tổng số giây t không âm, rồi in giờ, phút, giây. Phần phút và giây phải nhỏ hơn 60. Với bài thứ hai, bạn cần tách các khoảng đầy đủ chứ không chỉ thay tên biến từ giây sang phút.
:::
:::figure v1-13-1-h2
Mỗi lần chia giữ lại phần dư chưa ghép đủ đơn vị lớn; cuối cùng cộng ngược để kiểm.
:::

## 2. Thử trên giấy trước khi viết Java

:::definition Thử trên giấy trước khi viết Java
Với vé, hãy viết: đọc a, c; nếu số lượng sai thì báo lỗi; nếu đúng thì cộng hai thành tiền. Bảng vết có thể ghi riêng 45000*a, 25000*c rồi tổng. Chưa đọc dữ liệu thì không tự điền giá trị vào biến.

Với thời gian, lấy số giờ trọn vẹn bằng t DIV 3600, phần còn lại bằng t MOD 3600; tiếp tục chia phần dư cho 60 để lấy phút và giây. DIV/MOD là cách viết ý tưởng trong mã giả; trong Java bạn dùng / và %.
:::

## 3. Chọn kiểu từ con số cần giữ

:::definition Chọn kiểu từ con số cần giữ
Số người có thể dùng int trong miền bài, nhưng tiền nên dùng long vì phép nhân có thể lớn. Viết 45000L*a để Java nhân theo long ngay từ đầu. Nếu nhân hai int rồi mới ép long, kết quả có thể đã tràn.

Đặt tên kèm đơn vị như totalVnd hoặc totalSeconds giúp tránh nhầm tiền với phút. Trong bài thời gian, t có thể dùng long; với t không âm và số chia dương, phần dư cũng không âm. Đây là điều kiện giúp phần giây/phút hợp lý.
:::

## 4. Đọc đúng rồi in đúng

:::definition Đọc đúng rồi in đúng
Scanner nhận các token văn bản và phân tích thành số. Chữ x không đọc được thành int là lỗi kiểu dữ liệu; -1 đọc được thành int nhưng có thể sai yêu cầu số lượng. Mẫu luyện báo ERROR cho dữ liệu không hợp lệ, không tự biến lỗi thành số 0.

`%02d` chỉ thêm số 0 ở đầu khi in một phần thời gian, chẳng hạn 1 thành 01. Nó không tính hộ phép đổi đơn vị. Khi đề yêu cầu đúng một dòng kết quả, đừng thêm lời nhắc nhập hoặc lời giải thích vào kết quả chương trình.
:::

## 5. Dùng ca sai để học cách sửa

:::definition Dùng ca sai để học cách sửa
Lưu lại mã đã nộp và những ca chưa đạt. Với một ca, ghi dữ liệu, cần ra gì, thực tế ra gì, rồi mới nêu giả thuyết. Sửa một nguyên nhân nhỏ nhất, chạy lại ca đó và những ca cũ.

Theo syllabus, Lab 1 ở S13 là cá nhân, không AI; S14 là buổi học từ kết quả và sửa bài, không chấm lại. Các bài ở đây do website tự đặt để luyện, không phải đề hoặc bộ test chính thức.
:::

## Quy tắc và vì sao đúng

:::theorem Tách giây rồi kiểm ngược lại
**Khi nào dùng được?** t là số nguyên không âm. Các phép / và % là phép nguyên, với số chia dương 3600 và 60.

**Điều bạn có thể kết luận.** h=t/3600; r=t%3600; m=r/60; s=r%60. Khi đó t=3600h+60m+s, còn m và s đều từ 0 tới 59.

**Thử bỏ một điều kiện xem sao.** Nếu t âm, phần dư Java có thể âm. Nếu dùng chia thực để lấy h hoặc m thì các phần không còn là số khoảng đầy đủ.
:::
:::proof Vì sao cách này đúng?
Trước hết, mỗi giờ lấy đi đúng 3600 giây; r là số giây chưa ghép đủ một giờ nên nhỏ hơn 3600. Trong r, mỗi phút lấy 60 giây, còn s nhỏ hơn 60. Cộng lại số giây của giờ, phút và phần dư phải khôi phục đúng t. Vì vậy bạn có một cách tự kiểm công thức.
:::
:::figure v1-13-1-h3
Số 0 và các mốc 59,60,3599,3600 giúp kiểm điều mà ca bình thường có thể che mất.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Ghi mỗi đầu vào/đầu ra có ý nghĩa và đơn vị gì, giá trị nào không được nhận.
2. Tính trước một ca thường và các mốc biên trên giấy.
3. Viết từng phép tính; chọn long trước phép nhân có thể lớn.
4. Thêm đọc dữ liệu và mẫu in đúng như yêu cầu.
5. Chạy các ca đã chọn; nếu sai, ghi lại rồi sửa theo một giả thuyết cụ thể.
:::
:::figure v1-13-1-h4
Giữ dữ liệu của ca sai, sửa theo nguyên nhân rồi chạy lại cả những ca trước đó.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Hai loại vé trong một hóa đơn {level=1 dang=D1}
Mua 2 vé người lớn và 3 vé trẻ em. Tổng tiền là bao nhiêu?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fare(int adults, int children) {
    if (adults < 0 || children < 0) throw new IllegalArgumentException(
        "negative count"
    );
    return adults * 45000L + children * 25000L;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fare(2, 3));
```

:::solution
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

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fare(int adults, int children) {
    if (adults < 0 || children < 0) throw new IllegalArgumentException(
        "negative count"
    );
    return adults * 45000L + children * 25000L;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fare(0, 0));
```

:::solution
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

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fare(int adults, int children) {
    if (adults < 0 || children < 0) throw new IllegalArgumentException(
        "negative count"
    );
    return adults * 45000L + children * 25000L;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fare(50000, 0));
```

:::solution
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

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fare(int adults, int children) {
    if (adults < 0 || children < 0) throw new IllegalArgumentException(
        "negative count"
    );
    return adults * 45000L + children * 25000L;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(fare(-1, 2));
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
long t = 3674;

long h = t / 3600,
    r = t % 3600,
    m = r / 60,
    s = r % 60;

System.out.printf(Locale.ROOT, "%d:%02d:%02d", h, m, s);
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (long t : new long[] { 3599, 3600 })
    System.out.printf(Locale.ROOT, "%d:%02d:%02d%n", t / 3600, (t % 3600) / 60, t % 60);
```

:::solution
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

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long fare(int adults, int children) {
    if (adults < 0 || children < 0) throw new IllegalArgumentException(
        "negative count"
    );
    return adults * 45000L + children * 25000L;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner sc = new Scanner("2 3");

try {
    int a = sc.nextInt(),
        c = sc.nextInt();
    System.out.print(fare(a, c));
} catch (InputMismatchException | IllegalArgumentException ex) {
    System.out.print("ERROR");
}
```

:::solution
**Cùng đọc mã.** Đây là cùng bài vé, thêm phần đọc và đường báo lỗi.

1. Scanner đọc hai token thành a=2 và c=3.
2. fare kiểm miền rồi tính 165000.
3. Vì ca này đúng, nhánh catch không chạy; chương trình in số tiền.

**Tự đối chiếu.** Giữ ca này làm ca thường; dùng chữ x hoặc số lượng âm để tự kiểm các đường lỗi.

**Đáp số.** `165000`.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-2]].
:::

## Bảng quy tắc và công thức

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

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
