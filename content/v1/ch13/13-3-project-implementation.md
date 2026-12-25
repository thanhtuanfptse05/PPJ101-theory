---
id: v1-13-3
section: "13.3"
vol: 1
chapter: 13
title: Project Implementation
titleVi: Dự án: triển khai chức năng
sessions: [55]
clo: [CLO6, CLO7, CLO8, CLO10]
exams: [PROJECT]
tag: core
prereq: [v1-9-3, v1-11-3]
next: [v1-13-4]
---

# 13.3 Dự án: triển khai chức năng (Project bản cài đặt)

:::note Phạm vi và lưu ý
Studio triển khai S55. Mẫu StudyLog là dự án tự biên soạn minh họa, không thay project brief của giảng viên. Project cho phép AI có khai báo; mỗi người phải chứng minh đóng góp. Lời nhắc CP5 trong syllabus mâu thuẫn nhãn CP3(S54), không tự tạo thêm đầu điểm.
:::

## Thử ngay · Ghi lại ba phiên học

Bạn học 3 phiên, mỗi phiên 25 phút. Ta thêm số phút của từng phiên vào một danh sách rồi cộng lại. Bạn đoán danh sách có mấy mục và tổng bao nhiêu phút?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        java.util.ArrayList<Integer> minutes = new java.util.ArrayList<>();
        for (int i = 0; i < n; i++) {
            minutes.add(25);
        }
        int total = 0;
        for (int value : minutes) {
            total += value;
        }
        System.out.println("So phien: " + minutes.size());
        System.out.println("Tong phut: " + total);
    }
}
```

```text
So phien: 3
Tong phut: 75
```

1. ArrayList ở đây là danh sách có thể thêm mục. Viết tên đầy đủ java.util.ArrayList để chương trình chạy mà chưa cần dòng import.
2. Vòng lặp đầu chạy ba lần; mỗi lần thêm một số 25, nên danh sách là [25,25,25].
3. Vòng for-each đọc từng số vào value và cộng tổng: 25,50,75.
4. size() đếm số mục, nên hai dòng lần lượt in 3 và 75. Đây là phần rất nhỏ của ứng dụng ghi nhật ký học.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Không thêm phiên nào thì danh sách và tổng sẽ ra sao?

```text
So phien: 0
Tong phut: 0
```

Vòng thêm không chạy; danh sách rỗng. Vòng cộng cũng không có phần tử để duyệt nên total giữ 0. Sau đây ta sẽ thêm tên chủ đề, điều kiện số phút và các lệnh để dùng ứng dụng từ console.

:::summary Bài này giúp bạn làm được gì?
Một dự án dễ làm hơn khi mỗi bước thêm một chức năng chạy được. Ta xây ứng dụng ghi phiên học: lưu chủ đề và số phút, thêm vào danh sách, tìm rồi tính tổng. Mỗi người trong nhóm cần có phần mã, ca thử và lời giải thích của chính mình.
:::

:::goals Sau bài này, bạn có thể
- Chia đề xuất dự án thành những việc nhỏ có thể chạy và kiểm.
- Viết lớp giữ một phiên học, lớp quản lý danh sách và phần đọc/in riêng.
- Giữ dữ liệu hợp lệ khi thêm và xử lý lỗi.
- Ghi phần đóng góp, kết quả thử và việc dùng AI theo quy định.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Nếu nhóm chia “một người viết hết code, người khác chỉ làm slide”, nhiều người sẽ không có phần mã để giải thích. Thay vào đó, giao những việc như thêm phiên, tính tổng, liệt kê; mỗi việc có dữ liệu thử và kết quả nhìn được.
:::

## 1. Xây dự án theo lát cắt mỏng

Sai lầm phổ biến: tuần 1 viết hết các lớp, tuần 2 viết hết menu, tuần 3 ghép và mọi thứ vỡ. Cách an toàn: làm **một chức năng đi từ đầu tới cuối** (nhập → xử lý → in), chạy được, rồi mới thêm chức năng kế tiếp.

Dự án mẫu: **nhật ký học tập**. Ghi lại mỗi phiên học gồm chủ đề và số phút, xem tổng và danh sách.

| Lớp | Lo việc |
|---|---|
| `StudySession` | một phiên: chủ đề, số phút 1–600, tự kiểm |
| `StudyLog` | danh sách phiên: thêm, tổng, tìm |
| `ConsoleUI` | đọc lệnh, gọi `StudyLog`, in |

:::figure v1-13-3-h1
Theo đường gọi: màn hình đọc lệnh, lớp quản lý xử lý tập, lớp phiên học giữ tên/phút hợp lệ.
:::

## 2. Lát 1: lớp dữ liệu tự bảo vệ mình

```java run
public class Main {

    public static void main(String[] args) {
        int[] tests = { 0, 1, 600, 601 };
        for (int m : tests) {
            try {
                new StudySession("java", m);
                System.out.println(m + " nhan");
            } catch (IllegalArgumentException e) {
                System.out.println(m + " tu choi");
            }
        }
    }
}

class StudySession {

    private final String topic;
    private final int minutes;

    StudySession(String topic, int minutes) {
        if (topic == null || topic.isBlank()) {
            throw new IllegalArgumentException("Thieu chu de");
        }
        if (minutes < 1 || minutes > 600) {
            throw new IllegalArgumentException("So phut phai tu 1 den 600");
        }
        this.topic = topic;
        this.minutes = minutes;
    }

    String getTopic() {
        return topic;
    }

    int getMinutes() {
        return minutes;
    }
}
```

```text
0 tu choi
1 nhan
600 nhan
601 tu choi
```

Từ đây về sau, **mọi** `StudySession` tồn tại đều hợp lệ. Các lớp khác không phải kiểm lại.

## 3. Lát 2: lớp quản lý

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog log = new StudyLog();
        System.out.println("rong: " + log.totalMinutes());
        log.add(new StudySession("java", 30));
        log.add(new StudySession("toan", 45));
        System.out.println("tong: " + log.totalMinutes() + " mong 75");
        System.out.println(
            "toan o " + log.findFirst("toan") + ", van o " + log.findFirst("van")
        );
    }
}

class StudySession {

    private final String topic;
    private final int minutes;

    StudySession(String topic, int minutes) {
        if (topic == null || topic.isBlank() || minutes < 1 || minutes > 600) {
            throw new IllegalArgumentException("Phien hoc sai");
        }
        this.topic = topic;
        this.minutes = minutes;
    }

    String getTopic() {
        return topic;
    }

    int getMinutes() {
        return minutes;
    }
}

class StudyLog {

    private final ArrayList<StudySession> sessions = new ArrayList<>();

    void add(StudySession s) {
        if (s == null) {
            throw new IllegalArgumentException("Phien null");
        }
        sessions.add(s);
    }

    int size() {
        return sessions.size();
    }

    StudySession get(int i) {
        return sessions.get(i);
    }

    long totalMinutes() {
        long sum = 0;
        for (StudySession s : sessions) {
            sum += s.getMinutes();
        }
        return sum;
    }

    int findFirst(String topic) {
        for (int i = 0; i < sessions.size(); i++) {
            if (sessions.get(i).getTopic().equals(topic)) {
                return i;
            }
        }
        return -1;
    }
}
```

```text
rong: 0
tong: 75 mong 75
toan o 1, van o -1
```

`StudyLog` không có phương thức nào trả thẳng `ArrayList` ra ngoài. Nếu có, `ConsoleUI` có thể thêm `null` vào và làm hỏng phép cộng. Chưa có menu nào mà phần lõi đã thử xong.

:::figure v1-13-3-h4
Giữ danh sách bên trong để mọi đường sửa đều qua quy tắc của lớp quản lý.
:::

## 4. Lát 3: chốt lệnh trước, viết giao diện sau

Bảng lệnh là **thỏa thuận** giữa người viết giao diện và người viết ca thử:

| Người dùng gõ | Máy in | Ghi chú |
|---|---|---|
| `add java 30` | `ADDED` | chủ đề một từ, phút 1–600 |
| `total` | `TOTAL=30` | |
| `list` | mỗi phiên một dòng `java: 30` | theo thứ tự thêm |
| `quit` | `BYE` | rồi dừng |
| dòng trống | không in gì | bỏ qua |
| thứ khác | `ERROR` | dữ liệu **không đổi** |

```java run in="add java 30|add toan 0|add toan|total|list|quit"
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        new ConsoleUI(new Scanner(System.in), new StudyLog()).run();
    }
}

class StudySession {

    private final String topic;
    private final int minutes;

    StudySession(String topic, int minutes) {
        if (topic == null || topic.isBlank() || minutes < 1 || minutes > 600) {
            throw new IllegalArgumentException("Phien hoc sai");
        }
        this.topic = topic;
        this.minutes = minutes;
    }

    String getTopic() {
        return topic;
    }

    int getMinutes() {
        return minutes;
    }
}

class StudyLog {

    private final ArrayList<StudySession> sessions = new ArrayList<>();

    void add(StudySession s) {
        sessions.add(s);
    }

    int size() {
        return sessions.size();
    }

    StudySession get(int i) {
        return sessions.get(i);
    }

    long totalMinutes() {
        long sum = 0;
        for (StudySession s : sessions) {
            sum += s.getMinutes();
        }
        return sum;
    }
}

class ConsoleUI {

    private final Scanner in;
    private final StudyLog log;

    ConsoleUI(Scanner in, StudyLog log) {
        this.in = in;
        this.log = log;
    }

    void run() {
        while (in.hasNextLine()) {
            String line = in.nextLine().trim();
            if (line.isEmpty()) {
                continue;
            }
            if (line.equals("quit")) {
                System.out.println("BYE");
                return;
            }
            handle(line.split("\\s+"));
        }
    }

    private void handle(String[] parts) {
        if (parts[0].equals("add") && parts.length == 3) {
            add(parts[1], parts[2]);
        } else if (parts[0].equals("total") && parts.length == 1) {
            System.out.println("TOTAL=" + log.totalMinutes());
        } else if (parts[0].equals("list") && parts.length == 1) {
            for (int i = 0; i < log.size(); i++) {
                StudySession s = log.get(i);
                System.out.println(s.getTopic() + ": " + s.getMinutes());
            }
        } else {
            System.out.println("ERROR");
        }
    }

    private void add(String topic, String minutesText) {
        try {
            int minutes = Integer.parseInt(minutesText);
            log.add(new StudySession(topic, minutes));
            System.out.println("ADDED");
        } catch (IllegalArgumentException e) {
            System.out.println("ERROR");
        }
    }
}
```

```text
ADDED
ERROR
ERROR
TOTAL=30
java: 30
BYE
```

Chương trình dài, nhưng đọc theo đường đi của **một lệnh** thì ngắn: `run` lấy dòng → `handle` tách từ, chọn việc → `add` đổi chữ thành số, tạo phiên, đưa vào `log`.

Trong `add` thứ tự là **đổi số → tạo đối tượng → mới thêm**. Lỗi ở hai bước đầu thì danh sách chưa bị đụng tới. `NumberFormatException` cũng là một loại `IllegalArgumentException` nên một `catch` là đủ.

:::figure v1-13-3-h2
Kiểm cú pháp, tạo dữ liệu hợp lệ rồi mới thêm. Lỗi trước bước thêm không làm hỏng danh sách cũ.
:::

## 5. Khi nào thì một việc gọi là “xong”

“Đã tạo file `StudyLog.java`” chưa phải xong. Xong nghĩa là:

- biên dịch được cùng phần còn lại,
- ca thử đạt, có ít nhất một ca dữ liệu sai,
- người khác trong nhóm đã đọc,
- nhật ký ghi ai làm và thử gì.

:::figure v1-13-3-h3
Một mốc có yêu cầu, mã chạy, ca thử và người chịu trách nhiệm; tên file chưa đủ.
:::

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Mỗi lệnh dùng một danh sách mới.
  **Cách nên làm:** Tạo StudyLog một lần và đưa cùng đối tượng ấy cho phần console.
- **Cách dễ sai:** Thêm rồi mới kiểm số phút.
  **Cách nên làm:** Kiểm xong mới thay danh sách, để lỗi không để lại dữ liệu hỏng.
- **Cách dễ sai:** Một người làm mã, phần còn lại chỉ làm slide.
  **Cách nên làm:** Chia các chức năng và ca thử để từng người có phần kỹ thuật giải thích được.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Model / service / UI | Bất biến từng mục / tập và xử lý / giao thức người dùng. |
| Done / đã bắt đầu | Mã+test+tài liệu / mới có file. |
| Đóng góp / tên trên slide | Diff/test/giải thích / chưa đủ chứng minh code. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tạo một phiên hợp lệ {level=1 dang=D1}
Tên có khoảng trắng ở hai đầu: " Java ", thời lượng 25. Đối tượng giữ gì?

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudySession s = new StudySession(" Java ", 25);
        System.out.print(s.topic() + ":" + s.minutes());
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
Java:25
```

**Cùng đọc mã.** Hàm tạo vừa kiểm điều kiện vừa thống nhất cách lưu tên.

1. Tên không rỗng sau khi kiểm; 25 nằm trong 1..600.
2. trim bỏ khoảng trắng ở đầu/cuối trước khi gán topic.
3. Getter đọc lại Java và 25.

**Tự đối chiếu.** Tên in ra không còn khoảng trắng hai đầu; đây là hành vi đã chọn của mẫu.

**Đáp số.** `Java:25`.
:::

:::

:::example Ví dụ 2 — Chặn thời lượng 0 {level=1 dang=D2}
Một phiên học ghi 0 phút có được tạo không?

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        new StudySession("Java", 0);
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
Exception in thread "main" java.lang.IllegalArgumentException: invalid session
	at StudySession.<init>(Main.java:18)
	at Main.main(Main.java:6)
```

**Cùng đọc mã.** Trong dự án này, một phiên phải có ít nhất 1 phút.

1. Constructor kiểm minutes<1.
2. Với 0, điều kiện sai miền đúng nên ném IllegalArgumentException.
3. Không có phiên hợp lệ được đưa tới danh sách.

**Tự đối chiếu.** 0 mục và một mục 0 phút là hai chuyện khác nhau; mẫu chỉ cho chuyện thứ nhất.

**Đáp số.** `IllegalArgumentException`.
:::

:::

:::example Ví dụ 3 — Thêm hai phiên rồi tính tổng {level=2 dang=D3}
Thêm Java 25 phút và Arrays 35 phút.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog log = new StudyLog();
        log.add(new StudySession("Java", 25));
        log.add(new StudySession("Arrays", 35));
        System.out.println(log.size());
        System.out.print(log.totalMinutes());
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
2
60
```

**Cùng đọc mã.** Theo dõi danh sách và số tích lũy riêng.

1. Lần thêm đầu làm size thành 1.
2. Lần thêm thứ hai làm size thành 2.
3. totalMinutes bắt đầu 0 rồi cộng 25 và 35 thành 60.

**Tự đối chiếu.** So số mục 2 với tổng 60: hai biến diễn đạt hai điều khác nhau.

**Đáp số.** `2` và `60`.
:::

:::

:::example Ví dụ 4 — Tìm tên chủ đề {level=2 dang=D4}
Tìm Loops bằng một String mới, rồi tìm OOP chưa có.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog log = new StudyLog();
        log.add(new StudySession("Java", 25));
        log.add(new StudySession("Loops", 20));
        System.out.println(log.findFirst(new String("Loops")));
        System.out.print(log.findFirst("OOP"));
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
-1
```

**Cùng đọc mã.** So nội dung tên và trả chỉ số của lần khớp đầu.

1. Java ở ô 0 không khớp Loops.
2. Loops ở ô 1 khớp bằng equals, nên trả 1.
3. Không có OOP nên duyệt xong trả -1.

**Tự đối chiếu.** Dùng new String để chắc bạn không vô tình dựa vào hai biến cùng trỏ một đối tượng.

**Đáp số.** `1`, `-1`.
:::

:::

:::example Ví dụ 5 — Chưa ghi phiên nào {level=2 dang=D5}
Vừa tạo StudyLog, số mục và tổng là bao nhiêu?

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog log = new StudyLog();
        System.out.println(log.size());
        System.out.print(log.totalMinutes());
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
0
```

**Cùng đọc mã.** Danh sách rỗng vẫn có thể được hỏi size và tính tổng.

1. ArrayList mới có 0 mục.
2. Biến cộng tổng khởi tạo long 0.
3. Không có phần tử nên không có lần cộng; tổng giữ 0.

**Tự đối chiếu.** Không đọc get(0) trên tập rỗng chỉ để tính tổng.

**Đáp số.** `0`, `0`.
:::

:::

:::example Ví dụ 6 — Add null không được làm đổi dữ liệu {level=2 dang=D6}
Gọi add(null), bắt lỗi rồi kiểm số mục.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        StudyLog log = new StudyLog();
        try {
            log.add(null);
        } catch (IllegalArgumentException ex) {
            System.out.println("REJECTED");
        }
        System.out.print(log.size());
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
REJECTED
0
```

**Cùng đọc mã.** Việc chặn phải xảy ra trước khi danh sách bị sửa.

1. add thấy tham số là null và ném lỗi.
2. catch in REJECTED để ta nhìn thấy đường lỗi.
3. size vẫn là 0 vì chưa thêm mục nào.

**Tự đối chiếu.** Đừng chỉ kiểm có báo lỗi; kiểm cả trạng thái sau lỗi.

**Đáp số.** `REJECTED` rồi `0`.
:::

:::

:::example Ví dụ 7 — Chạy một phiên console hoàn chỉnh {level=3 dang=D7}
Hai lệnh add, rồi total, list và quit cần phối hợp thế nào?

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudyLog log = new StudyLog();
        new ConsoleUI(
            new Scanner("add Java 25\nadd Arrays 35\ntotal\nlist\nquit\n"),
            log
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
TOTAL=60
Java:25
Arrays:35
BYE
```

**Cùng đọc mã.** Các lệnh phải dùng cùng một StudyLog trong cả phiên.

1. Hai add lần lượt thêm Java 25 và Arrays 35, mỗi lần in ADDED.
2. total hỏi lại danh sách chung nên in TOTAL=60.
3. list đi theo thứ tự đã thêm và in hai phiên.
4. quit in BYE rồi return; không xử lý dòng nào sau đó.

**Tự đối chiếu.** Lần theo một đối tượng log xuyên các lệnh, thay vì tạo danh sách mới mỗi lần đọc.

**Đáp số.** Hai ADDED, TOTAL=60, danh sách hai dòng và BYE.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Chốt dữ liệu, giới hạn và cách gõ/in lệnh từ đề xuất.
2. Viết lớp phiên học và kiểm các dữ liệu tạo đúng/sai trước.
3. Viết phần quản lý không đọc bàn phím; thử thêm, tổng, tìm trên rỗng và nhiều mục.
4. Ghép từng lệnh console một, chạy lại các ca sau mỗi chức năng.
5. Cập nhật hướng dẫn, phân công, thay đổi và khai báo AI; mỗi người tập giải thích phần mình.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Thêm lệnh thống kê {level=2}
Thêm lệnh `count <chủ đề>` in `COUNT=n`, là số phiên có chủ đề đó. Viết thỏa thuận (kể cả trường hợp không có và gõ thiếu) **trước** khi code. Viết phần xử lý trong `StudyLog`.

:::solution
Thỏa thuận: `count java` → `COUNT=2`; chủ đề chưa có → `COUNT=0`; `count` thiếu chủ đề → `ERROR`. Trong `StudyLog`:

```java
int countTopic(String topic) {
    int count = 0;
    for (StudySession s : sessions) {
        if (s.getTopic().equals(topic)) {
            count++;
        }
    }
    return count;
}
```

Trong `handle`, thêm một nhánh:

```java
} else if (parts[0].equals("count") && parts.length == 2) {
    System.out.println("COUNT=" + log.countTopic(parts[1]));
}
```

Phần đếm ở lớp quản lý, phần in ở giao diện.
:::
:::

:::exercise Bài 2. Lát cắt đầu tiên của nhóm bạn {level=2}
Với đề tài nhóm bạn, viết ra: chức năng đầu tiên sẽ làm trọn vẹn, lớp dữ liệu và điều kiện hợp lệ của nó, ba dòng trong bảng lệnh, ba ca thử.

:::solution
Mẫu với **danh bạ**: chức năng đầu là thêm và xem. `Contact`: tên không trống, số gồm 10 chữ số. Lệnh: `add An 0901234567` → `ADDED`; `add An 09` → `ERROR`; `list` → `An 0901234567`. Ca thử: thêm rồi xem; số sai rồi xem (danh sách không đổi); xem khi rỗng (không in gì).
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Thêm 20 rồi 30 phút thì tổng cần bằng bao nhiêu?
:::answer 50
50 phút. Hai mục đều hợp lệ; tổng là 20+30.
:::
:::
:::quiz Câu 2
Vì sao không đưa ArrayList nội bộ cho màn hình giữ?
:::answer Để bảo vệ bất biến
Vì màn hình có thể sửa ngoài các bước kiểm của StudyLog, chẳng hạn thêm null. Giữ quyền sửa trong lớp quản lý giúp bảo vệ quy tắc.
:::
:::
:::quiz Câu 3
600 phút có được nhận không?
:::answer Có
Có. Miền đã chọn là 1..600 gồm cả hai đầu; 601 mới ở ngoài.
:::
:::
:::quiz Câu 4
Hết dữ liệu đầu vào và gõ quit có in cùng thông báo trong mẫu không?
:::answer Không
Không. quit in BYE; hết dữ liệu đầu vào tự dừng không in thêm. Đây là quyết định cần được test và tài liệu hóa.
:::
:::
:::quiz Câu 5
Dự án cho phép AI thì có được bỏ khai báo không?
:::answer Không
Không. Được dùng có điều kiện khai báo và tự kiểm; người nộp vẫn phải giải thích mã.
:::
:::
:::quiz Câu 6
Tạo file rỗng đã đủ đánh dấu task xong chưa?
:::answer Chưa
Chưa. Cần chức năng chạy được, ca thử và tài liệu/bằng chứng theo tiêu chí đã thống nhất.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Thao tác | Quy tắc |
|---|---|
| Session | topic không rỗng; 1≤minutes≤600 |
| add thành công | size mới=size cũ+1; total mới=total cũ+minutes |
| add lỗi | trạng thái không đổi |
| findFirst | Chỉ số khớp đầu hoặc -1 |
| total rỗng |0 phút |
| Mốc xong | mã nguồn + test + log + trách nhiệm cá nhân |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| milestone | mốc triển khai |
| acceptance criterion | tiêu chí chấp nhận |
| model | mô hình dữ liệu |
| service | lớp xử lý nghiệp vụ |
| ownership | quyền sở hữu |
| contribution bằng chứng | bằng chứng đóng góp |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Kiểm dữ liệu xong rồi mới thêm
**Khi nào dùng được?** StudySession chỉ được tạo qua constructor kiểm tên/phút. StudyLog.add chặn null trước khi thêm và không lộ danh sách cho phần khác sửa tùy ý.

**Điều bạn có thể kết luận.** Thêm thành công làm số mục tăng 1 và tổng tăng đúng số phút mới. Thêm bị từ chối không làm danh sách đang có đổi đi.

**Thử bỏ một điều kiện xem sao.** Nếu thêm trước rồi mới kiểm số phút, báo lỗi vẫn có thể để lại một phiên hỏng. Nếu cho màn hình thêm null trực tiếp, totalMinutes có thể lỗi khi gọi minutes().
:::

:::proof Vì sao cách này đúng?
Trước khi add chạy, danh sách cũ chưa bị chạm vào. Constructor hoặc kiểm null thất bại thì lệnh thêm không được thực hiện. Nếu mọi kiểm tra qua được, add chỉ đưa một phiên hợp lệ vào cuối, nên khi cộng lại tổng sẽ có đúng số phút mới ấy.
:::
:::

:::recall Nhớ lại một chút
Thiết kế đề xuất ở [[v1-9-3]], danh sách đối tượng ở [[v1-8-4]] và bộ hồ sơ ở [[v1-11-3]] là nền cho buổi triển khai này.
:::

## Nguồn đối chiếu

- [MOOC.fi Part 4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở lớp, đối tượng, trạng thái/behavior và constructor.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở tổng kết tách trách nhiệm và các mối quan tâm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
