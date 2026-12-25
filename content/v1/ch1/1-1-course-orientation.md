---
id: v1-1-1
section: "1.1"
vol: 1
chapter: 1
title: Course Orientation
titleVi: Định hướng và liêm chính
sessions: [1]
clo: [CLO2, CLO9]
exams: [PT1]
tag: core
prereq: []
next: [v1-1-2]
---

# 1.1 Định hướng và liêm chính (Course Orientation)

## Thử ngay · Một tuần bạn học được bao nhiêu phút?

Bạn dành 20 phút mỗi tối để học Java, từ thứ Hai đến thứ Sáu. Chưa cần cài gì cả. Hãy nhìn phần trong ngoặc của `println` và đoán kết quả.

```java
public class Main {

    public static void main(String[] args) {
        System.out.println(20 * 5);
    }
}
```

```text
100
```

1. Hai dòng bắt đầu bằng `public` là khung để chạy chương trình. Tạm thời cứ giữ nguyên.
2. Java dùng dấu `*` để nhân. Máy tính `20 * 5` trước, giống như cộng 20 với chính nó cho đủ 5 số hạng.
3. `System.out.println` in kết quả ra màn hình và xuống dòng. Máy chỉ in số. Chính bạn biết đơn vị là phút.

**Thử sửa.** Đổi `20 * 5` thành `20 * 7`. Bạn đoán màn hình sẽ in gì?

```text
140
```

Học thêm hai tối nghĩa là thêm 40 phút. Bạn vừa tự kiểm tra chương trình bằng một phép tính khác. Nếu màn hình hiện 100 như cũ, hãy xem bạn đã lưu tệp vừa sửa chưa.

:::summary Tóm tắt 1 phút
Vừa rồi bạn đã làm ba việc quan trọng khi học lập trình. Bạn hiểu câu hỏi, viết cách tính và kiểm tra kết quả. Trong PPJ101, bạn còn cần giải thích được vì sao cách tính của mình đúng.
:::

:::goals Học xong làm được
- Biết nên giữ lại những gì sau mỗi lần làm bài.
- Tính điểm từ các nhóm điểm và kiểm tra điều kiện dự thi.
- Biết lúc nào được dùng AI và khi nào phải tự làm.
:::

:::intuition Tự kiểm tra cách học
Hãy che màn hình và giải thích cho một bạn khác vì sao đổi số tối học lại làm kết quả thay đổi. Nếu nói được mình giữ nguyên gì và thay đổi gì, bạn đã bắt đầu đọc hiểu code.
:::

:::figure v1-1-1-h1
Theo dòng trái sang phải: đầu ra gồm mã, test và giải thích.
:::

## 1. Lập trình thật ra là làm gì?

Máy tính chỉ làm đúng những gì bạn viết, đúng thứ tự, không đoán ý. Lập trình (programming) là viết ra các chỉ dẫn đủ rõ để máy làm được việc bạn muốn.

Mọi bài lập trình đều đi qua năm bước. Ví dụ với câu hỏi “tuần này học được bao nhiêu phút?”:

| Bước | Làm gì | Với ví dụ này |
|---|---|---|
| 1. Hiểu đề | Có gì, cần gì? | có số phút mỗi tối và số tối, cần tổng |
| 2. Nghĩ cách giải | Viết bằng lời | nhân hai số |
| 3. Tính tay | Biết trước đáp án | 45 × 5 = 225 |
| 4. Viết code | Dịch cách giải sang Java | bên dưới |
| 5. Chạy và so | Kết quả máy = tính tay? | 225 = 225 ✓ |

```java run
public class Main {
    public static void main(String[] args) {
        int minutesPerNight = 45;
        int nights = 5;
        int total = minutesPerNight * nights;
        System.out.println("Tong: " + total + " phut");
        System.out.println("Tuc la " + total / 60 + " gio " + total % 60 + " phut");
    }
}
```

```text
Tong: 225 phut
Tuc la 3 gio 45 phut
```

Danh sách các bước rõ ràng để giải một bài toán gọi là **thuật toán** (algorithm). Người mới thường nhảy thẳng vào bước 4 rồi bị kẹt. Bước 2 và 3 mới là chỗ cần thời gian.

:::figure v1-1-1-h2
Ba nhóm năng lực bổ sung nhau, không phải ba bước bắt buộc theo thứ tự.
:::

## 2. Môn này học những gì

Các chương xây chồng lên nhau, đừng bỏ cách quãng:

| Chương | Học được | Dùng để |
|---|---|---|
| 1 – 2 | Chạy chương trình, phân tích đề | biết bắt đầu từ đâu |
| 3 | Biến, kiểu, nhập xuất, chuỗi | lưu và tính dữ liệu |
| 4 | `if`, `switch` | ra quyết định |
| 5 | Vòng lặp | làm lại nhiều lần |
| 6 | Phương thức | chia nhỏ chương trình |
| 7 | Mảng | xử lý nhiều dữ liệu |
| 8 – 9 | Lớp, đối tượng, tổ chức code | viết chương trình lớn hơn |
| 10 – 11 | Lỗi, kiểm thử, đọc code | làm cho chạy đúng |

Đề cương ghi các mục tiêu bằng mã **CLO** (course learning outcome). CLO1–4 là đọc hiểu code và cách máy chạy, CLO5–8 là phân tích và viết chương trình, CLO9–10 là dùng AI có trách nhiệm và tự gỡ lỗi.

## 3. Điểm được tính thế nào

| Phần | Trọng số | Ghi chú |
|---|---|---|
| Thi thực hành (PE) | **50%** | 85 phút, viết code trên máy |
| Lab (2 lần) | 20% | cá nhân |
| Tham gia (CP, 3 lần) | 10% | làm theo cặp |
| Dự án nhóm | 10% | có vấn đáp cá nhân |
| Kiểm tra tiến độ (PT, 3 lần) | 10% | trắc nghiệm |

PT1 gồm chương 1–3, PT2 gồm chương 4–7, PT3 gồm chương 8–11.

Tính thử điểm tổng của một bạn:

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        double lab = 8,
            cp = 9,
            project = 8,
            pt = 7,
            pe = 6;
        double total = lab * 0.2 + cp * 0.1 + project * 0.1 + pt * 0.1 + pe * 0.5;
        System.out.printf(Locale.US, "Tong ket %.1f%n", total);
    }
}
```

```text
Tong ket 7.0
```

:::figure v1-1-1-h3
10% PT là trọng số cả nhóm, không phải 10% cho mỗi bài.
:::

Muốn **qua môn** phải đạt **tất cả** các điều kiện:

- Tham dự ít nhất 80% số buổi.
- Điểm PE từ 4 trở lên.
- Mỗi nhóm điểm quá trình lớn hơn 0.
- Tổng kết từ 5 trở lên.

:::wrong Tổng cao vẫn có thể trượt
```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        double lab = 10,
            cp = 10,
            project = 10,
            pt = 10,
            pe = 3.5;
        double total = lab * 0.2 + cp * 0.1 + project * 0.1 + pt * 0.1 + pe * 0.5;
        boolean pass = total >= 5 && pe >= 4;
        System.out.printf(Locale.US, "Tong %.2f, qua mon: %b%n", total, pass);
    }
}
```

```text
Tong 6.75, qua mon: false
```
Tổng 6.75 nhưng PE chỉ 3.5 nên vẫn trượt. PE là viết code thật, nên **tự gõ và tự chạy** mỗi ngày quan trọng hơn đọc nhiều.
:::

Môn 3 tín chỉ có 60 buổi, mỗi buổi 45 phút, cộng khoảng 103 giờ tự học, tức gấp đôi thời gian trên lớp. Vắng tối đa 12 buổi.

## 4. Khi nào được dùng AI

| Hoạt động | Dùng AI |
|---|---|
| PT, Lab 1, Lab 2, PE, vấn đáp cá nhân | **Không** |
| Workshop, dự án nhóm | Được, **phải khai báo** |
| CP | Hỏi giảng viên trước, đề cương ghi chưa thống nhất |

Kể cả khi được dùng, bạn vẫn phải tự giải thích và sửa được từng dòng. Cách kiểm đơn giản: đóng cửa sổ AI lại, viết lại đoạn đó từ đầu. Không viết được nghĩa là chưa hiểu.

:::figure v1-1-1-h4
Các ô là ba nhóm hoạt động độc lập; quyền AI không chuyển từ ô này sang ô khác.
:::

## 5. Cách học trang web này

1. **Đoán trước, chạy sau.** Ở mỗi ví dụ, viết ra giấy kết quả bạn nghĩ rồi mới xem.
2. **Bấm “Chạy từng dòng”** khi đoán sai, để thấy chỗ mình hiểu khác máy.
3. **Gõ lại**, đừng sao chép. Gõ sai rồi sửa là lúc học được nhiều nhất.
4. **Sửa một chỗ** rồi đoán lại: đổi `<` thành `<=`, đổi số 5 thành 0.
5. **Làm bài tập** cuối bài trước khi mở lời giải.

Kẹt quá 20 phút thì mở gợi ý, đọc xong đóng lại và làm tiếp.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Mỗi lần thi PT đều chiếm 10%. **Đúng:** Cả nhóm PT mới chiếm 10%. Xem cách gộp điểm của giảng viên.
- **Sai:** Tổng ≥ 5 tự động qua môn. **Đúng:** Bạn cần kiểm tra thêm điểm thi thực hành, từng nhóm điểm quá trình và tỷ lệ tham dự.
- **Sai:** Có khai báo thì dùng AI được mọi nơi. **Đúng:** Khai báo không thay thế lệnh cấm của hoạt động.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Học kiến thức / chứng minh hiểu | Đọc lời giải / tự vết, tự test và giải thích. |
| CLO / điểm | Mục tiêu năng lực / thước chấm một hoạt động. |
| Guide / bài luyện trên site | Quy định, đề chính thức / ví dụ tự biên soạn. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tính thời lượng tiếp xúc {level=2 dang=D1}
Kiểm 60 buổi 45 phút có khớp 45 giờ không.

```java run
public class Main {
    public static void main(String[] args) {
        System.out.print(60 * 45 / 60);
    }
}
```

:::solution
```text
45
```

**Nhận dạng.** Đổi phút sang giờ.

**Giải.**

1. Mỗi buổi dài 45 phút. Nhân 60 buổi với 45 để được 2 700 phút.
2. Chia cho 60 vì mỗi giờ có 60 phút. Hai số 60 ở đây mang hai ý nghĩa khác nhau.

**Kiểm tra.** Nhân 45 giờ với 60 phút, bạn lấy lại 2 700 phút.

**Đáp số.** 45 giờ.
:::

:::

:::example Ví dụ 2 — Ngưỡng tham dự {level=2 dang=D2}
Nếu đếm đều theo 60 buổi, số buổi tối thiểu để đạt 80% là bao nhiêu?

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print((int) Math.ceil(60 * 0.8));
    }
}
```

:::solution
```text
48
```

**Nhận dạng.** Tìm số buổi tối thiểu khi mỗi buổi được tính như nhau.

**Giải.**

1. 80% nghĩa là lấy 80 phần trong 100. Nhân 60 với 0,8 được 48.
2. `Math.ceil` làm tròn lên nếu có phần lẻ. Ở đây đã tròn 48, `int` cho ta số nguyên.

**Kiểm tra.** 48 trên 60 buổi vừa đủ 80%. Số buổi còn lại là 12, cách ghi nhận vắng theo giảng viên.

**Đáp số.** 48 buổi tham dự.
:::

:::

:::example Ví dụ 3 — Tính tổng từ điểm nhóm {level=2 dang=D3}
Giả sử PE=6, CP=8, Project=7, Lab=7, PT=5.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        System.out.printf(
            Locale.ROOT,
            "%.1f",
            .5 * 6 + .1 * 8 + .1 * 7 + .2 * 7 + .1 * 5
        );
    }
}
```

:::solution
```text
6.4
```

**Nhận dạng.** Mỗi điểm chỉ đóng góp theo trọng số của nhóm.

**Giải.**

1. Nhân theo thứ tự PE, CP, dự án, Lab và PT. Ta được 3, 0,8, 0,7, 1,4 và 0,5 điểm.
2. Cộng các phần đó được 6,4. Trong code, `.5` là một nửa và `%.1f` in một chữ số sau dấu chấm.

**Kiểm tra.** PE bằng 6 đã đạt ngưỡng 4 và các nhóm còn lại đều dương.

**Đáp số.** Tổng 6,4. Cần kiểm tra thêm điều kiện tham dự.
:::

:::

:::example Ví dụ 4 — Tổng cao nhưng PE thấp {level=2 dang=D4}
PE=3, mọi nhóm khác=10. Có đủ ngưỡng điểm để qua không?

```java run
public class Main {

    public static void main(String[] args) {
        double total = .5 * 3 + .1 * 10 + .1 * 10 + .2 * 10 + .1 * 10;
        System.out.println(total);
        System.out.print(3 >= 4);
    }
}
```

:::solution
```text
6.5
false
```

**Nhận dạng.** Máy in hai dòng vì đề có hai câu hỏi.

**Giải.**

1. Dòng đầu là tổng 1,5 + 1 + 1 + 2 + 1 = 6,5.
2. Dòng sau hỏi 3 có lớn hơn hoặc bằng 4 không. Máy trả lời `false`, nghĩa là sai.

**Kiểm tra.** Chỉ nhìn dòng đầu sẽ bỏ sót điều kiện riêng của PE.

**Đáp số.** Chưa đạt dù tổng 6,5.
:::

:::

:::example Ví dụ 5 — Chọn minh chứng cho CLO3 {level=2 dang=D5}
Bạn có ảnh kết quả. Cần bổ sung gì để giải thích cách một hàm nhận dữ liệu?

:::solution
**Nhận dạng.** Ảnh kết quả chưa cho thấy bên trong lời gọi hàm.

**Giải.**

1. Hãy vẽ một ô riêng cho mỗi lần gọi và ghi giá trị mà hàm nhận được.
2. Đánh dấu biến nào đổi sau từng lệnh. Dự đoán lại với một đầu vào khác.

**Kiểm tra.** So bản vẽ với kết quả thật. Bài [[v1-3-5]] giải thích cách vẽ.

**Đáp số.** Nộp code, sơ đồ biến và đối tượng, dự đoán và kết quả chạy.
:::

:::

:::example Ví dụ 6 — AI trong bài nhóm và bài cá nhân {level=2 dang=D6}
Bạn dùng AI cho gợi ý dự án rồi mang lời giải đó vào PE.

:::solution
**Nhận dạng.** Hai hoạt động có quy định khác nhau.

**Giải.**

1. Ở dự án, lưu câu hỏi đã gửi AI, phần đã dùng, cách thử và lời giải thích.
2. Khi thi PE, bạn tự viết theo quy định thi.

**Kiểm tra.** Đọc quy định của đúng hoạt động trước khi bắt đầu.

**Đáp số.** Khai báo khi dùng trong dự án. Không dùng AI ở PE.
:::

:::

:::example Ví dụ 7 — Lập vòng học sau lỗi {level=2 dang=D7}
Chương trình báo trượt khi điểm vừa đủ đạt. Bạn sẽ ghi lại và thử lại những gì?

:::solution
**Nhận dạng.** Một chương trình có thể chỉ sai đúng tại ngưỡng.

**Giải.**

1. Giữ lại dữ liệu gây sai, điều bạn mong đợi và điều máy thực sự in.
2. Sửa nguyên nhân rồi thử lại cả trường hợp vừa sai và trường hợp từng đúng.

**Kiểm tra.** Nếu chỉ sửa cho một số cụ thể, hãy đổi số để xem lỗi có trở lại không.

**Đáp số.** Giữ ví dụ sai, lý do sai, đoạn đã sửa và kết quả thử lại.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Ghi lịch kiểm tra và các buổi thực hành từ đề cương.
2. Sau mỗi bài, giữ lại đề, code, kết quả bạn tự tính và kết quả máy in.
3. Trước bài có chấm điểm, kiểm tra quy định dùng AI cho đúng hoạt động đó.
4. Nếu từng làm sai, lưu lại ví dụ sai và giải thích vì sao cách sửa có tác dụng.
5. Đọc lại 10 mục tiêu của môn và chọn một việc bạn chưa tự làm được để luyện tiếp.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Tính điểm của bạn {level=1}
Lab 7, CP 8, dự án 7, PT 6. Cần PE bao nhiêu để tổng kết được 6.5? Tính tay rồi kiểm bằng code.

:::hint
Phần chưa tính PE: 7 × 0.2 + 8 × 0.1 + 7 × 0.1 + 6 × 0.1 = 3.5. Còn thiếu bao nhiêu, và PE nhân 0.5.
:::

:::solution
Thiếu 6.5 − 3.5 = 3.0, vậy PE = 3.0 / 0.5 = 6.

```java run
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        double known = 7 * 0.2 + 8 * 0.1 + 7 * 0.1 + 6 * 0.1;
        double pe = (6.5 - known) / 0.5;
        System.out.printf(Locale.US, "Can PE %.1f%n", pe);
    }
}
```

```text
Can PE 6.0
```
:::
:::

:::exercise Bài 2. Được vắng mấy buổi? {level=1}
Môn có 60 buổi, phải dự ít nhất 80%. Đã vắng 9 buổi thì còn được vắng mấy buổi?

:::solution
Phải dự ít nhất 48 buổi nên được vắng tối đa 12. Còn 12 − 9 = **3 buổi**.

```java run
public class Main {
    public static void main(String[] args) {
        int sessions = 60;
        int mustAttend = sessions * 80 / 100;
        int absent = 9;
        System.out.println("Con duoc vang " +(sessions - mustAttend - absent));
    }
}
```

```text
Con duoc vang 3
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
PT1 ôn những chương nào?

:::answer Chương 1–3
PT2 mới là 4–7; PT3 là 8–11.
:::

:::
:::quiz Câu 2
Có thể dùng AI trong Lab 2 nếu khai báo không?

:::answer Không
Lab 1 và Lab 2 thuộc danh sách không được dùng AI.
:::

:::
:::quiz Câu 3
Với 60 buổi, 80% là bao nhiêu?

:::answer 48
60×80/100=48; phép tính không thay quy trình điểm danh.
:::

:::
:::quiz Câu 4
PE=4, các nhóm khác=6 thì tổng bao nhiêu?

:::answer 5,0
2+0,6+0,6+1,2+0,6=5; vẫn phải đủ tham dự và mỗi nhóm điểm quá trình lớn hơn 0.
:::

:::
:::quiz Câu 5
CLO10 chỉ yêu cầu code chạy không?

:::answer Không
Cần lưu lần thử, giải thích lỗi, nêu lý do sửa và khai báo nếu dùng AI.
:::

:::
:::quiz Câu 6
CP2(S31) có chắc được AI vì worksheet gọi CP3?

:::answer Không suy ra được
Nhãn mâu thuẫn; phải theo hướng dẫn cụ thể của giảng viên.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Mục | Quy tắc |
|---|---|
| Tổng điểm | 0,50 × PE + 0,10 × CP + 0,10 × Project + 0,20 × Lab + 0,10 × PT |
| Điều kiện điểm | Tổng ≥5; PE ≥4; mỗi nhóm ongoing >0 |
| Điều kiện tham dự | Ít nhất 80% |
| Chu trình học | IPO → thuật toán → mã → test → giải thích |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| learning outcome | chuẩn đầu ra |
| academic integrity | liêm chính học thuật |
| evidence | minh chứng |
| self-study | tự học |
| peer review | đánh giá chéo |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Điểm đủ chưa thay thế điều kiện bắt buộc
**Điều kiện.** Các điểm nhóm trên thang 10 đã được giảng viên xác nhận; áp dụng các điều kiện đúng như syllabus.

**Kết luận.** Tổng điểm =0,50 × PE +0,10 × CP +0,10 × Project +0,20 × Lab +0,10 × PT. Tổng ≥ 5 vẫn phải đồng thời thỏa PE≥4, mỗi nhóm điểm quá trình lớn hơn 0 và yêu cầu tham dự để thi.

**Nếu bỏ điều kiện.** PE=3, các nhóm còn lại=10 cho tổng 6,5 nhưng không thỏa PE≥4.
:::

:::proof Giải thích quy tắc
Trọng số chỉ tính một tổng. Điều kiện ngưỡng là các mệnh đề bổ sung nối bằng “và”, nên một tổng cao không kéo theo mọi ngưỡng đều đạt.
:::
:::

:::recall Dùng lại kiến thức
Chỉ cần thao tác bàn phím và đọc đề bài; chưa yêu cầu biết lập trình.
:::

## Nguồn đối chiếu

- [SyllabusPPJ101 bản người dùng](https://flm.fpt.edu.vn/) — Điểm, CLO, AI và lịch lấy từ syllabus-original.txt do người dùng cung cấp; không tự nhận đọc được FLM riêng tư.
- [Javanotes §1.1](https://math.hws.edu/javanotes/c1/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Principled Programming Preface](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
