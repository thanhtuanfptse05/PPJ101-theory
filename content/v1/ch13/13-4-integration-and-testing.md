---
id: v1-13-4
section: "13.4"
vol: 1
chapter: 13
title: Integration and Testing
titleVi: Dự án: tích hợp và kiểm thử
sessions: [56]
clo: [CLO4, CLO6, CLO7, CLO8, CLO10]
exams: [PROJECT]
tag: core
prereq: [v1-13-3, v1-10-2]
next: [v1-13-5]
---

# 13.4 Dự án: tích hợp và kiểm thử (Integration and Testing)

:::note Phạm vi và lưu ý
Studio tích hợp và kiểm thử S56. Dùng lại mẫu StudyLog ở §13.3; dữ liệu chỉ trong RAM và topic một token. Đây là bài luyện, không phải bộ test/tiêu chí chấm điểm chính thức. AI trong Project phải được khai báo và kiểm chứng.
:::

## Thử ngay · Thử thêm thời lượng mà không làm hỏng tổng cũ

Bạn đã ghi 30 phút học. Ba lần nhập tiếp theo là 0,20,601 phút; ứng dụng chỉ nhận 1..600 phút. Hãy đoán sau ba lần thử, tổng có phải 651 phút không?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int[] attempts = { 0, 20, 601 };
        int total = 30;
        int accepted = 0;
        for (int i = 0; i < n; i++) {
            int value = attempts[i];
            if (value >= 1 && value <= 600) {
                total += value;
                accepted++;
            }
        }
        System.out.println("Nhan them: " + accepted);
        System.out.println("Tong phut: " + total);
    }
}
```

```text
Nhan them: 1
Tong phut: 50
```

1. total bắt đầu 30 vì đã có dữ liệu cũ; accepted=0 vì chưa nhận lần nhập mới nào.
2. value=0 không qua điều kiện value>=1, nên hai biến không đổi.
3. value=20 hợp lệ: total thành 50 và accepted thành 1.
4. value=601 lớn hơn 600, nên lại bị bỏ qua. Vì vậy ta chỉ nhận thêm một phiên, tổng cuối là 50.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu chưa thử thêm lần nào, 30 phút đã có từ trước có bị mất không?

```text
Nhan them: 0
Tong phut: 30
```

Vòng lặp không chạy khi n=0. accepted vẫn 0 nhưng total vẫn 30. Khi ghép nhiều phần của ứng dụng, bạn phải kiểm cả việc thêm đúng lẫn việc dữ liệu cũ không bị đổi khi gặp lỗi.

:::summary Bài này giúp bạn làm được gì?
Mỗi hàm chạy đúng riêng lẻ chưa có nghĩa cả ứng dụng chạy đúng. Hãy thử một chuỗi thao tác như thêm rồi xem tổng, nhập sai rồi xem lại danh sách. Bài này giúp bạn tìm lỗi ở chỗ các lớp làm việc với nhau và giữ dữ liệu không hỏng sau lỗi.
:::

:::goals Sau bài này, bạn có thể
- Chạy một chuỗi lệnh qua phần console, lớp quản lý và lớp dữ liệu.
- Chọn dữ liệu thường, biên và sai cho từng lệnh.
- Kiểm dữ liệu sau một lệnh báo lỗi và tách trạng thái giữa các ca thử.
- Ghi lỗi đủ để chạy lại, sửa nhỏ rồi kiểm lại các phần cũ.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Một người viết phần đọc phút, người khác viết phần tính tổng. Nếu người đầu chuyển giây còn người sau tưởng là phút, mỗi phần có thể tự chạy mà kết quả ghép vẫn sai. Một chuỗi add rồi total giúp bạn kiểm đường dữ liệu thật, không chỉ từng hàm riêng.
:::

## 1. Từng phần đúng, ghép lại vẫn sai

Mỗi bạn viết một lớp, lớp nào cũng chạy tốt. Ghép lại thì hỏng. Lý do gần như luôn là **hai bên hiểu khác nhau** ở chỗ nối:

| Chỗ nối | Bên A nghĩ | Bên B nghĩ |
|---|---|---|
| Đơn vị | phút | giờ |
| Mốc 600 | được nhận (`<= 600`) | bị từ chối (`< 600`) |
| Không tìm thấy | trả `null` | trả `-1` |
| Vị trí | đếm từ 1 | đếm từ 0 |

Ví dụ thật: menu hiện số thứ tự từ 1, nhưng lớp quản lý dùng chỉ số từ 0.

```java run
import java.util.ArrayList;
import java.util.List;
public class Main {
    public static void main(String[] args) {
        ArrayList < String > books = new ArrayList < >(List.of("Java", "SQL", "Web"));
        for (int i = 0; i < books.size(); i++) {
            System.out.println((i + 1) + ". " + books.get(i));
        }
        int choice = 2;
        System.out.println("Quen doi: xoa " + books.get(choice));
        System.out.println("Dung    : xoa " + books.get(choice - 1));
    }
}
```

```text
1. Java
2. SQL
3. Web
Quen doi: xoa Web
Dung    : xoa SQL
```

Người dùng chọn 2 (SQL) mà máy xóa Web. Hãy quyết định **một nơi duy nhất** đổi số (ở giao diện) và ghi vào thỏa thuận.

- **Kiểm đơn vị** (unit test): thử riêng một lớp.
- **Kiểm tích hợp** (integration test): thử cả chuỗi, từ dòng người dùng gõ tới chữ in ra.

:::figure v1-13-4-h1
Đi từ các dòng người dùng nhập qua phần console tới lớp quản lý và dữ liệu. Kết quả cuối cần kiểm cả đường này.
:::

## 2. Kiểm tích hợp mà không gõ tay

`ConsoleUI` nhận `Scanner` từ bên ngoài, nên đưa sẵn chuỗi lệnh vào được. Cho nó **trả về chữ** thay vì in thẳng thì so tự động được luôn:

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    static void check(String name, String input, String expected) {
        String actual = App.run(input);
        System.out.println((actual.equals(expected) ? "DAT   " : "TRUOT ") + name);
        if (!actual.equals(expected)) {
            System.out.println("  mong " + expected + "\n  nhan " + actual);
        }
    }

    public static void main(String[] args) {
        check("thuong", "add 25\nadd 30\ntotal\nquit", "ADDED ADDED TOTAL=55 BYE");
        check("hai bien", "add 1\nadd 600\ntotal", "ADDED ADDED TOTAL=601");
        check("ngoai bien", "add 0\nadd 601\ntotal", "ERROR ERROR TOTAL=0");
        check("loi giu tong cu", "add 25\nadd x\ntotal", "ADDED ERROR TOTAL=25");
        check("thieu tham so", "add\ntotal", "ERROR TOTAL=0");
        check("dong trong", "\n  \ntotal", "TOTAL=0");
        check("thoat la dung", "quit\nadd 5", "BYE");
    }
}

class StudyLog {

    private final ArrayList<Integer> minutes = new ArrayList<>();

    void add(int m) {
        if (m < 1 || m > 600) {
            throw new IllegalArgumentException("phut sai");
        }
        minutes.add(m);
    }

    long total() {
        long sum = 0;
        for (int m : minutes) {
            sum += m;
        }
        return sum;
    }
}

class App {

    static String run(String input) {
        Scanner in = new Scanner(input);
        StudyLog log = new StudyLog();
        StringBuilder out = new StringBuilder();
        while (in.hasNextLine()) {
            String[] p = in.nextLine().trim().split("\\s+");
            if (p[0].isEmpty()) {
                continue;
            }
            if (p[0].equals("quit") && p.length == 1) {
                return out.append("BYE").toString();
            }
            try {
                if (p[0].equals("add") && p.length == 2) {
                    log.add(Integer.parseInt(p[1]));
                    out.append("ADDED ");
                } else if (p[0].equals("total") && p.length == 1) {
                    out.append("TOTAL=").append(log.total()).append(" ");
                } else {
                    out.append("ERROR ");
                }
            } catch (IllegalArgumentException e) {
                out.append("ERROR ");
            }
        }
        return out.toString().trim();
    }
}
```

```text
DAT   thuong
DAT   hai bien
DAT   ngoai bien
DAT   loi giu tong cu
DAT   thieu tham so
DAT   dong trong
DAT   thoat la dung
```

Đọc kỹ ca “lỗi giữ tổng cũ”: sau một lệnh sai, **hỏi lại `total`**. Chỉ thấy chữ `ERROR` chưa đủ, phải chắc dữ liệu cũ không bị đụng.

:::figure v1-13-4-h2
Nhìn ba vùng: dưới 1 bị từ chối,1..600 được nhận, trên 600 bị từ chối.
:::

:::figure v1-13-4-h3
Tổng trước là 25; add 0 bị lỗi; tổng sau vẫn phải là 25. Đó mới là kiểm trạng thái sau lỗi.
:::

## 3. Dữ liệu dùng chung và dữ liệu riêng

- **Trong một ca**: mọi lệnh dùng **cùng một** `StudyLog`. Lỗi kinh điển là viết `new StudyLog()` bên trong vòng lặp: mỗi lệnh có một nhật ký trống, tổng luôn là 0.
- **Giữa các ca**: mỗi ca một `StudyLog` **mới**. Nếu dùng chung, ca sau phụ thuộc ca trước, đổi thứ tự là kết quả đổi.

```java run
public class Main {

    public static void main(String[] args) {
        int[] commands = { 25, 30 };
        int last = -1;
        for (int m : commands) {
            StudyLog log = new StudyLog();
            log.add(m);
            last = log.total();
        }
        System.out.println("Tao trong vong lap: " + last);
        StudyLog log = new StudyLog();
        for (int m : commands) {
            log.add(m);
        }
        System.out.println("Tao truoc vong lap: " + log.total());
    }
}

class StudyLog {

    private int total;

    void add(int m) {
        total += m;
    }

    int total() {
        return total;
    }
}
```

```text
Tao trong vong lap: 30
Tao truoc vong lap: 55
```

:::figure v1-13-4-h4
Giữa các ca dùng log mới. Trong một phiên nhiều lệnh, dùng cùng log. Hai yêu cầu này không mâu thuẫn.
:::

## 4. Khi một chuỗi lệnh sai

1. **Rút ngắn** chuỗi: bỏ từng lệnh, giữ chuỗi ngắn nhất vẫn sai.
2. **Khoanh phần**: gọi thẳng `StudyLog` với cùng dữ liệu. Đúng → lỗi ở giao diện. Sai → lỗi ở lớp quản lý.
3. Sửa một chỗ, chạy lại **mọi** ca.
4. Thêm chuỗi đó vào bộ ca.

## 5. Trước khi nộp

- Xóa thư mục `out`, biên dịch lại từ đầu. File `.class` cũ có thể che lỗi.
- Một bạn **không viết code** làm theo README trên máy khác.
- README khớp đúng bản đang nộp: lệnh, giới hạn, lỗi đã biết.
- Nhật ký có tên từng người và việc cụ thể.

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Chỉ thử total mà không thử add rồi total.
  **Cách nên làm:** Thêm một chuỗi lệnh dùng chung dữ liệu để kiểm phần ghép.
- **Cách dễ sai:** Tất cả ca dùng chung một danh sách.
  **Cách nên làm:** Khởi tạo dữ liệu mới giữa các ca độc lập.
- **Cách dễ sai:** Báo lỗi nhưng đã thêm dữ liệu mặc định.
  **Cách nên làm:** Kiểm tổng và số mục sau lỗi, không chỉ kiểm dòng thông báo.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Unit / integration | Một phần / tương tác và giao thức. |
| EOF / quit | Hết luồng / lệnh chủ động, kết quả in ra có thể khác. |
| Case độc lập / phiên lệnh | trạng thái mới giữa test / trạng thái chung trong một script. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Thêm, xem tổng, liệt kê và thoát {level=1 dang=D1}
Ta chạy đủ một phiên: thêm Java 25, thêm Loops 15, xem tổng và xem danh sách.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(
            new Scanner("add Java 25\nadd Loops 15\ntotal\nlist\nquit\n"),
            l
        ).run();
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
ADDED
TOTAL=40
Java:25
Loops:15
BYE
```

**Cùng đọc mã.** Các lệnh nối nhau phải nhìn cùng dữ liệu.

1. Hai add đều hợp lệ, mỗi lần in ADDED.
2. Tổng 25+15 là 40 nên total in TOTAL=40.
3. list in Java rồi Loops theo thứ tự thêm.
4. quit in BYE và dừng.

**Tự đối chiếu.** Theo dõi chính một log xuyên suốt, không tạo mới giữa các lệnh.

**Đáp số.** ADDED hai lần, TOTAL=40, hai dòng dữ liệu và BYE.
:::

:::

:::example Ví dụ 2 — Hai đầu miền đều được nhận {level=2 dang=D2}
Thử 1 phút và 600 phút trong cùng một phiên.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(new Scanner("add A 1\nadd B 600\ntotal\n"), l).run();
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
ADDED
TOTAL=601
```

**Cùng đọc mã.** Đây là hai biên hợp lệ của quy ước đã chọn.

1. 1 không nhỏ hơn 1 nên hợp lệ.
2. 600 không lớn hơn 600 nên hợp lệ.
3. Cộng hai phiên được 601 phút. Hết dữ liệu đầu vào dừng mà không in BYE.

**Tự đối chiếu.** Đừng nhầm tổng 601 với một phiên 601 phút: tổng nhiều phiên có thể lớn hơn 600.

**Đáp số.** `ADDED`, `ADDED`, `TOTAL=601`.
:::

:::

:::example Ví dụ 3 — Ba lỗi khác nhau, tổng cũ phải giữ {level=2 dang=D3}
Sau Java 25, ta thử số 0, chữ abc và số 601, rồi xem tổng.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(
            new Scanner("add Java 25\nadd OOP 0\nadd X abc\nadd Too 601\ntotal\n"),
            l
        ).run();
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
ERROR
ERROR
TOTAL=25
```

**Cùng đọc mã.** Một ca vừa kiểm báo lỗi vừa kiểm trạng thái sau lỗi.

1. 0 sai miền, abc không đọc thành int,601 sai miền.
2. Cả ba bị chặn trước khi thêm, mỗi lệnh in ERROR.
3. Phiên Java 25 vẫn còn và không có mục lỗi nào được thêm.

**Tự đối chiếu.** TOTAL phải vẫn là 25; chỉ thấy ERROR chưa đủ kết luận dữ liệu an toàn.

**Đáp số.** Một ADDED, baERROR, TOTAL=25.
:::

:::

:::example Ví dụ 4 — Sai số token {level=2 dang=D4}
Thử add thiếu số phút, add thừa chữ và total thừa chữ.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(
            new Scanner("add Java\nadd Java 25 extra\ntotal extra\ntotal\n"),
            l
        ).run();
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
ERROR
ERROR
ERROR
TOTAL=0
```

**Cùng đọc mã.** Mỗi lệnh có số phần đã thống nhất, không được đoán hộ ý người dùng.

1. add Java thiếu một token.
2. add Java 25 extra có bốn token thay vì ba.
3. total extra có hai token thay vì một.
4. Cả ba báo lỗi; total đúng sau đó vẫn thấy tập rỗng.

**Tự đối chiếu.** Kết quả cần có ba ERROR rồi TOTAL=0, không thêm một phần dữ liệu cho lệnh sai.

**Đáp số.** BaERROR rồi TOTAL=0.
:::

:::

:::example Ví dụ 5 — Dòng trống và hết dữ liệu đầu vào {level=1 dang=D5}
dữ liệu đầu vào có các dòng chỉ chứa khoảng trắng trước lệnh total.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(new Scanner("   \n\ntotal\n"), l).run();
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
TOTAL=0
```

**Cùng đọc mã.** Tách dữ liệu không có nội dung với một lệnh sai thật sự.

1. trim làm các dòng trắng thành chuỗi rỗng và chúng được bỏ qua.
2. total hỏi log rỗng và in 0.
3. Hết dữ liệu đầu vào tự kết thúc, không thêm BYE.

**Tự đối chiếu.** Nếu bạn muốn hành vi khác, phải sửa cả quy ước và ca thử; đừng để nó xảy ra tình cờ.

**Đáp số.** `TOTAL=0`.
:::

:::

:::example Ví dụ 6 — Thoát phải dừng thật {level=2 dang=D6}
dữ liệu đầu vào còn add Java 25 sau quit. Mục ấy có được thêm không?

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog l = new StudyLog();
        new ConsoleUI(new Scanner("quit\nadd Java 25\n"), l).run();
        System.out.print("SIZE=" + l.size());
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
BYE
SIZE=0
```

**Cùng đọc mã.** quit cần return khỏi vòng đọc, không chỉ in một thông báo.

1. Chương trình gặp quit trước và in BYE.
2. return kết thúc run nên dòng add chưa được xử lý.
3. Lệnh ngoài run kiểm size và vẫn thấy 0.

**Tự đối chiếu.** Dòng sau quit giúp phân biệt “đã dừng” với “chỉ in chữ kết thúc”.

**Đáp số.** `BYE`, `SIZE=0`.
:::

:::

:::example Ví dụ 7 — Ghi lỗi mất dữ liệu giữa hai lệnh {level=3 dang=D7}
Một bản console tạo StudyLog mới ở mỗi dòng, nên thêm xong xem tổng lại được 0.

```text
INT01: add Java 25; total
Expected TOTAL=25; Actual TOTAL=0
Giả thuyết: tạo StudyLog mới mỗi vòng UI.
Sửa: tạo một log trước vòng lặp, truyền qua constructor.
Sau sửa: TOTAL=25; hồi quy: EMPTY, INVALID, LIMITS, QUIT.
```

:::solution
**Cùng đọc mã.** Đây là lỗi vòng đời đối tượng, không nhất thiết là lỗi phép cộng.

1. Với add Java 25 rồi total, trước hết tính cần có TOTAL=25.
2. Quan sát thực tế là TOTAL=0 và đặt giả thuyết log bị tạo lại.
3. Chuyển việc tạo log ra trước vòng đọc và dùng chung.
4. Chạy lại ca này cùng các ca rỗng, sai và biên.

**Tự đối chiếu.** Đừng đổi đáp án thành 0 để hợp với lỗi; giữ yêu cầu và sửa nơi dữ liệu bị mất.

**Đáp số.** Lỗi được sửa tại vòng đời đối tượng dùng chung, có test hồi quy.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Đọc lại giao thức và chọn những lần chuyển dữ liệu giữa các phần cần thử.
2. Viết các dòng đầu vào và kết quả cần có; tạo log mới cho mỗi ca độc lập.
3. Biên dịch rồi chạy, ghi cả kết quả in và dữ liệu cuối phiên.
4. Tìm lớp chịu trách nhiệm cho điều sai, sửa một nguyên nhân nhỏ.
5. Chạy lại tập ca cũ rồi cập nhật tài liệu và phần việc của từng người.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Thêm ca thử {level=2}
Thêm ba ca tích hợp cho chương trình ở mục 2: gõ `TOTAL` viết hoa, gõ `add 5 6`, và hai lần `total` liên tiếp. Ghi kết quả mong đợi theo **thỏa thuận**, không theo cảm tính.

:::solution
Thỏa thuận nói lệnh viết thường nên `TOTAL` → `ERROR`. `add 5 6` thừa tham số → `ERROR`, tổng vẫn 0. `total` hai lần → hai dòng giống nhau, vì chỉ hỏi chứ không đổi gì. Nếu nhóm muốn chấp nhận chữ hoa thì **sửa thỏa thuận trước**, rồi mới sửa code và ca thử.
:::
:::

:::exercise Bài 2. Tìm lỗi ghép {level=3}
`Rental` tính tiền theo **giờ**, giao diện đọc **phút**. Tìm chỗ sai, sửa, viết ca thử lộ được lỗi.

```java
class Rental {

    int fee(int hours) {
        return hours * 20;
    }
}

// giao diện: người dùng gõ 90 (phút)
System.out.println(new Rental().fee(90));
```

Quy định: làm tròn **lên** giờ, 90 phút tính 2 giờ.

:::hint
Làm tròn lên khi chia nguyên cho 60: `(minutes + 59) / 60`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        Rental r = new Rental();
        System.out.println(r.feeForMinutes(0) + " mong 0");
        System.out.println(r.feeForMinutes(60) + " mong 20");
        System.out.println(r.feeForMinutes(61) + " mong 40");
        System.out.println(r.feeForMinutes(90) + " mong 40");
    }
}

class Rental {

    int feeForMinutes(int minutes) {
        if (minutes < 0) {
            throw new IllegalArgumentException("So phut am");
        }
        int hours = (minutes + 59) / 60;
        return hours * 20;
    }
}
```

```text
0 mong 0
20 mong 20
40 mong 40
40 mong 40
```

Bản cũ thu 1800. Đưa đơn vị vào tên phương thức để lần sau nhìn là biết. Hai ca 60 và 61 kiểm đúng chỗ làm tròn.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
0 phút có là một phiên hợp lệ trong mẫu không?
:::answer Không
Không. Phiên phải có 1..600 phút; cần báo lỗi trước khi thêm.
:::
:::
:::quiz Câu 2
Thêm 20 rồi thử thêm 0 bị lỗi, tổng cần là bao nhiêu?
:::answer 20
Vẫn 20. Lệnh sai không được đổi tập đang có.
:::
:::
:::quiz Câu 3
Ca thử sau nên dùng log còn từ ca trước không?
:::answer Log mới
Không nếu chúng là hai ca độc lập. Hãy tạo log mới để kết quả không phụ thuộc thứ tự.
:::
:::
:::quiz Câu 4
Các hàm riêng đã đạt hết thì có thể bỏ kiểm tích hợp không?
:::answer Không
Không. Sai giao thức, sai đơn vị và mất trạng thái có thể chỉ lộ khi các phần gọi nhau.
:::
:::
:::quiz Câu 5
Hết dữ liệu đầu vào có tự in BYE trong mẫu không?
:::answer Không
Không. Chỉ lệnh quit hợp lệ in BYE; hết dữ liệu đầu vào dừng im lặng theo quy ước.
:::
:::
:::quiz Câu 6
Thử 600 và 601 có kiểm cùng một điều không?
:::answer Không
Không. 600 cần được nhận; 601 cần bị từ chối. Hai phía của biên giúp kiểm đúng dấu so sánh.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Nhóm test | Ca cần có |
|---|---|
| Normal | add→total→list→quit |
| Boundary |1, 600, rỗng, EOF, blank |
| Invalid |0, 601, âm, không-số, lệnh sai, token sai |
| trạng thái | Sau ERROR tổng/size không đổi |
| Cô lập | Mỗi bảng ghi kết quả kiểm thử mới |
| Hồi quy | Ca lỗi + các ca trước đã đạt |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| integration test | kiểm thử tích hợp |
| unit test | kiểm thử đơn vị |
| test isolation | cô lập kiểm thử |
| protocol | giao thức |
| trạng thái transition | chuyển trạng thái |
| kiểm thử lại phần cũ suite | bộ kiểm thử hồi quy |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Lệnh thêm sai không được lén đổi danh sách
**Khi nào dùng được?** Phân tích số và tạo StudySession hoàn tất trước log.add. add kiểm null trước khi sửa tập; console bắt lỗi đầu vào theo quy ước.

**Điều bạn có thể kết luận.** Lệnh add sai in ERROR, còn total/list sau đó thấy cùng dữ liệu như trước lệnh sai.

**Thử bỏ một điều kiện xem sao.** Nếu tăng bộ đếm hoặc thêm một phiên tạm trước khi kiểm, ứng dụng có thể vừa báo lỗi vừa để lại dữ liệu không hợp lệ.
:::

:::proof Vì sao cách này đúng?
Các bước đọc và tạo đối tượng chưa đụng danh sách. Khi lỗi xảy ra ở đó, chương trình nhảy tới catch và không thực hiện lệnh add. Chỉ khi mọi điều kiện đều qua, danh sách mới đổi. Bạn vẫn cần chạy cả chuỗi để kiểm rằng mã thật giữ đúng thứ tự này.
:::
:::

:::recall Nhớ lại một chút
Ứng dụng StudyLog đã có ở [[v1-13-3]]. Bạn dùng cách chọn ca ở [[v1-10-2]] và cách đặt giả thuyết ở [[v1-10-4]] để kiểm phần ghép này.
:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [Javanotes 9 §8.3](https://math.hws.edu/javanotes/c8/s3.html) — Đã mở if kiểm biên và cơ chế throw/catch.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở tổng kết tách trách nhiệm và các mối quan tâm.
