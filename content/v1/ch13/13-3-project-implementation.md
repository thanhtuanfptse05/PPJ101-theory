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

# 13.3 Dự án: triển khai chức năng (Project Implementation)

:::note Phạm vi và lưu ý
Studio triển khai S55. Mẫu StudyLog là dự án tự biên soạn minh họa, không thay project brief của giảng viên. Project cho phép AI có khai báo; mỗi người phải chứng minh đóng góp. Lời nhắc CP5 trong syllabus mâu thuẫn nhãn CP3(S54), không tự tạo thêm đầu điểm.
:::
:::summary Tóm tắt 1 phút
Triển khai dự án theo từng chức năng chạy được giúp nhóm kiểm tiến độ bằng mã và test. Mẫu StudyLog lưu các phiên học, cộng tổng phút và cung cấp consoleUI. Model giữ bất biến, service quản lý tập, UI xử lý giao thức; mỗi mốc phải có source, test và người chịu trách nhiệm.
:::
:::goals Học xong làm được
- Biến proposal thành các chức năng nhỏ có tiêu chí chấp nhận.
- Cài lớp dữ liệu và service trước khi ghép consoleUI.
- Dùng ArrayList đối tượng và phương thức tổng hợp/tìm kiếm.
- Ghi evidence đóng góp, test sau mỗi chức năng và khai báo AI.
:::
:::recall Dùng lại kiến thức
Proposal [[v1-9-3]], composition/ArrayList [[v1-8-4]], hồ sơ checkpoint [[v1-11-3]].
:::
:::intuition Bức tranh lớn
Chia việc “một người viết hết code, người khác làm slide” khiến nhiều thành viên không có phần mã để giải thích. Chia theo chức năng có test, chẳng hạn add, total, list, giúp mỗi người có sản phẩm kỹ thuật và cả nhóm luôn có một bản chạy được.
:::
:::figure v1-13-3-h1
UI gọi service; service giữ các đối tượng, model không đọc console.
:::

## 1. Miền dữ liệu và bất biến

:::definition Miền dữ liệu và bất biến
StudySession có topic không null/blank và minutes nguyên trong [1, 600]. Field private final làm đối tượng bất biến sau tạo; constructor kiểm trước gán. StudyLog chứa ArrayList<StudySession> và chỉ thêm đối tượng không null. Đọc thành lời: mỗi mục trong log luôn là một phiên học hợp lệ, nên totalMinutes không phải đoán cách xử lý dữ liệu hỏng.
:::
:::figure v1-13-3-h2
Lỗi input/model xảy ra trước mutation nên không cần xóa dữ liệu nửa chừng.
:::

## 2. Giao diện service và quyền sở hữu

:::definition Giao diện service và quyền sở hữu
Service có add, size, get, remove, totalMinutes, findFirst; findFirst dùng equals và trả-1 khi không thấy. Tổng dùng long để tránh tràn int khi nhiều mục. Không trả trực tiếp ArrayList bên trong để UI tùy tiện thêm null. get trả StudySession bất biến nên người gọi chỉ đọc được state. Xóa theo chỉ số phải tuân miền [0, size).
:::

## 3. Giao thức console và phần tích hợp

:::definition Giao thức console và phần tích hợp
UI đọc từng dòng, trim, bỏ dòng rỗng; các lệnh viết thường và topic chỉ một token không whitespace. add kiểm số token và parse int trước khi tạo model; lỗi trả ERROR và tiếp tục. quit in BYE rồi dừng; EOF dừng im lặng. Đây là quy ước của mẫu, phải thay nếu brief chính thức khác.
:::
| Lệnh | Dạng hợp lệ | Kết quả |
|---|---|---|
| add | add topic minutes; topic một token, 1≤minutes≤600 | ADDED hoặc ERROR |
| total | total | TOTAL=n |
| list | list | topic: minutes mỗi dòng, theo thứ tự thêm |
| quit | quit | BYE rồi dừng |
| Dòng rỗng | Chỉ whitespace | Bỏ qua |
| EOF | Hết input | Dừng, không tự in BYE |
| Lệnh sai | Sai tên/số token/miền | ERROR, không thêm dữ liệu |

## 4. Mốc triển khai và tiêu chí hoàn thành

:::definition Mốc triển khai và tiêu chí hoàn thành
M1 model/constructor: dữ liệu hợp lệ và test bị từ chối. M2 service: add, total, find trên rỗng/đơn/nhiều. M3 UI: input cố định, output đúng giao thức; M4 tích hợp và hồ sơ. Một task xong khi source biên dịch, test đã chạy và tài liệu khớp, không chỉ khi đã tạo file. Mỗi thành viên có tên task, source diff, test và giải thích.
:::

## 5. Bản ứng dụng nhiều lớp chạy được

:::definition Bản ứng dụng nhiều lớp chạy được
Mẫu code các ví dụ dùng lớp lồng static để dễ thử trong một file; bố cục nhiều lớp vẫn tách trách nhiệm. Bản console đầy đủ được cung cấp trong VD7 và source content/v 1/ch 13/examples/StudyApp.java. Trong dự án lớn hơn có thể tách mỗi lớp ra file/package theo [[v1-9-2]], không thay nguyên tắc service không đọc bàn phím.
:::

## Quy tắc và vì sao đúng

:::theorem Bảo toàn bất biến qua thao tác add
**Điều kiện.** StudySession chỉ được tạo qua constructor kiểm miền; StudyLog.add từ chối null và không cho người ngoài sửa list nội bộ.

**Kết luận.** Sau một add thành công, số mục tăng 1 và tổng tăng đúng minutes của phiên mới; add bị từ chối không làm đổi trạng thái log.

**Nếu bỏ điều kiện.** Nếu lộ ArrayList và UI thêm null trực tiếp, totalMinutes có thể ném NullPointerException; nếu thêm trước kiểm miền, lỗi vẫn để lại dữ liệu hỏng.
:::
:::proof Giải thích quy tắc
Constructor chỉ trả một đối tượng hợp lệ. add kiểm null trước mutate, rồi thêm đúng một mục; duyệt tổng sẽ cộng các giá trị cũ và đúng số phút mới. Khi lỗi xảy ra trước add, list chưa đổi.
:::
:::figure v1-13-3-h3
Không đánh dấu done chỉ vì có file; mốc phải có hành vi và kiểm chứng.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chốt miền, giao thức và expected cho từng chức năng từ proposal.
2. Cài model và test bất biến, rồi service không phụ thuộc UI.
3. Tích hợp một lệnh mỗi lượt; luôn giữ bộ test tối thiểu chạy được.
4. Review chéo phần mã của thành viên khác và sửa theo bằng chứng.
5. Cập nhật change log, README, AI declaration và chuẩn bị demo của từng người.
:::
:::figure v1-13-3-h4
Đóng gói danh sách giúp giữ bất biến của service qua nhiều thành viên cùng viết.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Mốc model hợp lệ {level=1 dang=D1}
Tạo phiên học có tiêu đề và thời lượng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class StudySession {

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

static class StudyLog {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
StudySession s = new StudySession(" Java ", 25);

System.out.print(s.topic() + ":" + s.minutes());
```

:::solution 
**Nhận dạng.** Tạo phiên học có tiêu đề và thời lượng.

**Giải.**

1. Constructor loại khoảng trắng hai đầu tên.
2. 25 thuộc [1, 600] nên đối tượng được tạo.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `Java:25`.
:::

:::
:::example Ví dụ 2 — Mốc model từ chối {level=1 dang=D2}
Thời lượng 0 không là phiên hợp lệ.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class StudySession {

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

static class StudyLog {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
new StudySession("Java", 0);
```

:::solution 
**Nhận dạng.** Thời lượng 0 không là phiên hợp lệ.

**Giải.**

1. 0 nhỏ hơn 1.
2. Constructor ném lỗi trước khi thêm vào log.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `IllegalArgumentException`.
:::

:::
:::example Ví dụ 3 — Mốc add và total {level=2 dang=D3}
Thêm hai phiên 25 và 35 phút.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class StudySession {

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

static class StudyLog {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
StudyLog log = new StudyLog();

log.add(new StudySession("Java", 25));

log.add(new StudySession("Arrays", 35));

System.out.println(log.size());

System.out.print(log.totalMinutes());
```

:::solution 
**Nhận dạng.** Thêm hai phiên 25 và 35 phút.

**Giải.**

1. Sau hai add có 2 mục.
2. Tổng 0+25+35=60.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `2` và `60`.
:::

:::
:::example Ví dụ 4 — Mốc search có hợp đồng {level=2 dang=D4}
Tìm chủ đề và xử lý không thấy.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class StudySession {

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

static class StudyLog {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
StudyLog log = new StudyLog();

log.add(new StudySession("Java", 25));

log.add(new StudySession("Loops", 20));

System.out.println(log.findFirst(new String("Loops")));

System.out.print(log.findFirst("OOP"));
```

:::solution 
**Nhận dạng.** Tìm chủ đề và xử lý không thấy.

**Giải.**

1. equals khớp Loops ở ô 1 dù target là String mới.
2. OOP không có nên-1.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `1`, `-1`.
:::

:::
:::example Ví dụ 5 — Biên log rỗng {level=2 dang=D5}
Tổng của tập chưa có phiên là bao nhiêu?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class StudySession {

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

static class StudyLog {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
StudyLog log = new StudyLog();

System.out.println(log.size());

System.out.print(log.totalMinutes());
```

:::solution 
**Nhận dạng.** Tổng của tập chưa có phiên là bao nhiêu?

**Giải.**

1. Danh sách ban đầu rỗng.
2. sum khởi tạo long 0, không có lần cộng.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `0`, `0`.
:::

:::
:::example Ví dụ 6 — Không thêm null {level=2 dang=D6}
Add bị từ chối phải giữ state.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class StudySession {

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

static class StudyLog {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
StudyLog log = new StudyLog();

try {
    log.add(null);
} catch (IllegalArgumentException ex) {
    System.out.println("REJECTED");
}

System.out.print(log.size());
```

:::solution 
**Nhận dạng.** Add bị từ chối phải giữ state.

**Giải.**

1. add kiểm null trước sessions.add.
2. Catch ghi REJECTED; list vẫn rỗng.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `REJECTED` rồi `0`.
:::

:::
:::example Ví dụ 7 — Bản console nhiều lớp đầy đủ {level=3 dang=D7}
Chạy add, total, list, quit trong một lần console.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class StudySession {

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

static class StudyLog {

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

static class ConsoleUI {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
StudyLog log = new StudyLog();

new ConsoleUI(
    new Scanner("add Java 25\nadd Arrays 35\ntotal\nlist\nquit\n"),
    log
).run();
```

:::solution 
**Nhận dạng.** Chạy add, total, list, quit trong một lần console.

**Giải.**

1. UI đọc hai lệnh add, mỗi lệnh thêm đúng một session.
2. total đọc state chung nên 60; list giữ thứ tự thêm.
3. quit in BYE và return, không đọc lệnh tiếp.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** Hai ADDED, TOTAL=60, danh sách hai dòng và BYE.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** UI tự giữ một list khác service. **Đúng:** Mọi lệnh dùng cùng StudyLog đã tiêm vào constructor.
- **Sai:** Thêm mục rồi mới kiểm minutes. **Đúng:** Validate trước mutation để giữ state khi lỗi.
- **Sai:** Một người viết code, mọi người khác chỉ làm slide. **Đúng:** Chia task kỹ thuật và test có evidence cá nhân.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Model / service / UI | Bất biến từng mục / tập và xử lý / giao thức người dùng. |
| Done / đã bắt đầu | Mã+test+tài liệu / mới có file. |
| Đóng góp / tên trên slide | Diff/test/giải thích / chưa đủ chứng minh code. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Quy tắc |
|---|---|
| Session | topic không rỗng; 1≤minutes≤600 |
| add thành công | size mới=size cũ+1; total mới=total cũ+minutes |
| add lỗi | State không đổi |
| findFirst | Chỉ số khớp đầu hoặc -1 |
| total rỗng |0 phút |
| Mốc xong | Source + test + log + trách nhiệm cá nhân |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| milestone | mốc triển khai |
| acceptance criterion | tiêu chí chấp nhận |
| model | mô hình dữ liệu |
| service | lớp xử lý nghiệp vụ |
| ownership | quyền sở hữu |
| contribution evidence | bằng chứng đóng góp |

## Tự kiểm tra

:::quiz Câu 1
Sau add 20 và 30 phút, total bằng bao nhiêu?

:::answer 50
Tổng hai mục hợp lệ; kiểm độc lập bằng phép cộng.
:::

:::
:::quiz Câu 2
Vì sao không trả ArrayList nội bộ cho UI?

:::answer Để bảo vệ bất biến
UI có thể thêm null hoặc sửa ngoài kiểm tra nếu giữ tham chiếu list.
:::

:::
:::quiz Câu 3
minutes=600 có hợp lệ không?

:::answer Có
Miền đóng [1, 600] bao gồm mốc 600.
:::

:::
:::quiz Câu 4
EOF và quit có cùng output trong mẫu không?

:::answer Không
quit in BYE; EOF tự dừng không in thêm. Đây là hợp đồng của mẫu.
:::

:::
:::quiz Câu 5
Dùng AI trong Project có được bỏ khai báo không?

:::answer Không
Project cho phép có khai báo, vẫn phải test/vết/giải thích.
:::

:::
:::quiz Câu 6
Task xong khi tạo file rỗng chưa?

:::answer Chưa
Cần hành vi chạy được, test và evidence theo tiêu chí chấp nhận.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part 4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở lớp, đối tượng, state/behavior và constructor.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở tổng kết tách trách nhiệm và các mối quan tâm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner input cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
