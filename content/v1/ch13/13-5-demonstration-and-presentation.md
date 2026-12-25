---
id: v1-13-5
section: "13.5"
vol: 1
chapter: 13
title: Demonstration and Presentation
titleVi: Demo, thuyết trình và hỏi đáp
sessions: [57, 58]
clo: [CLO5, CLO6, CLO7, CLO8, CLO10]
exams: [PROJECT]
tag: core
prereq: [v1-13-4]
next: [v1-13-6]
---

# 13.5 Demo, thuyết trình và hỏi đáp (Demonstration and Presentation)

:::note Phạm vi và lưu ý
S57–58: nhóm 1–4 và 5–8 demo theo lịch; nội dung buổi ghi 10–12 phút/nhóm gồmQ&A, bảng đánh giá lại ghi 30 phút trình bày/nhóm. Website nêu cả hai, dùng lịch/tiêu chí chấm điểm giảng viên khi chuẩn bị. Mỗi thành viên cần trả lời ít nhất một câu về phần mình.
:::

## Thử ngay · Trình diễn ba lần thêm dữ liệu

Bạn chuẩn bị trình diễn thao tác thêm. Mỗi lần thêm 10 phút, màn hình in tổng mới để người xem theo dõi. Với ba lần, bạn đoán sẽ thấy những số nào?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int total = 0;
        for (int i = 0; i < n; i++) {
            total += 10;
            System.out.println("Them 10, tong = " + total);
        }
        System.out.println("Ket thuc demo");
    }
}
```

```text
Them 10, tong = 10
Them 10, tong = 20
Them 10, tong = 30
Ket thuc demo
```

1. total bắt đầu 0. Mỗi vòng lặp cộng thêm 10 trước khi in.
2. Vì n=3, ba lượt lần lượt cho 10,20,30. Người xem thấy dữ liệu được giữ qua các lượt, chứ không chỉ thấy thông báo “đã thêm”.
3. Dòng cuối nằm ngoài vòng lặp nên được in đúng một lần khi phần lặp hoàn tất. Một kịch bản demo nên nói rõ từng bước muốn người xem thấy như vậy.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu bạn không thực hiện lần thêm nào thì những dòng tổng có còn xuất hiện không?

```text
Ket thuc demo
```

Không có lượt lặp, nên không có dòng Them 10 nào. Dòng Ketthuc vẫn in vì nằm ngoài vòng. Khi trình diễn, bạn cần phân biệt bước đã thực hiện với câu thông báo kết thúc, không dùng một thông báo để khẳng định cả chức năng đã được kiểm.

:::summary Bài này giúp bạn làm được gì?
Một buổi demo là kể câu chuyện bằng chương trình đang chạy: người dùng cần gì, bạn nhập gì và vì sao kết quả đúng. Hãy chọn một luồng thường, một lỗi hoặc biên rồi giải thích phần mã liên quan. Mỗi thành viên cần tự nói được phần mình viết, không chỉ bấm theo kịch bản.
:::

:::goals Sau bài này, bạn có thể
- Viết kịch bản có dữ liệu, kết quả dự kiến và người giải thích từng đoạn.
- Nói rõ các lớp làm việc gì và vì sao nhóm chọn cách đó.
- Tự trả lời câu hỏi về mã/ca thử mình phụ trách.
- Ghi góp ý rồi sửa lại hướng dẫn hoặc ca thử liên quan.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Bấm nhiều menu không tự cho người xem biết chương trình đúng. Ngược lại, bạn có thể chỉ nhập một ca sai rồi cho thấy tổng cũ vẫn giữ, và giải thích ngay đoạn mã đã bảo vệ dữ liệu. Ít thao tác nhưng mỗi thao tác có mục đích sẽ dễ theo dõi hơn.
:::

## 1. Demo là chứng minh, không phải khoe

Người xem cần tin ba điều: chương trình **chạy**, nhóm **hiểu** nó, và nhóm **biết giới hạn** của nó. Mỗi thao tác trong demo phải chứng minh một điều cụ thể.

| Muốn chứng minh | Thao tác | Nói trước khi bấm |
|---|---|---|
| Dữ liệu được giữ lại | `add java 30`, `add toan 45`, `total` | “tổng phải là 75” |
| Dữ liệu sai không phá hỏng | `add java 0`, `total` | “báo lỗi, tổng vẫn 75” |
| Biên được xử lý | `add java 600`, `add java 601` | “600 nhận, 601 từ chối” |

**Nói kết quả trước khi bấm Enter** là điều phân biệt nhóm hiểu bài với nhóm học thuộc.

:::figure v1-13-5-h2
Mỗi điều muốn chứng minh có một chuỗi lệnh phù hợp, chẳng hạn add rồi total hoặc lỗi rồi total.
:::

## 2. Kịch bản 10 phút

| Phút | Ai | Nội dung |
|---|---|---|
| 0–1 | A | bài toán, ai dùng, ba chức năng chính |
| 1–4 | B | demo theo bảng trên |
| 4–6 | C | sơ đồ lớp, đường đi của lệnh `add` |
| 6–7 | A | một lỗi khó đã gặp và cách tìm ra |
| 7–10 | cả nhóm | hỏi đáp |

Lịch ghi 10–12 phút mỗi nhóm nhưng bảng đánh giá ghi 30 phút. Hỏi giảng viên, và chuẩn bị bản rút gọn.

:::figure v1-13-5-h1
Nêu vấn đề, chạy chức năng rồi giải thích mã; ba phần cùng phục vụ một câu chuyện.
:::

## 3. Giải thích thiết kế bằng một lệnh

Đừng đọc từng lớp. Hãy **kể đường đi của một lệnh**:

> “Khi gõ `add java 30`, `ConsoleUI` tách thành ba phần và đổi `30` thành số. Nó tạo `StudySession`, và hàm tạo kiểm số phút từ 1 đến 600. Hợp lệ thì `StudyLog` thêm vào danh sách. Kiểm tra nằm trong `StudySession` nên không nơi nào tạo được phiên sai.”

Nêu luôn **đánh đổi**, đừng chờ bị hỏi:

- Dữ liệu nằm trong bộ nhớ: đơn giản, nhưng thoát là mất.
- Chủ đề chỉ một từ: dễ tách lệnh, nhưng không ghi được “lap trinh java”.
- Tìm tuần tự: ổn với vài trăm phiên.

## 4. Câu hỏi hay gặp và cách trả lời

| Câu hỏi | Trả lời tốt gồm |
|---|---|
| “Vì sao trường này `private`?” | điều gì sẽ hỏng nếu để `public`, chỉ một ví dụ |
| “Đổi 600 thành 700 thì sửa đâu?” | đúng một chỗ, và ca thử nào phải đổi theo |
| “Nếu danh sách rỗng?” | chạy ngay cho xem |
| “Phần nào em viết?” | tên phương thức, một ca thử, một lỗi đã sửa |
| “Vì sao không lưu file?” | ngoài phạm vi, muốn thêm thì đặt ở lớp nào |

Thử tự trả lời câu “in theo thứ tự nào và vì sao?” với đoạn này:

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<String> log = new ArrayList<>();
        log.add("toan");
        log.add("java");
        log.add(0, "anh");
        System.out.println(log);
    }
}
```

```text
[anh, toan, java]
```

`add(x)` nối vào cuối nên `toan`, `java` theo thứ tự thêm. `add(0, "anh")` chen lên đầu.

Không biết thì nói: “Em chưa thử. Em đoán là..., có thể kiểm bằng lệnh này”, rồi chạy luôn. Không trả lời thay bạn khi câu hỏi dành cho cá nhân.

:::figure v1-13-5-h3
Tên trên slide không thay được mã đã viết, ca đã chạy và khả năng giải thích.
:::

## 5. Khi máy trục trặc giữa buổi

1. Bình tĩnh đọc thông báo **thành tiếng**.
2. Nói điều mình nghi ngờ và cách kiểm.
3. Quá 30 giây thì chuyển sang bản dự phòng (ảnh hoặc máy khác), và nói rõ đó là bản đã chuẩn bị trước.

Danh sách chuẩn bị: bản code đã nộp, lệnh chạy ghi sẵn, dữ liệu mẫu, cỡ chữ terminal đủ lớn, máy dự phòng, pin và sạc. **Không sửa code trong đêm trước**.

:::figure v1-13-5-h4
Khi gặp lỗi, quan sát trước rồi đặt giả thuyết. Ghi lại sự cố để cải thiện hồ sơ sau buổi.
:::

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Chạy một ca thường rồi nói mọi trường hợp đúng.
  **Cách nên làm:** Nói rõ điều ca ấy chứng minh và thêm biên/ca sai quan trọng.
- **Cách dễ sai:** Để đồng đội trả lời thay về phần mình.
  **Cách nên làm:** Tự tập giải thích và sửa nhỏ phần mã đã phụ trách.
- **Cách dễ sai:** Nói tính năng tương lai như tính năng đang có.
  **Cách nên làm:** Phân biệt bản hiện tại, giới hạn và việc dự kiến làm tiếp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Demo / test đầy đủ | Minh họa chọn lọc / tập kiểm rộng theo đặc tả. |
| bằng chứng / lời khẳng định | Dữ kiện kiểm được / cần căn cứ. |
| Bản dự phòng / lần chạy trực tiếp | Kết quả chuẩn bị có ghi rõ / kết quả chạy trực tiếp. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Chứng minh dữ liệu được giữ sau thêm {level=1 dang=D1}
Thêm Java 30 rồi xem tổng và thoát.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(new Scanner("add Java 30\ntotal\nquit\n"), l).run();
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

class ConsoleUI {

    private final Scanner input;
    private final StudyLog log;

    ConsoleUI(Scanner input, StudyLog log) {
        this.input = input;
        this.log = log;
    }

    void run() {
        while (input.hasNextLine()) {
            String line = input.nextLine().trim();
            if (line.isEmpty()) continue;
            String[] p = line.split("\\s+");
            try {
                switch (p[0]) {
                    case "add" -> {
                        if (p.length != 3) throw new IllegalArgumentException();
                        log.add(new StudySession(p[1], Integer.parseInt(p[2])));
                        System.out.println("ADDED");
                    }
                    case "total" -> {
                        if (p.length != 1) throw new IllegalArgumentException();
                        System.out.println("TOTAL=" + log.totalMinutes());
                    }
                    case "list" -> {
                        if (p.length != 1) throw new IllegalArgumentException();
                        for (int i = 0; i < log.size(); i++) {
                            StudySession s = log.get(i);
                            System.out.println(s.topic() + ":" + s.minutes());
                        }
                    }
                    case "quit" -> {
                        if (p.length != 1) throw new IllegalArgumentException();
                        System.out.println("BYE");
                        return;
                    }
                    default -> System.out.println("ERROR");
                }
            } catch (IllegalArgumentException ex) {
                System.out.println("ERROR");
            }
        }
    }
}
```

:::solution
```text
ADDED
TOTAL=30
BYE
```

**Cùng đọc mã.** Chọn một luồng ngắn nhưng đủ đi qua việc ghi và việc đọc lại dữ liệu.

1. Log ban đầu rỗng.
2. add tạo một phiên 30 phút và in ADDED.
3. total đọc cùng log nên in 30, không phải 0.
4. quit in BYE rồi dừng.

**Tự đối chiếu.** Bạn đang chứng minh dữ liệu được dùng lại giữa các lệnh, không chỉ chứng minh có in chữ ADDED.

**Đáp số.** `ADDED`, `TOTAL=30`, `BYE`.
:::

:::

:::example Ví dụ 2 — Cho thấy một lệnh sai không phá dữ liệu {level=2 dang=D2}
Sau phiên 30 phút, thử thêm -2 phút rồi xem tổng.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(new Scanner("add Java 30\nadd X -2\ntotal\nquit\n"), l).run();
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

class ConsoleUI {

    private final Scanner input;
    private final StudyLog log;

    ConsoleUI(Scanner input, StudyLog log) {
        this.input = input;
        this.log = log;
    }

    void run() {
        while (input.hasNextLine()) {
            String line = input.nextLine().trim();
            if (line.isEmpty()) continue;
            String[] p = line.split("\\s+");
            try {
                switch (p[0]) {
                    case "add" -> {
                        if (p.length != 3) throw new IllegalArgumentException();
                        log.add(new StudySession(p[1], Integer.parseInt(p[2])));
                        System.out.println("ADDED");
                    }
                    case "total" -> {
                        if (p.length != 1) throw new IllegalArgumentException();
                        System.out.println("TOTAL=" + log.totalMinutes());
                    }
                    case "list" -> {
                        if (p.length != 1) throw new IllegalArgumentException();
                        for (int i = 0; i < log.size(); i++) {
                            StudySession s = log.get(i);
                            System.out.println(s.topic() + ":" + s.minutes());
                        }
                    }
                    case "quit" -> {
                        if (p.length != 1) throw new IllegalArgumentException();
                        System.out.println("BYE");
                        return;
                    }
                    default -> System.out.println("ERROR");
                }
            } catch (IllegalArgumentException ex) {
                System.out.println("ERROR");
            }
        }
    }
}
```

:::solution
```text
ADDED
ERROR
TOTAL=30
BYE
```

**Cùng đọc mã.** Kết quả sau lỗi giúp người xem thấy phần bảo vệ dữ liệu.

1. -2 nhỏ hơn 1 nên constructor từ chối.
2. UI báo ERROR và tiếp tục nhận lệnh.
3. total vẫn 30 vì phiên sai chưa được thêm.

**Tự đối chiếu.** Đọc cả thông báo lẫn tổng sau lỗi; chỉ ERROR thì chưa đủ.

**Đáp số.** Kết quả vẫn TOTAL=30.
:::

:::

:::example Ví dụ 3 — Vì sao danh sách in theo thứ tự này? {level=2 dang=D3}
Thêm Loops 15 rồi OOP20 và liệt kê tên.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        l.add(new StudySession("Loops", 15));
        l.add(new StudySession("OOP", 20));
        for (int i = 0; i < l.size(); i++) System.out.println(l.get(i).topic());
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
Loops
OOP
```

**Cùng đọc mã.** Nối thứ tự thêm với cách vòng lặp duyệt.

1. ArrayList nhận Loops vào ô 0.
2. OOP được thêm sau ở ô 1.
3. Vòng lặp đọc từ 0 tới trước size(), nên in Loops rồi OOP.

**Tự đối chiếu.** Người giải thích nên chỉ được cả lệnh add lẫn điều kiện vòng lặp.

**Đáp số.** `Loops`, `OOP`.
:::

:::

:::example Ví dụ 4 — Đổi dữ liệu ngay trong hỏi đáp {level=3 dang=D4}
Một phiên từ 20 phút tăng thành 21, phiên còn lại 40 phút giữ nguyên. Tổng tăng bao nhiêu?

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog a = new StudyLog();
        a.add(new StudySession("A", 20));
        a.add(new StudySession("B", 40));
        StudyLog b = new StudyLog();
        b.add(new StudySession("A", 21));
        b.add(new StudySession("B", 40));
        System.out.print(b.totalMinutes() - a.totalMinutes());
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
1
```

**Cùng đọc mã.** Hai tập chỉ khác đúng một giá trị, nên dễ dự đoán trước chạy.

1. Tập cũ có tổng 20+40=60.
2. Tập mới có tổng 21+40=61.
3. Hiệu 61−60=1.

**Tự đối chiếu.** Câu trả lời cần dựa trên công thức cộng chứ không phải chạy lại mọi thứ rồi đoán.

**Đáp số.** Tổng tăng `1` phút.
:::

:::

:::example Ví dụ 5 — Nói thật về việc chưa lưu tệp {level=2 dang=D5}
Người xem hỏi vì sao thoát rồi mở lại không còn dữ liệu.

```text
Quyết định: ArrayList trong RAM để tập trung vào lớp, phương thức và kiểm thử.
Giới hạn: thoát chương trình làm mất phiên học.
Nếu mở rộng: chốt định dạng, lỗi đọc/ghi và test trước khi triển khai.
```

:::solution
**Cùng đọc mã.** Đây là giới hạn thiết kế cần được mô tả, không phải điều nên giấu.

1. Nêu mẫu hiện giữ ArrayList trong RAM.
2. Mã chưa có phần ghi/đọc tệp nên không hứa lưu lâu dài.
3. Nếu brief yêu cầu lưu, ghi thành việc riêng với định dạng và test lỗi đọc/ghi.

**Tự đối chiếu.** Đối chiếu README với mã thật: không có đường ghi tệp thì mô tả phải nói dữ liệu mất khi thoát.

**Đáp số.** Câu trả lời bám phạm vi và đánh đổi, không né hạn chế.
:::

:::

:::example Ví dụ 6 — Chuẩn bị phần giải thích của một thành viên {level=2 dang=D6}
Người phụ trách totalMinutes cần mang theo bằng chứng gì?

```text
Phụ trách: totalMinutes.
Evidence: source diff + test EMPTY/TWO.
Quyết định: service trảlong; UI quyết định chuỗi TOTAL=...
Giới hạn: tổng trong miềnlong của bài, không đo hiệu năng ngoài phạm vi.
```

:::solution
**Cùng đọc mã.** Gắn tên người với chức năng, ca thử và lý do đã chọn.

1. Chỉ phương thức và giải thích cách duyệt/cộng.
2. Cho ca rỗng và hai phiên, kèm kết quả cần có.
3. Nói vì sao service trả long còn UI chọn dòng TOTAL=..., thay vì để service tự in.

**Tự đối chiếu.** Người ấy cần tự dự đoán hoặc sửa một dữ liệu đầu vào khi được hỏi, không chỉ xuất hiện tên trên slide.

**Đáp số.** Có thể liên kết đóng góp, test và quyết định thiết kế.
:::

:::

:::example Ví dụ 7 — Biến góp ý thành sửa tài liệu {level=2 dang=D7}
Người xem chưa rõ tên chủ đề có được chứa khoảng trắng không.

```text
DOC03: Làm rõ topic chỉ một token.
Test: add Java Core 25 → ERROR.
Không đổi parser trong bản demo; đề xuất mở rộng ghi backlog.
```

:::solution
**Cùng đọc mã.** Cần kiểm quy ước hiện tại trước khi hứa thêm khả năng mới.

1. Parser hiện cần 3 token nên chủ đề chỉ 1 token.
2. Bổ sung README và ca có thừa token.
3. Nếu muốn tên nhiều từ, ghi thay đổi giao thức riêng rồi sửa cả parser và ca thử.

**Tự đối chiếu.** Một góp ý có ích phải dẫn tới tài liệu/test khớp mã, không chỉ một câu giải thích miệng.

**Đáp số.** Tài liệu khớp hành vi; phản hồi trở thành mục kiểm được.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Chốt lịch thời gian và chọn vài điều quan trọng cần cho thấy.
2. Ghi dữ liệu ban đầu, từng lệnh, kết quả cần có và người giải thích.
3. Tập từ đúng lệnh chạy; để từng người tự lần theo phần mã của mình.
4. Chuẩn bị một ca biên/lỗi và cách nói rõ giới hạn hiện tại.
5. Ghi câu hỏi sau buổi rồi cập nhật README, test và nhật ký thay đổi.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Viết ba dòng demo {level=1}
Cho dự án của bạn, viết ba dòng: muốn chứng minh gì, thao tác nào, câu nói trước khi bấm. Ít nhất một dòng về dữ liệu sai.

:::solution
Mẫu với danh bạ: (1) thêm được: `add An 0901234567`, `list` → “phải thấy An”. (2) số sai bị từ chối: `add Binh 09`, `list` → “báo lỗi, vẫn chỉ có An”. (3) không trùng tên: `add An 0911111111` → “báo trùng, số cũ giữ nguyên”.
:::
:::

:::exercise Bài 2. Trả lời tại chỗ {level=2}
Người hỏi: “Nếu bỏ `else` trong đoạn này thì `add` với phút 0 cho ra gì?” Đoán trước, rồi giải thích.

```java
if (minutes < 1) {
    System.out.println("ERROR");
} else {
    total += minutes;
    System.out.println("ADDED");
}
```

:::solution
In **cả hai** dòng `ERROR` và `ADDED`, vì phần sau không còn phụ thuộc điều kiện. Tổng tình cờ không đổi vì cộng 0. Với −5 thì tổng giảm đi 5. Vậy phải thử bằng số âm mới thấy dữ liệu bị hỏng.

```java run
public class Main {

    public static void main(String[] args) {
        int[] tests = { 0, -5 };
        int total = 100;
        for (int minutes : tests) {
            if (minutes < 1) {
                System.out.println("ERROR");
            }
            total += minutes;
            System.out.println("ADDED, tong " + total);
        }
    }
}
```

```text
ERROR
ADDED, tong 100
ERROR
ADDED, tong 95
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Có cần mỗi thành viên tự trả lời về phần mã mình không?
:::answer Có
Có. Theo mô tả buổi, từng người cần trả lời ít nhất một câu; hãy chuẩn bị phần mã, test và lý do của mình.
:::
:::
:::quiz Câu 2
Chỉ chạy add hợp lệ có đủ nói dữ liệu sai đã được kiểm không?
:::answer Không
Không. Cần ca sai và kết quả thực tế tương ứng; một luồng bình thường không bao phủ đường lỗi.
:::
:::
:::quiz Câu 3
Thêm 12 và 18 phút thì khi demo cần tổng bao nhiêu?
:::answer 30
30 phút, vì 12+18=30. Hãy nói trước kết quả này rồi mới chạy.
:::
:::
:::quiz Câu 4
Hai chỗ trong syllabus ghi thời lượng trình bày khác nhau thì theo gì?
:::answer Theo lịch/tiêu chí chấm điểm giảng viên xác nhận
Theo lịch/tiêu chí chấm điểm giảng viên xác nhận. Đừng tự giấu khác biệt 10–12 phút ở buổi và 30 phút trong bảng.
:::
:::
:::quiz Câu 5
Máy demo lỗi thì có được giải thích bằng kết quả dự phòng không?
:::answer Có, nếu nói rõ
Có nếu nói rõ đó là dữ liệu đã chuẩn bị. Đừng giả là vừa chạy trực tiếp; bạn vẫn phải hiểu và giải thích đoạn mã.
:::
:::
:::quiz Câu 6
Sau góp ý chỉ sửa slide đã đủ chưa?
:::answer Cả sản phẩm cần nộp liên quan
Chưa. Phần hướng dẫn, ca thử, mã và giới hạn liên quan cũng cần được cập nhật cho khớp.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Chuẩn bị | Nội dung |
|---|---|
| Kịch bản | trạng thái sạch, dữ liệu đầu vào, kết quả dự kiến, người giải thích |
| Luồng thường | add→total→list |
| Biên/lỗi | Reject mà trạng thái không đổi |
| Thiết kế | Model/service/UI, invariant, trade-off |
| Cá nhân | Phần mã + test + lý do + tự hỏi đáp |
| Sau demo | README/test/nhật ký thay đổi phản ánh góp ý |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| demonstration | trình diễn ứng dụng |
| demo script | kịch bản demo |
| trade-off | đánh đổi |
| giới hạn đã biết | giới hạn đã biết |
| hỏi đáp | hỏi đáp |
| danh sách việc dự kiến | danh sách việc dự kiến |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Mỗi lời khẳng định cần một việc người xem kiểm được
**Khi nào dùng được?** Bạn chạy đúng bản mã, biết dữ liệu ban đầu, đầu vào và kết quả cần có theo yêu cầu.

**Điều bạn có thể kết luận.** Kết quả quan sát hỗ trợ hoặc bác điều đang nói trong phạm vi ca đã chạy. Muốn nói rộng hơn thì cần thêm ca hoặc lý giải.

**Thử bỏ một điều kiện xem sao.** Chỉ thêm Java 25 thành công chưa chứng minh mọi dữ liệu sai đều an toàn. Bạn chưa thử 0, số âm, thiếu token, hết dữ liệu đầu vào hoặc tập rỗng.
:::

:::proof Vì sao cách này đúng?
Một lần chạy chỉ cho ta thấy một dữ liệu và một chuỗi thao tác. Nó là bằng chứng thật nhưng có giới hạn. Khi nói đúng phạm vi ấy, người nghe có thể kiểm cùng bạn; khi nói “mọi trường hợp”, bạn cần chứng cứ rộng hơn chứ không chỉ một màn hình đẹp.
:::
:::

:::recall Nhớ lại một chút
Dùng lại StudyLog ở [[v1-13-3]], các chuỗi kiểm ở [[v1-13-4]] và cách trình bày một ý có bằng chứng ở [[v1-12-2]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở tổng kết tách trách nhiệm và các mối quan tâm.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
