---
id: v1-13-2
section: "13.2"
vol: 1
chapter: 13
title: Lab Two and Repair
titleVi: Lab 2: phương thức, mảng và lớp
sessions: [37, 38]
clo: [CLO7, CLO8, CLO10]
exams: [LAB2]
tag: core
prereq: [v1-7-4, v1-8-4]
next: [v1-13-3]
---

# 13.2 Lab 2: phương thức, mảng và lớp (Lab Two and Repair)

:::note Phạm vi và lưu ý
Lab 2 ở S37 làm cá nhân, không AI; review S38 là sửa học tập, không chấm lại. Syllabus xếp Lab 2 trước chương 8(S39–42) dù bài cần lớp/ArrayList: đọc trước §8.1–8.4. Mẫu dưới đây tự đặt, không thay task sheet chính thức.
:::

## Thử ngay · Tính điểm trung bình mà không chia cho 0

Bạn có ba điểm 6,7,8. n nói có bao nhiêu điểm cần lấy để tính. Với n=3, bạn đoán trung bình là mấy?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int[] scores = { 6, 7, 8 };
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += scores[i];
        }
        if (n == 0) {
            System.out.println("Chua co diem");
        } else {
            double average = (double) sum / n;
            System.out.println("Diem trung binh: " + average);
        }
    }
}
```

```text
Diem trung binh: 7.0
```

1. scores là ba ô mang điểm 6,7,8; chỉ số của chúng là 0,1,2. Trong lần thử này, hãy giữ n trong 0..3 vì mảng chỉ có ba ô.
2. Vòng lặp cộng lần lượt: 0+6=6, rồi 6+7=13, rồi 13+8=21.
3. n khác 0 nên chương trình chia 21 cho 3. Ép sum sang double trước khi chia để không mất phần lẻ ở các bộ điểm khác.
4. Giá trị double được in thành 7.0.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu chưa lấy điểm nào thì chương trình có cố tính 0/0 không?

```text
Chua co diem
```

Không. Vòng lặp không chạy, rồi nhánh n==0 in Chua co diem và bỏ qua phép chia. Mảng rỗng hoặc không có dữ liệu cần một cách xử lý rõ trước khi làm thống kê.

:::summary Bài này giúp bạn làm được gì?
Lab 2 bắt đầu xử lý một tập dữ liệu và chia việc cho các hàm/lớp. Ta dùng tên và điểm của một người làm ví dụ: gom chúng vào Result, rồi tính trung bình hoặc tìm theo tên. Mục tiêu là hiểu dữ liệu đang ở đâu, hàm nhận gì và ca nào cần báo lỗi.
:::
:::goals Sau bài này, bạn có thể
- Tạo lớp nhỏ giữ tên và điểm hợp lệ, chỉ cho đọc những gì cần.
- Viết hàm tính trung bình và tìm tên trên mảng đối tượng.
- Giải thích việc hai biến cùng trỏ mảng và phân biệt sửa ô với gán lại biến.
- Chạy các ca rỗng, một mục, dữ liệu sai rồi ghi cách sửa.
:::
:::recall Nhớ lại một chút
Nếu Lab 2 tới trước khi học lớp, đọc trước [[v1-8-1]]–[[v1-8-4]] theo lưu ý lịch học. Các thuật toán mảng ở [[v1-7-3]] và tham chiếu ở [[v1-7-4]] vẫn được dùng nguyên ý tưởng.
:::
:::intuition Hiểu bằng một tình huống gần gũi
Nếu giữ tên trong một mảng và điểm trong mảng khác, bạn có thể vô tình làm hai mảng lệch hàng. Gộp “An,8” thành một đối tượng giúp chúng đi cùng nhau. Nhưng mảng chứa các đối tượng vẫn cần được điền đủ và kiểm phần tử null.
:::
:::figure v1-13-2-h1
Lớp dữ liệu giữ tên/điểm; hàm xử lý duyệt tập; phần console đọc và in. Mỗi phần làm một việc rõ.
:::

## 1. Gom dữ liệu của một người vào Result

:::definition Gom dữ liệu của một người vào Result
Một kết quả gồm tên và điểm. Trong mẫu, tên không được null hoặc chỉ có khoảng trắng; điểm nguyên phải nằm trong 0..10. Lớp Result giữ hai field private final, kiểm dữ liệu trong hàm tạo (constructor) rồi cho đọc qua getter.

Cách giấu việc sửa trực tiếp giúp bảo vệ quy tắc của đối tượng, gọi là đóng gói (encapsulation). Mẫu không có setter vì chưa có yêu cầu đổi điểm. Nếu thêm setter sau này, nó cũng phải giữ cùng điều kiện hợp lệ.
:::
:::figure v1-13-2-h2
Tạo mảng chỉ tạo các ô tham chiếu. Những ô còn null chưa thể dùng như một người đã có dữ liệu.
:::

## 2. Tạo mảng chưa có nghĩa đã có từng người

:::definition Tạo mảng chưa có nghĩa đã có từng người
`new Result[2]` tạo hai ô tham chiếu, ban đầu đều là null; nó chưa tạo hai Result. Bạn cần tạo từng Result rồi gán vào ô, hoặc viết một mảng đã có các đối tượng. Đừng gọi getter trên một ô còn null.

ArrayList<Result> cũng giữ các tham chiếu nhưng có add, get và size(). Nếu bạn không tự chặn, nó vẫn có thể chứa null. Hãy dùng cấu trúc đề yêu cầu, không đổi sang thư viện khác để tránh thuật toán đang cần luyện.
:::

## 3. Nói trước hàm trung bình và tìm tên nhận gì

:::definition Nói trước hàm trung bình và tìm tên nhận gì
Trong mẫu, average cần mảng khác null, không rỗng và mọi phần tử được duyệt khác null; nó trả số double. Cộng các điểm rồi ép tổng sang double trước khi chia. Miền bài cần bảo đảm tổng không tràn kiểu tích lũy; khi mở rộng dữ liệu lớn phải xem lại kiểu.

find cần mảng và tên tìm khác null. Nó duyệt từ đầu, so nội dung bằng equals, gặp thì trả chỉ số đầu tiên; không gặp thì trả -1. Mẫu kiểm null khi đi qua mỗi ô. Nếu muốn bảo đảm cả phần mảng phía sau kết quả tìm sớm cũng không có null, hãy kiểm toàn mảng trước hoặc nêu tiền điều kiện ấy rõ ràng.
:::

## 4. Chia việc cho lớp dữ liệu, hàm xử lý và màn hình

:::definition Chia việc cho lớp dữ liệu, hàm xử lý và màn hình
Result kiểm một tên/điểm. Hàm quản lý tập chịu việc duyệt, tính hoặc tìm. Phần console đọc dữ liệu, gọi các hàm và in kết quả. Một getter không nên tự hỏi người dùng nhập lại từ bàn phím.

Mỗi lời gọi hàm có tham số riêng. Với mảng, tham số nhận bản sao giá trị tham chiếu: thay một ô của mảng chung được người gọi thấy; cho tham số trỏ sang mảng mới thì không gán lại biến người gọi. Vẽ hai mũi tên giúp bạn theo dõi điều đó.
:::

## 5. Chuẩn bị ca thử trước buổi Lab

:::definition Chuẩn bị ca thử trước buổi Lab
Đừng chỉ thử một danh sách nhiều người. Hãy có một người, không có người, tên không tìm thấy, điểm 0 và 10, tên trống, điểm ngoài miền, mảng null và phần tử null. Ghi kết quả cần có trước khi chạy.

Lab 2 ở S37 là cá nhân, không AI; S38 là buổi sửa học tập, không chấm lại. Syllabus xếp phần lớp/ArrayList ở S39–42 nhưng Lab đã cần dùng, nên có đường đọc trước. Những bài trên website tự đặt, không phải task sheet chính thức.
:::

## Quy tắc và vì sao đúng

:::theorem Chỉ tính trung bình khi có ít nhất một điểm
**Khi nào dùng được?** Mảng khác null, có n>0 phần tử hợp lệ, tổng không tràn kiểu dùng để cộng và phép chia được thực hiện theo số thực.

**Điều bạn có thể kết luận.** Trung bình bằng tổng/n. Nó nằm giữa điểm nhỏ nhất và lớn nhất; nếu chỉ có một điểm thì bằng chính điểm đó.

**Thử bỏ một điều kiện xem sao.** Mảng rỗng không có trung bình theo quy ước này. Tính sum/n bằng int rồi mới ép double có thể làm 7.5 bị cắt thành 7.
:::
:::proof Vì sao cách này đúng?
Nếu mọi điểm từ m tới M, cộng n điểm sẽ cho tổng từ n*m tới n*M. Chia cho n dương đưa kết quả trở lại khoảng m..M. Vì vậy ta cần n>0. Dùng số thực trước phép chia giúp giữ phần lẻ của điểm trung bình.
:::
:::figure v1-13-2-h3
Kiểm rỗng trước. Với một mục, trung bình bằng điểm ấy; với nhiều mục, dùng phép chia thực.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Ghi dữ liệu của một mục, điều kiện hợp lệ và các hàm cần cung cấp.
2. Tính trước đáp án cho nhiều mục, một mục, rỗng và dữ liệu sai.
3. Viết lớp Result trước, rồi viết hàm tính/tìm không phụ thuộc bàn phím.
4. Chạy từng hàm với dữ liệu cố định; vẽ mảng khi có nhiều biến cùng trỏ.
5. Ghép phần đọc/in, nộp mã và bảng thử; sau nhận xét giữ lại ca lỗi để kiểm lần sau.
:::
:::figure v1-13-2-h4
Thay ô qua tham số sửa mảng chung. Gán tham số tới mảng mới chỉ đổi biến trong lời gọi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tạo một kết quả hợp lệ {level=1 dang=D1}
Tạo Result cho An với điểm 8 rồi đọc lại bằng getter.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result r = new Result("An", 8);

System.out.print(r.getName() + ":" + r.getScore());
```

:::solution
**Cùng đọc mã.** Constructor kiểm dữ liệu trước khi lưu vào field.

1. Tên An không trống và điểm 8 nằm trong 0..10.
2. Hai field nhận dữ liệu và được giữ riêng cho đối tượng r.
3. Getter lấy lại tên và điểm của r để ghép thành An: 8.

**Tự đối chiếu.** Đọc dữ liệu qua giao diện lớp, không truy cập trực tiếp field private.

**Đáp số.** `An:8`.
:::

:::
:::example Ví dụ 2 — Hai điểm có trung bình lẻ {level=2 dang=D2}
Mảng có An được 8 và Binh được 7. Trung bình bao nhiêu?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 8), new Result("Binh", 7) };

System.out.print(average(a));
```

:::solution
**Cùng đọc mã.** Cộng điểm trước rồi dùng phép chia thực.

1. Getter cho hai số 8 và 7, tổng là 15.
2. Mảng có 2 mục.
3. (double)sum/2 cho 7.5, không phải 7.

**Tự đối chiếu.** Kết quả nằm giữa 7 và 8; nếu được 7.0, hãy xem cast đặt trước hay sau phép chia.

**Đáp số.** `7.5`.
:::

:::
:::example Ví dụ 3 — Tìm bằng nội dung tên {level=2 dang=D3}
Tìm Binh bằng một đối tượng String mới, rồi tìm Chi không có trong mảng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 8), new Result("Binh", 7) };

System.out.println(find(a, new String("Binh")));

System.out.print(find(a, "Chi"));
```

:::solution
**Cùng đọc mã.** Hai chuỗi khác đối tượng vẫn có thể cùng nội dung.

1. An không khớp Binh.
2. Binh ở ô 1 khớp bằng equals nên trả 1.
3. Chi không khớp ô nào, nên trả -1 sau vòng lặp.

**Tự đối chiếu.** Không dùng == để thay equals; ca new String sẽ giúp phát hiện nhầm lẫn.

**Đáp số.** `1`, `-1`.
:::

:::
:::example Ví dụ 4 — Một điểm bằng 0 {level=1 dang=D4}
Mảng chỉ có An với điểm 0. Đây có phải “chưa có dữ liệu” không?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 0) };

System.out.print(average(a));
```

:::solution
**Cùng đọc mã.** 0 là một điểm hợp lệ và mảng vẫn có một mục.

1. n=1, tổng=0.
2. Phép chia thực 0/1 cho 0.0.
3. Không đi vào nhánh mảng rỗng.

**Tự đối chiếu.** Phân biệt một điểm 0 với không có điểm nào; hai tình huống cần kết quả khác.

**Đáp số.** `0.0`.
:::

:::
:::example Ví dụ 5 — Mảng rỗng không được chia {level=2 dang=D5}
Gọi average với mảng không có phần tử.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(average(new Result[] {}));
```

:::solution
**Cùng đọc mã.** Không có số lượng dương để tính trung bình theo hợp đồng mẫu.

1. length bằng 0.
2. Điều kiện chặn chạy trước vòng tính.
3. Hàm báo IllegalArgumentException thay vì tự trả 0 hoặc tạo kết quả không có nghĩa.

**Tự đối chiếu.** Đường lỗi là một phần được thiết kế trước, không phải cứ tránh crash là tự chọn số 0.

**Đáp số.** `IllegalArgumentException`.
:::

:::
:::example Ví dụ 6 — Từ chối điểm 11 ngay lúc tạo {level=2 dang=D6}
Có thể tạo Result của An với điểm 11 không?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
new Result("An", 11);
```

:::solution
**Cùng đọc mã.** Điểm sai miền phải bị chặn trước khi đưa vào tập.

1. Constructor thấy 11>10.
2. Nó ném IllegalArgumentException.
3. Không có một Result hợp lệ với điểm 11 được thêm vào mảng.

**Tự đối chiếu.** Cùng quy tắc phải áp dụng nếu sau này bạn cho phép thay đổi điểm.

**Đáp số.** `IllegalArgumentException`.
:::

:::
:::example Ví dụ 7 — Sửa qua một tên rồi gán tên ấy sang mảng khác {level=3 dang=D7}
a và b cùng tới mảng một mục. Sau hai thay đổi, a còn thấy tên nào?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 8) };

Result[] b = a;

b[0] = new Result("Chi", 9);

System.out.println(a[0].getName());

b = new Result[] { new Result("Dung", 5) };

System.out.print(a[0].getName());
```

:::solution
**Cùng đọc mã.** Sửa ô của mảng chung và gán lại biến b là hai việc.

1. b[0]=Result("Chi",9) thay ô 0 của mảng mà a cũng trỏ tới.
2. Vì vậy a đọc thấy Chi.
3. b được gán sang mảng có Dung, nhưng a vẫn ở mảng cũ; a tiếp tục thấy Chi.

**Tự đối chiếu.** Vẽ hai mảng và hai mũi tên sau lệnh new thứ hai để không kéo a theo b.

**Đáp số.** `Chi`, `Chi`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** new Result[3] đã tạo ba người.
  **Cách nên làm:** Mới có ba ô null; tạo từng Result trước khi gọi getter.
- **Cách dễ sai:** Ép (double)(sum/n) sẽ giữ phần lẻ.
  **Cách nên làm:** Ép sum trước: (double)sum/n.
- **Cách dễ sai:** So tên bằng ==.
  **Cách nên làm:** So nội dung với equals và có ca String mới.
- **Cách dễ sai:** Mảng rỗng cũng cho trung bình 0.
  **Cách nên làm:** Trong mẫu này rỗng bị từ chối; điểm 0 thật vẫn là dữ liệu hợp lệ.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Result / Result [] | Một kết quả / tập tham chiếu tới kết quả. |
| length / size() | Mảng / ArrayList. |
| Không thấy / đầu vào sai | Trả-1 / ném lỗi theo hợp đồng. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Tác vụ | Hợp đồng |
|---|---|
| Constructor | name không null/blank; 0≤score≤10 |
| average | n>0; (double)sum/n |
| find | equals, trả chỉ số khớp đầu hoặc -1 |
| Duyệt | 0≤i<length |
| Alias | Sao chép tham chiếu không sao chép đối tượng |
| Nộp Lab 2 | mã nguồn + test bằng chứng; cá nhân, không AI |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| array of objects | mảng đối tượng |
| invariant | bất biến |
| constructor | hàm tạo |
| aggregation | tổng hợp |
| aliasing | nhiều biến cùng trỏ |
| encapsulation | đóng gói |

## Tự kiểm tra

:::quiz Câu 1
Sau new Result[1], a[0] đã là một Result chưa?
:::answer null
Chưa. Ô đó đang null; bạn cần gọi constructor rồi gán một đối tượng vào ô.
:::
:::
:::quiz Câu 2
Điểm 6 và 9 có trung bình bao nhiêu?
:::answer 7.5
(6+9)/2.0 bằng 7.5. Ép trước chia hoặc chia cho số thực để giữ phần lẻ.
:::
:::
:::quiz Câu 3
Vì sao bài Lab này có đường đọc trước chương lớp?
:::answer Đề Lab 2 yêu cầu lớp/ArrayList
Vì lịch S37 đã cần lớp/ArrayList, trong khi các buổi S39–42 mới dạy phần ấy. Đây là chỗ cần chuẩn bị trước của syllabus.
:::
:::
:::quiz Câu 4
Các ca thường đạt rồi thì có thể bỏ ca mảng rỗng không?
:::answer Không
Không. Rỗng là biên quan trọng; bạn cần quyết định và kiểm hành vi trước khi truy cập ô đầu hoặc chia.
:::
:::
:::quiz Câu 5
find không tìm thấy tên thì trả gì trong mẫu?
:::answer -1
-1. Chỉ số hợp lệ bắt đầu từ 0 nên giá trị này dùng để báo không có kết quả.
:::
:::
:::quiz Câu 6
Có khai báo AI thì được dùng trong Lab 2 không?
:::answer Không
Không. Lab 1 và Lab 2 cấm AI; tờ khai không đổi quy tắc của hoạt động này.
:::
:::

## Nguồn đối chiếu

- [MOOC.fi Part 4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở lớp, đối tượng, trạng thái/behavior và constructor.
- [MOOC.fi Part 3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở mảng, chỉ số, duyệt và tham số mảng.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
