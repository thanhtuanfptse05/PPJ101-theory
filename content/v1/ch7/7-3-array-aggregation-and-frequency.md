---
id: v1-7-3
section: "7.3"
vol: 1
chapter: 7
title: Array Aggregation and Frequency
titleVi: Đếm, tổng hợp, cực trị, tần suất
sessions: [34]
clo: [CLO5, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-7-2]
next: [v1-7-4]
---

# 7.3 Đếm, tổng hợp, cực trị, tần suất (Array Aggregation and Frequency)

## Thử ngay · Cộng thời gian học ba ngày

Bạn học 15, 20 và 10 phút trong ba ngày. Hãy đoán tổng và trung bình trước khi chạy.

```java
public class Main {

    public static void main(String[] args) {
        int[] minutes = { 15, 20, 10 };
        int total = 0;
        for (int value : minutes) {
            total += value;
        }
        System.out.println("Tổng: " + total);
        System.out.println("Trung bình: " + (double) total / minutes.length);
    }
}
```

```text
Tổng: 45
Trung bình: 15.0
```

total đi từ 0 thành 15, 35, rồi 45. Mỗi lượt += cộng đúng số phút mới vào tổng cũ.

Mảng có ba ô nên lấy 45 chia 3. (double) khiến phép chia giữ phần lẻ khi cần, nên kết quả ở đây in là 15.0.

**Thử sửa.** Đổi `int[] minutes = { 15, 20, 10 };` thành `int[] minutes = { 15, 20, 25 };`. Ngày cuối tăng lên 25 phút thì hai dòng thay đổi thế nào?

```text
Tổng: 60
Trung bình: 20.0
```

Ngày cuối tăng 15 phút, tổng thành 60. Chia 60 cho ba ngày được 20.0. Nhưng nếu không có ngày nào, ta phải xử lý trước khi chia; phần dưới sẽ làm rõ.

:::summary Bài này giúp bạn làm gì?
Một vòng lặp có thể đếm, cộng, lấy trung bình và tìm min/max. Chỗ dễ sai là giá trị khởi đầu và dữ liệu biên. Bạn sẽ hiểu lý do chọn từng cách, thay vì nhớ một mẫu cho mọi bài.
:::

:::goals Học xong, bạn tự làm được
- Viết đếm, tổng, trung bình và cực trị.
- Xử lý dữ liệu rỗng, âm và số lớn.
- Lập bảng tần suất khi miền giá trị đã biết.
:::

:::intuition Hình dung trước khi đọc tên gọi
Đọc thêm một ngày học thì bạn cộng số phút ấy vào tổng cũ. Nhưng chưa đọc ngày nào thì chưa có ngày dài nhất để chọn. Vì vậy tổng và max không nên được khởi tạo theo cùng một thói quen.
:::

## 1. Đi qua một lần, nhớ vài con số

Phần lớn bài về mảng là: đi qua từng ô, cập nhật một vài biến. Chỉ cần nhận ra mỗi câu hỏi cần **biến gì**, **bắt đầu bằng gì**, **cập nhật thế nào**.

```java run
public class Main {

    public static void main(String[] args) {
        int[] minutes = { 30, 0, 45, 60, 0 };
        int sum = 0;
        int studied = 0;
        for (int m : minutes) {
            sum += m;
            if (m > 0) {
                studied++;
            }
        }
        System.out.println("Tong " + sum + " phut trong " + studied + " ngay");
    }
}
```

```text
Tong 135 phut trong 3 ngay
```

| Hỏi | Biến | Bắt đầu | Mỗi ô |
|---|---|---|---|
| Tổng | `sum` | `0` | `sum += x` |
| Đếm theo điều kiện | `count` | `0` | nếu thỏa thì `count++` |
| Lớn nhất | `max` | `a[0]` | nếu `x > max` thì `max = x` |
| Nhỏ nhất | `min` | `a[0]` | nếu `x < min` thì `min = x` |
| Vị trí lớn nhất | `best` | `0` | nếu `a[i] > a[best]` thì `best = i` |

:::figure v1-7-3-h1
Mỗi lượt chỉ bổ sung phần tử mới; không đặt sum=0 bên trong vòng.
:::

## 2. Trung bình và mảng rỗng

```java run
public class Main {

    static double average(int[] a) {
        if (a.length == 0) {
            throw new IllegalArgumentException("mang rong");
        }
        int sum = 0;
        for (int x : a) {
            sum += x;
        }
        return (double) sum / a.length;
    }

    public static void main(String[] args) {
        System.out.println(average(new int[] { 7, 8 }));
        System.out.println(average(new int[0]));
    }
}
```

```text
7.5
Exception in thread "main" java.lang.IllegalArgumentException: mang rong
	at Main.average(Main.java:5)
	at Main.main(Main.java:16)
```

Mảng rỗng không có trung bình. Tùy đề mà ném lỗi, in “không có dữ liệu” hoặc trả giá trị quy ước. Nếu quên kiểm, `(double) 0 / 0` cho ra `NaN` (không phải số) và lặng lẽ làm hỏng các phép tính sau.

:::figure v1-7-3-h4
Tách trường hợp không có dữ liệu trước phép chia.
:::

## 3. Lớn nhất, nhỏ nhất và vị trí

```java run
public class Main {

    public static void main(String[] args) {
        int[] temps = { -7, -2, -9, -2 };
        int best = 0;
        for (int i = 1; i < temps.length; i++) {
            if (temps[i] > temps[best]) {
                best = i;
            }
        }
        System.out.println(
            "Am nhat trong tuan: " + temps[best] + " do, ngay thu " + (best + 1)
        );
    }
}
```

```text
Am nhat trong tuan: -2 do, ngay thu 2
```

Nhớ **vị trí** `best` thay vì giá trị, vì từ vị trí lấy được giá trị. Khởi tạo bằng ô đầu tiên nên số âm vẫn đúng. Khi in cho người đọc thì `best + 1`, vì người ta đếm từ 1.

:::figure v1-7-3-h2
Khởi tạo bằng phần tử đầu bảo đảm ứng viên thuộc dữ liệu.
:::

## 4. Bảng tần suất: đếm nhiều thứ cùng lúc

Khảo sát chấm 1 đến 5 sao, cần biết mỗi mức có bao nhiêu phiếu. Dùng 5 biến đếm thì rườm rà. Ý tưởng: dùng **một mảng đếm**, trong đó **chỉ số chính là giá trị cần đếm**.

```java run
public class Main {

    public static void main(String[] args) {
        int[] votes = { 5, 3, 5, 4, 1, 5, 3 };
        int[] freq = new int[6];
        for (int v : votes) {
            freq[v]++;
        }
        for (int star = 1; star <= 5; star++) {
            System.out.println(star + " sao: " + freq[star] + " phieu");
        }
    }
}
```

```text
1 sao: 1 phieu
2 sao: 0 phieu
3 sao: 2 phieu
4 sao: 1 phieu
5 sao: 3 phieu
```

`freq[v]++` khi `v = 5` nghĩa là: vào ngăn số 5, tăng số trong đó lên 1. Theo dõi:

| Đọc phiếu | Ngăn được tăng | freq[1..5] |
|---|---|---|
| 5 | 5 | 0 0 0 0 1 |
| 3 | 3 | 0 0 1 0 1 |
| 5 | 5 | 0 0 1 0 2 |
| 4 | 4 | 0 0 1 1 2 |
| 1 | 1 | 1 0 1 1 2 |

Vì sao `new int[6]` chứ không phải 5? Vì cần ngăn số 5, mà mảng 5 ô chỉ có ngăn 0 tới 4. Ngăn 0 bỏ trống không dùng.

:::figure v1-7-3-h3
Giá trị x được dùng như chỉ số, nên miền dữ liệu là điều kiện thiết yếu.
:::

Dữ liệu lạ (số 7, số âm) sẽ gây lỗi ra ngoài mảng, nên lọc trước: `if (v >= 1 && v <= 5)`.

Đếm chữ cái cũng cùng ý tưởng, đổi chữ thành số bằng `c - 'a'`:

```java run
public class Main {

    public static void main(String[] args) {
        String text = "banana";
        int[] freq = new int[26];
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            freq[c - 'a']++;
        }
        for (int i = 0; i < 26; i++) {
            if (freq[i] > 0) {
                System.out.println((char) ('a' + i) + ": " + freq[i]);
            }
        }
    }
}
```

```text
a: 3
b: 1
n: 2
```

## 5. Kiểm lại kết quả

Vài phép thử nhanh bắt được phần lớn lỗi:

- Tổng các ngăn trong `freq` phải bằng số phiếu hợp lệ.
- Trung bình phải nằm giữa `min` và `max`.
- Thử mảng 1 phần tử, mảng toàn số âm, mảng các số bằng nhau.
- Tổng nhiều số lớn thì dùng `long`: ba số 1 tỷ cộng lại đã vượt `int`.

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Đặt max = 0 cho mọi dãy. **Hãy sửa thế này:** Nếu không rỗng, bắt đầu từ a[0].
- **Dễ viết nhầm:** Ép kiểu sau sum / n. **Hãy sửa thế này:** Ép một toán hạng trước khi chia.
- **Dễ viết nhầm:** Dùng freq[x] mà chưa kiểm x. **Hãy sửa thế này:** Kiểm 0 <= x < số ô trước.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Đếm / tổng | Cộng 1 khi thỏa / cộng giá trị. |
| Tổng rỗng / min rỗng | Tổng bằng 0 / không có min theo quy ước này. |
| > / >= khi cực trị | Giữ lần đầu / đổi sang lần cuối khi bằng. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Đếm phần tử dương {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int c = 0;
        for (int x : new int[] { -2, 4, 0, 7 }) if (x > 0) c++;
        System.out.print(c);
    }
}
```

:::solution
```text
2
```

Chỉ 4 và 7 lớn hơn 0, mỗi số làm c tăng một lần. -2 và 0 không thỏa nên không tăng. Từ 0, c thành 2.

**Kết quả để đối chiếu.** Chương trình in: `2`.
:::

:::

:::example Ví dụ 2 — Tổng và trung bình {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        int[] a = { 4, 7, 2 };
        long sum = 0;
        for (int x : a) sum += x;
        System.out.println(sum);
        System.out.printf(Locale.ROOT, "%.2f", (double) sum / a.length);
    }
}
```

:::solution
```text
13
4.33
```

Cộng 4 + 7 + 2 được 13. Chia cho ba ô sau khi ép sang double, rồi định dạng hai chữ số thập phân, được 4.33.

**Kết quả để đối chiếu.** Chương trình in: `13` rồi `4.33`.
:::

:::

:::example Ví dụ 3 — Không có trung bình {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = {};
        long sum = 0;
        for (int x : a) sum += x;
        System.out.print(
            a.length == 0 ? "EMPTY" : Double.toString((double) sum / a.length)
        );
    }
}
```

:::solution
```text
EMPTY
```

Vòng không chạy nên sum vẫn 0, nhưng không được lấy đó chia cho số ô 0. Điều kiện length == 0 chọn EMPTY trước phép chia.

**Kết quả để đối chiếu.** Chương trình in: `EMPTY`.
:::

:::

:::example Ví dụ 4 — Cực trị toàn âm {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { -8, -3, -5 };
        int min = a[0],
            max = a[0];
        for (int i = 1; i < a.length; i++) {
            min = Math.min(min, a[i]);
            max = Math.max(max, a[i]);
        }
        System.out.println(min);
        System.out.print(max);
    }
}
```

:::solution
```text
-8
-3
```

Bắt đầu min = max = -8. Gặp -3 thì max đổi; gặp -5 thì nó nằm giữa hai cực trị nên không đổi. Hai kết quả đều thuộc dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `-8` rồi `-3`.
:::

:::

:::example Ví dụ 5 — Vị trí cực đại đầu {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 2, 9, 9, 1 };
        int p = 0;
        for (int i = 1; i < a.length; i++) if (a[i] > a[p]) p = i;
        System.out.print(p);
    }
}
```

:::solution
```text
1
```

Ô 1 chứa 9 lớn hơn 2 nên p đổi thành 1. Ô 2 cũng là 9 nhưng điều kiện > không đúng khi bằng, nên p giữ 1: lần đầu có max.

**Kết quả để đối chiếu.** Chương trình in: `1`.
:::

:::

:::example Ví dụ 6 — Tần suất {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] f = new int[4];
        for (int x : new int[] { 3, 1, 3, 0, 1 }) f[x]++;
        System.out.print(Arrays.toString(f));
    }
}
```

:::solution
```text
[1, 2, 0, 2]
```

Tăng ô 0 một lần, ô 1 hai lần, ô 3 hai lần; ô 2 không tăng. Tổng 1 + 2 + 0 + 2 là 5, khớp số dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `[1, 2, 0, 2]`.
:::

:::

:::example Ví dụ 7 — Tránh tràn tổng int {level=2 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 2000000000, 2000000000 };
        long sum = 0;
        for (int x : a) sum += x;
        System.out.print(sum);
    }
}
```

:::solution
```text
4000000000
```

Hai số 2 tỉ cộng thành 4 tỉ, vượt giới hạn int dù mỗi số riêng vẫn hợp lệ. sum là long ngay từ đầu nên phép cộng trong ví dụ chứa được kết quả này.

**Kết quả để đối chiếu.** Chương trình in: `4000000000`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chốt thống kê cần tính và cách báo khi rỗng.
2. Chọn kiểu đủ rộng, khởi tạo ngoài vòng.
3. Đọc từng ô và cập nhật đúng ý nghĩa của từng biến.
4. Chỉ chia khi có dữ liệu và ép kiểu trước chia nếu cần phần lẻ.
5. Tính tay một dãy nhỏ, rồi thử âm, rỗng, một ô và số lớn.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Trên trung bình {level=1}
Cho `{6, 8, 5, 9, 7}`. Tính trung bình rồi đếm số bạn có điểm **cao hơn** trung bình.

:::hint
Cần hai lần duyệt: lần một tính trung bình, lần hai mới so được.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 6, 8, 5, 9, 7 };
        int sum = 0;
        for (int x : a) {
            sum += x;
        }
        double avg = (double) sum / a.length;
        int above = 0;
        for (int x : a) {
            if (x > avg) {
                above++;
            }
        }
        System.out.println("TB " + avg + ", tren TB: " + above);
    }
}
```

```text
TB 7.0, tren TB: 2
```

Trong lần duyệt đầu chưa biết trung bình cuối cùng, nên không gộp hai việc lại được.
:::
:::

:::exercise Bài 2. Điểm xuất hiện nhiều nhất {level=2}
Điểm từ 0 đến 10. Với `{7, 5, 7, 9, 5, 7}`, in điểm xuất hiện nhiều nhất và số lần. Kết quả: 7, 3 lần.

:::hint
Lập bảng tần suất 11 ngăn, rồi tìm **vị trí** ngăn lớn nhất. Vị trí đó chính là điểm.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int[] scores = { 7, 5, 7, 9, 5, 7 };
        int[] freq = new int[11];
        for (int s : scores) {
            freq[s]++;
        }
        int best = 0;
        for (int i = 1; i < freq.length; i++) {
            if (freq[i] > freq[best]) {
                best = i;
            }
        }
        System.out.println(best + " xuat hien " + freq[best] + " lan");
    }
}
```

```text
7 xuat hien 3 lan
```
:::
:::

:::exercise Bài 3. Doanh thu theo tháng {level=3}
Có `int[] month = {1, 3, 1, 2, 3, 3}` và `int[] money = {50, 20, 30, 40, 10, 60}` (hai mảng song song). In tổng tiền từng tháng 1 đến 3.

:::hint
Giống bảng tần suất, nhưng thay vì `++` thì cộng thêm tiền: `total[month[i]] += money[i]`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int[] month = { 1, 3, 1, 2, 3, 3 };
        int[] money = { 50, 20, 30, 40, 10, 60 };
        int[] total = new int[4];
        for (int i = 0; i < month.length; i++) {
            total[month[i]] += money[i];
        }
        for (int m = 1; m <= 3; m++) {
            System.out.println("Thang " + m + ": " + total[m]);
        }
    }
}
```

```text
Thang 1: 80
Thang 2: 40
Thang 3: 90
```

Phải dùng vòng lặp chỉ số vì cần cùng một `i` cho cả hai mảng.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Max của [-3, -1] là gì? Có được trả 0 không?

:::answer −1
Là -1; 0 không thuộc dãy nên không được tự đưa vào.
:::
:::
:::quiz Câu 2
Trung bình 2 và 5 cần giữ phần lẻ nào?

:::answer 3,5
Tổng 7 chia 2 bằng 3,5; chia nguyên sẽ mất 0,5.
:::
:::
:::quiz Câu 3
Tổng dãy rỗng theo phép cộng bằng gì?

:::answer 0
Bằng 0 vì chưa cộng thêm gì. Đừng suy ra trung bình dãy rỗng cũng bằng 0.
:::
:::
:::quiz Câu 4
Dữ liệu [1, 1, 0] có bảng tần suất cho 0 và 1 thế nào?

:::answer [1,2]
Ô 0 đếm một số 0; ô 1 đếm hai số 1, nên [1, 2].
:::
:::
:::quiz Câu 5
Vì sao tổng int có thể sai dù mọi phần tử vừa int?

:::answer Tràn kiểu
Nhiều phần tử cộng lại có thể vượt giới hạn kiểu. Chọn kiểu theo kết quả lớn nhất có thể có.
:::
:::
:::quiz Câu 6
Muốn lấy min bằng a[0] trong mảng rỗng thì thiếu bước gì?

:::answer Không
Bạn chưa kiểm có ô đầu hay không. Cần từ chối hoặc báo không có dữ liệu theo hợp đồng.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Cần gì? | Cập nhật thế nào? |
|---|---|
| Đếm theo điều kiện | Thỏa thì count++ |
| Tổng | sum += x; ban đầu sum = 0 |
| Trung bình | (double) sum / n, n > 0 |
| Min/max | Khởi tạo a[0], cần mảng không rỗng |
| Tần suất | freq[x]++, với 0 <= x < m |
| Chi phí | Một lượt O(n); bảng m ô dùng thêm O(m) |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| aggregation | tổng hợp |
| counter | bộ đếm |
| accumulator | biến tích lũy |
| frequency | tần suất |
| overflow | tràn số |
| mean | trung bình |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Mỗi ô được xét một lần; khởi tạo đúng; phép tính không tràn; chỉ lấy min/max khi có phần tử.

**Điều bạn có thể tin vào.** Khi đi hết, biến tổng hợp mô tả toàn bộ dãy đã đọc.

**Nếu làm sai điều kiện.** max = 0 có thể sai với toàn âm; sum / n bằng int có thể mất phần lẻ.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Tổng của vùng chưa đọc gì là 0. Mỗi lượt cộng đúng phần tử mới nên giữ đúng tổng của phần đã đọc. Đi đến cuối là tổng toàn dãy. Min/max cũng giữ ý nghĩa tương tự nếu bắt đầu bằng phần tử thật.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-7-2]].
:::

## Nguồn đối chiếu

- [Javanotes9 §7.2](https://math.hws.edu/javanotes/c7/s2.html) — Đã mở phần xử lý mảng và biên khi truy cập phần tử kề nhau.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
