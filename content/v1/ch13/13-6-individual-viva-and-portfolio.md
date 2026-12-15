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
:::recall Nhớ lại một chút
Mô hình stack/heap ở [[v1-3-5]], truyền giá trị ở [[v1-6-2]], đệ quy ở [[v1-6-4]] và tìm lỗi ở [[v1-10-4]] là các công cụ để bạn tự giải thích.
:::
:::intuition Hiểu bằng một tình huống gần gũi
Nếu chỉ nhớ một kết quả in ra, người hỏi đổi 3 thành 4 là bạn sẽ bí. Nếu biết biến nào giữ gì và lệnh nào sửa đối tượng nào, bạn có thể lần lại ngay. Hãy tập nói “ban đầu… sau lệnh này… nên kết quả…” bằng một dữ liệu nhỏ.
:::
:::figure v1-13-6-h1
Nói hàm hứa gì, lần theo dữ liệu rồi kết luận. Đó là đường giải thích mà người nghe kiểm được.
:::

## 1. Giải thích mục đích trước khi đọc từng dòng

:::definition Giải thích mục đích trước khi đọc từng dòng
Trước hết nói hàm giải việc gì, nhận dữ liệu nào, điều kiện nào phải thỏa và trả gì. Nếu nó sửa mảng hoặc in thông báo, nói rõ cả việc đó. Sau đó chia mã thành kiểm điều kiện, xử lý và trả kết quả.

Dùng một đầu vào cụ thể để theo biến. Đọc nguyên văn mã nguồn không giải thích được vì sao các bước đáp ứng yêu cầu. Người hỏi cần thấy bạn hiểu công việc của hàm, không chỉ nhận mặt cú pháp.
:::
:::figure v1-13-6-h2
Hai frame có hai ô tham chiếu nhưng cùng đến mảng; sửa ô mảng được cả hai nhìn thấy.
:::

## 2. Theo từng lời gọi và từng mũi tên

:::definition Theo từng lời gọi và từng mũi tên
Mỗi lời gọi có frame riêng cho tham số và biến cục bộ. Java sao chép giá trị đối số vào tham số; giá trị ấy có thể là một số hoặc một tham chiếu. Hai bản sao tham chiếu có thể cùng tới mảng, nên sửa ô mảng được nhìn qua cả hai. Gán lại tham số sang mảng mới thì không gán lại biến người gọi.

String bất biến nên hàm đổi chữ thường trả chuỗi mới. Với đệ quy, hỏi điều kiện dừng là gì và mỗi lần gọi có tiến về nó không; khi return, các frame hoàn tất theo thứ tự ngược. Vẽ hình tại một thời điểm cụ thể thay vì vẽ tất cả biến lẫn vào nhau.
:::

## 3. Đoán kết quả trước rồi mới chạy

:::definition Đoán kết quả trước rồi mới chạy
Ghi dữ liệu, thứ tự lệnh, giá trị các biến quan trọng và kết quả bạn dự kiến. Nếu có ngoại lệ, phân biệt phần đã in trước lỗi với phần không bao giờ được chạy. Biên dịch được chưa nghĩa là tính đúng.

Nếu chưa chắc, nói mình đang dự đoán điều gì và thử một ca nhỏ để phân biệt. Đó là cách làm có căn cứ; không cần đoán chắc một câu trả lời rồi bảo vệ nó bằng cảm giác.
:::

## 4. Sửa nhỏ theo đúng câu hỏi

:::definition Sửa nhỏ theo đúng câu hỏi
Người hỏi có thể muốn đổi biên điểm, thêm thống kê hoặc sửa lỗi bỏ ô cuối. Hãy nói điều thay đổi ảnh hưởng đầu vào/kết quả nào, rồi chọn một ca làm lộ khác biệt trước khi chỉnh.

Sửa từng chút, biên dịch và chạy ca cho yêu cầu mới; sau đó chạy lại phần phải giữ nguyên. Không viết lại toàn bộ chương trình khi chỉ được hỏi đổi một điều kiện, vì bạn sẽ khó giải thích và kiểm hết.
:::

## 5. Kể lại quá trình học bằng bằng chứng

:::definition Kể lại quá trình học bằng bằng chứng
Hồ sơ học tập (portfolio) gồm yêu cầu/thiết kế, các mốc mã, bảng thử, nhật ký tìm lỗi/thay đổi, đóng góp và phần phản tư. Nêu rõ bạn từng tự thử gì, nhờ hỗ trợ gì, gợi ý nào sai và đã kiểm thế nào.

Trong hoạt động cho phép AI, khai báo đúng phần được hỗ trợ; đừng nhận phần đồng đội hoặc công cụ thành do mình tự tạo hoàn toàn. Vấn đáp cá nhân ở S59 cấm AI, dù dự án trước đó cho phép có khai báo. Hồ sơ và phản tư sau buổi nộp theo hướng dẫn; các câu ở đây là luyện tự đặt.
:::

## Quy tắc và vì sao đúng

:::theorem Chép tham chiếu không phải chép đối tượng
**Khi nào dùng được?** Một tham chiếu được truyền vào hàm. Trong hàm có thể sửa đối tượng được trỏ tới hoặc gán lại biến tham số.

**Điều bạn có thể kết luận.** Sửa đối tượng chung có thể được người gọi nhìn thấy. Gán tham số tới đối tượng khác chỉ đổi ô biến trong frame của hàm, không gán lại biến bên ngoài.

**Thử bỏ một điều kiện xem sao.** Nếu nói “Java truyền tham chiếu nên hàm gán lại được biến caller”, bạn sẽ đoán sai khi hàm có p=new int[]{...}.
:::
:::proof Vì sao cách này đúng?
Có hai ô biến khác nhau: một ở nơi gọi, một là tham số. Ban đầu chúng giữ hai bản sao của cùng giá trị tham chiếu nên cùng đi tới một đối tượng. Lệnh gán sau chỉ ghi vào ô được nêu ở vế trái; nó không tự ghi vào ô biến ở frame khác.
:::
:::figure v1-13-6-h3
Đổi mũi tên của tham số p không tự đổi mũi tên a của người gọi.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Đọc mã đã nộp và viết một câu mục đích cho mỗi hàm/lớp mình phụ trách.
2. Dùng dữ liệu nhỏ để dự đoán; vẽ frame hoặc mũi tên khi cần.
3. Luyện giải thích một quyết định và một lỗi đã sửa bằng các ca thật.
4. Khi cần đổi, chốt yêu cầu và ca thử trước, rồi chỉnh nhỏ và kiểm lại.
5. Cập nhật hồ sơ sau buổi, giữ đúng nguồn đóng góp và việc dùng AI.
:::
:::figure v1-13-6-h4
Nêu yêu cầu thay đổi, sửa một chỗ, chạy ca mới rồi kiểm lại phần phải giữ.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Hàm trả số mới có đổi biến cũ không? {level=1 dang=D1}
x=7 được đưa vào twice; sau gọi, x và y là bao nhiêu?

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print("start;");

int[] a = { 5 };

System.out.print(a[1]);

System.out.print("end");
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 4, 5, 6 };

int count = 0;

for (int x : a) if (x >= 5) count++;

System.out.print(count);
```

:::solution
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
**Cùng đọc mã.** Tên hàm và hợp đồng nói phải lấy kết quả đầu tiên.

1. Vòng duyệt bắt đầu tại ô 0.
2. Tên Java khớp ngay bằng equals.
3. return kết thúc hàm tại đó, không chờ tới ô 1.

**Tự đối chiếu.** Nếu ghi đè chỉ số rồi tiếp tục, bạn sẽ làm thành tìm khớp cuối, khác yêu cầu.

**Đáp số.** Chỉ số `0`.
:::

:::
:::example Ví dụ 7 — Phản tư về một gợi ý AI sai {level=2 dang=D7}
Trong dự án được phép dùng AI, công cụ gợi ý so tên bằng==. Bạn đã làm gì?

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
2. Giải thích==so tham chiếu nên không đúng yêu cầu so nội dung.
3. Bác gợi ý đó, kiểm equals với ca tương ứng và ghi nguồn.
4. Nêu bài học: test bằng literal chưa đủ để kết luận mọi so sánh tên đúng.

**Tự đối chiếu.** Người đọc cần hiểu vì sao bạn quyết định, không chỉ đọc câu “AI giúp em học tốt”.

**Đáp số.** Phản tư có quyết định kỹ thuật và bằng chứng, không chỉ tuyên bố “AI hữu ích”.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-7]].
:::

## Bảng quy tắc và công thức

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

## Nguồn đối chiếu

- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return và kết quả hàm.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở kiểm thử, Scanner dữ liệu đầu vào cố định và bằng chứng gỡ lỗi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
