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
Studio tích hợp và kiểm thử S56. Dùng lại mẫu StudyLog ở §13.3; dữ liệu chỉ trong RAM và topic một token. Đây là bài luyện, không phải bộ test/rubric chính thức. AI trong Project phải được khai báo và kiểm chứng.
:::
:::summary Tóm tắt 1 phút
Tích hợp nối các phần đã viết thành một luồng sử dụng chung, nơi lỗi hợp đồng giữa UI và service thường xuất hiện. Test đơn lẻ cần bổ sung kịch bản nhiều lệnh, input sai và state sau lỗi. Bộ test lặp lại cùng README/change log cho biết phiên bản hiện tại thực sự chạy được tới đâu.
:::
:::goals Học xong làm được
- Kiểm luồng console xuyên UI→service→model bằng input cố định.
- Chọn normal/invalid/boundary cho add, total, list, quit và EOF.
- Xác nhận lỗi không làm biến đổi state ngoài ý muốn.
- Phân loại lỗi tích hợp, ghi nguyên nhân, sửa và chạy hồi quy.
:::
:::recall Dùng lại kiến thức
Kiến trúc và source StudyLog ở [[v1-13-3]]; thiết kế test [[v1-10-2]], debugging [[v1-10-4]].
:::
:::intuition Bức tranh lớn
Hai người có thể viết phần đúng riêng lẻ nhưng ghép lại sai: một bên dùng phút, bên kia tưởng giây; một UI tạo StudyLog mới cho mỗi lệnh nên mất dữ liệu. Kịch bản add→total làm lộ lỗi ở ranh giới mà test constructor riêng không nhìn thấy.
:::
:::figure v1-13-4-h1
Expected của kịch bản kiểm cả tương tác, không chỉ một phương thức riêng.
:::

## 1. Test đơn vị và test tích hợp

:::definition Test đơn vị và test tích hợp
**Unit test** tập trung một phương thức/lớp trong điều kiện cô lập; **integration test** kiểm tương tác giữa các phần. Console script mô phỏng input người dùng rồi so stdout đúng thứ tự. Không có JUnit vẫn viết được kiểm lặp bằng Scanner(String), expected và so kết quả. Đọc thành lời: phần đúng riêng cần được chứng minh cùng làm việc đúng với nhau.
:::
:::figure v1-13-4-h2
Hai mốc 1 và 600 là hợp lệ; test ngay bên ngoài để bắt lỗi dấu so sánh.
:::

## 2. Hợp đồng ở ranh giới

:::definition Hợp đồng ở ranh giới
UI chịu parse/số token, model chịu miền topic/minutes, service chịu tập và tổng. Thống nhất đơn vị phút, output viết hoa, thứ tự list, lệnh quit và EOF. Không kiểm trùng lặp mâu thuẫn: ví dụ UI nhận 600 còn model từ chối 600 sẽ tạo lỗi biên. Tài liệu giao thức là căn cứ cho cả người viết UI và test.
:::

## 3. Phân vùng và biên của input

:::definition Phân vùng và biên của input
Normal: add hai mục, total, list, quit. Invalid: lệnh lạ, thiếu/thừa token, minutes không là số, 0, âm, 601. Boundary: 1, 600, log rỗng, EOF, dòng blank; thêm thử vừa đủ/một quá giới hạn. Chuỗi lệnh phải xét state trước/sau lỗi. Topic mẫu là một token; tiêu đề nhiều từ bị từ chối, không “hỗ trợ” âm thầm bằng cách mất bớt từ.
:::

## 4. State sau lỗi và cô lập test

:::definition State sau lỗi và cô lập test
Mỗi test bắt đầu với StudyLog mới để kết quả không phụ thuộc thứ tự chạy test trước. Trong một test nhiều lệnh phải dùng cùng log để kiểm state xuyên lệnh. add không hợp lệ phải in ERROR và không thêm mục; total sau đó phải phản ánh chỉ dữ liệu hợp lệ. Dữ liệu shared/test static có thể làm test lúc đạt lúc không.
:::

## 5. Nhật ký tích hợp và gói bàn giao

:::definition Nhật ký tích hợp và gói bàn giao
Log lỗi nêu phiên bản, input, expected, actual, giả thuyết về ranh giới và sửa. Sau sửa chạy ca lỗi cùng toàn bộ tập hồi quy đã chọn. README ghi lệnh chạy và giới hạn thực; change log chỉ rõ phần tích hợp/sửa từ thành viên nào. Chuẩn bị demo từ một bản source đã kiểm, không lấy file .class cũ của máy cá nhân.
:::

## Quy tắc và vì sao đúng

:::theorem Lỗi add không được làm đổi log
**Điều kiện.** Parse và tạo StudySession hoàn tất trước log.add; add từ chối null trước khi mutate; UI bắt đúng loại lỗi input/model.

**Kết luận.** Một lệnh add sai tạo ERROR và các lệnh total/list sau đó quan sát cùng state như trước lệnh sai.

**Nếu bỏ điều kiện.** Nếu tăng count trước validate hoặc dùng số phút mặc định khi parse sai, tổng và số mục đổi dù UI báo lỗi.
:::
:::proof Giải thích quy tắc
Các bước trước điểm thêm chưa chạm list. Nếu ngoại lệ phát sinh tại đó, luồng nhảy sang catch và bỏ qua add; log cũ được giữ. Đây là tính chất phải kiểm qua cả UI lẫn service.
:::
:::figure v1-13-4-h3
Nếu tổng hoặc size thay đổi sau ERROR, kiểm lại nơi mutation xảy ra.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chốt phiên bản và hợp đồng console từ §13.3, liệt kê ranh giới cần kiểm.
2. Viết script input cùng expected độc lập, mỗi test dùng log mới.
3. Chạy từ clean compile; ghi stdout và trạng thái cuối.
4. Khoanh lỗi theo lớp chịu trách nhiệm, sửa nhỏ nhất.
5. Chạy hồi quy, cập nhật README/change log và danh sách giới hạn.
:::
:::figure v1-13-4-h4
Tách trạng thái giữa test nhưng giữ trạng thái trong phiên người dùng là hai yêu cầu khác nhau.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Luồng thường xuyên ba lớp {level=1 dang=D1}
Thêm hai phiên rồi xem tổng và danh sách.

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
StudyLog l = new StudyLog();

new ConsoleUI(new Scanner("add Java 25\nadd Loops 15\ntotal\nlist\nquit\n"), l).run();
```

:::solution 
**Nhận dạng.** Thêm hai phiên rồi xem tổng và danh sách.

**Giải.**

1. Hai add tạo 2 session và tổng 25+15=40.
2. list duyệt đúng thứ tự thêm; quit in BYE.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** ADDED hai lần, TOTAL=40, hai dòng dữ liệu vàBYE.
:::

:::
:::example Ví dụ 2 — Biên thấp và cao đều hợp lệ {level=2 dang=D2}
Thêm phiên 1 và 600 phút.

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
StudyLog l = new StudyLog();

new ConsoleUI(new Scanner("add A 1\nadd B 600\ntotal\n"), l).run();
```

:::solution 
**Nhận dạng.** Thêm phiên 1 và 600 phút.

**Giải.**

1. Hai biên thuộc miền đóng.
2. Tổng 1+600=601; EOF kết thúc không in BYE.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `ADDED`, `ADDED`, `TOTAL=601`.
:::

:::
:::example Ví dụ 3 — Input sai không được làm mất log cũ {level=2 dang=D3}
Sau mục hợp lệ, thử ba loại lỗi rồi total.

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
StudyLog l = new StudyLog();

new ConsoleUI(
    new Scanner("add Java 25\nadd OOP 0\nadd X abc\nadd Too 601\ntotal\n"),
    l
).run();
```

:::solution 
**Nhận dạng.** Sau mục hợp lệ, thử ba loại lỗi rồi total.

**Giải.**

1. Lệnh đầu thêm 25 phút.
2. 0 và 601 sai miền; abc không parse int; cả ba chưa mutate list.
3. total vẫn 25.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** MộtADDED, baERROR, TOTAL=25.
:::

:::
:::example Ví dụ 4 — Thiếu hoặc thừa token {level=2 dang=D4}
Không chấp nhận lệnh add mơ hồ.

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
StudyLog l = new StudyLog();

new ConsoleUI(
    new Scanner("add Java\nadd Java 25 extra\ntotal extra\ntotal\n"),
    l
).run();
```

:::solution 
**Nhận dạng.** Không chấp nhận lệnh add mơ hồ.

**Giải.**

1. add cần đúng 3 token; hai lệnh đầu sai.
2. total cần 1 token nên total extra cũng bị từ chối.
3. Log chưa đổi nên tổng 0.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** BaERROR rồiTOTAL=0.
:::

:::
:::example Ví dụ 5 — Dòng trắng và EOF {level=1 dang=D5}
Một phiên input chỉ có whitespace và total.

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
StudyLog l = new StudyLog();

new ConsoleUI(new Scanner("   \n\ntotal\n"), l).run();
```

:::solution 
**Nhận dạng.** Một phiên input chỉ có whitespace và total.

**Giải.**

1. trim biến hai dòng đầu thành rỗng và bỏ qua.
2. total in 0; EOF dừng mà không cóBYE.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `TOTAL=0`.
:::

:::
:::example Ví dụ 6 — Quit phải dừng trước lệnh sau {level=2 dang=D6}
Không thực hiện add nằm sau quit.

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
StudyLog l = new StudyLog();

new ConsoleUI(new Scanner("quit\nadd Java 25\n"), l).run();

System.out.print("SIZE=" + l.size());
```

:::solution 
**Nhận dạng.** Không thực hiện add nằm sau quit.

**Giải.**

1. quit in BYE rồi return khỏi run.
2. Dòng add còn trong input nhưng không được xử lý; size vẫn 0.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `BYE`, `SIZE=0`.
:::

:::
:::example Ví dụ 7 — Lập log lỗi tích hợp và sửa {level=3 dang=D7}
UI phiên bản lỗi tạo service mới cho mỗi dòng.

```text
INT01: add Java 25; total
Expected TOTAL=25; Actual TOTAL=0
Giả thuyết: tạo StudyLog mới mỗi vòng UI.
Sửa: tạo một log trước vòng lặp, truyền qua constructor.
Sau sửa: TOTAL=25; hồi quy: EMPTY, INVALID, LIMITS, QUIT.
```

:::solution 
**Nhận dạng.** UI phiên bản lỗi tạo service mới cho mỗi dòng.

**Giải.**

1. Dùng script add Java 25 rồi total, expectedTOTAL=25.
2. ActualTOTAL=0 gợi ý state bị thay, khác lỗi công thức cộng.
3. Di chuyển StudyLog ra ngoài vòng đọc; chạy lại script và bộ invalid/boundary.

**Kiểm tra.** Đối chiếu input/output với VD1/VD3; không sửa expected thành 0 để hợp thức hóa.

**Đáp số.** Lỗi được sửa tại vòng đời đối tượng dùng chung, có test hồi quy.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Chỉ test hàm total mà không test add→total. **Đúng:** Thêm kịch bản tích hợp cùng log.
- **Sai:** Dùng cùng log giữa mọi test. **Đúng:** Khởi tạo state mới để test không phụ thuộc thứ tự.
- **Sai:** Báo ERROR nhưng đã thêm dữ liệu mặc định. **Đúng:** Validate trước mutate và kiểm total sau lỗi.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Unit / integration | Một phần / tương tác và giao thức. |
| EOF / quit | Hết luồng / lệnh chủ động, output có thể khác. |
| Case độc lập / phiên lệnh | State mới giữa test / state chung trong một script. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-5]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Nhóm test | Ca cần có |
|---|---|
| Normal | add→total→list→quit |
| Boundary |1, 600, rỗng, EOF, blank |
| Invalid |0, 601, âm, không-số, lệnh sai, token sai |
| State | Sau ERROR tổng/size không đổi |
| Cô lập | Mỗi test log mới |
| Hồi quy | Ca lỗi + các ca trước đã đạt |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| integration test | kiểm thử tích hợp |
| unit test | kiểm thử đơn vị |
| test isolation | cô lập kiểm thử |
| protocol | giao thức |
| state transition | chuyển trạng thái |
| regression suite | bộ kiểm thử hồi quy |

## Tự kiểm tra

:::quiz Câu 1
Mẫu có cho minutes=0 không?

:::answer Không
Miền 1..600; 0 phải ERROR và không thêm dữ liệu.
:::

:::
:::quiz Câu 2
Sau add 20 rồi add 0 bị lỗi, total là bao nhiêu?

:::answer 20
Lệnh lỗi không làm đổi log.
:::

:::
:::quiz Câu 3
Mỗi test nên dùng log mới hay log từ test trước?

:::answer Log mới
Cô lập tránh phụ thuộc thứ tự và lỗi tích lũy state.
:::

:::
:::quiz Câu 4
Nếu từng unit test đạt thì bỏ integration test được không?

:::answer Không
Lỗi đơn vị, lifecycle và giao thức chỉ lộ khi ghép các phần.
:::

:::
:::quiz Câu 5
Đầu vào EOF có tự in BYE trong mẫu không?

:::answer Không
Chỉ lệnh quit hợp lệ in BYE.
:::

:::
:::quiz Câu 6
Test 600 và 601 có trùng vai trò không?

:::answer Không
600 là biên hợp lệ, 601 là ngay ngoài miền, giúp bắt lỗi <= và <.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner input cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
- [Javanotes 9 §8.3](https://math.hws.edu/javanotes/c8/s3.html) — Đã mở if kiểm biên và cơ chế throw/catch.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở tổng kết tách trách nhiệm và các mối quan tâm.
