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
:::recall Nhớ lại một chút
Bạn dùng lại IPO ở [[v1-2-1]], đọc/in ở [[v1-3-2]], nhánh/lặp ở [[v1-4-4]]/[[v1-5-3]], hàm ở [[v1-6-3]], mảng ở [[v1-7-3]] và cách tìm lỗi ở [[v1-10-4]].
:::
:::intuition Hiểu bằng một tình huống gần gũi
Những chữ như “đúng n số”, “khớp đầu tiên” hoặc “không âm” dễ bị bỏ qua nhưng quyết định cả thuật toán và test. Hãy khoanh chúng trước khi viết main. Một vài ca rất nhỏ thường tìm được lỗi mà một lần nhập dữ liệu dài không chỉ ra rõ.
:::
:::figure v1-13-7-h1
Đọc yêu cầu và tự tính ca nhỏ trước; rồi mới viết, biên dịch và tìm lỗi.
:::

## 1. Đọc kỹ một yêu cầu thống kê cụ thể

:::definition Đọc kỹ một yêu cầu thống kê cụ thể
Bài luyện nhận n nguyên trong 0..1000, sau đó đúng n số nguyên trong-1000..1000, không token thừa. Dữ liệu sai in ERROR. n=0 in EMPTY. Có dữ liệu thì in tổng, trung bình hai số lẻ, số nhỏ nhất và số phần tử dương theo định dạng mẫu.

Đây là yêu cầu do website tự đặt để luyện, không phải đề PE chính thức. Khi thi, đọc lại chính xác mẫu in, miền và điều kiện của đề thật; đừng đem nguyên mọi quy ước trong bài này áp sang đề khác.
:::
:::figure v1-13-7-h2
Sau mỗi số, hỏi tổng/min/số đếm đang mô tả những ô nào. Câu trả lời phải khớp phần đã đọc.
:::

## 2. Cộng, tìm nhỏ nhất và đếm trong một vòng

:::definition Cộng, tìm nhỏ nhất và đếm trong một vòng
Với mảng không rỗng, sum bắt đầu 0, min lấy phần tử đầu thật, positive bắt đầu 0. Mỗi lượt đọc một số: cộng vào sum, thay min nếu số ấy nhỏ hơn, tăng positive nếu số ấy>0. Cuối cùng lấy(double)sum/nđể giữ phần lẻ. sum dùng long.

Cách tự kiểm trong lúc duyệt: sau khi xử lý vài ô đầu, sum và positive phải đúng cho đúng những ô ấy; nếu đã xử lý ít nhất một ô thì min phải là số nhỏ nhất trong chúng. Trước lượt đầu, min mới là ứng viên a[0]. Điều được giữ qua từng lượt gọi là bất biến vòng lặp (loop invariant). Đi qua mỗi số một lần mất thời gian tuyến tính; ngoài mảng đầu vào, các biến thống kê chiếm lượng bộ nhớ phụ cố định.
:::

## 3. Tìm tên đầu tiên đúng nội dung

:::definition Tìm tên đầu tiên đúng nội dung
Hàm indexOf nhận mảng chuỗi và target khác null. Nó bắt đầu ô 0, so nội dung, gặp lần đầu thì trả chỉ số ngay; không có thì trả -1. Mẫu cho phép ônull và gọi target.equals(a[i])nên ônull cho false, không làm chương trình lỗi.

Không dùng==để tìm tên vì nó so tham chiếu. Không dùng i<length-1 vì sẽ bỏ ô cuối. Nếu đề nói “đầu tiên”, đừng tiếp tục ghi đè kết quả để vô tình trả lần khớp cuối.
:::

## 4. Tự tập thời gian và lưu bài đúng

:::definition Tự tập thời gian và lưu bài đúng
PE nêu 85 phút và 2–3 tác vụ, cá nhân không AI. Bạn có thể tự tập 10 phút đọc/IPO,10 phút thuật toán/test,50 phút code,15 phút chạy/sửa; đó chỉ là một cách luyện, không phải lịch bắt buộc.

Đọc hết các việc, chọn phần đã hiểu và có thể kiểm trước. Lưu đúng tên file/lớp, biên dịch thường xuyên và tránh thêm prompt/định dạng đề không yêu cầu. Time allocation ghi 2 giờ thi không có nghĩa được tự đổi 85 phút làm bài thành 120 phút.
:::

## 5. Tự kiểm hiểu biết theo từng CLO

:::definition Tự kiểm hiểu biết theo từng CLO
Đừng chỉ tự ghi “đã học”. Với mỗi CLO ở bảng dưới, làm một việc nhỏ không nhìn lời giải và giữ kết quả: giải thích cách chạy, vẽ tham chiếu, viết IPO, tự làm vòng lặp hoặc tái hiện một lỗi.

CLO5,6,7,10 gắn trực tiếp PE; các CLO khác vẫn cần cho việc đọc, hiểu, trình bày và đánh giá trong học kỳ. Nếu chỉ chạy được code mà chưa giải thích được tham số hay điều kiện, hãy quay lại phần đó trước khi luyện đề tiếp.
:::
| CLO | Tự kiểm bằng việc cụ thể |
|---|---|
| CLO1 | Phân loại token, lỗi cú pháp, lỗi ngữ nghĩa; sửa tên/quy ước |
| CLO2 | Giải thích javac→bytecode→JVM/JIT; công cụ và hệ kiểu |
| CLO3 | Vẽ frame/heap, scope, pass-by-value, đệ quy |
| CLO4 | Phân loại biên dịch/môi trường thực thi/logic; chọn normal/invalid/boundary |
| CLO5 | Viết IPO, phân rã, mã giả/lưu đồ, bảng vết |
| CLO6 | Tự viết console với nhánh/lặp và kết quả in ra chính xác |
| CLO7 | Phương thức, mảng, duyệt, tổng hợp, tìm kiếm |
| CLO8 | Lớp đóng gói, constructor, ArrayList đối tượng |
| CLO9 | Nêu giới hạn AI và quy tắc hoạt động được/cấm dùng |
| CLO10 | Tái hiện lỗi, sửa có test, ghi bằng chứng và khai báo việc dùng AI |

## 6. Dùng lỗi để biết mình cần ôn gì

:::definition Dùng lỗi để biết mình cần ôn gì
Khi sai, thử xếp lỗi vào một nhóm: đọc/miền dữ liệu, bỏ ô cuối, chia nguyên, min khởi tạo sai, so tên bằng==, định dạng hoặc dữ liệu cũ bị mất. Mỗi giả thuyết cần một dữ liệu đầu vào nhỏ để kiểm, không sửa nhiều thứ một lúc.

Trước PE, tự làm trọn bài luyện trong điều kiện không AI và canh giờ, rồi xem lại phần yếu theo CLO. Điều kiện dự thi và qua môn ở trang chủ theo syllabus; mẹo làm bài không thay các điều kiện đó.
:::

## Quy tắc và vì sao đúng

:::theorem Sau mỗi lượt, các số thống kê phải mô tả đúng phần đã đọc
**Khi nào dùng được?** Mảng khác null và không rỗng; tổng đủ miền long của bài. min được đặt từ phần tử thật đầu tiên, không đặt tùy tiện bằng 0.

**Điều bạn có thể kết luận.** Duyệt hết n phần tử thì sum là tổng, min là số nhỏ nhất, positive đếm đúng các số>0; trung bình là (double)sum/n. Mảng rỗng cần được xử lý trước khi đọc a[0].

**Thử bỏ một điều kiện xem sao.** Mảng[4,7]mà min ban đầu 0 sẽ trả sai vì 0 không hề nằm trong dữ liệu. Dừng trước ô cuối hoặc chia int trước khi cast cũng làm sai thống kê.
:::
:::proof Vì sao cách này đúng?
Bắt đầu tổng và số đếm bằng 0 là đúng khi chưa cộng số nào. Mỗi lượt chỉ thêm đúng số mới và tăng đếm khi nó dương, nên hai kết quả giữ đúng cho phần đã đọc. Sau lượt đầu, min là phần tử đã đọc; so tiếp với mỗi số mới giữ số nhỏ nhất. Kết thúc vòng lặp, phần đã đọc chính là toàn mảng. Với n=0, phải rẽ sang cách xử lý rỗng trước những bước cần phần tử đầu hoặc phép chia.
:::
:::figure v1-13-7-h3
Kiểm n, đọc đủn số, kiểm miền và không token thừa trước khi in kết quả bình thường.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Viết lại dữ liệu, miền, số token và cách in mà đề yêu cầu.
2. Tính trước ca rỗng, một phần tử, toàn dương, có âm/0 và dữ liệu sai.
3. Viết hàm xử lý rõ ràng, tách khỏi phần đọc khi có thể.
4. Biên dịch từng phần; khi một ca sai, chọn giả thuyết và dữ liệu đầu vào nhỏ để kiểm.
5. Trước nộp, lưu đúng bản mã, kiểm tên/định dạng và tuân điều kiện cá nhân không AI.
:::
:::figure v1-13-7-h4
Mỗi nhóm CLO giúp một phần của công việc; dùng nhiệm vụ cụ thể để biết mình đã làm được hay chưa.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Bài thống kê với số âm, dương và 0 {level=1 dang=D1}
dữ liệu đầu vào là 4 rồi-2,5,5,0. Hãy tính kết quả trước khi chạy.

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
**Cùng đọc mã.** So nội dung an toàn qua targetkhácnull.

1. Ở ô 0, target.equals(null)cho false.
2. Ô 1 có chữJava nên khớp và trả 1 ngay.
3. Ô 2 cũng cóJava nhưng không còn được xét vì cần khớp đầu.

**Tự đối chiếu.** Ca này kiểm cùng lúc null, nội dung và lần xuất hiện đầu, không dựa vào việc hai biến cùng trỏ.

**Đáp số.** Chỉ số `1`.
:::

:::
:::example Ví dụ 6 — Ô cuối và tên không có {level=2 dang=D6}
Trong[A, B, C], tìm C rồi Z.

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
**Cùng đọc mã.** Một vòng duyệt đúng phải tới ôcuối hợp lệ.

1. i đi 0,1,2 nên thấy C ở ô 2.
2. Zkhông khớp ônào.
3. Sau vòng lặp trả -1 cho trường hợp không thấy.

**Tự đối chiếu.** Giữ ca tìm ôcuối để bắt i<length-1 và ca không thấy để kiểm giá trị báo.

**Đáp số.** `2`, `-1`.
:::

:::
:::example Ví dụ 7 — Cast trước hay sau chia {level=3 dang=D7}
Cần tính trung bình 3 và 4. Tại sao hai cách cast cho hai kết quả?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int sum = 3 + 4,
    n = 2;

System.out.println((double) (sum / n));

System.out.print((double) sum / n);
```

:::solution
**Cùng đọc mã.** Phép chia int xảy ra trước nếu bạn đặt cast ngoài cả thương.

1. sum=7, n=2.
2. Bản cũ tính 7/2 bằng int thành 3 rồi đổi thành 3.0.
3. Bản sửa đổi sumthànhdouble trước, nên 7.0/2=3.5.

**Tự đối chiếu.** Không sửa định dạng để che số 3.0; phải sửa kiểu của phép tính trước khi thông tin mất.

**Đáp số.** Bản cũ`3.0`, bản sửa`3.5`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Đặt min=0 cho mọi mảng.
  **Cách nên làm:** Sau khi kiểm không rỗng, lấy phần tử đầu thật làm ứng viên.
- **Cách dễ sai:** Dùng==tìm String vì vài literal đã chạy được.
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

:::note Nhìn trước
Dùng bảng ôn thi và tự đánh giá theo CLO trước khi làm đề luyện.
:::

## Bảng quy tắc và công thức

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

## Tự kiểm tra

:::quiz Câu 1
Trung bình của[2,3]là bao nhiêu?
:::answer 2.5
5 chia 2 bằng 2.5 khi dùng phép chia thực. Chia int trước sẽ mất phần lẻ.
:::
:::
:::quiz Câu 2
Mảng rỗng có thể lấy a[0]để khởi tạo minkhông?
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

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [MOOC.fi Part 3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở mảng, chỉ số, duyệt và tham số mảng.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
