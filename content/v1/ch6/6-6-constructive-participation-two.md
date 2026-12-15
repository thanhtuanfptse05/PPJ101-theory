---
id: v1-6-6
section: "6.6"
vol: 1
chapter: 6
title: Constructive Participation Two
titleVi: CP2: phương thức và bằng chứng
sessions: [31]
clo: [CLO3, CLO7, CLO10]
exams: [PT2, PE, CP2]
tag: core
prereq: [v1-6-5]
next: [v1-7-1]
---

# 6.6 CP2: phương thức và bằng chứng (Constructive Participation Two)

:::note Phạm vi và lưu ý
Đây là bài luyện tự biên soạn cho CP2 ở buổi 31, không phải bộ câu hỏi CQ3.1–CQ3.5 của giảng viên. Syllabus gọi worksheet là CP3 ở nhiều dòng nhưng bảng đánh giá ghi CP2(S31). Chính sách AI cũng dùng nhãn CP3/CQ3.4 và CP5 khác nhãn; phải theo hướng dẫn giảng viên, không tự suy quyền dùng AI từ tên worksheet.
:::
:::summary Tóm tắt 1 phút
CP2 kết hợp phân rã, tham số, phạm vi, đệ quy và kiểm thử trong một sản phẩm có thể giải thích. Cặp đôi cần nộp mã, test, vết và nhật ký sửa lỗi; cặp khác rà theo tiêu chí, giảng viên kiểm định. Bài học cung cấp bảy tình huống luyện độc lập và một quy trình kiểm chéo có bằng chứng.
:::
:::goals Học xong làm được
- Tạo phương thức có hợp đồng rõ và đủ test.
- Vẽ frame để giải thích kết quả tham số/đệ quy.
- Rà chéo bằng checklist, ghi lỗi và chứng minh sửa bằng regression.
:::
:::recall Dùng lại kiến thức
Phương thức [[v1-6-1]], pass-by-value [[v1-6-2]], hợp đồng [[v1-6-3]], đệ quy [[v1-6-4]].
:::
:::intuition Bức tranh lớn
Một lời giải chạy đúng trên máy mình chưa đủ để đồng đội kiểm tra. Sản phẩm nên giống một hồ sơ thí nghiệm: đề bài, cách chia, kết quả dự kiến, log chạy và giải thích tại sao sửa. Người rà cần tái hiện được mà không nghe người viết đọc suy nghĩ.
:::
:::figure v1-6-6-h1
Ba nhóm bằng chứng bổ sung nhau, không thay nhau.
:::

## 1. Sản phẩm và trách nhiệm cặp đôi

:::definition Sản phẩm và trách nhiệm cặp đôi
Một cặp nên chia người viết/quan sát rồi đổi vai, cùng giải thích mọi phần nộp. Hồ sơ gồm IPO, danh sách method và hợp đồng, mã nguồn, test plan, actual/expected, vết frame, debuglog và changelog. Phân công rõ nhưng không chia đến mức một người không hiểu mã chung.
:::
:::figure v1-6-6-h2
Nhận xét phải nối tới một ca kiểm có thể tái hiện.
:::

## 2. Năm điểm rà kiến thức

:::definition Năm điểm rà kiến thức
Checklist luyện: trách nhiệm phương thức; chữ ký và kiểu; bản sao tham số/phạm vi; base case và tiến triển; test bình thường/biên/invalid. Đây là năm tiêu chí học, không phải chép câu hỏi chính thức. Mỗi tiêu chí phải có bằng chứng quan sát được: code, output hoặc sơ đồ frame.
:::

## 3. Kiểm chéo và phản hồi

:::definition Kiểm chéo và phản hồi
Cặp khác chạy test từ hướng dẫn, so expected độc lập, vết case rủi ro và ghi nhận xét kèm input cụ thể. Tách lỗi cài đặt, thiếu test và thiếu tài liệu. Nhận xét “code sai” không đủ; ghi “input 0 expected 1 actual 0 ở factorial; giả thuyết base sai”. Người viết phản hồi bằng sửa và log test mới.
:::

## 4. Đánh giá kết quả và liêm chính

:::definition Đánh giá kết quả và liêm chính
Giảng viên kiểm định/điều chỉnh điểm peer theo syllabus. Không tự chuyển tổng test đạt thành điểm CP chính thức. Phải giải thích, vết và thay đổi mã khi được hỏi; khai báo nguồn/hỗ trợ theo chính sách đang áp dụng. Các test mẫu trong bài là luyện, không là rubric hay câu CQ chính thức.
:::

## 5. Lưu bằng chứng lặp lại

:::definition Lưu bằng chứng lặp lại
Ghi tên case, input, expected, actual, status, phiên bản và bước chạy. Sau fix chạy toàn bộ bộ test, không xóa case trượt. Nếu hai phương thức ghép, test từng method và đường ghép; không so hai chương trình cùng sao chép một công thức sai rồi gọi đó là oracle.
:::

## Quy tắc và vì sao đúng

:::theorem Rà chéo bằng bằng chứng có thể tái hiện
**Điều kiện.** Có đặc tả, expected độc lập, hướng dẫn chạy và cùng phiên bản mã; người rà không thay đầu vào/đáp án để làm test đạt.

**Kết luận.** Một lỗi được báo có thể được người viết tái hiện, nêu giả thuyết và xác nhận fix bằng rerun; không bảo đảm hết lỗi chỉ vì checklist đã đánh dấu.

**Nếu bỏ điều kiện.** Ảnh chụp “PASS” không gắn input hay phiên bản không đủ xác định mã nào đã chạy; expected chép từ actual không kiểm tính đúng.
:::
:::proof Giải thích quy tắc
Bằng chứng có dữ liệu, oracle và phiên bản cho phép lặp thí nghiệm. Khi đổi mã nhưng giữ nguyên đặc tả và test, chênh lệch kết quả phản ánh thay đổi cài đặt.
:::
:::figure v1-6-6-h3
Không gộp mọi vấn đề thành một nhận xét “chưa tốt”.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Đọc guide giảng viên và xác nhận đúng CP buổi 31.
2. Phân tích IPO, viết method contracts và test trước.
3. Mỗi người vết một lời gọi/frame và giải thích quyết định.
4. Cặp khác chạy test, ghi lỗi có input/expected/actual.
5. Sửa theo giả thuyết, rerun regression, nộp log và khai báo theo chính sách.
:::
:::figure v1-6-6-h4
Giữ test trượt trong bộ regression để lỗi không quay lại.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Phân rã nhiệm vụ tính điểm {level=1 dang=D1}
Hàm tính điểm hợp lệ trong 0..10.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static boolean isValid(int score) {
    return score >= 0 && score <= 10;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(isValid(0));

System.out.println(isValid(10));

System.out.print(isValid(11));
```

:::solution 
**Nhận dạng.** Một trách nhiệm kiểm miền thuần.

**Giải.**

1. 0 và 10 ở hai biên hợp lệ.
2. 11 vượt trên 10 nên false.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: true, true, false.

**Đáp số.** true, true, false.
:::

:::
:::example Ví dụ 2 — Rà hàm có lỗi tham số {level=2 dang=D2}
Bạn A nghĩ reset đổi được x caller.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void reset(int n) {
    n = 0;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 9;

reset(x);

System.out.print(x);
```

:::solution 
**Nhận dạng.** Dùng frame để bácbỏ giả định pass-by-reference.

**Giải.**

1. Tham sốn nhận bản sao giá trị 9.
2. Gánn 0 chỉsửa frame callee.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: x vẫn 9; nhận xét: cần return vàgán ở caller.

**Đáp số.** x vẫn 9; nhận xét: cần return vàgán ở caller.
:::

:::
:::example Ví dụ 3 — Sửa bằng giá trị trả về {level=2 dang=D3}
Caller muốn resetx.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int reset(int n) {
    return 0;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 9;

x = reset(x);

System.out.print(x);
```

:::solution 
**Nhận dạng.** Fix thể hiện trong caller.

**Giải.**

1. Method trả 0.
2. Lệnh gán trong caller đổi x thành 0.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 0.

**Đáp số.** 0.
:::

:::
:::example Ví dụ 4 — Rà cơ sở factorial sai {level=2 dang=D4}
So bản cũ base 0 trả 0 với bản sửa.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long bad(int n) {
    if (n == 0) return 0;
    return n * bad(n - 1);
}

static long good(int n) {
    if (n == 0) return 1;
    return n * good(n - 1);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(bad(0));

System.out.println(good(0));

System.out.print(good(4));
```

:::solution 
**Nhận dạng.** Test cơ sở phát hiện lỗi phép nhân.

**Giải.**

1. Oracle 0!=1, bản cũ trả 0 nên trượt.
2. Sửa base thành 1; regression fact 4=24.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: Bản cũ 0; bản sửa 1 và 24.

**Đáp số.** Bản cũ 0; bản sửa 1 và 24.
:::

:::
:::example Ví dụ 5 — Test bảng expected độc lập {level=2 dang=D5}
Kiểm max 2 vớiâm, bằng nhau, trái thứ tự.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int max2(int a, int b) {
    return a > b ? a : b;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[][] input = {
    {
        - 5, - 2
    }, {
        4, 4
    }, {
        9, 3
    }
};
int[] expected = {
    - 2, 4, 9
};
int pass = 0;
for (int i = 0; i < input.length; i++) if (max2(input[i][0], input[i][1]) == expected[i]) pass++;
System.out.print(pass);
```

:::solution 
**Nhận dạng.** Test phân hoạch với oracle thủ công.

**Giải.**

1. −2 lớnhơn−5;4 bằng 4;9 lớnhơn 3.
2. Ba output khớp expected.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 3/3 đạt.

**Đáp số.** 3/3 đạt.
:::

:::
:::example Ví dụ 6 — Kiểm đường ghép {level=2 dang=D6}
Hàmđếm và average dùng cùng sốmục.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long sum(int[] a) {
    long s = 0;
    for (int x : a) s += x;
    return s;
}

static double average(long s, int count) {
    if (count <= 0) throw new IllegalArgumentException();
    return (double) s / count;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 5, 8 };

System.out.print(average(sum(a), a.length));
```

:::solution 
**Nhận dạng.** Integration giữa tổng và mẫu số.

**Giải.**

1. sum=15, length 3.
2. 15/3.0=5.0.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: 5.0.

**Đáp số.** 5.0.
:::

:::
:::example Ví dụ 7 — Regression gồm invalid {level=3 dang=D7}
Đảm bảo average từ chối count 0 sau fix.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static double average(long s, int count) {
    if (count <= 0) throw new IllegalArgumentException();
    return (double) s / count;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
average(0, 0);
```

:::solution 
**Nhận dạng.** Bằng chứng đường lỗi thuộc hợp đồng.

**Giải.**

1. count 0 không thỏa miền count>0.
2. Throw là kết quả dự kiến, không gọi đó là test thất bại.

**Kiểm tra.** Chạy Java 21 và đối chiếu kết quả với vết/đặc tả độc lập: Ca kiểm đạt khi có IllegalArgumentException.

**Đáp số.** Ca kiểm đạt khi có IllegalArgumentException.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Gọi bài luyện là đềCQ chính thức. **Đúng:** Ghi rõ tự biên soạn, dùng guide giảng viên khi có.
- **Sai:** Báo “sai” mà không case. **Đúng:** Ghi input, expected, actual và phiên bản.
- **Sai:** Đổi expected đểxanh. **Đúng:** Sửa nguyên nhân từ đặc tả, giữ oracle độc lập.
- **Sai:** Suy AI được phép từ nhãn CP3 trong sheet. **Đúng:** Nhãn mâu thuẫn; theo quy định giảng viên cho đúng buổi.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Peer review / chấm điểm cuối | Góp ý theo checklist / giảng viên kiểm định. |
| Bằng chứng / khẳng định | Input và log tái hiện / lời nói “đãtest”. |
| Unit / integration | Từng method / cách ghép dữ liệu. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-7-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Hồ sơ | Nội dung cần có |
|---|---|
| Test log | ID, input, expected, actual, status, version |
| Debuglog | Giả thuyết, vịtrí, fix, rerun |
| Frame | Tham sốcopy, locals, return |
| Review | Nhận xét cụ thể+kết quả kiểm lại |
| CP2 | Buổi 31 theo bảng đánh giá; worksheet có lệch nhãn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| peer review | kiểm tra chéo |
| evidence | bằng chứng |
| reproducibility | khả năng tái hiện |
| test plan | kế hoạch kiểm thử |
| change log | nhật ký thay đổi |
| academic integrity | liêm chính học thuật |

## Tự kiểm tra

:::quiz Câu 1
isValid(−1) miền 0..10?

:::answer false
Dữ liệu âm ngoài miền.
:::

:::
:::quiz Câu 2
reset tham sốvoid cóđổi n caller=4?

:::answer Không, còn 4
Pass-by-value không gánlại biến caller.
:::

:::
:::quiz Câu 3
Fact 4 base 0 trả 1?

:::answer 24
Oracle 4*3*2*1.
:::

:::
:::quiz Câu 4
Hai test sum{2,3} expected 5 vàsum{} expected 0 đạt bao nhiêu?

:::answer 2
Tổng rỗng quyước 0; hai test có expected độc lập.
:::

:::
:::quiz Câu 5
Actual 7 expected 8 trạng thái?

:::answer FAIL
Giữ expected theo đặc tả, không đổi nó cho khớp actual.
:::

:::
:::quiz Câu 6
average(6,2) theo hợp đồngcount>0?

:::answer 3.0
Miền thỏa, phép chia thực trả 3.0.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, overload và biến cục bộ.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: bản sao giá trị tham số trong lời gọi.
- [Javanotes 9 §9.1](https://math.hws.edu/javanotes/c9/s1.html) — Đã mở: đệ quy, trường hợp cơ sở, xử lý bài toán nhỏ hơn và thuật toán đệ quy.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: kiểm thử, stack trace và quy trình sửa lỗi.
