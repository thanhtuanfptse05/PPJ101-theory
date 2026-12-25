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

:::intuition Hiểu bằng một tình huống gần gũi
Nếu giữ tên trong một mảng và điểm trong mảng khác, bạn có thể vô tình làm hai mảng lệch hàng. Gộp “An,8” thành một đối tượng giúp chúng đi cùng nhau. Nhưng mảng chứa các đối tượng vẫn cần được điền đủ và kiểm phần tử null.
:::

## 1. Lab 2 kiểm điều gì

Buổi 37, cá nhân, không AI. Phải kết hợp **phương thức + mảng (hoặc ArrayList) + lớp**. Lịch xếp Lab 2 **trước** chương lớp và đối tượng, nên cần đọc trước [[v1-8-1]], [[v1-8-2]], [[v1-8-3]] và [[v1-8-4]].

Hầu hết đề có cùng khung: **một lớp dữ liệu**, **một nhóm phương thức xử lý**, **một `main` đọc và in**.

:::figure v1-13-2-h1
Lớp dữ liệu giữ tên/điểm; hàm xử lý duyệt tập; phần console đọc và in. Mỗi phần làm một việc rõ.
:::

## 2. Làm mẫu từng bước

**Đề luyện:** “Lớp `Result` gồm tên và điểm (0–10). Viết phương thức tính trung bình, tìm vị trí theo tên, và lấy tên người điểm cao nhất.”

**Bước 1. Lớp dữ liệu.** Trường `private`, kiểm trong hàm tạo, có getter:

```java run
public class Main {

    public static void main(String[] args) {
        Result r = new Result("An", 8);
        System.out.println(r.getName() + " " + r.getScore());
        try {
            new Result("Binh", 11);
        } catch (IllegalArgumentException e) {
            System.out.println("Tu choi: " + e.getMessage());
        }
    }
}

class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Ten trong");
        }
        if (score < 0 || score > 10) {
            throw new IllegalArgumentException("Diem sai: " + score);
        }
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
```

```text
An 8
Tu choi: Diem sai: 11
```

Chạy được rồi mới sang bước 2. Đừng viết hết 80 dòng rồi mới biên dịch lần đầu.

**Bước 2. Từng phương thức, mỗi cái thử ngay.**

```java run
import java.util.Locale;
public class Main {
    static double average(Result[] list) {
        if (list.length == 0) {
            throw new IllegalArgumentException("Danh sach rong");
        }
        int sum = 0;
        for (Result r : list) {
            sum += r.getScore();
        }
        return(double) sum / list.length;
    }
    static int indexOf(Result[] list, String name) {
        for (int i = 0; i < list.length; i++) {
            if (list[i].getName().equals(name)) {
                return i;
            }
        }
        return - 1;
    }
    static String topName(Result[] list) {
        int best = 0;
        for (int i = 1; i < list.length; i++) {
            if (list[i].getScore() > list[best].getScore()) {
                best = i;
            }
        }
        return list[best].getName();
    }
    public static void main(String[] args) {
        Result[] list = {
            new Result("An", 8), new Result("Binh", 5), new Result("Chi", 9)
        };
        System.out.printf(Locale.US, "TB %.2f (mong 7.33)%n", average(list));
        System.out.println("Binh o vi tri " + indexOf(list, "Binh") + " (mong 1)");
        System.out.println("Dung o vi tri " + indexOf(list, "Dung") + " (mong -1)");
        System.out.println("Cao nhat " + topName(list) + " (mong Chi)");
    }
}
class Result {
    private final String name;
    private final int score;
    Result(String name, int score) {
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
```

```text
TB 7.33 (mong 7.33)
Binh o vi tri 1 (mong 1)
Dung o vi tri -1 (mong -1)
Cao nhat Chi (mong Chi)
```

Ba phương thức này chính là ba mẫu của chương 7: cộng dồn, tìm tuần tự, tìm lớn nhất. Chỉ khác `a[i]` thành `list[i].getScore()`.

:::figure v1-13-2-h3
Kiểm rỗng trước. Với một mục, trung bình bằng điểm ấy; với nhiều mục, dùng phép chia thực.
:::

## 3. Mảng đối tượng: ô rỗng là null

```java run
public class Main {

    public static void main(String[] args) {
        Result[] list = new Result[3];
        System.out.println(list[0]);
        list[0] = new Result();
        System.out.println(list[0].name);
        System.out.println(list[1].name);
    }
}

class Result {

    String name = "?";
}
```

```text
null
?
Exception in thread "main" java.lang.NullPointerException: Cannot read field "name" because "list[1]" is null
	at Main.main(Main.java:8)
```

`new Result[3]` tạo **ba ô trống**, chưa có `Result` nào. Mỗi ô phải được `new` riêng. Khi đọc từ bàn phím, thường viết:

```java run in="2|An 8|Binh 5"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Result[] list = new Result[n];
        for (int i = 0; i < n; i++) {
            String name = sc.next();
            int score = sc.nextInt();
            list[i] = new Result(name, score);
        }
        for (Result r : list) {
            System.out.println(r.text());
        }
    }
}

class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        this.name = name;
        this.score = score;
    }

    String text() {
        return name + ":" + score;
    }
}
```

```text
An:8
Binh:5
```

Họ tên có dấu cách thì `next()` không đủ, phải dùng `nextLine()` và nhớ dọn dấu Enter thừa ([[v1-3-2]]).

:::figure v1-13-2-h2
Tạo mảng chỉ tạo các ô tham chiếu. Những ô còn null chưa thể dùng như một người đã có dữ liệu.
:::

## 4. Đề dùng ArrayList thì sao

Chỉ đổi cách truy cập, thuật toán giữ nguyên:

| Mảng | ArrayList |
|---|---|
| `Result[] list = new Result[n];` | `ArrayList<Result> list = new ArrayList<>();` |
| `list[i] = r;` | `list.add(r);` |
| `list[i]` | `list.get(i)` |
| `list.length` | `list.size()` |

Dùng đúng thứ đề yêu cầu. Đề bảo mảng mà nộp `ArrayList` có thể mất điểm.

## 5. Bộ ca thử nên có sẵn trong đầu

- Danh sách rỗng, một người, nhiều người.
- Tên ở đầu, ở cuối, không có.
- Hai người cùng điểm cao nhất.
- Điểm 0 và 10 (hợp lệ), −1 và 11 (không hợp lệ).

Gửi mảng vào phương thức rồi sửa `list[0] = ...` thì bên ngoài thấy. Gán `list = new Result[...]` trong phương thức thì không.

:::figure v1-13-2-h4
Thay ô qua tham số sửa mảng chung. Gán tham số tới mảng mới chỉ đổi biến trong lời gọi.
:::

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tạo một kết quả hợp lệ {level=1 dang=D1}
Tạo Result cho An với điểm 8 rồi đọc lại bằng getter.

```java run
public class Main {

    static double average(Result[] values) {
        if (
            values == null || values.length == 0
        ) throw new IllegalArgumentException("empty results");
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
            if (values[i] == null) throw new IllegalArgumentException(
                "null result"
            );
            if (values[i].getName().equals(target)) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        Result r = new Result("An", 8);
        System.out.print(r.getName() + ":" + r.getScore());
    }
}

class Result {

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
```

:::solution
```text
An:8
```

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

```java run
public class Main {

    static double average(Result[] values) {
        if (
            values == null || values.length == 0
        ) throw new IllegalArgumentException("empty results");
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
            if (values[i] == null) throw new IllegalArgumentException(
                "null result"
            );
            if (values[i].getName().equals(target)) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        Result[] a = { new Result("An", 8), new Result("Binh", 7) };
        System.out.print(average(a));
    }
}

class Result {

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
```

:::solution
```text
7.5
```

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

```java run
public class Main {

    static double average(Result[] values) {
        if (
            values == null || values.length == 0
        ) throw new IllegalArgumentException("empty results");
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
            if (values[i] == null) throw new IllegalArgumentException(
                "null result"
            );
            if (values[i].getName().equals(target)) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        Result[] a = { new Result("An", 8), new Result("Binh", 7) };
        System.out.println(find(a, new String("Binh")));
        System.out.print(find(a, "Chi"));
    }
}

class Result {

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
```

:::solution
```text
1
-1
```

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

```java run
public class Main {

    static double average(Result[] values) {
        if (
            values == null || values.length == 0
        ) throw new IllegalArgumentException("empty results");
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
            if (values[i] == null) throw new IllegalArgumentException(
                "null result"
            );
            if (values[i].getName().equals(target)) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        Result[] a = { new Result("An", 0) };
        System.out.print(average(a));
    }
}

class Result {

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
```

:::solution
```text
0.0
```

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

```java run
public class Main {

    static double average(Result[] values) {
        if (
            values == null || values.length == 0
        ) throw new IllegalArgumentException("empty results");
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
            if (values[i] == null) throw new IllegalArgumentException(
                "null result"
            );
            if (values[i].getName().equals(target)) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.print(average(new Result[] {}));
    }
}

class Result {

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
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException: empty results
	at Main.average(Main.java:6)
	at Main.main(Main.java:29)
```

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

```java run
public class Main {

    static double average(Result[] values) {
        if (
            values == null || values.length == 0
        ) throw new IllegalArgumentException("empty results");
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
            if (values[i] == null) throw new IllegalArgumentException(
                "null result"
            );
            if (values[i].getName().equals(target)) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        new Result("An", 11);
    }
}

class Result {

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
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException: invalid result
	at Result.<init>(Main.java:41)
	at Main.main(Main.java:29)
```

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

```java run
public class Main {

    static double average(Result[] values) {
        if (
            values == null || values.length == 0
        ) throw new IllegalArgumentException("empty results");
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
            if (values[i] == null) throw new IllegalArgumentException(
                "null result"
            );
            if (values[i].getName().equals(target)) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        Result[] a = { new Result("An", 8) };
        Result[] b = a;
        b[0] = new Result("Chi", 9);
        System.out.println(a[0].getName());
        b = new Result[] { new Result("Dung", 5) };
        System.out.print(a[0].getName());
    }
}

class Result {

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
```

:::solution
```text
Chi
Chi
```

**Cùng đọc mã.** Sửa ô của mảng chung và gán lại biến b là hai việc.

1. b[0]=Result("Chi",9) thay ô 0 của mảng mà a cũng trỏ tới.
2. Vì vậy a đọc thấy Chi.
3. b được gán sang mảng có Dung, nhưng a vẫn ở mảng cũ; a tiếp tục thấy Chi.

**Tự đối chiếu.** Vẽ hai mảng và hai mũi tên sau lệnh new thứ hai để không kéo a theo b.

**Đáp số.** `Chi`, `Chi`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Ghi dữ liệu của một mục, điều kiện hợp lệ và các hàm cần cung cấp.
2. Tính trước đáp án cho nhiều mục, một mục, rỗng và dữ liệu sai.
3. Viết lớp Result trước, rồi viết hàm tính/tìm không phụ thuộc bàn phím.
4. Chạy từng hàm với dữ liệu cố định; vẽ mảng khi có nhiều biến cùng trỏ.
5. Ghép phần đọc/in, nộp mã và bảng thử; sau nhận xét giữ lại ca lỗi để kiểm lần sau.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Đề luyện A. Kho sản phẩm {level=2}
Lớp `Product` gồm mã, tên, giá (> 0), số lượng (≥ 0). Viết: `totalValue(Product[] list)` tổng giá trị kho; `findByCode(...)` trả về `Product` hoặc `null`; `countOutOfStock(...)` đếm sản phẩm hết hàng. Viết `main` thử đủ ba phương thức.

:::hint
Cho `Product` phương thức `value()` trả `giá × số lượng`. `totalValue` chỉ việc cộng.
:::

:::solution
```java run
public class Main {
    static long totalValue(Product[] list) {
        long sum = 0;
        for (Product p : list) {
            sum += p.value();
        }
        return sum;
    }
    static Product findByCode(Product[] list, String code) {
        for (Product p : list) {
            if (p.getCode().equals(code)) {
                return p;
            }
        }
        return null;
    }
    static int countOutOfStock(Product[] list) {
        int count = 0;
        for (Product p : list) {
            if (p.getQuantity() == 0) {
                count++;
            }
        }
        return count;
    }
    public static void main(String[] args) {
        Product[] list = {
            new Product("P1", "But", 5, 10), new Product("P2", "Vo", 12, 0), new Product("P3", "Thuoc", 8, 3)
        };
        System.out.println(totalValue(list) + " mong 74");
        System.out.println(countOutOfStock(list) + " mong 1");
        Product p = findByCode(list, "P3");
        System.out.println(p == null ? "khong co" : p.getName());
        System.out.println(findByCode(list, "P9") == null ? "khong co" : "co");
    }
}
class Product {
    private final String code;
    private final String name;
    private final int price;
    private final int quantity;
    Product(String code, String name, int price, int quantity) {
        if (price <= 0 || quantity < 0) {
            throw new IllegalArgumentException("Du lieu sai: " + code);
        }
        this.code = code;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
    String getCode() {
        return code;
    }
    String getName() {
        return name;
    }
    int getQuantity() {
        return quantity;
    }
    long value() {
        return(long) price * quantity;
    }
}
```

```text
74 mong 74
1 mong 1
Thuoc
khong co
```
:::
:::

:::exercise Đề luyện B. Sắp hạng {level=3}
Dùng `Result` ở trên. Viết `static ArrayList<Result> above(ArrayList<Result> list, double min)` trả danh sách **mới** gồm những người có điểm ≥ `min`, giữ nguyên thứ tự, không sửa danh sách gốc. Sau đó in tỉ lệ đạt với `min = 5`.

:::solution
```java run
import java.util.ArrayList;
import java.util.Locale;
public class Main {
    static ArrayList < Result > above(ArrayList < Result > list, double min) {
        ArrayList < Result > result = new ArrayList < >();
        for (Result r : list) {
            if (r.getScore() >= min) {
                result.add(r);
            }
        }
        return result;
    }
    public static void main(String[] args) {
        ArrayList < Result > list = new ArrayList < >();
        list.add(new Result("An", 8));
        list.add(new Result("Binh", 4));
        list.add(new Result("Chi", 5));
        ArrayList < Result > passed = above(list, 5);
        for (Result r : passed) {
            System.out.println(r.getName());
        }
        System.out.printf(Locale.US, "Dat %.1f%%%n", 100.0 * passed.size() / list.size());
        System.out.println("Goc van co " + list.size());
    }
}
class Result {
    private final String name;
    private final int score;
    Result(String name, int score) {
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
```

```text
An
Chi
Dat 66.7%
Goc van co 3
```
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Chỉ tính trung bình khi có ít nhất một điểm
**Khi nào dùng được?** Mảng khác null, có n>0 phần tử hợp lệ, tổng không tràn kiểu dùng để cộng và phép chia được thực hiện theo số thực.

**Điều bạn có thể kết luận.** Trung bình bằng tổng/n. Nó nằm giữa điểm nhỏ nhất và lớn nhất; nếu chỉ có một điểm thì bằng chính điểm đó.

**Thử bỏ một điều kiện xem sao.** Mảng rỗng không có trung bình theo quy ước này. Tính sum/n bằng int rồi mới ép double có thể làm 7.5 bị cắt thành 7.
:::

:::proof Vì sao cách này đúng?
Nếu mọi điểm từ m tới M, cộng n điểm sẽ cho tổng từ n*m tới n*M. Chia cho n dương đưa kết quả trở lại khoảng m..M. Vì vậy ta cần n>0. Dùng số thực trước phép chia giúp giữ phần lẻ của điểm trung bình.
:::
:::

:::recall Nhớ lại một chút
Nếu Lab 2 tới trước khi học lớp, đọc trước [[v1-8-1]]–[[v1-8-4]] theo lưu ý lịch học. Các thuật toán mảng ở [[v1-7-3]] và tham chiếu ở [[v1-7-4]] vẫn được dùng nguyên ý tưởng.
:::

## Nguồn đối chiếu

- [MOOC.fi Part 4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở lớp, đối tượng, trạng thái/behavior và constructor.
- [MOOC.fi Part 3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở mảng, chỉ số, duyệt và tham số mảng.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
