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
PE theo bảng đánh giá: 85 phút, 2–3 tác vụ lập trình/gỡ lỗi, cá nhân, không AI, theo quy ước viết code. Hai bài luyện dưới đây tự đặt, không phải đề hoặc tiêu chí chấm điểm chính thức. Tổng thời lượng thi trong bảng phân bổ thời gian ghi 2 giờ; không đổi 85 phút làm bài thành 120 phút.
:::

## Thử ngay · Tổng hợp ba số trong bài luyện thi

Bài luyện có ba số −2, 5 và 0. Ta muốn biết tổng và có bao nhiêu số dương. Bạn đoán số 0 có được tính là dương không?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int[] values = { -2, 5, 0 };
        int sum = 0;
        int positive = 0;
        for (int i = 0; i < n; i++) {
            sum += values[i];
            if (values[i] > 0) {
                positive++;
            }
        }
        if (n == 0) {
            System.out.println("EMPTY");
        } else {
            System.out.println("SUM=" + sum);
            System.out.println("POSITIVE=" + positive);
        }
    }
}
```

```text
SUM=3
POSITIVE=1
```

1. Với n=3, ta duyệt các ô 0, 1, 2. Trong lần thử này giữ n trong 0..3 vì mảng có ba số.
2. sum đi từ 0 thành −2, rồi 3, rồi vẫn 3.
3. Chỉ 5 thỏa >0, nên positive tăng đúng một lần. Số 0 không dương.
4. Vì có dữ liệu, hai dòng in tổng 3 và số lượng dương 1. Ta kiểm được nhiều điều bằng một mảng rất nhỏ.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Không xét phần tử nào thì nên báo EMPTY hay cố đọc ô đầu để tìm min?

```text
EMPTY
```

Vòng lặp không chạy; nhánh n==0 in EMPTY rồi không làm thống kê. Biên rỗng, số 0 và số âm là những ca cần nghĩ trước khi viết một bài thi, không phải chờ chạy lỗi mới thêm vào.

:::summary Bài này giúp bạn làm được gì?
Ôn thực hành bằng cách làm một bài nhỏ từ đề tới chương trình hoàn chỉnh, không học thuộc một file dài. Ta đọc yêu cầu, tính vài đáp án trước, viết từng phần rồi dùng ca sai để tìm lỗi. Hai bài luyện tập trung vào thống kê mảng và tìm chuỗi, đúng các ý tưởng sẽ còn dùng nhiều lần.
:::

:::goals Sau bài này, bạn có thể
- Tách một đề dài thành đầu vào, đầu ra, giới hạn và từng bước xử lý.
- Viết hàm/mảng/vòng lặp và kiểm các biên trước khi nộp.
- Tìm lỗi bằng dữ liệu làm lộ khác biệt thay vì sửa ngẫu nhiên.
- Tự đánh giá các CLO và luyện trong điều kiện 85 phút, cá nhân, không AI.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Những chữ như “đúng n số”, “khớp đầu tiên” hoặc “không âm” dễ bị bỏ qua nhưng quyết định cả thuật toán và test. Hãy khoanh chúng trước khi viết main. Một vài ca rất nhỏ thường tìm được lỗi mà một lần nhập dữ liệu dài không chỉ ra rõ.
:::

## 1. PE là gì và chia thời gian ra sao

Thi thực hành chiếm **50%** điểm và phải đạt từ 4 trở lên. Đề cương ghi 85 phút, 2–3 bài lập trình hoặc gỡ lỗi, cá nhân, không AI. Kiến thức dùng nhiều nhất: chuỗi, `if`, vòng lặp, phương thức, mảng.

| Phút | Việc |
|---|---|
| 0–10 | đọc **hết** các bài, đánh dấu bài chắc ăn |
| 10–20 | IPO và tính tay cho bài dễ nhất |
| 20–70 | viết, chạy liên tục, xong bài nào thử biên bài đó |
| 70–85 | so mẫu in, dọn dòng in thử, nộp, kiểm file |

Làm bài **chắc nhất trước**. Kẹt quá 10 phút thì để đó, sang bài khác.

:::figure v1-13-7-h1
Đọc yêu cầu và tự tính ca nhỏ trước; rồi mới viết, biên dịch và tìm lỗi.
:::

## 2. Năm mẫu phải viết được khi nhắm mắt

Gần như mọi bài PE đều ghép từ các mẫu này. Tự gõ lại từ trang trắng tới khi không cần nhìn:

```java run
import java.util.Arrays;

public class Main {

    // 1. Tổng và đếm có điều kiện
    static int sumPositive(int[] a) {
        int sum = 0;
        for (int x : a) {
            if (x > 0) sum += x;
        }
        return sum;
    }

    // 2. Lớn nhất: khởi tạo bằng phần tử đầu
    static int max(int[] a) {
        int max = a[0];
        for (int x : a) {
            if (x > max) max = x;
        }
        return max;
    }

    // 3. Tìm tuần tự: return -1 sau vòng lặp
    static int indexOf(int[] a, int key) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == key) return i;
        }
        return -1;
    }

    // 4. Tất cả đều thỏa: gặp cái sai là dừng
    static boolean allPass(int[] a) {
        for (int x : a) {
            if (x < 5) return false;
        }
        return true;
    }

    // 5. Lọc ra mảng mới: đếm trước, chép sau
    static int[] evens(int[] a) {
        int count = 0;
        for (int x : a) if (x % 2 == 0) count++;
        int[] r = new int[count];
        int pos = 0;
        for (int x : a) if (x % 2 == 0) r[pos++] = x;
        return r;
    }

    public static void main(String[] args) {
        int[] a = { 6, -2, 9, 5 };
        System.out.println(
            sumPositive(a) + " " + max(a) + " " + indexOf(a, 9) + " " + allPass(a)
        );
        System.out.println(Arrays.toString(evens(a)));
    }
}
```

```text
20 9 2 false
[6, -2]
```

:::figure v1-13-7-h2
Sau mỗi số, hỏi tổng/min/số đếm đang mô tả những ô nào. Câu trả lời phải khớp phần đã đọc.
:::

## 3. Đề mẫu giải trọn vẹn

**Đề luyện:** “Nhập n (0–1000), rồi n số nguyên. In tổng, trung bình 2 chữ số lẻ, số nhỏ nhất, và số lượng số dương, theo mẫu `sum=..;avg=..;min=..;positive=..`. n = 0 thì in `EMPTY`. n ngoài khoảng thì in `ERROR`.”

**Đọc đề, gạch chân**: khoảng của n, ba loại output, dấu `;` không có dấu cách.

**Tính tay**: `4 | 3 -1 0 6` → tổng 8, trung bình 2.00, min −1, có 2 số dương (số 0 không dương).

**Khung trước, ruột sau.** Viết khung có đủ ba nhánh, chạy thử nhánh dễ:

```java run in="0"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n < 0 || n > 1000) {
            System.out.println("ERROR");
        } else if (n == 0) {
            System.out.println("EMPTY");
        } else {
            System.out.println("(se tinh o day)");
        }
    }
}
```

```text
EMPTY
```

Rồi mới điền phần tính, tách thành phương thức để dễ thử:

```java run in="4|3 -1 0 6"
import java.util.Locale;
import java.util.Scanner;

public class Main {

    static String summarize(int[] a) {
        long sum = 0;
        int min = a[0];
        int positive = 0;
        for (int x : a) {
            sum += x;
            if (x < min) min = x;
            if (x > 0) positive++;
        }
        double avg = (double) sum / a.length;
        return String.format(
            Locale.US,
            "sum=%d;avg=%.2f;min=%d;positive=%d",
            sum,
            avg,
            min,
            positive
        );
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n < 0 || n > 1000) {
            System.out.println("ERROR");
        } else if (n == 0) {
            System.out.println("EMPTY");
        } else {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) {
                a[i] = sc.nextInt();
            }
            System.out.println(summarize(a));
        }
    }
}
```

```text
sum=8;avg=2.00;min=-1;positive=2
```

Mỗi biến một nhiệm vụ, một vòng lặp là đủ. Ca cần thử thêm: một số `1 | -5` (min −5, positive 0), toàn số âm, n = 1001.

:::figure v1-13-7-h3
Kiểm n, đọc đủn số, kiểm miền và không token thừa trước khi in kết quả bình thường.
:::

## 4. Dạng gỡ lỗi

Đề cho code sai và kết quả đúng. Đi theo thứ tự: chạy → chọn dữ liệu **nhỏ nhất** gây sai → xem bốn nơi hay sai nhất: **khởi tạo, cận vòng lặp, phép chia, so sánh**.

Tìm ba lỗi trong đoạn này trước khi xem lời giải:

```java run
public class Main {

    static double averagePass(int[] a) {
        int sum = 0;
        int count = 0;
        for (int i = 0; i < a.length - 1; i++) {
            if (a[i] > 5) {
                sum += a[i];
                count++;
            }
        }
        return sum / count;
    }

    public static void main(String[] args) {
        System.out.println(averagePass(new int[] { 5, 8, 4, 10 }) + " (mong 7.67)");
    }
}
```

```text
8.0 (mong 7.67)
```

1. `a.length - 1` bỏ số cuối (10).
2. `> 5` bỏ điểm đúng 5.
3. `sum / count` chia nguyên, và chia cho 0 khi không ai đạt.

```java run
import java.util.Locale;

public class Main {

    static double averagePass(int[] a) {
        int sum = 0;
        int count = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] >= 5) {
                sum += a[i];
                count++;
            }
        }
        return count == 0 ? 0 : (double) sum / count;
    }

    public static void main(String[] args) {
        System.out.printf(Locale.US, "%.2f%n", averagePass(new int[] { 5, 8, 4, 10 }));
        System.out.printf(Locale.US, "%.2f%n", averagePass(new int[] { 1, 2 }));
    }
}
```

```text
7.67
0.00
```

## 5. Danh sách kiểm trước khi nộp

- Mẫu in: so từng ký tự, dấu cách, chữ hoa, số chữ số lẻ.
- Chia: có cần `(double)` không? Mẫu có thể bằng 0 không?
- Vòng lặp: phần tử đầu và cuối đều được xét?
- `max`, `min`: khởi tạo bằng phần tử đầu?
- Chuỗi: so bằng `equals`?
- `nextInt` rồi `nextLine`: đã dọn dấu Enter?
- Đã xóa dòng in thử, đúng tên lớp và tên file?

:::figure v1-13-7-h4
Mỗi nhóm CLO giúp một phần của công việc; dùng nhiệm vụ cụ thể để biết mình đã làm được hay chưa.
:::

## 6. Kế hoạch ôn 7 ngày

| Ngày | Ôn | Tự làm từ trang trắng |
|---|---|---|
| 1 | [[v1-3-2]], [[v1-3-3]] | bài tập cuối hai bài |
| 2 | [[v1-4-2]], [[v1-4-4]] | máy tính bỏ túi, tiền điện |
| 3 | [[v1-5-3]], [[v1-5-4]] | số nguyên tố, số lớn thứ hai |
| 4 | [[v1-6-2]], [[v1-6-3]] | ba phương thức bất kỳ |
| 5 | [[v1-7-2]], [[v1-7-3]], [[v1-7-4]] | năm mẫu ở mục 2 |
| 6 | Đề luyện dưới đây | canh 85 phút, không mở tài liệu |
| 7 | Chỉ xem lại những chỗ sai | ngủ đủ |

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Đặt min=0 cho mọi mảng.
  **Cách nên làm:** Sau khi kiểm không rỗng, lấy phần tử đầu thật làm ứng viên.
- **Cách dễ sai:** Dùng ==tìm String vì vài literal đã chạy được.
  **Cách nên làm:** Dùng equals và thử cả một String mới có cùng chữ.
- **Cách dễ sai:** Chỉ chạy dữ liệu đẹp.
  **Cách nên làm:** Thêm rỗng,0, âm, biên, thiếu/thừa và sai miền.
- **Cách dễ sai:** Chạy file .class cũ mà quên lưu mã nguồn sẽ nộp.
  **Cách nên làm:** Biên dịch đúng bản mã đang nộp và kiểm lại tên file/lớp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Lỗi biên dịch / môi trường thực thi / logic | Không dịch được / lỗi khi chạy / chạy nhưng sai đặc tả. |
| kết quả dự kiến / kết quả thực tế | Căn cứ từ IPO / kết quả chạy cần đối chiếu. |
| Tổng / trung bình | Tích lũy / chia cho số phần tử khi n > 0. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Bài thống kê với số âm, dương và 0 {level=1 dang=D1}
dữ liệu đầu vào là 4 rồi-2,5,5,0. Hãy tính kết quả trước khi chạy.

```java run
import java.util.Locale;
import java.util.Scanner;

public class Main {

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

    public static void main(String[] args) {
        solve(new Scanner("4 -2 5 5 0"));
    }
}
```

:::solution
```text
sum=8;avg=2.00;min=-2;positive=2
```

**Cùng đọc mã.** Số lượng và dữ liệu đều hợp lệ; 0 không được đếm là dương.

1. Đọc đủ 4 số, không còn token thừa.
2. Tổng-2+5+5+0=8; trung bình 8/4=2.00.
3. Nhỏ nhất là -2. Có hai số 5 dương nên positive=2.

**Tự đối chiếu.** Một bộ số nhỏ kiểm được cả dấu âm, giá trị lặp và số 0.

**Đáp số.** `sum=8;avg=2.00;min=-2;positive=2`.
:::

:::

:::example Ví dụ 2 — Không có số và chỉ có một số {level=2 dang=D2}
So n=0 với n=1 và số-7.

```java run
import java.util.Locale;
import java.util.Scanner;

public class Main {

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

    public static void main(String[] args) {
        solve(new Scanner("0"));
        System.out.println();
        solve(new Scanner("1 -7"));
    }
}
```

:::solution
```text
EMPTY
sum=-7;avg=-7.00;min=-7;positive=0
```

**Cùng đọc mã.** Đừng dùng cùng đường tính cho rỗng và cho dữ liệu thật.

1. n=0 in EMPTY trước khi đọc ôđầu.
2. Một số-7 cho tổng-7 và nhỏ nhất-7.
3. Trung bình là -7.00; không có số dương.

**Tự đối chiếu.** Một phần tử âm không phải dữ liệu rỗng; thông báo và kết quả phải khác.

**Đáp số.** `EMPTY`; sau đó thống kê-7.
:::

:::

:::example Ví dụ 3 — Thiếu số và thừa số đều sai {level=2 dang=D3}
dữ liệu đầu vào thứ nhất khai báo 2 nhưng chỉ có 9; dữ liệu đầu vào thứ hai khai báo 1 nhưng có 9 và 8.

```java run
import java.util.Locale;
import java.util.Scanner;

public class Main {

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

    public static void main(String[] args) {
        solve(new Scanner("2 9"));
        System.out.println();
        solve(new Scanner("1 9 8"));
    }
}
```

:::solution
```text
ERROR
ERROR
```

**Cùng đọc mã.** Số n là cam kết về lượng dữ liệu, không chỉ là gợi ý.

1. Ca đầu hết dữ liệu trước khi đủ 2 số.
2. Ca sau đọc đủ 1 số rồi vẫn còn token 8.
3. Theo yêu cầu mẫu, cả hai đều in ERROR.

**Tự đối chiếu.** Nếu chỉ kiểm kiểu của token đầu, bạn sẽ bỏ sót lỗi thiếu/thừa dữ liệu.

**Đáp số.** Hai dòng `ERROR`.
:::

:::

:::example Ví dụ 4 — Tìm lỗi min=0 {level=2 dang=D4}
Dữ liệu chỉ có 4 và 7. Số nhỏ nhất cần là gì?

```java run
import java.util.Locale;
import java.util.Scanner;

public class Main {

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

    public static void main(String[] args) {
        solve(new Scanner("2 4 7"));
    }
}
```

:::solution
```text
sum=11;avg=5.50;min=4;positive=2
```

**Cùng đọc mã.** Tất cả số dương làm lộ một giá trị khởi tạo 0 sai.

1. Đặt min=a[0]nên bắt đầu 4.
2. So với 7 không thay min.
3. Tổng 11, trung bình 5.50 và có 2 số dương.

**Tự đối chiếu.** Nếu được min=0, hãy hỏi số 0 ấy có xuất hiện ở đâu trong mảng không.

**Đáp số.** `sum=11;avg=5.50;min=4;positive=2`.
:::

:::

:::example Ví dụ 5 — Tìm bằng String mới trong mảng có null {level=2 dang=D5}
Mảng là[null,"Java","Java"], target có cùng chữ nhưng là String mới.

```java run
public class Main {

    static int indexOf(String[] a, String target) {
        if (a == null || target == null) throw new IllegalArgumentException();
        for (int i = 0; i < a.length; i++) if (target.equals(a[i])) return i;
        return -1;
    }

    public static void main(String[] args) {
        String[] a = { null, "Java", "Java" };
        System.out.print(indexOf(a, new String("Java")));
    }
}
```

:::solution
```text
1
```

**Cùng đọc mã.** So nội dung an toàn qua target khác null.

1. Ở ô 0, target.equals(null)cho false.
2. Ô 1 có chữ Java nên khớp và trả 1 ngay.
3. Ô 2 cũng có Java nhưng không còn được xét vì cần khớp đầu.

**Tự đối chiếu.** Ca này kiểm cùng lúc null, nội dung và lần xuất hiện đầu, không dựa vào việc hai biến cùng trỏ.

**Đáp số.** Chỉ số `1`.
:::

:::

:::example Ví dụ 6 — Ô cuối và tên không có {level=2 dang=D6}
Trong[A, B, C], tìm C rồi Z.

```java run
public class Main {

    static int indexOf(String[] a, String target) {
        if (a == null || target == null) throw new IllegalArgumentException();
        for (int i = 0; i < a.length; i++) if (target.equals(a[i])) return i;
        return -1;
    }

    public static void main(String[] args) {
        String[] a = { "A", "B", "C" };
        System.out.println(indexOf(a, "C"));
        System.out.print(indexOf(a, "Z"));
    }
}
```

:::solution
```text
2
-1
```

**Cùng đọc mã.** Một vòng duyệt đúng phải tới ôcuối hợp lệ.

1. i đi 0,1,2 nên thấy C ở ô 2.
2. Z không khớp ônào.
3. Sau vòng lặp trả -1 cho trường hợp không thấy.

**Tự đối chiếu.** Giữ ca tìm ôcuối để bắt i<length-1 và ca không thấy để kiểm giá trị báo.

**Đáp số.** `2`, `-1`.
:::

:::

:::example Ví dụ 7 — Cast trước hay sau chia {level=3 dang=D7}
Cần tính trung bình 3 và 4. Tại sao hai cách cast cho hai kết quả?

```java run
public class Main {

    public static void main(String[] args) {
        int sum = 3 + 4,
            n = 2;
        System.out.println((double) (sum / n));
        System.out.print((double) sum / n);
    }
}
```

:::solution
```text
3.0
3.5
```

**Cùng đọc mã.** Phép chia int xảy ra trước nếu bạn đặt cast ngoài cả thương.

1. sum=7, n=2.
2. Bản cũ tính 7/2 bằng int thành 3 rồi đổi thành 3.0.
3. Bản sửa đổi sum thành double trước, nên 7.0/2=3.5.

**Tự đối chiếu.** Không sửa định dạng để che số 3.0; phải sửa kiểu của phép tính trước khi thông tin mất.

**Đáp số.** Bản cũ`3.0`, bản sửa`3.5`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Viết lại dữ liệu, miền, số token và cách in mà đề yêu cầu.
2. Tính trước ca rỗng, một phần tử, toàn dương, có âm/0 và dữ liệu sai.
3. Viết hàm xử lý rõ ràng, tách khỏi phần đọc khi có thể.
4. Biên dịch từng phần; khi một ca sai, chọn giả thuyết và dữ liệu đầu vào nhỏ để kiểm.
5. Trước nộp, lưu đúng bản mã, kiểm tên/định dạng và tuân điều kiện cá nhân không AI.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

Canh đồng hồ 85 phút cho cả ba bài. Đây là đề tự soạn, không phải đề chính thức.

:::exercise Bài 1. Kiểm mật khẩu {level=2}
Đọc một dòng. In `STRONG` nếu dài từ 8 ký tự, có ít nhất một chữ hoa, một chữ thường và một chữ số. Ngược lại in `WEAK`. Thử `Java2026ok`, `java2026`, `Ab1`.

:::hint
Dùng ba biến `boolean`, duyệt từng ký tự. `Character.isUpperCase(c)`, `isLowerCase(c)`, `isDigit(c)`.
:::

:::solution
```java run
public class Main {

    static String check(String s) {
        boolean upper = false,
            lower = false,
            digit = false;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isUpperCase(c)) upper = true;
            else if (Character.isLowerCase(c)) lower = true;
            else if (Character.isDigit(c)) digit = true;
        }
        return s.length() >= 8 && upper && lower && digit ? "STRONG" : "WEAK";
    }

    public static void main(String[] args) {
        String[] tests = { "Java2026ok", "java2026", "Ab1", "" };
        for (String s : tests) {
            System.out.println("[" + s + "] " + check(s));
        }
    }
}
```

```text
[Java2026ok] STRONG
[java2026] WEAK
[Ab1] WEAK
[] WEAK
```

Khi nộp, thay phần thử trong `main` bằng `System.out.println(check(sc.nextLine()));`.
:::
:::

:::exercise Bài 2. Thống kê bán hàng {level=3}
Đọc `n`, rồi `n` dòng, mỗi dòng gồm tên món (một từ), số lượng, đơn giá. In món có doanh thu cao nhất (bằng nhau thì lấy món đầu), và tổng doanh thu. `n = 0` thì in `EMPTY`. Thử:

```text
3
tra 10 15
banh 4 40
sua 8 20
```

:::hint
Không cần lưu hết vào mảng: giữ tên và doanh thu tốt nhất trong khi đọc. Kiểm `i == 0` để khởi tạo.
:::

:::solution
```java run in="3|tra 10 15|banh 4 40|sua 8 20"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }
        String bestName = "";
        long bestMoney = 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            String name = sc.next();
            int quantity = sc.nextInt();
            int price = sc.nextInt();
            long money = (long) quantity * price;
            total += money;
            if (i == 0 || money > bestMoney) {
                bestName = name;
                bestMoney = money;
            }
        }
        System.out.println("BEST " + bestName + " " + bestMoney);
        System.out.println("TOTAL " + total);
    }
}
```

```text
BEST banh 160
TOTAL 470
```

`banh` và `sua` cùng 160, dùng `>` nên giữ `banh` là món gặp trước.
:::
:::

:::exercise Bài 3. Gỡ lỗi {level=3}
Hàm trả về số từ dài nhất trong câu, nhưng có hai lỗi. Tìm, sửa và viết ca thử lộ từng lỗi.

```java
static String longest(String s) {
    String[] words = s.split(" ");
    String best = "";
    for (int i = 1; i < words.length; i++) {
        if (words[i].length() >= best.length()) {
            best = words[i];
        }
    }
    return best;
}
```

Yêu cầu: trả từ dài nhất, bằng nhau thì lấy từ **đầu tiên**.

:::solution
Lỗi 1: `i = 1` bỏ từ đầu tiên. Thử `"lap trinh"` thì không thấy lỗi, vì từ dài nhất đứng thứ hai. Phải chọn câu có từ dài nhất **đứng đầu**: `"nguyen an"`. Lỗi 2: `>=` lấy từ cuối khi bằng nhau, lộ ra với `"a bbb ccc"`.

```java run
public class Main {

    static String longest(String s) {
        String[] words = s.trim().split("\\s+");
        String best = "";
        for (int i = 0; i < words.length; i++) {
            if (words[i].length() > best.length()) {
                best = words[i];
            }
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(longest("nguyen an") + " mong nguyen");
        System.out.println(longest("a bbb ccc") + " mong bbb");
        System.out.println(longest("  hoc   java ") + " mong java");
    }
}
```

```text
nguyen mong nguyen
bbb mong bbb
java mong java
```

Chọn dữ liệu thử sao cho **mỗi ca chỉ lộ một lỗi** thì mới biết đã sửa đúng cái nào.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Trung bình của[2,3]là bao nhiêu?
:::answer 2.5
5 chia 2 bằng 2.5 khi dùng phép chia thực. Chia int trước sẽ mất phần lẻ.
:::
:::
:::quiz Câu 2
Mảng rỗng có thể lấy a[0]để khởi tạo min không?
:::answer Không
Không có ô 0. Theo quy ước mẫu, in EMPTY trước khi truy cập phần tử.
:::
:::
:::quiz Câu 3
Tìm khớp đầu mà cứ ghi đè chỉ số sau mỗi lần gặp thì sao?
:::answer Không
Bạn có thể trả lần cuối. Nếu yêu cầu lần đầu, return ngay khi tìm thấy.
:::
:::
:::quiz Câu 4
Trong PE, có declaration thì được dùng AI không?
:::answer Không
Không. PE cấm AI; tờ khai không thay quy định của buổi thi.
:::
:::
:::quiz Câu 5
10+10+50+15 phút có vừa 85 phút không?
:::answer Có
Có. Đây là cách tự luyện chia thời gian, không là quy định bắt buộc của đề.
:::
:::
:::quiz Câu 6
CLO nào nhấn mạnh kiểm kết quả, sửa mã và giữ bằng chứng?
:::answer CLO10
CLO10. CLO5 thiên về phân tích/thiết kế, CLO7 về phương thức/mảng; chúng hỗ trợ nhau khi làm bài.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Việc | Quy tắc |
|---|---|
| dữ liệu đầu vào luyện | n∈[0, 1000], đúng n số∈[-1000, 1000], không thừa |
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
| dữ liệu đầu vào validation | kiểm đầu vào |
| loop invariant | bất biến vòng lặp |
| boundary case | ca biên |
| off-by-one error | lỗi lệch một đơn vị |
| self-assessment | tự đánh giá |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Sau mỗi lượt, các số thống kê phải mô tả đúng phần đã đọc
**Khi nào dùng được?** Mảng khác null và không rỗng; tổng đủ miền long của bài. min được đặt từ phần tử thật đầu tiên, không đặt tùy tiện bằng 0.

**Điều bạn có thể kết luận.** Duyệt hết n phần tử thì sum là tổng, min là số nhỏ nhất, positive đếm đúng các số>0; trung bình là (double)sum/n. Mảng rỗng cần được xử lý trước khi đọc a[0].

**Thử bỏ một điều kiện xem sao.** Mảng[4,7]mà min ban đầu 0 sẽ trả sai vì 0 không hề nằm trong dữ liệu. Dừng trước ô cuối hoặc chia int trước khi cast cũng làm sai thống kê.
:::

:::proof Vì sao cách này đúng?
Bắt đầu tổng và số đếm bằng 0 là đúng khi chưa cộng số nào. Mỗi lượt chỉ thêm đúng số mới và tăng đếm khi nó dương, nên hai kết quả giữ đúng cho phần đã đọc. Sau lượt đầu, min là phần tử đã đọc; so tiếp với mỗi số mới giữ số nhỏ nhất. Kết thúc vòng lặp, phần đã đọc chính là toàn mảng. Với n=0, phải rẽ sang cách xử lý rỗng trước những bước cần phần tử đầu hoặc phép chia.
:::
:::

:::recall Nhớ lại một chút
Bạn dùng lại IPO ở [[v1-2-1]], đọc/in ở [[v1-3-2]], nhánh/lặp ở [[v1-4-4]]/[[v1-5-3]], hàm ở [[v1-6-3]], mảng ở [[v1-7-3]] và cách tìm lỗi ở [[v1-10-4]].
:::

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [MOOC.fi Part 3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở mảng, chỉ số, duyệt và tham số mảng.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
