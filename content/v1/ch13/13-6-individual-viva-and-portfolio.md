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
:::summary Tóm tắt 1 phút
Vấn đáp kiểm xem bạn hiểu chương trình đã nộp tới mức có thể dự đoán, giải thích và sửa một phần nhỏ. Dùng mô hình stack/heap, hợp đồng và test để trả lời có căn cứ. Hồ sơ học tập kể lại quyết định và bằng chứng của chính bạn, kể cả chỗ từng dùng AI trong hoạt động được phép.
:::
:::goals Học xong làm được
- Giải thích một phương thức từ input tới output và state.
- Vẽ frame, tham chiếu và đường trả về của lời gọi thường/đệ quy.
- Sửa yêu cầu nhỏ hoặc lỗi được chọn rồi kiểm lại.
- Nộp portfolio và phản tư AI trung thực, gắn với evidence cá nhân.
:::
:::recall Dùng lại kiến thức
Mô hình máy [[v1-3-5]], truyền giá trị [[v1-6-2]], đệ quy [[v1-6-4]], sửa theo giả thuyết [[v1-10-4]].
:::
:::intuition Bức tranh lớn
Học thuộc lời giải thích không đủ khi người hỏi thay một số hoặc đổi thứ tự lệnh. Nếu biết mỗi biến giữ gì và câu lệnh nào làm state thay đổi, bạn có thể tự dựng lại câu trả lời ngay trên dữ liệu mới.
:::
:::figure v1-13-6-h1
Đừng bắt đầu từ output đoán mò; dựng kết luận từ hợp đồng và state.
:::

## 1. Giải thích theo hợp đồng và vết

:::definition Giải thích theo hợp đồng và vết
Bắt đầu từ mục đích, miền đầu vào, kết quả và tác dụng phụ. Chia phương thức thành khối: kiểm điều kiện, cập nhật trạng thái, trả kết quả. Sau đó trace bằng dữ liệu cụ thể; không đọc từng ký tự source như một bài văn. Đọc thành lời: giải thích vì sao từng bước cần thiết để đáp ứng đặc tả.
:::
:::figure v1-13-6-h2
Tham chiếu được sao chép; đối tượng chung được sửa qua p.
:::

## 2. Mô hình lời gọi và tham chiếu

:::definition Mô hình lời gọi và tham chiếu
Mỗi lời gọi có frame riêng chứa tham số/local; Java sao chép giá trị đối số vào tham số, kể cả giá trị tham chiếu. Sửa phần tử của mảng chung có thể được người gọi thấy, còn gán lại tham số không gán lại biến người gọi. Với String bất biến, lời gọi biến đổi trả giá trị mới. Đệ quy cần base case và độ đo tiến gần base; khi return, frame được tháo theo thứ tự ngược.
:::

## 3. Dự đoán trước khi chạy

:::definition Dự đoán trước khi chạy
Ghi input, thứ tự lệnh, trạng thái quan trọng và output dự kiến trước chạy. Khi có ngoại lệ, phân biệt lệnh đã in trước lỗi với lệnh không bao giờ thực hiện. Không cho rằng code biên dịch là logic đúng. Nếu bất định, nêu giả thuyết và phép kiểm nhỏ thay vì đoán chắc.
:::

## 4. Sửa trực tiếp có phạm vi

:::definition Sửa trực tiếp có phạm vi
Đọc yêu cầu sửa: thay biên điểm, đổi điều kiện tìm, thêm thống kê hay sửa off-by-one. Nêu ảnh hưởng tới hợp đồng và ca kiểm trước khi chỉnh. Sửa nhỏ, biên dịch, chạy ca chứng minh yêu cầu mới và hồi quy cho phần giữ nguyên. Không tranh thủ viết lại toàn bộ chương trình khi chỉ được hỏi một thay đổi.
:::

## 5. Portfolio và phản tư AI

:::definition Portfolio và phản tư AI
Portfolio có đặc tả/thiết kế, source theo mốc, test log, debug log, change log, contribution evidence và phản tư. Phản tư nêu bạn đã tự thử gì, công cụ hỗ trợ gì trong hoạt động được phép, gợi ý nào sai, cách kiểm và điều học được. Không dùng AI để trả lời trong viva; khai báo AI trước đó không cho phép mở công cụ trong hoạt động cấm. Không nhận phần đồng đội/AI là do mình tự tạo hoàn toàn.
:::

## Quy tắc và vì sao đúng

:::theorem Truyền giá trị không đồng nghĩa sao chép đối tượng
**Điều kiện.** Một biến tham chiếu được truyền vào tham số Java; các lệnh trong hàm sửa đối tượng qua tham chiếu hoặc gán lại tham số.

**Kết luận.** Thay đổi đối tượng chung có thể quan sát qua biến người gọi; gán tham số tới đối tượng khác chỉ đổi bản sao tham chiếu trong frame của lời gọi.

**Nếu bỏ điều kiện.** Nếu cho rằng Java truyền tham chiếu theo nghĩa hàm có thể gán lại biến người gọi, bạn sẽ dự đoán sai sau lệnh a=new int []{...} trong hàm.
:::
:::proof Giải thích quy tắc
Giá trị tham chiếu ban đầu giống nhau nên hai biến tới cùng đối tượng. Nhưng chúng là hai ô local khác nhau; phép gán sau đó chỉ ghi vào ô của tham số, không ghi ô của biến người gọi.
:::
:::figure v1-13-6-h3
Mũi tên của p đổi không làm mũi tên a đổi theo.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Đọc lại source mình nộp, ghi hợp đồng và vai trò từng lớp/phương thức.
2. Chọn input nhỏ, dự đoán output và vẽ frame/heap trước khi chạy.
3. Luyện giải thích một quyết định và một lỗi đã sửa bằng evidence.
4. Khi được yêu cầu đổi, chốt phạm vi và test rồi chỉnh nhỏ.
5. Cập nhật portfolio và phản tư sau buổi, giữ minh bạch về AI và đóng góp.
:::
:::figure v1-13-6-h4
Lập test trước giúp bạn giải thích thay đổi ngay trong vấn đáp.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Dự đoán tính thuần {level=1 dang=D1}
Một phương thức nhân đôi trả gì và có đổi biến x không?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int twice(int n) {
    return n * 2;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 7;

int y = twice(x);

System.out.println(x);

System.out.print(y);
```

:::solution 
**Nhận dạng.** Một phương thức nhân đôi trả gì và có đổi biến x không?

**Giải.**

1. Tham số n nhận bản sao giá trị 7.
2. return 14 được gán cho y; không có lệnh gán x nên x còn 7.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `7`, `14`.
:::

:::
:::example Ví dụ 2 — Giải thích sửa mảng qua tham số {level=3 dang=D2}
Theo dõi mutation và reassignment trong cùng lời gọi.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void change(int[] p) {
    p[0] = 9;
    p = new int[] { 1 };
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 4 };

change(a);

System.out.print(Arrays.toString(a));
```

:::solution 
**Nhận dạng.** Theo dõi mutation và reassignment trong cùng lời gọi.

**Giải.**

1. p nhận tham chiếu cùng mảng; p [0]=9 sửa mảng chung.
2. p=new int []{1} chỉ gán lại local p.
3. Sau return, a vẫn trỏ mảng đầu đã thành [9, 4].

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `[9, 4]`.
:::

:::
:::example Ví dụ 3 — Trace đệ quy và tháo stack {level=3 dang=D3}
Tính factorial 4 với base case 0.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int factorial(int n) {
    if (n < 0 || n > 12) throw new IllegalArgumentException();
    if (n == 0) return 1;
    return n * factorial(n - 1);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(factorial(4));
```

:::solution 
**Nhận dạng.** Tính factorial 4 với base case 0.

**Giải.**

1. Lời gọi đi 4→3→2→1→0.
2. Base trả 1; tháo stack lần lượt 1×1, 2×1, 3×2, 4×6.
3. Kết quả cuối 24; mỗi frame giữ n riêng.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `24`.
:::

:::
:::example Ví dụ 4 — Nêu lệnh nào đã chạy trước ngoại lệ {level=1 dang=D4}
Có in được dòng sau đọc sai chỉ số không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print("start;");

int[] a = { 5 };

System.out.print(a[1]);

System.out.print("end");
```

:::solution 
**Nhận dạng.** Có in được dòng sau đọc sai chỉ số không?

**Giải.**

1. start; được in trước khi truy cập a[1].
2. a chỉ có ô 0 nên ngoại lệ phát sinh.
3. Lệnh in end không được thực hiện.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** In `start;`, sau đó `ArrayIndexOutOfBoundsException`; không in end.
:::

:::
:::example Ví dụ 5 — Sửa biên điều kiện có chủ ý {level=2 dang=D5}
Yêu cầu mới tính số điểm từ 5 trở lên, thay vì lớn hơn 5.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 4, 5, 6 };

int count = 0;

for (int x : a) if (x >= 5) count++;

System.out.print(count);
```

:::solution 
**Nhận dạng.** Yêu cầu mới tính số điểm từ 5 trở lên, thay vì lớn hơn 5.

**Giải.**

1. Điểm 5 là ca làm lộ khác biệt > và>=.
2. 5 và 6 được đếm, 4 bị loại.
3. Hồi quy với 4 và 6 giữ kết quả mong đợi cũ.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `2`.
:::

:::
:::example Ví dụ 6 — Giải thích tìm phần tử khớp đầu {level=2 dang=D6}
Nếu có chủ đề trùng, findFirst trả ô nào?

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

l.add(new StudySession("Java", 20));

l.add(new StudySession("Java", 30));

System.out.print(l.findFirst("Java"));
```

:::solution 
**Nhận dạng.** Nếu có chủ đề trùng, findFirst trả ô nào?

**Giải.**

1. Vòng duyệt bắt đầu ô 0.
2. Gặp equals đúng thì return ngay, không tiếp tục tới ô 1.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** Chỉ số `0`.
:::

:::
:::example Ví dụ 7 — Phản tư một gợi ý AI đã bác bỏ {level=2 dang=D7}
Trong Project được phép AI, công cụ gợi ý kiểm tên bằng==.

```text
Bối cảnh: Project, hoạt động cho phép AI có khai báo.
Gợi ý nhận: dùng == để tìm String.
Đã bác bỏ: sai hợp đồng so nội dung.
Xác minh: target là new String("Java"); equals tìm thấy, test PASS.
Bài học: thêm ca phân biệt identity và equality.
```

:::solution 
**Nhận dạng.** Trong Project được phép AI, công cụ gợi ý kiểm tên bằng==.

**Giải.**

1. Nêu nỗ lực trước: tự viết tìm kiếm nhưng một ca tên đối tượng mới không thấy.
2. Ghi gợi ý AI và lý do không chấp nhận: == so tham chiếu.
3. Kiểm new String("Java") với equals; ghi nguồn API và test.
4. Nêu điều học được: output “có vẻ đúng” trên literal chưa đủ.

**Kiểm tra.** Liên kết test findFirst trong mẫu và giải thích bằng mô hình tham chiếu.

**Đáp số.** Phản tư có quyết định kỹ thuật và bằng chứng, không chỉ tuyên bố “AI hữu ích”.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Java truyền tham chiếu nên hàm gán lại được biến caller. **Đúng:** Java truyền giá trị; giá trị ấy có thể là tham chiếu.
- **Sai:** Trong viva mở AI vì Project trước đó cho phép. **Đúng:** Viva là hoạt động riêng và cấm AI.
- **Sai:** Không biết thì nói chắc một output. **Đúng:** Nêu state, giả thuyết và cách kiểm.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Mutation / reassignment | Sửa đối tượng / sửa ô chứa tham chiếu. |
| Giải thích / đọc source | Lý do và trạng thái / lặp lại ký tự mã. |
| Portfolio / ảnh thành tích | Hồ sơ quyết định/evidence / chưa đủ cho tái hiện. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-7]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Khi được hỏi | Khung trả lời |
|---|---|
| Phương thức làm gì | Hợp đồng, miền, kết quả, tác dụng phụ |
| Output là gì | Trace trước khi chạy |
| Pass-by-value | Sao chép primitive hoặc giá trị tham chiếu |
| Đệ quy | Base, giảm miền, frame, unwind |
| Sửa nhỏ | Test mới + compile + hồi quy |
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

## Tự kiểm tra

:::quiz Câu 1
Được dùng AI trong viva nếu đã khai báo Project không?

:::answer Không
Viva cá nhân cấm AI độc lập với quyền ở Project.
:::

:::
:::quiz Câu 2
factorial 4 bằng bao nhiêu?

:::answer 24
4×3×2×1=24; base 0 trả 1.
:::

:::
:::quiz Câu 3
Gán lại tham số mảng có gán lại biến caller không?

:::answer Không
Hai frame có hai ô biến khác nhau; chỉ giá trị tham chiếu ban đầu giống.
:::

:::
:::quiz Câu 4
Đổi >5 thành>=5 cần ca test nào nhất?

:::answer Giá trị 5
Đây là điểm mà hành vi hai điều kiện khác nhau; thêm sát dưới/trên để hồi quy.
:::

:::
:::quiz Câu 5
Cần giải thích phần đồng đội như tự viết không?

:::answer Không
Nêu đúng đóng góp; vẫn hiểu cách phần mình tương tác với phần khác.
:::

:::
:::quiz Câu 6
Portfolio chỉ cần source cuối cùng có đủ thể hiện quá trình học không?

:::answer Chưa
Cần đặc tả, test/debug/change log và phản tư theo yêu cầu giảng viên.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner input cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
