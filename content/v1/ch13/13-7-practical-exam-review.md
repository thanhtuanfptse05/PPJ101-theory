---
id: v1-13-7
section: "13.7"
vol: 1
chapter: 13
title: Practical Exam Review
titleVi: Ôn PE: phân tích, lập trình, kiểm thử
sessions: [60]
clo: [CLO5, CLO6, CLO7, CLO10]
exams: [PE]
tag: core
prereq: [v1-13-1, v1-13-2, v1-10-4]
next: []
---

# 13.7 Ôn PE: phân tích, lập trình, kiểm thử (Practical Exam Review)

:::note Phạm vi và lưu ý
PE theo bảng đánh giá: 85 phút, 2–3 tác vụ lập trình/gỡ lỗi, cá nhân, không AI, theo coding standards. Hai bài luyện dưới đây tự đặt, không phải đề/rubric chính thức. Tổng thời lượng thi trong time allocation ghi 2 giờ; không đổi 85 phút làm bài thành 120 phút.
:::
:::summary Tóm tắt 1 phút
Ôn PE bằng quy trình IPO→thuật toán→test→Java→debug thay vì học thuộc một chương trình. Bài thống kê tích hợp nhập số lượng, mảng, lặp, phương thức và kiểm dữ liệu; bài tìm chuỗi luyện nội dung/alias và lỗi biên. Dùng bảng CLO để biết bạn thiếu kiến thức nào trước khi tự làm đề 85 phút.
:::
:::goals Học xong làm được
- Giải một bài tích hợp từ đặc tả đến output chính xác.
- Thiết kế test thường/biên/không hợp lệ trước khi code.
- Tách phương thức, chọn kiểu và sửa lỗi theo bằng chứng.
- Tự đánh giá CLO1–10 và luyện thời gian theo định dạng PE.
:::
:::recall Dùng lại kiến thức
IPO [[v1-2-1]], input/output [[v1-3-2]], nhánh/lặp [[v1-4-4]]/[[v1-5-3]], hợp đồng [[v1-6-3]], mảng [[v1-7-3]], debugging [[v1-10-4]].
:::
:::intuition Bức tranh lớn
Nếu đề dài, đừng bắt đầu viết main ngay. Khoanh input, output và các từ như “khớp đầu”, “không âm”, “đúng n phần tử”; đó là những điểm quyết định cả thuật toán lẫn bộ test và thường là nơi mất điểm.
:::
:::figure v1-13-7-h1
Phân tích và test định hướng cách viết; không chờ code dài mới kiểm.
:::

## 1. Đặc tả bài thống kê tích hợp

:::definition Đặc tả bài thống kê tích hợp
Input gồm n nguyên trong [0, 1000] rồi đúng n số nguyên trong [-1000, 1000]; không có token thừa. Nếu sai, in `ERROR`. Nếu n=0, in `EMPTY`. Nếu có dữ liệu, in sum, avg hai chữ số sau chấm, min và số phần tử dương theo định dạng ví dụ. Đây là hợp đồng luyện của website, phải đọc lại output format đề chính thức khi thi.
:::
:::figure v1-13-7-h2
Theo dõi ý nghĩa biến ở mỗi lượt giúp phát hiện khởi tạo hoặc giới hạn sai.
:::

## 2. Thuật toán và bất biến

:::definition Thuật toán và bất biến
Sau khi đọc hợp lệ, summarize duyệt một lần: sum khởi tạo 0 (long), min khởi tạo phần tử đầu khi không rỗng, positive khởi tạo 0. Trước lượt i, sum và positive mô tả đúng prefix [0, i). Với i>0, min là cực tiểu prefix đó; ở i=0, min là ứng viên a[0]. Sau khi xử lý a[i], cả ba giá trị đúng cho prefix [0, i+1). avg dùng (double)sum/n, không chia nguyên trước ép. Thời gian tuyến tính theo n, bộ nhớ phụ của xử lý thống kê là hằng số ngoài mảng đầu vào.
:::

## 3. Bài tìm chuỗi và quy ước kết quả

:::definition Bài tìm chuỗi và quy ước kết quả
indexOf nhận mảng chuỗi khác null và target khác null; trả chỉ số khớp đầu hoặc -1. Mẫu cho phép phần tử null và dùng target.equals(a[i]) để so an toàn. Không dùng == hoặc bỏ ô cuối. Đọc từ “đầu tiên” để quyết định return ngay, không ghi đè kết quả bởi lần khớp cuối. Quy tắc này chuyển được sang tìm số và tìm đối tượng.
:::

## 4. Chiến lược trong 85 phút

:::definition Chiến lược trong 85 phút
Đọc tất cả tác vụ, chọn phần đã hiểu và viết được test trước; dành thời gian kiểm/sửa cuối bài. Có thể tự luyện nhịp 10 phút đọc/IPO, 10 phút thuật toán/test, 50 phút code, 15 phút chạy/sửa; đây là gợi ý tự học, không phải chia thời gian bắt buộc. Lưu source đúng tên, compile thường xuyên, tránh thêm prompt/format chưa yêu cầu.
:::

## 5. Tự đánh giá toàn bộ CLO

:::definition Tự đánh giá toàn bộ CLO
CLO5, 6, 7, 10 gắn trực tiếp PE; các CLO khác hỗ trợ hiểu chương trình và đánh giá học kỳ. Với mỗi hàng, tự làm một nhiệm vụ không xem lời giải rồi ghi evidence.
:::
| CLO | Tự kiểm bằng việc cụ thể |
|---|---|
| CLO1 | Phân loại token, lỗi cú pháp, lỗi ngữ nghĩa; sửa tên/quy ước |
| CLO2 | Giải thích javac→bytecode→JVM/JIT; công cụ và hệ kiểu |
| CLO3 | Vẽ frame/heap, scope, pass-by-value, đệ quy |
| CLO4 | Phân loại compile/runtime/logic; chọn normal/invalid/boundary |
| CLO5 | Viết IPO, phân rã, mã giả/lưu đồ, bảng vết |
| CLO6 | Tự viết console với nhánh/lặp và output chính xác |
| CLO7 | Phương thức, mảng, duyệt, tổng hợp, tìm kiếm |
| CLO8 | Lớp đóng gói, constructor, ArrayList đối tượng |
| CLO9 | Nêu giới hạn AI và quy tắc hoạt động được/cấm dùng |
| CLO10 | Tái hiện lỗi, sửa có test, ghi evidence và AI declaration |

## 6. Hồ sơ lỗi và điều kiện sẵn sàng

:::definition Hồ sơ lỗi và điều kiện sẵn sàng
Phân loại test thất bại: parse/miền, off-by-one, chia nguyên, khởi tạo min, ==String, định dạng đầu ra hoặc state. Ghi một giả thuyết rồi thử input phân biệt, không đổi nhiều thứ ngẫu nhiên. Trước PE tự làm trọn đề luyện trong điều kiện cá nhân không AI; xem lại điểm yếu theo CLO. Điều kiện dự thi/qua môn đầy đủ ở trang chủ theo syllabus, không thay bằng lời khuyên ôn tập.
:::

## Quy tắc và vì sao đúng

:::theorem Bất biến của tổng hợp một lần duyệt
**Điều kiện.** Mảng không null, không rỗng; sum đủ miền long cho dữ liệu đề; min khởi tạo bằng phần tử thật đầu tiên.

**Kết luận.** Sau n lượt, sum là tổng, min là phần tử nhỏ nhất, positive là số phần tử >0; avg=(double)sum/n. Với rỗng phải xử lý trước, không đọc a[0].

**Nếu bỏ điều kiện.** Khởi tạo min=0 làm sai trên toàn số dương như [4, 7]; vòng i<length-1 bỏ ô cuối; chia sum/n nguyên mất phần lẻ.
:::
:::proof Giải thích quy tắc
Khởi đầu prefix rỗng có sum / count 0 và min đã có ứng viên thật. Mỗi lượt cộng đúng một giá trị, lấy min cũ với giá trị mới và tăng count đúng khi dương. Quy nạp trên số phần tử đã xử lý cho kết quả toàn mảng.
:::
:::figure v1-13-7-h3
Thiếu số, thừa số và sai miền đều có thể bị từ chối trước khi in output bình thường.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chép lại IPO, miền và định dạng đầu ra; phân biệt dữ liệu thiếu/thừa với dữ liệu ngoài miền.
2. Tạo expected cho rỗng, đơn, âm, dương, trộn và input lỗi.
3. Viết mã giả và phương thức nghiệp vụ trước hoặc độc lập phần đọc.
4. Compile từng bước, chạy test và khoanh nguyên nhân từ actual.
5. Kiểm lại tên file/lớp, format, source đã lưu và điều kiện không AI trước khi nộp.
:::
:::figure v1-13-7-h4
Không xem một CLO là chỉ lý thuyết hay chỉ code; dùng nhiệm vụ cụ thể để tự đánh giá.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Bài 1: luồng thường trộn dấu {level=1 dang=D1}
Input 4 rồi các số -2, 5, 5, 0.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String summarize(int[] a) {
    if (a == null) throw new IllegalArgumentException("null array");
    if (a.length == 0) return "EMPTY";
    long sum = 0;
    int min = a[0],
        positive = 0;
    for (int x : a) {
        sum += x;
        if (x < min) min = x;
        if (x > 0) positive++;
    }
    return String.format(
        Locale.ROOT,
        "sum=%d;avg=%.2f;min=%d;positive=%d",
        sum,
        (double) sum / a.length,
        min,
        positive
    );
}

static void solve(Scanner sc) {
    if (!sc.hasNextInt()) {
        System.out.print("ERROR");
        return;
    }
    int n = sc.nextInt();
    if (n < 0 || n > 1000) {
        System.out.print("ERROR");
        return;
    }
    int[] a = new int[n];
    for (int i = 0; i < n; i++) {
        if (!sc.hasNextInt()) {
            System.out.print("ERROR");
            return;
        }
        a[i] = sc.nextInt();
        if (a[i] < -1000 || a[i] > 1000) {
            System.out.print("ERROR");
            return;
        }
    }
    if (sc.hasNext()) {
        System.out.print("ERROR");
        return;
    }
    System.out.print(summarize(a));
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
solve(new Scanner("4 -2 5 5 0"));
```

:::solution 
**Nhận dạng.** Input 4 rồi các số -2, 5, 5, 0.

**Giải.**

1. n=4 và đủ 4 số trong miền, không token thừa.
2. sum=-2+5+5+0=8; avg=8/4=2.00.
3. min=-2; dương gồm hai số 5, không tính 0.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `sum=8;avg=2.00;min=-2;positive=2`.
:::

:::
:::example Ví dụ 2 — Bài 1: biên rỗng và một phần tử {level=2 dang=D2}
Kiểm n=0 và mảng chỉ có-7.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String summarize(int[] a) {
    if (a == null) throw new IllegalArgumentException("null array");
    if (a.length == 0) return "EMPTY";
    long sum = 0;
    int min = a[0],
        positive = 0;
    for (int x : a) {
        sum += x;
        if (x < min) min = x;
        if (x > 0) positive++;
    }
    return String.format(
        Locale.ROOT,
        "sum=%d;avg=%.2f;min=%d;positive=%d",
        sum,
        (double) sum / a.length,
        min,
        positive
    );
}

static void solve(Scanner sc) {
    if (!sc.hasNextInt()) {
        System.out.print("ERROR");
        return;
    }
    int n = sc.nextInt();
    if (n < 0 || n > 1000) {
        System.out.print("ERROR");
        return;
    }
    int[] a = new int[n];
    for (int i = 0; i < n; i++) {
        if (!sc.hasNextInt()) {
            System.out.print("ERROR");
            return;
        }
        a[i] = sc.nextInt();
        if (a[i] < -1000 || a[i] > 1000) {
            System.out.print("ERROR");
            return;
        }
    }
    if (sc.hasNext()) {
        System.out.print("ERROR");
        return;
    }
    System.out.print(summarize(a));
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
solve(new Scanner("0"));

System.out.println();

solve(new Scanner("1 -7"));
```

:::solution 
**Nhận dạng.** Kiểm n=0 và mảng chỉ có-7.

**Giải.**

1. n=0 trảEMPTY trước khi đọc a[0].
2. Một số -7 là tổng, min vàaverage, không là số dương.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `EMPTY`; sau đó thống kê-7.
:::

:::
:::example Ví dụ 3 — Bài 1: invalid thiếu hoặc thừa {level=2 dang=D3}
Input khai báo 2 số nhưng thiếu một; input khai báo 1 số nhưng có thêm.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String summarize(int[] a) {
    if (a == null) throw new IllegalArgumentException("null array");
    if (a.length == 0) return "EMPTY";
    long sum = 0;
    int min = a[0],
        positive = 0;
    for (int x : a) {
        sum += x;
        if (x < min) min = x;
        if (x > 0) positive++;
    }
    return String.format(
        Locale.ROOT,
        "sum=%d;avg=%.2f;min=%d;positive=%d",
        sum,
        (double) sum / a.length,
        min,
        positive
    );
}

static void solve(Scanner sc) {
    if (!sc.hasNextInt()) {
        System.out.print("ERROR");
        return;
    }
    int n = sc.nextInt();
    if (n < 0 || n > 1000) {
        System.out.print("ERROR");
        return;
    }
    int[] a = new int[n];
    for (int i = 0; i < n; i++) {
        if (!sc.hasNextInt()) {
            System.out.print("ERROR");
            return;
        }
        a[i] = sc.nextInt();
        if (a[i] < -1000 || a[i] > 1000) {
            System.out.print("ERROR");
            return;
        }
    }
    if (sc.hasNext()) {
        System.out.print("ERROR");
        return;
    }
    System.out.print(summarize(a));
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
solve(new Scanner("2 9"));

System.out.println();

solve(new Scanner("1 9 8"));
```

:::solution 
**Nhận dạng.** Input khai báo 2 số nhưng thiếu một; input khai báo 1 số nhưng có thêm.

**Giải.**

1. Ca đầu hết token trước khi đọc đủn.
2. Ca sau còn token 8 sau khi đọc đủ 1 phần tử.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** Hai dòng `ERROR`.
:::

:::
:::example Ví dụ 4 — Bài 1: bắt lỗi khởi tạo min=0 {level=2 dang=D4}
Toàn số dương phải không nhậnmin 0.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String summarize(int[] a) {
    if (a == null) throw new IllegalArgumentException("null array");
    if (a.length == 0) return "EMPTY";
    long sum = 0;
    int min = a[0],
        positive = 0;
    for (int x : a) {
        sum += x;
        if (x < min) min = x;
        if (x > 0) positive++;
    }
    return String.format(
        Locale.ROOT,
        "sum=%d;avg=%.2f;min=%d;positive=%d",
        sum,
        (double) sum / a.length,
        min,
        positive
    );
}

static void solve(Scanner sc) {
    if (!sc.hasNextInt()) {
        System.out.print("ERROR");
        return;
    }
    int n = sc.nextInt();
    if (n < 0 || n > 1000) {
        System.out.print("ERROR");
        return;
    }
    int[] a = new int[n];
    for (int i = 0; i < n; i++) {
        if (!sc.hasNextInt()) {
            System.out.print("ERROR");
            return;
        }
        a[i] = sc.nextInt();
        if (a[i] < -1000 || a[i] > 1000) {
            System.out.print("ERROR");
            return;
        }
    }
    if (sc.hasNext()) {
        System.out.print("ERROR");
        return;
    }
    System.out.print(summarize(a));
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
solve(new Scanner("2 4 7"));
```

:::solution 
**Nhận dạng.** Toàn số dương phải không nhậnmin 0.

**Giải.**

1. min khởi tạo 4 từ a[0].
2. Duyệt 7 không làm giảmmin; sum 11; avg 5.50.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `sum=11;avg=5.50;min=4;positive=2`.
:::

:::
:::example Ví dụ 5 — Bài 2: chuỗi mới nhưng cùng nội dung {level=2 dang=D5}
Tìm khớp đầu trong dữ liệu có phần tửnull và tên trùng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int indexOf(String[] a, String target) {
    if (a == null || target == null) throw new IllegalArgumentException();
    for (int i = 0; i < a.length; i++) if (target.equals(a[i])) return i;
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String[] a = { null, "Java", "Java" };

System.out.print(indexOf(a, new String("Java")));
```

:::solution 
**Nhận dạng.** Tìm khớp đầu trong dữ liệu có phần tửnull và tên trùng.

**Giải.**

1. target không null nên target.equals(null) an toàn vàfalse.
2. Ô1 khớp nội dung, return ngay trước ô 2.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** Chỉ số `1`.
:::

:::
:::example Ví dụ 6 — Bài 2: cuối mảng và không thấy {level=2 dang=D6}
Kiểm ô cuối để phát hiện off-by-one.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int indexOf(String[] a, String target) {
    if (a == null || target == null) throw new IllegalArgumentException();
    for (int i = 0; i < a.length; i++) if (target.equals(a[i])) return i;
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String[] a = { "A", "B", "C" };

System.out.println(indexOf(a, "C"));

System.out.print(indexOf(a, "Z"));
```

:::solution 
**Nhận dạng.** Kiểm ô cuối để phát hiện off-by-one.

**Giải.**

1. Duyệt đủi=0, 1, 2 nên C ở ô 2 được tìm.
2. Z không khớp, return-1 sau vòng lặp.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `2`, `-1`.
:::

:::
:::example Ví dụ 7 — Bài sửa lỗi: giữ phần lẻ {level=3 dang=D7}
Một bản cũ tính (double)(sum/n); cần sửa để trung bình 3 và 4 không bị cắt.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int sum = 3 + 4,
    n = 2;

System.out.println((double) (sum / n));

System.out.print((double) sum / n);
```

:::solution 
**Nhận dạng.** Một bản cũ tính (double)(sum/n); cần sửa để trung bình 3 và 4 không bị cắt.

**Giải.**

1. Bản cũ chia 7/2 bằng int trước nên 3, rồi đổi thành 3.0.
2. Bản sửa ép sum sang double trước chia nên 3.5.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** Bản cũ`3.0`, bản sửa`3.5`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Khởi tạo min=0 cho mọi mảng. **Đúng:** Dùng phần tử đầu thật sau kiểm rỗng.
- **Sai:** Tìm String bằng == vì test literal đã đạt. **Đúng:** Dùng equals và test new String.
- **Sai:** Chỉ test input đẹp. **Đúng:** Thêm thiếu/thừa, biên, rỗng, sai miền.
- **Sai:** Chạy mã bằng IDE cũ mà quên lưu source. **Đúng:** Compile bản source thực sẽ nộp và kiểm tên file/lớp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Lỗi compile / runtime / logic | Không dịch được / lỗi khi chạy / chạy nhưng sai đặc tả. |
| Expected / actual | Căn cứ từ IPO / kết quả chạy cần đối chiếu. |
| Tổng / trung bình | Tích lũy / chia cho số phần tử khi n > 0. |

:::note Nhìn trước
Dùng bảng ôn thi và tự đánh giá theo CLO trước khi làm đề luyện.
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Việc | Quy tắc |
|---|---|
| Input luyện | n∈[0, 1000], đúng n số∈[-1000, 1000], không thừa |
| Rỗng | EMPTY, không đọc a[0] |
| Sum | long sum=0; cộng mỗi phần tử |
| Avg | (double)sum/n, n > 0 |
| Min | min=a[0], duyệt và cập nhật |
| Search | equals, trả khớp đầu hoặc -1 |
| Thi |85 phút, cá nhân, không AI, 2–3 tác vụ |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| practical exam | thi thực hành |
| input validation | kiểm đầu vào |
| loop invariant | bất biến vòng lặp |
| boundary case | ca biên |
| off-by-one error | lỗi lệch một đơn vị |
| self-assessment | tự đánh giá |

## Tự kiểm tra

:::quiz Câu 1
Mảng [2, 3] có average bao nhiêu?

:::answer 2.5
5 chia 2 bằng phép chia thực 2.5, chia nguyên sẽ mất phần lẻ.
:::

:::
:::quiz Câu 2
Mảng rỗng có thể đọc a[0] để khởi tạo min không?

:::answer Không
Không có ô 0; theo hợp đồng, in `EMPTY` trước.
:::

:::
:::quiz Câu 3
Bài tìm khớp đầu có nên tiếp tục ghi đè chỉ số sau khi đã thấy không?

:::answer Không
Return ngay để giữ kết quả đầu; ghi đè sẽ thành khớp cuối.
:::

:::
:::quiz Câu 4
PE được dùng AI nếu có declaration không?

:::answer Không
PE cấm AI; khai báo không thay đổi quy tắc đánh giá.
:::

:::
:::quiz Câu 5
Nhịp 10+10+50+15 phút có vừa 85 phút không?

:::answer Có
Đây là gợi ý tự luyện, chứ không là quy định phân phối thời gian.
:::

:::
:::quiz Câu 6
CLO nào nhấn mạnh đánh giá, sửa mã và bằng chứng?

:::answer CLO10
CLO10 gắn kết quả test/debug/giải trình; CLO5 là phân tích thiết kế, CLO7 là methods/arrays.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [MOOC.fi Part 3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở mảng, chỉ số, duyệt và tham số mảng.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner input cố định và bằng chứng gỡ lỗi.
