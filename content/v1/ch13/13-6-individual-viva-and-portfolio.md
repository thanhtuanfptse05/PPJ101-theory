---
id: v1-13-6
section: "13.6"
vol: 1
chapter: 13
title: Individual Viva and Portfolio
titleVi: Vấn đáp cá nhân và hồ sơ học tập
sessions: [59]
clo: [CLO2, CLO3, CLO9, CLO10]
exams: [PROJECT]
tag: core
prereq: [v1-13-5, v1-3-5]
next: [v1-13-7]
---

# 13.6 Vấn đáp cá nhân và hồ sơ học tập (Individual Viva and Portfolio)

:::note Phạm vi và lưu ý
Buổi 59 vấn đáp cá nhân: không AI, phải tự giải thích, dự đoán và sửa mã của mình. Hồ sơ học tập và phản tư AI nộp sau buổi theo syllabus; không có đề vấn đáp chính thức đính kèm, các tình huống dưới đây tự đặt.
:::

## Thử ngay · Giải thích hai tên cùng trỏ một mảng

a và b cùng trỏ tới mảng [2,4]. Ta tăng ô đầu qua b thêm n=3. Bạn đoán đọc lại a[0] sẽ là 2 hay 5?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int[] a = { 2, 4 };
        int[] b = a;
        b[0] += n;
        System.out.println("a[0] = " + a[0]);
        System.out.println("b[0] = " + b[0]);
    }
}
```

```text
a[0] = 5
b[0] = 5
```

1. Lệnh tạo mảng chỉ tạo một mảng [2,4]. `b=a` không sao chép hai phần tử sang một mảng khác; nó chép giá trị tham chiếu, nên a và b cùng tới một mảng.
2. `b[0] += n` sửa ô đầu của mảng chung từ 2 thành 2+3=5.
3. Đọc a[0] hay b[0] đều đi tới chính ô vừa sửa, nên cả hai dòng đều là 5.
4. Trong vấn đáp, một hình gồm hai mũi tên tới cùng mảng thường giúp bạn giải thích rõ hơn câu “nó đổi theo”.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu chỉ cộng 0 thì hai dòng thay thế nào?

```text
a[0] = 2
b[0] = 2
```

Ô đầu nhận 2+0 vẫn là 2. Cả hai dòng cùng đổi kết quả, nhưng vẫn chỉ có một mảng. Bài này luyện cách tự dựng câu trả lời từ biến và trạng thái khi người hỏi đổi dữ liệu.

:::summary Bài này giúp bạn làm được gì?
Vấn đáp không cần bạn học thuộc một bài nói. Bạn cần hiểu mã mình nộp để dự đoán, giải thích từng bước và sửa một yêu cầu nhỏ. Dùng hợp đồng, bảng vết, hình tham chiếu và ca thử làm chỗ dựa khi trả lời.
:::

:::goals Sau bài này, bạn có thể
- Nói một hàm nhận gì, làm gì và thay đổi gì.
- Theo được tham số, mảng dùng chung và các frame đệ quy.
- Sửa một phần nhỏ rồi chạy ca mới cùng ca cũ.
- Viết hồ sơ học tập và phản tư AI trung thực về phần mình làm.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Nếu chỉ nhớ một kết quả in ra, người hỏi đổi 3 thành 4 là bạn sẽ bí. Nếu biết biến nào giữ gì và lệnh nào sửa đối tượng nào, bạn có thể lần lại ngay. Hãy tập nói “ban đầu… sau lệnh này… nên kết quả…” bằng một dữ liệu nhỏ.
:::

## 1. Người hỏi muốn biết điều gì

Buổi 59, vấn đáp cá nhân, **không AI**. Câu hỏi không khó, nhưng không trả lời được nếu chỉ chép code. Có bốn dạng:

1. “Hàm này **làm gì**?”
2. “Chạy với dữ liệu này **in ra gì**?”
3. “**Đổi** chỗ này thì sao?”
4. “**Sửa** cho nó làm thêm việc kia.”

## 2. Dạng 1: giải thích một hàm

Trả lời theo khung ba câu: **nhận gì và trả gì → làm bằng cách nào → trường hợp đặc biệt**.

```java run
public class Main {

    static int indexOfMax(int[] a) {
        if (a.length == 0) {
            return -1;
        }
        int best = 0;
        for (int i = 1; i < a.length; i++) {
            if (a[i] > a[best]) {
                best = i;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(indexOfMax(new int[] { 4, 9, 2, 9 }));
    }
}
```

```text
1
```

| Trả lời yếu | Trả lời tốt |
|---|---|
| “Cho `best` bằng 0, rồi `for i` bằng 1, nếu `a[i]` lớn hơn `a[best]` thì `best` bằng `i`...” | “Hàm nhận mảng, trả **vị trí** số lớn nhất. Nó giữ vị trí tốt nhất đã gặp và so với từng ô sau. Mảng rỗng trả −1. Có hai số 9 thì trả vị trí đầu, vì dùng `>` chứ không phải `>=`.” |

Cột trái đọc lại code. Cột phải nói **ý định** và lý do.

:::figure v1-13-6-h1
Nói hàm hứa gì, lần theo dữ liệu rồi kết luận. Đó là đường giải thích mà người nghe kiểm được.
:::

## 3. Dạng 2: đoán kết quả

Lấy giấy, vẽ hộp và mũi tên. Đừng tính nhẩm. Ba bẫy được hỏi nhiều nhất nằm trong đoạn này:

```java run
public class Main {

    static void change(int n, int[] a, String s) {
        n = 100;
        a[0] = 100;
        a = new int[] { 7, 7 };
        a[1] = 100;
        s = s + "!";
    }

    public static void main(String[] args) {
        int n = 1;
        int[] a = { 1, 2 };
        String s = "hi";
        change(n, a, s);
        System.out.println(n + " " + a[0] + " " + a[1] + " " + s);
    }
}
```

```text
1 100 2 hi
```

- `n`: bản sao số → bên ngoài vẫn 1.
- `a[0] = 100`: đi theo mũi tên tới mảng thật → bên ngoài thấy 100.
- `a = new ...`: chỉ xoay mũi tên riêng → `a[1]` bên ngoài vẫn 2.
- `s`: chuỗi không đổi được, chỉ mũi tên riêng xoay sang chuỗi mới → vẫn `hi`.

:::figure v1-13-6-h2
Hai frame có hai ô tham chiếu nhưng cùng đến mảng; sửa ô mảng được cả hai nhìn thấy.
:::

:::figure v1-13-6-h3
Đổi mũi tên của tham số p không tự đổi mũi tên a của người gọi.
:::

Khi có exception, nói rõ phần nào **đã in** trước khi sập:

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 5, 0 };
        for (int i = 0; i <= a.length; i++) {
            System.out.println("10 / " + a[i] + " = " + 10 / a[i]);
        }
    }
}
```

```text
10 / 5 = 2
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.main(Main.java:6)
```

In được dòng đầu, rồi dừng ở `10 / 0`. Lỗi `i <= a.length` cũng có nhưng chưa kịp lộ ra. Nói được cả hai điều này là điểm cộng.

## 4. Dạng 3 và 4: đổi và sửa tại chỗ

Đừng gõ ngay. Nói thành lời trước: **đổi gì → ảnh hưởng dữ liệu nào → thử bằng ca nào**.

Yêu cầu: “Cho hàm đếm này đếm cả điểm bằng 5.”

```java run
public class Main {

    static int countPass(int[] a) {
        int count = 0;
        for (int x : a) {
            if (x >= 5) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countPass(new int[] { 4, 5, 6 }) + " mong 2");
        System.out.println(countPass(new int[] { 5 }) + " mong 1");
        System.out.println(countPass(new int[] { 4 }) + " mong 0");
    }
}
```

```text
2 mong 2
1 mong 1
0 mong 0
```

“Em đổi `>` thành `>=`. Chỉ ảnh hưởng điểm đúng bằng 5. Em thử `{5}`: trước là 0, giờ là 1. Em chạy lại `{4}` để chắc không đếm nhầm điểm dưới 5.” Chỉ sửa **đúng một dấu**, đừng viết lại cả hàm.

:::figure v1-13-6-h4
Nêu yêu cầu thay đổi, sửa một chỗ, chạy ca mới rồi kiểm lại phần phải giữ.
:::

## 5. Tự luyện với code của chính bạn

Mở dự án, chọn ngẫu nhiên ba phương thức. Với mỗi cái:

1. Che thân hàm, đọc tên và tham số, nói nó làm gì.
2. Chọn một dữ liệu, viết bảng vết trên giấy.
3. Tự đặt một câu “nếu đổi... thì sao?”, đoán, rồi chạy.
4. Kể một lỗi từng gặp ở đó và cách tìm ra.

**Hồ sơ học tập** (portfolio) nên có: thiết kế ban đầu, các mốc code, bảng ca thử, nhật ký lỗi, phần đóng góp của bạn, khai báo AI cho phần được phép, và vài dòng nhìn lại: “ban đầu tôi tưởng..., sau khi thử thấy..., nên lần sau tôi sẽ...”.

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Gọi Java là truyền tham chiếu rồi cho rằng hàm gán lại được biến bên ngoài.
  **Cách nên làm:** Java chép giá trị; vẽ hai ô biến để phân biệt với đối tượng chung.
- **Cách dễ sai:** Mở AI trong viva vì dự án trước đó được phép.
  **Cách nên làm:** Tuân quy định riêng: viva cá nhân không AI.
- **Cách dễ sai:** Không chắc nhưng cố khẳng định một kết quả in ra.
  **Cách nên làm:** Lần theo biến, nêu giả thuyết và cách thử nhỏ để kiểm.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Mutation / reassignment | Sửa đối tượng / sửa ô chứa tham chiếu. |
| Giải thích / đọc mã nguồn | Lý do và trạng thái / lặp lại ký tự mã. |
| Portfolio / ảnh thành tích | Hồ sơ quyết định/bằng chứng / chưa đủ cho tái hiện. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Hàm trả số mới có đổi biến cũ không? {level=1 dang=D1}
x=7 được đưa vào twice; sau gọi, x và y là bao nhiêu?

```java run
public class Main {

    static int twice(int n) {
        return n * 2;
    }

    public static void main(String[] args) {
        int x = 7;
        int y = twice(x);
        System.out.println(x);
        System.out.print(y);
    }
}
```

:::solution
```text
7
14
```

**Cùng đọc mã.** Tham số nhận bản sao số 7, còn return đưa kết quả mới về nơi gọi.

1. n trong hàm nhận 7.
2. Hàm trả 7*2=14 và y nhận 14.
3. Không lệnh nào gán lại x, nên x vẫn 7.

**Tự đối chiếu.** Tách ba ô x, n, y khi lập bảng vết để không cho rằng tên khác nhau là cùng biến.

**Đáp số.** `7`, `14`.
:::

:::

:::example Ví dụ 2 — Sửa mảng rồi cho tham số trỏ nơi khác {level=3 dang=D2}
change nhận mảng [2,4], sửa ô 0 rồi tạo mảng mới cho tham số. Người gọi thấy gì?

```java run
import java.util.Arrays;

public class Main {

    static void change(int[] p) {
        p[0] = 9;
        p = new int[] { 1 };
    }

    public static void main(String[] args) {
        int[] a = { 2, 4 };
        change(a);
        System.out.print(Arrays.toString(a));
    }
}
```

:::solution
```text
[9, 4]
```

**Cùng đọc mã.** Có hai loại thay đổi khác nhau trong một hàm.

1. p và a ban đầu cùng tới mảng đầu.
2. p[0]=9 sửa mảng đầu thành [9,4].
3. p được gán sang [1] nhưng a không đổi đường, nên vẫn thấy [9,4].

**Tự đối chiếu.** Vẽ hai frame và hai mảng sau lệnh new để biết mảng mới không tự được trả về a.

**Đáp số.** `[9, 4]`.
:::

:::

:::example Ví dụ 3 — Lần theo factorial(4) {level=3 dang=D3}
Hàm có điều kiện dừng 0 và nhận miền 0..12. Tính kết quả từ các lời gọi.

```java run
public class Main {

    static int factorial(int n) {
        if (n < 0 || n > 12) throw new IllegalArgumentException();
        if (n == 0) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.print(factorial(4));
    }
}
```

:::solution
```text
24
```

**Cùng đọc mã.** Mỗi frame giữ n riêng và phải đợi lời gọi nhỏ hơn trả về.

1. Các lời gọi đi 4,3,2,1,0.
2. Ở 0 trả 1.
3. Quay lên: 1*1=1; 2*1=2; 3*2=6; 4*6=24.

**Tự đối chiếu.** Không chỉ đọc công thức 4!: hãy chỉ được lúc dừng và lúc từng phép nhân được hoàn tất.

**Đáp số.** `24`.
:::

:::

:::example Ví dụ 4 — Có gì đã in trước khi lỗi? {level=1 dang=D4}
Sau dòng start;, mã đọc ô 1 của mảng chỉ có [5], rồi định in end.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print("start;");
        int[] a = { 5 };
        System.out.print(a[1]);
        System.out.print("end");
    }
}
```

:::solution
```text
start;
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 1 out of bounds for length 1
	at Main.main(Main.java:6)
```

**Cùng đọc mã.** Ngoại lệ ngắt đường chạy bình thường tại lệnh sai.

1. start; đã được in trước truy cập mảng.
2. Mảng có ô 0 nhưng không có ô 1, nên lỗi xảy ra tại a[1].
3. Lệnh in end ở sau không được thực hiện.

**Tự đối chiếu.** Phân biệt “chương trình có lỗi” với “không có gì đã chạy”; thứ tự lệnh quyết định phần đã xuất hiện.

**Đáp số.** In `start;`, sau đó `ArrayIndexOutOfBoundsException`; không in end.
:::

:::

:::example Ví dụ 5 — Đổi điều kiện tại điểm 5 {level=2 dang=D5}
Yêu cầu mới đếm điểm từ 5 trở lên trong [4,5,6].

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 4, 5, 6 };
        int count = 0;
        for (int x : a) if (x >= 5) count++;
        System.out.print(count);
    }
}
```

:::solution
```text
2
```

**Cùng đọc mã.** Dữ liệu đúng tại biên giúp phân biệt >5 với>=5.

1. 4 nhỏ hơn 5 nên bị bỏ.
2. 5 được nhận bởi>=5.
3. 6 cũng được nhận nên count=2.

**Tự đối chiếu.** Giữ 4 và 6 để kiểm phần không đổi, thêm 5 để chứng minh đúng yêu cầu mới.

**Đáp số.** `2`.
:::

:::

:::example Ví dụ 6 — Tìm lần khớp đầu {level=2 dang=D6}
Có hai phiên Java 20 và Java 30. findFirst trả ô nào?

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        l.add(new StudySession("Java", 20));
        l.add(new StudySession("Java", 30));
        System.out.print(l.findFirst("Java"));
    }
}

class StudySession {

    private final String topic;
    private final int minutes;

    StudySession(String topic, int minutes) {
        if (
            topic == null || topic.isBlank() || minutes < 1 || minutes > 600
        ) throw new IllegalArgumentException("invalid session");
        this.topic = topic.trim();
        this.minutes = minutes;
    }

    String topic() {
        return topic;
    }

    int minutes() {
        return minutes;
    }
}

class StudyLog {

    private final ArrayList<StudySession> sessions = new ArrayList<>();

    void add(StudySession s) {
        if (s == null) throw new IllegalArgumentException("null session");
        sessions.add(s);
    }

    int size() {
        return sessions.size();
    }

    StudySession get(int index) {
        return sessions.get(index);
    }

    StudySession remove(int index) {
        return sessions.remove(index);
    }

    long totalMinutes() {
        long sum = 0;
        for (StudySession s : sessions) sum += s.minutes();
        return sum;
    }

    int findFirst(String topic) {
        if (topic == null) throw new IllegalArgumentException("null topic");
        for (int i = 0; i < sessions.size(); i++) if (
            sessions.get(i).topic().equals(topic)
        ) return i;
        return -1;
    }
}
```

:::solution
```text
0
```

**Cùng đọc mã.** Tên hàm và hợp đồng nói phải lấy kết quả đầu tiên.

1. Vòng duyệt bắt đầu tại ô 0.
2. Tên Java khớp ngay bằng equals.
3. return kết thúc hàm tại đó, không chờ tới ô 1.

**Tự đối chiếu.** Nếu ghi đè chỉ số rồi tiếp tục, bạn sẽ làm thành tìm khớp cuối, khác yêu cầu.

**Đáp số.** Chỉ số `0`.
:::

:::

:::example Ví dụ 7 — Phản tư về một gợi ý AI sai {level=2 dang=D7}
Trong dự án được phép dùng AI, công cụ gợi ý so tên bằng ==. Bạn đã làm gì?

```text
Bối cảnh: Project, hoạt động cho phép AI có khai báo.
Gợi ý nhận: dùng == để tìm String.
Đã bác bỏ: sai hợp đồng so nội dung.
Xác minh: target là new String("Java"); equals tìm thấy, test PASS.
Bài học: thêm ca phân biệt identity và equality.
```

:::solution
**Cùng đọc mã.** Phản tư cần một quyết định kỹ thuật cụ thể và cách kiểm lại.

1. Nêu ca mình tự gặp: target là String mới có cùng chữ nhưng không tìm ra.
2. Giải thích ==so tham chiếu nên không đúng yêu cầu so nội dung.
3. Bác gợi ý đó, kiểm equals với ca tương ứng và ghi nguồn.
4. Nêu bài học: test bằng literal chưa đủ để kết luận mọi so sánh tên đúng.

**Tự đối chiếu.** Người đọc cần hiểu vì sao bạn quyết định, không chỉ đọc câu “AI giúp em học tốt”.

**Đáp số.** Phản tư có quyết định kỹ thuật và bằng chứng, không chỉ tuyên bố “AI hữu ích”.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Đọc mã đã nộp và viết một câu mục đích cho mỗi hàm/lớp mình phụ trách.
2. Dùng dữ liệu nhỏ để dự đoán; vẽ frame hoặc mũi tên khi cần.
3. Luyện giải thích một quyết định và một lỗi đã sửa bằng các ca thật.
4. Khi cần đổi, chốt yêu cầu và ca thử trước, rồi chỉnh nhỏ và kiểm lại.
5. Cập nhật hồ sơ sau buổi, giữ đúng nguồn đóng góp và việc dùng AI.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Trả lời miệng {level=2}
Dùng khung ba câu giải thích hàm này, rồi trả lời: gọi `mystery("level")` và `mystery("")` ra gì?

```java
static boolean mystery(String s) {
    int i = 0;
    int j = s.length() - 1;
    while (i < j) {
        if (s.charAt(i) != s.charAt(j)) return false;
        i++;
        j--;
    }
    return true;
}
```

:::solution
Nhận chuỗi, trả `true` nếu đọc xuôi ngược như nhau. So cặp ký tự từ hai đầu đi vào giữa, gặp cặp khác nhau thì dừng ngay. Chuỗi rỗng và chuỗi một ký tự không vào vòng nên trả `true`.

```java run
public class Main {

    static boolean mystery(String s) {
        int i = 0;
        int j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(
            mystery("level") + " " + mystery("") + " " + mystery("java")
        );
    }
}
```

```text
true true false
```
:::
:::

:::exercise Bài 2. Đệ quy trên giấy {level=2}
`f(5)` trả về bao nhiêu? Lúc sâu nhất có mấy khung `f`? Nếu gọi `f(-1)` thì sao?

```java
static int f(int n) {
    if (n == 0) return 0;
    return f(n - 1) + n;
}
```

:::solution
`f(5)` = 5 + 4 + 3 + 2 + 1 + 0 = 15. Sâu nhất có **6** khung: `f(5)` tới `f(0)`. `f(-1)` gọi −2, −3... không bao giờ gặp 0 nên tràn ngăn xếp. Sửa điều kiện thành `n <= 0`, hoặc ném `IllegalArgumentException` với số âm.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Dự án có khai báo AI thì lúc vấn đáp có được mở AI không?
:::answer Không
Không. Vấn đáp là hoạt động riêng cấm AI; quyền ở dự án không tự chuyển sang buổi đó.
:::
:::
:::quiz Câu 2
factorial(4) cho số nào?
:::answer 24
24. Lần theo 4*3*2*1 và điều kiện dừng 0 trả 1 để giải thích chứ không chỉ nhớ số.
:::
:::
:::quiz Câu 3
Gán lại tham số mảng có gán lại biến bên ngoài không?
:::answer Không
Không. Đó là hai ô biến ở hai frame; chỉ giá trị tham chiếu ban đầu được chép giống nhau.
:::
:::
:::quiz Câu 4
Đổi >5 thành>=5 thì ca nào quan trọng nhất?
:::answer Giá trị 5
Điểm 5, vì nó là nơi hai điều kiện cho hai câu trả lời khác nhau. Thêm cả ca hai phía để kiểm phần cũ.
:::
:::
:::quiz Câu 5
Có nên nói phần đồng đội viết là mình tự viết không?
:::answer Không
Không. Nêu đúng đóng góp; vẫn phải hiểu cách phần mình tương tác với phần khác.
:::
:::
:::quiz Câu 6
Chỉ giữ mã nguồn cuối có đủ kể quá trình học không?
:::answer Chưa
Chưa. Cần cả yêu cầu, thiết kế, ca thử, nhật ký và phản tư theo phần hồ sơ giảng viên yêu cầu.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Khi được hỏi | Khung trả lời |
|---|---|
| Phương thức làm gì | Hợp đồng, miền, kết quả, tác dụng phụ |
| kết quả in ra là gì | Trace trước khi chạy |
| Pass-by-value | Sao chép primitive hoặc giá trị tham chiếu |
| Đệ quy | Base, giảm miền, frame, unwind |
| Sửa nhỏ | Test mới + biên dịch + hồi quy |
| Phản tư AI | Nỗ lực, hỗ trợ, quyết định, kiểm chứng, bài học |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| individual viva | vấn đáp cá nhân |
| portfolio | hồ sơ học tập |
| reflection | phản tư |
| mutation | thay đổi đối tượng |
| reassignment | gán lại |
| unwinding | tháo ngăn xếp lời gọi |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Chép tham chiếu không phải chép đối tượng
**Khi nào dùng được?** Một tham chiếu được truyền vào hàm. Trong hàm có thể sửa đối tượng được trỏ tới hoặc gán lại biến tham số.

**Điều bạn có thể kết luận.** Sửa đối tượng chung có thể được người gọi nhìn thấy. Gán tham số tới đối tượng khác chỉ đổi ô biến trong frame của hàm, không gán lại biến bên ngoài.

**Thử bỏ một điều kiện xem sao.** Nếu nói “Java truyền tham chiếu nên hàm gán lại được biến caller”, bạn sẽ đoán sai khi hàm có p=new int[]{...}.
:::

:::proof Vì sao cách này đúng?
Có hai ô biến khác nhau: một ở nơi gọi, một là tham số. Ban đầu chúng giữ hai bản sao của cùng giá trị tham chiếu nên cùng đi tới một đối tượng. Lệnh gán sau chỉ ghi vào ô được nêu ở vế trái; nó không tự ghi vào ô biến ở frame khác.
:::
:::

:::recall Nhớ lại một chút
Mô hình stack/heap ở [[v1-3-5]], truyền giá trị ở [[v1-6-2]], đệ quy ở [[v1-6-4]] và tìm lỗi ở [[v1-10-4]] là các công cụ để bạn tự giải thích.
:::

## Nguồn đối chiếu

- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
