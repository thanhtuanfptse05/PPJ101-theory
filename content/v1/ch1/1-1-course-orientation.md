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
:::recall Dùng lại kiến thức
Chỉ cần thao tác bàn phím và đọc đề bài; chưa yêu cầu biết lập trình.
:::
:::intuition Tự kiểm tra cách học
Hãy che màn hình và giải thích cho một bạn khác vì sao đổi số tối học lại làm kết quả thay đổi. Nếu nói được mình giữ nguyên gì và thay đổi gì, bạn đã bắt đầu đọc hiểu code.
:::
:::figure v1-1-1-h1
Theo dòng trái sang phải: đầu ra gồm mã, test và giải thích.
:::

## 1. Từ câu hỏi đến chương trình

:::definition Từ câu hỏi đến chương trình
Muốn biết thời gian học, bạn cần số phút mỗi tối và số tối. Bạn chọn phép nhân rồi bảo máy in kết quả. Viết những chỉ dẫn để máy làm điều mình muốn là **lập trình** (programming).

Một cách giải gồm các bước rõ ràng gọi là **thuật toán** (algorithm). Hãy tính thử bằng tay, viết các bước đó bằng Java, chạy thử và giải thích chỗ sai nếu có. Sau này bạn có thể dùng lại cách lưu số, chọn việc, lặp việc và chia việc ở ngôn ngữ khác.
:::
:::figure v1-1-1-h2
Ba nhóm năng lực bổ sung nhau, không phải ba bước bắt buộc theo thứ tự.
:::

## 2. Thầy cô muốn bạn làm được gì?

:::definition Thầy cô muốn bạn làm được gì?
Mỗi mục tiêu của môn (course learning outcome, viết tắt **CLO**) đều gắn với việc bạn có thể tự làm.

- **CLO1–4**. Đọc code, nói máy chạy thế nào và tìm lỗi. Chẳng hạn, chỉ ra vì sao máy in 100.

- **CLO5–8**. Xác định dữ liệu cần dùng, viết chương trình nhập và in, chia chương trình thành các việc nhỏ, quản lý một danh sách bằng mảng hoặc `ArrayList` và tự tạo lớp.

- **CLO9–10**. Giải thích giới hạn của AI, tự kiểm tra gợi ý và lưu lại cách mình sửa lỗi.
:::

## 3. Cần đi học bao nhiêu buổi?

:::definition Cần đi học bao nhiêu buổi?
Môn 3 tín chỉ có 60 buổi, mỗi buổi 45 phút. Trong 150 giờ theo đề cương, bạn học trên lớp 45 giờ, tự học 103 giờ và có 2 giờ dành cho thi.

Để được dự thi, bạn phải tham dự ít nhất 80% thời lượng học trên lớp. Kiểm tra lịch và điểm danh trên FLM, dùng máy tính cho việc học và nộp bài đúng hạn.
:::

## 4. Điểm nào ảnh hưởng nhiều nhất?

:::definition Điểm nào ảnh hưởng nhiều nhất?
Thi thực hành (PE) chiếm **50%**. Phần còn lại gồm thực hành trên lớp (Lab) 20%, hoạt động tham gia (CP) 10%, dự án (Project) 10% và kiểm tra tiến độ (PT) 10%. PT1 ôn chương 1–3, PT2 ôn chương 4–7, PT3 ôn chương 8–11.

Dùng điểm **cả nhóm** do giảng viên công bố. Đề cương không ghi cách gộp các bài nhỏ. Muốn qua môn, bạn cần tổng ít nhất 5/10, PE ít nhất 4 và từng nhóm điểm quá trình lớn hơn 0.
:::

## 5. Lúc nào được dùng AI?

:::definition Lúc nào được dùng AI?
Bạn tự làm PT, Lab 1, Lab 2, PE và vấn đáp cá nhân, không dùng AI. Khi làm dự án hoặc workshop, hãy khai báo phần dùng AI, tự chạy thử và giải thích từng dòng.

Lịch ghi CP1 ở buổi 9, CP2 ở buổi 31 và CP3 ở buổi 54. Mục AI lại nhắc CP3 (CQ3.4) và CP5. Với CP, xem hướng dẫn riêng của giảng viên. Tài liệu môn, tài liệu Java, thông báo lỗi của công cụ và công cụ minh họa cách chạy đều được đề cương cho phép.
:::

## Quy tắc và vì sao đúng

:::theorem Điểm đủ chưa thay thế điều kiện bắt buộc
**Điều kiện.** Các điểm nhóm trên thang 10 đã được giảng viên xác nhận; áp dụng các điều kiện đúng như syllabus.

**Kết luận.** Tổng điểm =0,50 × PE +0,10 × CP +0,10 × Project +0,20 × Lab +0,10 × PT. Tổng ≥ 5 vẫn phải đồng thời thỏa PE≥4, mỗi nhóm điểm quá trình lớn hơn 0 và yêu cầu tham dự để thi.

**Nếu bỏ điều kiện.** PE=3, các nhóm còn lại=10 cho tổng 6,5 nhưng không thỏa PE≥4.
:::
:::proof Giải thích quy tắc
Trọng số chỉ tính một tổng. Điều kiện ngưỡng là các mệnh đề bổ sung nối bằng “và”, nên một tổng cao không kéo theo mọi ngưỡng đều đạt.
:::
:::figure v1-1-1-h3
10% PT là trọng số cả nhóm, không phải 10% cho mỗi bài.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi lịch kiểm tra và các buổi thực hành từ đề cương.
2. Sau mỗi bài, giữ lại đề, code, kết quả bạn tự tính và kết quả máy in.
3. Trước bài có chấm điểm, kiểm tra quy định dùng AI cho đúng hoạt động đó.
4. Nếu từng làm sai, lưu lại ví dụ sai và giải thích vì sao cách sửa có tác dụng.
5. Đọc lại 10 mục tiêu của môn và chọn một việc bạn chưa tự làm được để luyện tiếp.
:::
:::figure v1-1-1-h4
Các ô là ba nhóm hoạt động độc lập; quyền AI không chuyển từ ô này sang ô khác.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Tính thời lượng tiếp xúc {level=2 dang=D1}
Kiểm 60 buổi 45 phút có khớp 45 giờ không.

```java
System.out.print(60 * 45 / 60);
```

:::solution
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

```java
System.out.print((int) Math.ceil(60 * 0.8));
```

:::solution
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

```java
System.out.printf(Locale.ROOT, "%.1f", .5 * 6 + .1 * 8 + .1 * 7 + .2 * 7 + .1 * 5);
```

:::solution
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

```java
double total = .5 * 3 + .1 * 10 + .1 * 10 + .2 * 10 + .1 * 10;

System.out.println(total);

System.out.print(3 >= 4);
```

:::solution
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

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-1-2]].
:::

## Bảng quy tắc và công thức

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

## Nguồn đối chiếu

- [SyllabusPPJ101 bản người dùng](https://flm.fpt.edu.vn/) — Điểm, CLO, AI và lịch lấy từ syllabus-original.txt do người dùng cung cấp; không tự nhận đọc được FLM riêng tư.
- [Javanotes §1.1](https://math.hws.edu/javanotes/c1/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Principled Programming Preface](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
