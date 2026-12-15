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
:::recall Nhớ lại một chút
Dùng lại StudyLog ở [[v1-13-3]], các chuỗi kiểm ở [[v1-13-4]] và cách trình bày một ý có bằng chứng ở [[v1-12-2]].
:::
:::intuition Hiểu bằng một tình huống gần gũi
Bấm nhiều menu không tự cho người xem biết chương trình đúng. Ngược lại, bạn có thể chỉ nhập một ca sai rồi cho thấy tổng cũ vẫn giữ, và giải thích ngay đoạn mã đã bảo vệ dữ liệu. Ít thao tác nhưng mỗi thao tác có mục đích sẽ dễ theo dõi hơn.
:::
:::figure v1-13-5-h1
Nêu vấn đề, chạy chức năng rồi giải thích mã; ba phần cùng phục vụ một câu chuyện.
:::

## 1. Biết mình muốn chứng minh điều gì

:::definition Biết mình muốn chứng minh điều gì
Một kịch bản trình diễn (demo script) ghi các thao tác cùng điều cần quan sát. Chạy từ dữ liệu ban đầu biết rõ, nói kết quả cần có trước khi bấm, rồi chỉ ra kết quả thật. Ghi đúng bản mã, JDK và lệnh khởi động để không phụ thuộc “máy hôm qua chạy được”.

Chọn số bước vừa đủ để còn thời gian giải thích và hỏi đáp. S57–58 ghi 10–12 phút mỗi nhóm gồm hỏi đáp, nhưng bảng đánh giá ghi 30 phút trình bày; hãy theo lịch/tiêu chí chấm điểm giảng viên xác nhận và nêu rõ chỗ khác này.
:::
:::figure v1-13-5-h2
Mỗi điều muốn chứng minh có một chuỗi lệnh phù hợp, chẳng hạn add rồi total hoặc lỗi rồi total.
:::

## 2. Giải thích thiết kế bằng việc mỗi lớp làm

:::definition Giải thích thiết kế bằng việc mỗi lớp làm
Với StudyLog, nói thật đơn giản: Session giữ một phiên hợp lệ; Log quản lý danh sách và tính; UI nhận lệnh và in. Sau đó cho thấy dữ liệu đi qua ba phần trong một lệnh add hoặc total.

Nêu cả đánh đổi: giữ RAM dễ làm nhưng thoát là mất; tên một token dễ đọc nhưng chưa cho tên nhiều từ; ArrayList dễ thêm/duyệt nhưng tìm theo tên cần đi lần lượt. Đừng trình bày tính năng chưa làm như thể đã có.
:::

## 3. Từng người cần bảo vệ phần mình

:::definition Từng người cần bảo vệ phần mình
Một thành viên nên chỉ được hàm mình viết, ca mình đã chạy và lỗi mình đã sửa. Luyện giải thích từng bước, vẽ tham chiếu khi cần và dự đoán khi người hỏi đổi một dữ liệu. Mỗi thành viên phải trả lời ít nhất một câu về phần mình theo mô tả buổi học.

Đồng đội có thể phối hợp trình diễn nhưng không trả lời thay phần kiểm hiểu cá nhân. Nếu chưa kiểm một điều, nói rõ chưa kiểm và nêu cách sẽ kiểm; cách đó đáng tin hơn một lời khẳng định đoán.
:::

## 4. Khi máy lỗi hoặc người xem góp ý

:::definition Khi máy lỗi hoặc người xem góp ý
Đọc thông báo, nhìn dữ liệu và trạng thái, rồi nêu điều cần kiểm. Đừng xóa nhật ký để che sự cố hoặc sửa nhiều chỗ cùng lúc. Có thể dùng mã/kết quả dự phòng, nhưng nói rõ đó là bản chuẩn bị trước.

Sau buổi, cập nhật README về giới hạn/lỗi đã biết, thêm ca mới và ghi kế hoạch sửa. Đừng chỉ sửa slide rồi để mã/tài liệu cũ. Bản mã sẽ nộp cần đúng là bản nhóm đã kiểm và trình diễn.
:::

## Quy tắc và vì sao đúng

:::theorem Mỗi lời khẳng định cần một việc người xem kiểm được
**Khi nào dùng được?** Bạn chạy đúng bản mã, biết dữ liệu ban đầu, đầu vào và kết quả cần có theo yêu cầu.

**Điều bạn có thể kết luận.** Kết quả quan sát hỗ trợ hoặc bác điều đang nói trong phạm vi ca đã chạy. Muốn nói rộng hơn thì cần thêm ca hoặc lý giải.

**Thử bỏ một điều kiện xem sao.** Chỉ thêm Java 25 thành công chưa chứng minh mọi dữ liệu sai đều an toàn. Bạn chưa thử 0, số âm, thiếu token, hết dữ liệu đầu vào hoặc tập rỗng.
:::
:::proof Vì sao cách này đúng?
Một lần chạy chỉ cho ta thấy một dữ liệu và một chuỗi thao tác. Nó là bằng chứng thật nhưng có giới hạn. Khi nói đúng phạm vi ấy, người nghe có thể kiểm cùng bạn; khi nói “mọi trường hợp”, bạn cần chứng cứ rộng hơn chứ không chỉ một màn hình đẹp.
:::
:::figure v1-13-5-h3
Tên trên slide không thay được mã đã viết, ca đã chạy và khả năng giải thích.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Chốt lịch thời gian và chọn vài điều quan trọng cần cho thấy.
2. Ghi dữ liệu ban đầu, từng lệnh, kết quả cần có và người giải thích.
3. Tập từ đúng lệnh chạy; để từng người tự lần theo phần mã của mình.
4. Chuẩn bị một ca biên/lỗi và cách nói rõ giới hạn hiện tại.
5. Ghi câu hỏi sau buổi rồi cập nhật README, test và nhật ký thay đổi.
:::
:::figure v1-13-5-h4
Khi gặp lỗi, quan sát trước rồi đặt giả thuyết. Ghi lại sự cố để cải thiện hồ sơ sau buổi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Chứng minh dữ liệu được giữ sau thêm {level=1 dang=D1}
Thêm Java 30 rồi xem tổng và thoát.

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

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-6]].
:::

## Bảng quy tắc và công thức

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

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở tổng kết tách trách nhiệm và các mối quan tâm.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
