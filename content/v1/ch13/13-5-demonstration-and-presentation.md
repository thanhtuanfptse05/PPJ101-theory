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
S57–58: nhóm 1–4 và 5–8 demo theo lịch; nội dung buổi ghi 10–12 phút/nhóm gồmQ&A, bảng đánh giá lại ghi 30 phút trình bày/nhóm. Website nêu cả hai, dùng lịch/rubric giảng viên khi chuẩn bị. Mỗi thành viên cần trả lời ít nhất một câu về phần mình.
:::
:::summary Tóm tắt 1 phút
Demo tốt cho thấy ứng dụng giải một vấn đề cụ thể, kiểm đúng và giải thích được thiết kế. Chọn luồng thường, một biên và một lỗi đã sửa để khán giả nhìn thấy bằng chứng. Đóng góp cá nhân phải gắn với mã và test, không chỉ vai trò nói trên sân khấu.
:::
:::goals Học xong làm được
- Lập kịch bản demo có input, expected và trạng thái dự kiến.
- Giải thích trách nhiệm lớp, hợp đồng và quyết định dùngArrayList.
- Chuẩn bị câu trả lời code/test của mỗi thành viên.
- Xử lý sự cố demo minh bạch và cập nhật README sau phản hồi.
:::
:::recall Dùng lại kiến thức
Kiến trúc StudyLog [[v1-13-3]], test tích hợp [[v1-13-4]], trình bày có claim/evidence [[v1-12-2]].
:::
:::intuition Bức tranh lớn
Bấm nhiều menu chưa cho thấy vì sao chương trình đáng tin. Một script add→total, một input sai không làm đổi state, và một lỗi được tái hiện trước/sau sửa cho người xem căn cứ để đánh giá.
:::
:::figure v1-13-5-h1
Luồng chương trình và lời giải thích thiết kế phải gắn vào cùng vấn đề.
:::

## 1. Kịch bản demo có mục tiêu

:::definition Kịch bản demo có mục tiêu
**Demo script** là chuỗi thao tác có đầu vào và điều muốn chứng minh. Chọn trường hợp sử dụng gắn IPO, chạy từ state biết trước, nêu expected trước khi bấm. Ghi phiên bản JDK/source và lệnh khởi động; không chọn dữ liệu chỉ vì “hôm qua chạy được”. Giữ demo ngắn để còn giải thích code và Q&A.
:::
:::figure v1-13-5-h2
Chọn input để kiểm đúng điều đã nói, không chỉ chạy ngẫu nhiên.
:::

## 2. Giải thích thiết kế bằng trách nhiệm

:::definition Giải thích thiết kế bằng trách nhiệm
Trình bày model/service/UI và đường dữ liệu. Với StudyLog: Session bảo vệ miền, Log giữArrayList và tổng, UI kiểm cú pháp/lệnh. Nêu đánh đổi: RAM đơn giản nhưng mất dữ liệu khi thoát; topic một token dễ parse nhưng hạn chế tên; ArrayList dễ thêm/duyệt nhưng tìm tuyến tính. Không hứa persistence hoặc tìm kiếm hiệu năng cao chưa làm.
:::

## 3. Evidence cá nhân và Q&A

:::definition Evidence cá nhân và Q&A
Mỗi người nêu chức năng đã cài, test đã viết, lỗi đã sửa và lý do quyết định. Chuẩn bị giải thích một phương thức dòng theo dòng, vẽ stack/heap khi có alias và thay input để dự đoán. Đồng đội có thể hỗ trợ demo nhóm nhưng không trả lời thay câu kiểm hiểu cá nhân. Ghi các hạn chế và điều chưa kiểm thay vì bịa.
:::

## 4. Giới hạn, sự cố và phản hồi

:::definition Giới hạn, sự cố và phản hồi
Nếu demo lỗi, đọc thông báo, xác nhận input/state và giải thích hướng kiểm; không xóa log để che lỗi. Có thể dùng bản sao source/output dự phòng và nói rõ nguồn của kết quả. Sau phản hồi cập nhật README về giới hạn/known issue và kế hoạch sửa; không chỉ chỉnhslide. Kiểm lại source sẽ nộp chính là bản đã demo.
:::

## Quy tắc và vì sao đúng

:::theorem Một claim trong demo cần một phép kiểm quan sát được
**Điều kiện.** Mã chạy đúng phiên bản, state đầu biết rõ, input và expected xuất phát từ hợp đồng.

**Kết luận.** Có thể dùng actual để bảo vệ hoặc bác claim trong phạm vi kịch bản; claim rộng hơn cần thêm ca thử/lập luận.

**Nếu bỏ điều kiện.** Nói “mọi input được xử lý” sau khi chỉ demo add Java 25 là quá mức; chưa thử số âm, token sai, EOF hay log rỗng.
:::
:::proof Giải thích quy tắc
Một thí nghiệm chỉ quan sát quan hệ input→output và state cho dữ liệu đã dùng. Giới hạn claim giúp bằng chứng đủ sức hỗ trợ điều được trình bày.
:::
:::figure v1-13-5-h3
Tên trên danh sách nhóm không thay được bằng chứng về phần mã.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chốt thời lượng theo lịch giảng viên và chọn ba điều muốn chứng minh.
2. Viết script từ state sạch, expected và người giải thích từng đoạn.
3. Tập demo bằng đúng lệnh chạy; mỗi người tự giải thích phần code.
4. Chuẩn bị một ca lỗi/biên và cách trình bày giới hạn trung thực.
5. GhiQ&A và cập nhật README/test sau phản hồi.
:::
:::figure v1-13-5-h4
Nêu sự cố trung thực và dùng phương phápdebugging đã học, tránh chỉnh mù nhiều chỗ.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Luồng chứng minh dữ liệu dùng chung {level=1 dang=D1}
Demo add một phiên rồi đọc tổng.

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

new ConsoleUI(new Scanner("add Java 30\ntotal\nquit\n"), l).run();
```

:::solution 
**Nhận dạng.** Demo add một phiên rồi đọc tổng.

**Giải.**

1. State ban đầu rỗng.
2. add làm total từ 0 thành 30; quit kết thúc.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `ADDED`, `TOTAL=30`, `BYE`.
:::

:::
:::example Ví dụ 2 — Demo invalid có state sau lỗi {level=2 dang=D2}
Chứng minh lỗi thời lượng không làm tăng tổng.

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

new ConsoleUI(new Scanner("add Java 30\nadd X -2\ntotal\nquit\n"), l).run();
```

:::solution 
**Nhận dạng.** Chứng minh lỗi thời lượng không làm tăng tổng.

**Giải.**

1. -2 sai miền nên ERROR.
2. Log giữ mục Java 30; total còn 30.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** Kết quả vẫn TOTAL=30.
:::

:::
:::example Ví dụ 3 — Giải thích quyết định thứ tự list {level=2 dang=D3}
Thêm hai chủ đề rồi liệt kê.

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
StudyLog l = new StudyLog();

l.add(new StudySession("Loops", 15));

l.add(new StudySession("OOP", 20));

for (int i = 0; i < l.size(); i++) System.out.println(l.get(i).topic());
```

:::solution 
**Nhận dạng.** Thêm hai chủ đề rồi liệt kê.

**Giải.**

1. ArrayList giữ thứ tự thêm trong mẫu.
2. for duyệt từ 0 đến size−1 nên Loops rồi OOP.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `Loops`, `OOP`.
:::

:::
:::example Ví dụ 4 — Q&A thay input ngay {level=3 dang=D4}
Nếu thời lượng tăng từ 20 lên 21, tổng thay thế nào?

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
StudyLog a = new StudyLog();

a.add(new StudySession("A", 20));

a.add(new StudySession("B", 40));

StudyLog b = new StudyLog();

b.add(new StudySession("A", 21));

b.add(new StudySession("B", 40));

System.out.print(b.totalMinutes() - a.totalMinutes());
```

:::solution 
**Nhận dạng.** Nếu thời lượng tăng từ 20 lên 21, tổng thay thế nào?

**Giải.**

1. Hai log chỉ khác một mục tăng 1 phút.
2. Tổng lần lượt 60 và 61, hiệu 1.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** Tổng tăng `1` phút.
:::

:::
:::example Ví dụ 5 — Bảo vệ thiết kế và giới hạn {level=2 dang=D5}
Người nghe hỏi vì sao không lưu file.

```text
Quyết định: ArrayList trong RAM để tập trung vào lớp, phương thức và kiểm thử.
Giới hạn: thoát chương trình làm mất phiên học.
Nếu mở rộng: chốt định dạng, lỗi đọc/ghi và test trước khi triển khai.
```

:::solution 
**Nhận dạng.** Người nghe hỏi vì sao không lưu file.

**Giải.**

1. Nêu yêu cầu mẫu hiện là console giữ RAM.
2. Giải thích fileIO chưa nằm trong chức năng đã cam kết; không nhận đã có persistence.
3. Nếu brief cần lưu lâu dài, ghi thành yêu cầu mới và thiết kế kiểm riêng.

**Kiểm tra.** Đối chiếu README với code: không có đường ghi đĩa nên dữ liệu mất khi thoát.

**Đáp số.** Câu trả lời bám phạm vi và đánh đổi, không né hạn chế.
:::

:::
:::example Ví dụ 6 — Evidence thành viên thay danh sách tên {level=2 dang=D6}
Thành viên phụ trách lệnh total chuẩn bịQ&A.

```text
Phụ trách: totalMinutes.
Evidence: source diff + test EMPTY/TWO.
Quyết định: service trảlong; UI quyết định chuỗi TOTAL=...
Giới hạn: tổng trong miềnlong của bài, không đo hiệu năng ngoài phạm vi.
```

:::solution 
**Nhận dạng.** Thành viên phụ trách lệnh total chuẩn bịQ&A.

**Giải.**

1. Chỉ đúng phương thức totalMinutes và vòng duyệt.
2. Trình bày testEMPTY vàTWOsessions cùngexpected.
3. Giải thích vì sao dùnglong và không in trực tiếp trongservice.

**Kiểm tra.** Giảng viên hỏi đổi một input hoặc sửa nhỏ; thành viên tự thao tác và giải thích.

**Đáp số.** Có thể liên kết đóng góp, test và quyết định thiết kế.
:::

:::
:::example Ví dụ 7 — Cập nhật sau phản hồi demo {level=2 dang=D7}
Người nghe không biết topic có được chứa khoảng trắng không.

```text
DOC03: Làm rõ topic chỉ một token.
Test: add Java Core 25 → ERROR.
Không đổi parser trong bản demo; đề xuất mở rộng ghi backlog.
```

:::solution 
**Nhận dạng.** Người nghe không biết topic có được chứa khoảng trắng không.

**Giải.**

1. Kiểm giao thức hiện tại dùng 3 token nên chỉ 1 token topic.
2. Bổ sung README “topic không có whitespace” và test thừa token.
3. Nếu đổi sang tên nhiều từ, ghi thay đổi giao thức riêng và sửa parser/test.

**Kiểm tra.** Chạy lệnh add Java Core 25 phải `ERROR` trong giao thức hiện tại; không hứa đã hỗ trợ tên nhiều từ.

**Đáp số.** Tài liệu khớp hành vi; phản hồi trở thành mục kiểm được.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Demo chỉ happy-path nhưng nói mọi trường hợp đúng. **Đúng:** Giới hạn claim và thêm biên/invalid có ý nghĩa.
- **Sai:** Đồng đội trả lời thay phần code cá nhân. **Đúng:** Mỗi người tập giải thích và sửa phần mình.
- **Sai:** Tài liệu hứa tính năng sau này như đã có. **Đúng:** Nêu current/known limitations/backlog riêng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Demo / test đầy đủ | Minh họa chọn lọc / tập kiểm rộng theo đặc tả. |
| Evidence / lời khẳng định | Dữ kiện kiểm được / cần căn cứ. |
| Bản dự phòng / live run | Kết quả chuẩn bị có ghi rõ / kết quả chạy trực tiếp. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-6]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Chuẩn bị | Nội dung |
|---|---|
| Kịch bản | State sạch, input, expected, người giải thích |
| Luồng thường | add→total→list |
| Biên/lỗi | Reject mà state không đổi |
| Thiết kế | Model/service/UI, invariant, trade-off |
| Cá nhân | Phần mã + test + lý do + tự Q&A |
| Sau demo | README/test/change log phản ánh feedback |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| demonstration | trình diễn ứng dụng |
| demo script | kịch bản demo |
| trade-off | đánh đổi |
| known limitation | giới hạn đã biết |
| Q&A | hỏi đáp |
| backlog | danh sách việc dự kiến |

## Tự kiểm tra

:::quiz Câu 1
Có cần để mỗi thành viên trả lời câu về code không?

:::answer Có
Syllabus yêu cầu mỗi thành viên ít nhất một câu về phần mình; chuẩn bị evidence cá nhân.
:::

:::
:::quiz Câu 2
Nếu chỉ demo add hợp lệ, có thể khẳng định invalid đã được kiểm không?

:::answer Không
Phải có test case và actual cho invalid; một luồng thường không bao phủ.
:::

:::
:::quiz Câu 3
add 12 và 18 phút phải demo tổng bao nhiêu?

:::answer 30
Hai mục cộng 12+18=30.
:::

:::
:::quiz Câu 4
Syllabus có hai mô tả thời lượng trình bày, nên theo gì?

:::answer Theo lịch/rubric giảng viên xác nhận
Website ghi rõ 10–12 phút ở các buổi và 30 phút trong bảng, không tự che mâu thuẫn.
:::

:::
:::quiz Câu 5
Có thể giải thích bằng output dự phòng khi máy lỗi không?

:::answer Có, nếu nói rõ
Không giả dữ liệu dự phòng là live run; vẫn phải hiểu input/code.
:::

:::
:::quiz Câu 6
Sau feedback nên cập nhật chỉ slide hay cả README/test?

:::answer Cả artifact liên quan
Tài liệu và test phải khớp mã và giới hạn hiện tại.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner input cố định và bằng chứng gỡ lỗi.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở tổng kết tách trách nhiệm và các mối quan tâm.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
