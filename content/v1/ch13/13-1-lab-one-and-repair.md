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
:::summary Tóm tắt 1 phút
Lab 1 nối đặc tả IPO, thuật toán tuần tự và Java có nhập/xuất định dạng. Bạn sẽ luyện hai bài: hóa đơn vé và chuyển tổng số giây thành giờ–phút–giây. Mỗi bài bắt đầu bằng miền dữ liệu và expected, rồi mới viết code và dùng test lỗi để sửa.
:::
:::goals Học xong làm được
- Phân tích hai bài toán tuần tự thành input, output và ràng buộc.
- Viết mã giả, bảng vết và Java Scanner/printf tương ứng.
- Chọn kiểu tránh tràn và phép chia có phần dư đúng.
- Ghi test evidence và repair log theo phản hồi.
:::
:::recall Dùng lại kiến thức
IPO [[v1-2-1]], mã giả [[v1-2-3]], vết [[v1-2-4]], Scanner/định dạng [[v1-3-2]].
:::
:::intuition Bức tranh lớn
Một chương trình chạy được chưa trả lời bài toán có đúng hay không. Với vé người lớn/trẻ em, phải chốt đơn giá, miền số lượng và đơn vị tiền trước; với thời gian, phải chốt tổng giây không âm và quy ước các phần nhỏ hơn 60.
:::
:::figure v1-13-1-h1
Hai nhánh chỉ biểu diễn hai thành phần cùng đơn vị đồng, không phải điều kiện rẽ nhánh.
:::

## 1. Từ IPO đến thuật toán tuần tự

:::definition Từ IPO đến thuật toán tuần tự
Bài hóa đơn: input a, c là số người lớn/trẻ em không âm; đơn giá 45000 và 25000 đồng; output tổng đồng nguyên. Xử lý chỉ là đọc→kiểm→nhân→cộng→in, không cần vòng lặp cho bài cố định này. Bài thời gian: input totalSeconds≥0; output hours, minutes, seconds với phút/giây trong [0, 60). Đọc thành lời: đặc tả nói dữ liệu có nghĩa gì trước khi chọn biến.
:::
:::figure v1-13-1-h2
Kiểm ngược bằng tổng ban đầu để bắt lỗi chia nhầm đơn vị.
:::

## 2. Mã giả và vết nối với mã

:::definition Mã giả và vết nối với mã
Mã giả cho hóa đơn: READ a, c; IF invalid THEN báo lỗi; ELSE total←45000×a+25000×c; PRINT total. Bảng vết ghi a, c, các tích, total, output; không viết giá trị chưa được đọc. Với thời gian: h←t DIV3600; r←t MOD3600; m←r DIV60; s←r MOD60. Đây là ký pháp khái niệm, không gõ DIV/MOD vào Java.
:::

## 3. Kiểu và đơn vị

:::definition Kiểu và đơn vị
Số lượng dùng int nhưng thành tiền dùng long. Viết 45000 L×a để phép nhân được tính bằng long ngay từ đầu; ép long sau phép nhân int có thể quá muộn. Với totalSeconds kiểu long, chia/mod số dương giữ miền phần dư không âm khi t≥0. Giữ đơn vị trong tên như totalVnd, totalSeconds để không cộng đồng với phút.
:::

## 4. Input/output và quy ước lỗi

:::definition Input/output và quy ước lỗi
Scanner đọc token số; lỗi parse và giá trị ngoài miền là hai loại khác. Bài luyện trả ERROR khi giá trị không hợp lệ, không tự bịa giá trị mặc định. printf định dạng `%02d` thêm số 0 ở đầu phần phút/giây; nó không tự chuyển giây sang phút. Khi test tự động, không thêm lời nhắc nhập nếu đặc tả yêu cầu output chính xác.
:::

## 5. Sửa sau review có bằng chứng

:::definition Sửa sau review có bằng chứng
Lưu source và test đã nộp, ghi ca không đạt rồi đặt giả thuyết cụ thể. Sửa nguyên nhân nhỏ nhất; chạy lại ca lỗi và các ca trước đã đạt. Lab 1 review S14 là hoạt động sửa học tập theo syllabus, không tự nhận được chấm lại. Không dùng AI trong lượt làm Lab; bài học này là tài liệu ôn chuẩn bị.
:::

## Quy tắc và vì sao đúng

:::theorem Phân rã số giây không âm
**Điều kiện.** t là số nguyên không âm biểu diễn tổng số giây; dùng phép chia và phần dư nguyên cho các hằng dương.

**Kết luận.** h=t/3600; r=t%3600; m=r/60; s=r%60 cho t=3600 h+60 m+s, 0≤m<60 và 0≤s<60.

**Nếu bỏ điều kiện.** Nếu t âm, phép dư Java có thể âm, khiến s âm; nếu dùng chia thực, m vàh không còn số nguyên của số khoảng đầy đủ.
:::
:::proof Giải thích quy tắc
Phép chia Euclid với t≥0 tách t thành 3600 h+r với 0≤r<3600. Tách tiếp r=60 m+s, 0≤s<60 nên m<60. Thế lại được công thức khôi phục t.
:::
:::figure v1-13-1-h3
Mốc đổi đơn vị làm lộ lỗi phần dư mà chỉ test giờ tròn sẽ bỏ qua.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết IPO và đơn vị cho từng input/output, nêu miền lỗi.
2. Lập mã giả tuần tự; tính expected bằng tay cho ca thường và biên.
3. Chọn int/long và đặt L trước phép nhân có thể lớn.
4. Cài Scanner, phép tính và output chính xác theo yêu cầu.
5. Chạy bộ test; ghi actual và repair log khi sai.
:::
:::figure v1-13-1-h4
Không sửa expected chỉ để khớp code; căn cứ vẫn là IPO.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Hóa đơn bình thường {level=1 dang=D1}
Tính tiền 2 vé người lớn và 3 vé trẻ em.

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
**Nhận dạng.** Tính tiền 2 vé người lớn và 3 vé trẻ em.

**Giải.**

1. 45000×2=90000.
2. 25000×3=75000; cộng 165000.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `165000` đồng.
:::

:::
:::example Ví dụ 2 — Không có khách {level=1 dang=D2}
Kiểm biên hợp lệ a=c=0.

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
**Nhận dạng.** Kiểm biên hợp lệ a=c=0.

**Giải.**

1. Hai tích bằng 0.
2. Không cần trường hợp đặc biệt khác công thức.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `0` đồng.
:::

:::
:::example Ví dụ 3 — Thành tiền lớn và kiểu long {level=3 dang=D3}
Với 50000 vé người lớn, kiểm phép nhân có bị tràn int không.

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
**Nhận dạng.** Với 50000 vé người lớn, kiểm phép nhân có bị tràn int không.

**Giải.**

1. 50000×45000=2250000000 vượt int.MAX_VALUE.
2. 45000 L khiến phép nhân thực hiện bằng long từ đầu.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `2250000000` đồng.
:::

:::
:::example Ví dụ 4 — Dữ liệu số nhưng không hợp lệ {level=2 dang=D4}
Số lượng âm phải bị từ chối.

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
**Nhận dạng.** Số lượng âm phải bị từ chối.

**Giải.**

1. -1 là int hợp lệ về cú pháp nhưng sai miền nghiệp vụ.
2. Kiểm trước phép tính nên không cho thành tiền âm/giảm giả.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `IllegalArgumentException`.
:::

:::
:::example Ví dụ 5 — Tách thời gian có phần dư {level=2 dang=D5}
Đổi 3674 giây và định dạng ba phần.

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
**Nhận dạng.** Đổi 3674 giây và định dạng ba phần.

**Giải.**

1. 3674=3600+74 nên h=1, r=74.
2. 74=60+14 nên m=1, s=14.
3. %02 d in 01 cho phút 1; không thay giá trị tính.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `1:01:14`.
:::

:::
:::example Ví dụ 6 — Test sát mốc đổi giờ {level=2 dang=D6}
Kiểm 3599 và 3600 giây.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (long t : new long[] { 3599, 3600 })
    System.out.printf(Locale.ROOT, "%d:%02d:%02d%n", t / 3600, (t % 3600) / 60, t % 60);
```

:::solution 
**Nhận dạng.** Kiểm 3599 và 3600 giây.

**Giải.**

1. 3599 còn thiếu 1 giây tới giờ mới nên 0 giờ 59 phút 59 giây.
2. 3600 chia hết cho 3600 nên 1 giờ, phần dư 0.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `0:59:59` và `1:00:00`.
:::

:::
:::example Ví dụ 7 — Nhập, tính và in có xử lý lỗi {level=2 dang=D7}
Ghép bài vé thành chương trình console nhỏ với input mô phỏng.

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
**Nhận dạng.** Ghép bài vé thành chương trình console nhỏ với input mô phỏng.

**Giải.**

1. Scanner đọc hai token 2, 3 thành int.
2. fare kiểm miền rồi trả 165000; nhánh lỗi không chạy.
3. Đổi input thành x hoặc -1 để tự luyện đường lỗi.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `165000`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Ép (long)(a*45000) sau phép nhân int. **Đúng:** Dùng 45000 L*a để tránh tràn ngay lúc nhân.
- **Sai:** Dùng tổng t/60 làm phần phút trong hh: mm: ss. **Đúng:** Lấy (t%3600)/60 để phút thuộc [0, 60).
- **Sai:** printf%02 d tự tính đúng thời gian. **Đúng:** Nó chỉ định dạng; vẫn phải tính thương/phần dư đúng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Sai kiểu input / sai miền | x không parse int / -1 parse được nhưng không hợp lệ. |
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
| Output | %d: %02 d: %02 d; không thêm chữ ngoài đặc tả |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| sequential algorithm | thuật toán tuần tự |
| formatted output | xuất định dạng |
| quotient | thương |
| remainder | phần dư |
| test evidence | bằng chứng kiểm thử |
| repair log | nhật ký sửa lỗi |

## Tự kiểm tra

:::quiz Câu 1
1 vé lớn+1 vé trẻ em bằng bao nhiêu?

:::answer 70000 đồng
45000+25000=70000.
:::

:::
:::quiz Câu 2
60 giây có phần giây bằng bao nhiêu?

:::answer 0
60%60=0; đã chuyển thành 1 phút.
:::

:::
:::quiz Câu 3
Số lượng âm là lỗi biên dịch phải không?

:::answer Không
Đó là giá trị chạy sai miền; cần kiểm dữ liệu.
:::

:::
:::quiz Câu 4
0 giây có hợp lệ theo đặc tả không?

:::answer Có
Tổng không âm gồm 0; kết quả 0:00:00.
:::

:::
:::quiz Câu 5
Được dùng AI trong Lab 1 theo syllabus không?

:::answer Không
Lab 1 là đánh giá cá nhân không AI; tài liệu môn, API, compiler/IDE messages, visualizer là tài nguyên luôn cho phép.
:::

:::
:::quiz Câu 6
Sau sửa một ca cần làm gì với ca trước đã đạt?

:::answer Chạy lại hồi quy
Sửa đúng ca lỗi có thể làm hỏng hành vi trước; giữ input/expected cũ.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner input cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
