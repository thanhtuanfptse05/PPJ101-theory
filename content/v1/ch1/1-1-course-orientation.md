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

:::summary Tóm tắt 1 phút
PPJ 101 dạy cách biến một yêu cầu thành thuật toán, chương trình Java và bằng chứng đúng. Nguyên lý phân tích, mô hình trạng thái và kiểm thử chuyển được sang các ngôn ngữ khác. Môn không có tiên quyết nhưng cần thực hành đều và tự giải thích được mã. Bài này lập bản đồ học, điểm số và ranh giới sử dụng AI.
:::
:::goals Học xong làm được
- Đọc được CLO và chọn minh chứng học tập thích hợp.
- Lập lịch học từ thời lượng và các mốc đánh giá.
- Áp dụng quy tắc tham dự, điểm và AI đúng ngữ cảnh.
:::
:::recall Dùng lại kiến thức
Chỉ cần thao tác bàn phím và đọc đề bài; chưa yêu cầu biết lập trình.
:::
:::intuition Bức tranh lớn
Học lập trình giống học lái xe: đọc hướng dẫn là cần, nhưng phải tự thao tác, dự đoán tình huống, kiểm tra kết quả và giải thích quyết định. Một file chạy được chỉ là một sản phẩm; bảng IPO, vết và test cho thấy bạn hiểu vì sao nó chạy đúng.
:::
:::figure v1-1-1-h1
Theo dòng trái sang phải: đầu ra gồm mã, test và giải thích.
:::

## 1. Nguyên lý lập trình và quy trình học

:::definition Nguyên lý lập trình và quy trình học
**Lập trình** (programming) là xây dựng một cách giải đủ chính xác để máy thực hiện. Trong môn này, chu trình làm việc là đọc đề → đặc tả vào/ra/ràng buộc → thuật toán → vết → Java → test → sửa và giải thích. Java là ngôn ngữ minh họa; biến, chọn nhánh, lặp và hàm là ý tưởng chuyển sang ngôn ngữ mệnh lệnh khác.
:::
:::figure v1-1-1-h2
Ba nhóm năng lực bổ sung nhau, không phải ba bước bắt buộc theo thứ tự.
:::

## 2. Chuẩn đầu ra và bằng chứng

:::definition Chuẩn đầu ra và bằng chứng
CLO1–4 tập trung đọc ngôn ngữ, dịch chương trình, trạng thái và lỗi. CLO5–8 yêu cầu phân tích IPO, lập trình console, phương thức/mảng, lớp/ArrayList. CLO9–10 yêu cầu hiểu AI và kiểm chứng có bằng chứng. Đọc thành lời: biết một khái niệm phải đi kèm một hành động có thể quan sát, như vẽ frame, viết test hoặc sửa lỗi kèm giải thích.
:::

## 3. Thời lượng và điều kiện dự thi

:::definition Thời lượng và điều kiện dự thi
Syllabus quy định 3 tín chỉ, tổng 150 giờ:45 giờ tiếp xúc,2 giờ thi và 103 giờ tự học. Có 60 buổi, mỗi buổi 45 phút. Cần tham dự ít nhất 80% buổi tiếp xúc để được dự thi. Nộp bài đúng hạn, dùng laptop cho học tập và xem FLM để lấy lịch, hướng dẫn cập nhật.
:::

## 4. Cấu trúc điểm và điều kiện qua

:::definition Cấu trúc điểm và điều kiện qua
Năm nhóm điểm: PE 50%, CP10%, Project 10%, Lab 20%, PT10%. Bảng Completion Criteria yêu cầu PE ít nhất 4 và các nhóm ongoing lớn hơn 0; tổng điểm ít nhất 5/10. Syllabus không nêu cách gộp từng lần chấm trong một nhóm, nên không giả định mỗi PT đều có trọng số 10%. Phạm vi: PT1 chương 1–3; PT2 chương 4–7; PT3 chương 8–11.
:::

## 5. AI, liêm chính và phần chưa rõ

:::definition AI, liêm chính và phần chưa rõ
Không dùng AI trong Progress Tests, Lab 1, Lab 2, PE và vấn đáp cá nhân. Workshop/Project cho phép AI có khai báo; người học phải tự vết, test và giải thích. Policy nhắc CP3(CQ3.4), CP5 trong khi bảng chỉ có CP1(S9), CP2(S31), CP3(S54), nên cần dùng hướng dẫn giảng viên cho đúng hoạt động. Tài liệu môn, Java docs, thông báo compiler/IDE và visualizer được phép theo syllabus.
:::

## Quy tắc và vì sao đúng

:::theorem Điểm đủ chưa thay thế điều kiện bắt buộc
**Điều kiện.** Các điểm nhóm trên thang 10 đã được giảng viên xác nhận; áp dụng các điều kiện đúng như syllabus.

**Kết luận.** Tổng điểm =0,50 × PE +0,10 × CP +0,10 × Project +0,20 × Lab +0,10 × PT. Tổng≥5 vẫn phải đồng thời thỏa PE≥4, ongoing>0 và yêu cầu tham dự để thi.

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
1. Đọc syllabus và ghi lịch PT/Lab/CP theo buổi.
2. Mỗi bài lưu IPO hoặc mục tiêu, mã, vết và test.
3. Trước hoạt động chấm điểm, đọc quy tắc AI trong guide của hoạt động đó.
4. Sau phản hồi, giữ test thất bại và bản sửa để chứng minh tiến bộ.
5. Tự đánh giá cả 10 CLO; dành thêm thời gian cho CLO chưa có minh chứng.
:::
:::figure v1-1-1-h4
Các ô là ba nhóm hoạt động độc lập; quyền AI không chuyển từ ô này sang ô khác.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tính thời lượng tiếp xúc {level=2 dang=D1}
Kiểm 60 buổi 45 phút có khớp 45 giờ không.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(60 * 45 / 60);
```

:::solution 
**Nhận dạng.** Kiểm 60 buổi 45 phút có khớp 45 giờ không.

**Giải.**

1. Tổng phút=60×45=2700.
2. Đổi giờ:2700/60=45.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** 45 giờ.
:::

:::
:::example Ví dụ 2 — Ngưỡng tham dự {level=2 dang=D2}
Nếu đếm đều theo 60 buổi, số buổi tối thiểu để đạt 80% là bao nhiêu?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print((int) Math.ceil(60 * 0.8));
```

:::solution 
**Nhận dạng.** Nếu đếm đều theo 60 buổi, số buổi tối thiểu để đạt 80% là bao nhiêu?

**Giải.**

1. Lấy 60×0,8=48.
2. Có thể vắng tối đa 12 buổi theo phép đếm này; cách ghi nhận nghỉ theo giảng viên.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** 48 buổi tham dự.
:::

:::
:::example Ví dụ 3 — Tính tổng từ điểm nhóm {level=2 dang=D3}
Giả sử PE=6, CP=8, Project=7, Lab=7, PT=5.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.printf(Locale.ROOT, "%.1f", .5 * 6 + .1 * 8 + .1 * 7 + .2 * 7 + .1 * 5);
```

:::solution 
**Nhận dạng.** Giả sử PE=6, CP=8, Project=7, Lab=7, PT=5.

**Giải.**

1. Thành phần lần lượt 3;0,8;0,7;1,4;0,5.
2. Cộng được 6,4. Kiểm riêng PE≥4 và mọi nhóm>0.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Tổng 6,4; còn phải thỏa tham dự.
:::

:::
:::example Ví dụ 4 — Tổng cao nhưng PE thấp {level=2 dang=D4}
PE=3, mọi nhóm khác=10. Có đủ ngưỡng điểm để qua không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
double total = .5 * 3 + .1 * 10 + .1 * 10 + .2 * 10 + .1 * 10;

System.out.println(total);

System.out.print(3 >= 4);
```

:::solution 
**Nhận dạng.** PE=3, mọi nhóm khác=10. Có đủ ngưỡng điểm để qua không?

**Giải.**

1. Tổng=1,5+1+1+2+1=6,5.
2. PE=3<4 nên điều kiện điểm chưa thỏa.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Chưa đạt dù tổng 6,5.
:::

:::
:::example Ví dụ 5 — Chọn minh chứng cho CLO3 {level=2 dang=D5}
Bạn chỉ có ảnh output và muốn chứng minh hiểu truyền tham số.

:::solution 
**Nhận dạng.** Bạn chỉ có ảnh output và muốn chứng minh hiểu truyền tham số.

**Giải.**

1. Output cho biết kết quả nhưng không giải thích tham số thay đổi thế nào.
2. Bổ sung một frame cho mỗi lời gọi, ghi bản sao tham số, trạng thái trước/sau và test khác.

**Kiểm tra.** Đối chiếu minh chứng với CLO3 trong syllabus: stack, frame, pass-by-value.

**Đáp số.** Mã + sơ đồ frame/heap + dự đoán được đối chiếu với output.
:::

:::
:::example Ví dụ 6 — AI trong bài nhóm và bài cá nhân {level=2 dang=D6}
Bạn dùng AI cho gợi ý dự án rồi mang lời giải đó vào PE.

:::solution 
**Nhận dạng.** Bạn dùng AI cho gợi ý dự án rồi mang lời giải đó vào PE.

**Giải.**

1. Dự án: lưu prompt, phần dùng, test và giải thích; khai báo.
2. PE: không AI, phải tự viết theo quy định. Quyền trong dự án không áp dụng cho PE.

**Kiểm tra.** Đối chiếu trực tiếp hai mục allowed/not allowed trong syllabus.

**Đáp số.** Khai báo cho dự án; làm PE độc lập không AI.
:::

:::
:::example Ví dụ 7 — Lập vòng học sau lỗi {level=2 dang=D7}
Một chương trình chạy nhưng trả sai ở ca biên.

:::solution 
**Nhận dạng.** Một chương trình chạy nhưng trả sai ở ca biên.

**Giải.**

1. Giữ input, expected, actual; mô tả giả thuyết.
2. Sửa một nguyên nhân, chạy lại ca cũ và ca thường, ghi bằng chứng.
3. Giải thích vì sao sửa không chỉ che một input.

**Kiểm tra.** Minh chứng tương ứng CLO4 và CLO10, không chỉ ghi “đã sửa”.

**Đáp số.** Hồ sơ học có test thất bại → nguyên nhân → bản sửa → hồi quy.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Nhóm PT10% nghĩa mỗi PT10%. **Đúng:** Cả nhóm 10%; cách gộp điểm con theo giảng viên.
- **Sai:** Tổng≥5 tự động qua môn. **Đúng:** Kiểm ngưỡng PE, ongoing và điều kiện tham dự.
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
Với 60 buổi,80% là bao nhiêu?

:::answer 48
60×80/100=48; phép tính không thay quy trình điểm danh.
:::

:::
:::quiz Câu 4
PE=4, các nhóm khác=6 thì tổng bao nhiêu?

:::answer 5,0
2+0,6+0,6+1,2+0,6=5; vẫn phải đủ tham dự và ongoing>0.
:::

:::
:::quiz Câu 5
CLO10 chỉ yêu cầu code chạy không?

:::answer Không
Cần test, bằng chứng debugging, lý do sửa và ghi AI minh bạch.
:::

:::
:::quiz Câu 6
CP2(S31) có chắc được AI vì worksheet gọi CP3?

:::answer Không suy ra được
Nhãn mâu thuẫn; phải theo guide cụ thể của giảng viên.
:::

:::

## Nguồn đối chiếu

- [SyllabusPPJ101 bản người dùng](https://flm.fpt.edu.vn/) — Điểm, CLO, AI và lịch lấy từ syllabus-original.txt do người dùng cung cấp; không tự nhận đọc được FLM riêng tư.
- [Javanotes §1.1](https://math.hws.edu/javanotes/c1/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [Principled Programming Preface](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
