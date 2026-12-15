---
id: v1-11-3
section: "11.3"
vol: 1
chapter: 11
title: Constructive Participation Three
titleVi: CP3: rà soát mã và hồ sơ kiểm chứng
sessions: [54]
clo: [CLO3, CLO4, CLO6, CLO9, CLO10]
exams: [CP3, PROJECT]
tag: core
prereq: [v1-11-1, v1-11-2, v1-10-3]
next: [v1-12-1]
---

# 11.3 CP3: rà soát mã và hồ sơ kiểm chứng (Constructive Participation Three)

:::note Phạm vi và lưu ý
Đây là bài luyện tự đặt cho CP3 ở buổi 54, không phải CQ5.1–CQ5.5 chính thức. Syllabus lẫn nhãn CP3/CP5/CQ5; dùng lịch CP1=S9, CP2=S31, CP3=S54 theo bảng đánh giá. Quyền AI của worksheet mâu thuẫn phải theo hướng dẫn giảng viên; không suy ra được phép chỉ từ nhãn.
:::
:::summary Tóm tắt 1 phút
Checkpoint CP3 gắn đọc mã, kiểm thử, sửa lỗi, refactor và tài liệu thành một hồ sơ có thể kiểm lại. Làm theo cặp rồi nhận kiểm tra chéo; mỗi người vẫn cần giải thích phần mình. README, test log, change log và khai báo AI phải phản ánh trạng thái mã thực tế.
:::
:::goals Học xong làm được
- Chuẩn bị hồ sơ source/README/tests/change log/khai báo AI đầy đủ.
- Đọc vết, xác định lỗi và phản biện theo hợp đồng.
- Kiểm tra chéo bằng checklist và ghi bằng chứng có thể tái hiện.
- Phân biệt bài luyện, phản hồi peer và điểm giảng viên xác nhận.
:::
:::recall Dùng lại kiến thức
Đọc API [[v1-11-1]], refactor [[v1-11-2]], ca kiểm thử và AI [[v1-10-2]]/[[v1-10-3]].
:::
:::intuition Bức tranh lớn
Người kiểm tra không nên phải đoán chương trình chạy thế nào. Một README nói đúng lệnh chạy và một test log nêu input/expected/actual giúp bạn đổi vai từ người viết sang người có thể giải thích và bảo vệ quyết định.
:::
:::figure v1-11-3-h1
Mỗi tài liệu phải khớp cùng phiên bản source, tránh bằng chứng của bản cũ.
:::

## 1. Hồ sơ checkpoint

:::definition Hồ sơ checkpoint
**Checkpoint** là mốc kiểm trạng thái hiện tại, không phải ảnh chụp trang trí. Hồ sơ tối thiểu gồm source biên dịch được, README mô tả JDK/lệnh chạy/giao thức, danh sách test với expected độc lập, change log và khai báo AI. Đọc thành lời: người khác lấy đúng bộ hồ sơ phải chạy lại được kết quả bạn nêu. Không đưa file .class làm thay source.
:::
:::figure v1-11-3-h2
Reviewer đưa bằng chứng; giảng viên tổng hợp và xác nhận đánh giá.
:::

## 2. Năm trục hoạt động luyện

:::definition Năm trục hoạt động luyện
Năm trục tự luyện: đọc hợp đồng và vết; thiết kế normal/invalid/boundary; sửa lỗi theo giả thuyết; refactor có kiểm hồi quy; tài liệu và khai báo. Đây là cấu trúc ôn tập do website đề xuất, không gán thành câu CQ chính thức. Mỗi trục cần một artifact cụ thể, ví dụ bảng vết hoặc before/after test.
:::

## 3. Kiểm tra chéo theo cặp

:::definition Kiểm tra chéo theo cặp
Cặp viết thực hiện nhiệm vụ, cặp khác dùng checklist để tái hiện. Reviewer ghi vị trí, input gây lỗi, expected, actual và mức tác động; không chỉ nói “code sai”. Cặp tác giả phản hồi bằng sửa mã hoặc giải thích hợp đồng. Giảng viên có quyền kiểm ngẫu nhiên và điều chỉnh kết quả peer; peer không tự quyết điểm cuối.
:::

## 4. Khai báo AI và trách nhiệm cá nhân

:::definition Khai báo AI và trách nhiệm cá nhân
Khi hoạt động được phép AI, khai báo công cụ/phiên bản hoặc ngày dùng, mục đích, phần được hỗ trợ, gợi ý đã nhận và cách xác minh. Không bịa công cụ không dùng, không gọi mã AI là tự viết hoàn toàn. Dù có trợ giúp, mỗi thành viên phải vết, kiểm thử và giải thích. Trong hoạt động cấm AI, chỉ dùng các tài nguyên được syllabus cho phép như course material, API, compiler/IDE messages và visualizer.
:::

## 5. Tiêu chí chấp nhận và phản hồi

:::definition Tiêu chí chấp nhận và phản hồi
Checklist nên có tiêu chí quan sát được: clean compile, không thất bại ở test bắt buộc, README đúng lệnh, tên và trách nhiệm rõ, evidence đóng góp cá nhân. Phân loại lỗi chức năng và gợi ý dễ đọc để sửa theo ưu tiên. Sau phản hồi cập nhật cùng lúc source, test, README; tránh README hứa tính năng chưa có.
:::

## Quy tắc và vì sao đúng

:::theorem Bằng chứng tái hiện là điều kiện của kết luận review
**Điều kiện.** Reviewer có đúng phiên bản source, JDK, input và expected lấy từ hợp đồng; các bước tái hiện được ghi đủ.

**Kết luận.** Kết luận về một ca có thể được người khác kiểm lại; nếu sửa mã phải chạy lại ca lỗi và tập hồi quy.

**Nếu bỏ điều kiện.** Ảnh chụp “PASS” không nêu input hay phiên bản không cho biết code hiện tại có đạt không. Test lấy actual làm expected có thể hợp thức hóa chính lỗi.
:::
:::proof Giải thích quy tắc
Kết luận kiểm thử phụ thuộc đồng thời vào mã, môi trường, dữ liệu và oracle. Ghi lại các yếu tố đó cho phép lặp cùng thí nghiệm và kiểm chứng kết luận.
:::
:::figure v1-11-3-h3
Đọc từ dữ kiện đến sửa đổi; không nhảy ngay từ lỗi quan sát sang đoán nguyên nhân.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chốt phiên bản source và đọc checklist giảng viên phát.
2. Tự chạy normal/invalid/boundary, ghi expected trước khi chạy.
3. Đổi cặp: tái hiện kết quả và lập phiếu phát hiện cụ thể.
4. Sửa lỗi nhỏ, refactor riêng, chạy hồi quy.
5. Cập nhật README/change log/AI declaration và chuẩn bị mỗi người giải thích mã.
:::
:::figure v1-11-3-h4
Đây là các cửa kiểm bổ sung cho nhau, không thay thế kiểm chức năng.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — README đủ để chạy {level=1 dang=D1}
Nhóm nộp app console chỉ có main trong Main.java.

```text
Yêu cầu: JDK21.
Biên dịch: javac -encoding UTF-8 Main.java
Chạy: java Main
Input: mỗi dòng một số nguyên; dòng end kết thúc.
Dữ liệu chỉ ở RAM, mất khi thoát.
```

:::solution 
**Nhận dạng.** Nhóm nộp app console chỉ có main trong Main.java.

**Giải.**

1. Ghi JDK21 và encodingUTF-8.
2. Ghi lệnh compile/run và thứ tự input.
3. Liệt kê giới hạn chưa làm, không hứa lưu dữ liệu nếu chỉ giữ trong RAM.

**Kiểm tra.** Người review mở terminal mới và thực hiện đúng lệnh.

**Đáp số.** README có mục yêu cầu, chạy, input/output và giới hạn.
:::

:::
:::example Ví dụ 2 — Đọc vết trước phản biện {level=1 dang=D2}
Một đoạn tính tổng có bỏ quên phần tử cuối không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3, 5, 7 };

int sum = 0;

for (int i = 0; i < a.length - 1; i++) sum += a[i];

System.out.print(sum);
```

:::solution 
**Nhận dạng.** Một đoạn tính tổng có bỏ quên phần tử cuối không?

**Giải.**

1. i chạy 0, 1 nên chỉ cộng 3 và 5.
2. Tổng hợp đồng phải gồm cả 7; actual 8 là bằng chứng sai so với expected 15.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** Actual `8`; đúng theo đề phải `15`.
:::

:::
:::example Ví dụ 3 — Sửa đúng biên rồi kiểm lại {level=2 dang=D3}
Đổi giới hạn để cộng đủ mảng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3, 5, 7 };

int sum = 0;

for (int i = 0; i < a.length; i++) sum += a[i];

System.out.print(sum);
```

:::solution 
**Nhận dạng.** Đổi giới hạn để cộng đủ mảng.

**Giải.**

1. i lần lượt 0, 1, 2.
2. Tổng tăng 3→8→15; i=3 dừng trước truy cập.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `15`.
:::

:::
:::example Ví dụ 4 — Thêm hồi quy mảng rỗng {level=2 dang=D4}
Một bản sửa không được hỏng trường hợp không có phần tử.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = {};

int sum = 0;

for (int x : a) sum += x;

System.out.print(sum);
```

:::solution 
**Nhận dạng.** Một bản sửa không được hỏng trường hợp không có phần tử.

**Giải.**

1. sum khởi tạo 0.
2. Không có phần tử nên thân lặp không chạy; 0 là phần tử trung hòa của cộng.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `0`.
:::

:::
:::example Ví dụ 5 — Phiếu reviewer có dữ kiện {level=2 dang=D5}
Ghi lỗi từ ví dụ thiếu phần tử cuối.

```text
RV01 | tổng mảng | [3,5,7]
Expected:15 | Actual:8 | FAIL
Giả thuyết: điều kiện i<length-1 bỏ ô cuối.
Sửa: i<length | Actual sau:15 | PASS
Hồi quy: []→0, [6]→6.
```

:::solution 
**Nhận dạng.** Ghi lỗi từ ví dụ thiếu phần tử cuối.

**Giải.**

1. Đặt mã lỗi RV01 và chỉ rõ vòng for tính tổng.
2. Ghi input, expected, actual; đưa giả thuyết riêng với quan sát.
3. Sau sửa giữ ca lỗi thành hồi quy.

**Kiểm tra.** Đối chiếu hai đoạn chạy trước/sau: 8 so với 15, rồi 15 so với 15.

**Đáp số.** RV01 có thể được tác giả kiểm lại và đóng bằng chứng.
:::

:::
:::example Ví dụ 6 — Khai báo AI có phạm vi {level=2 dang=D6}
Hoạt động cho phép AI, nhóm dùng để giải thích lỗi chỉ số.

```text
Công cụ/ngày: ghi đúng công cụ và ngày thực dùng.
Mục đích: giải thích lỗi bỏ phần tử cuối.
Đã dùng: gợi ý kiểm giới hạn for.
Đã bác bỏ: đổi mảng sang cấu trúc ngoài yêu cầu.
Xác minh: RV01, EMPTY, SINGLE; vết i=0..n-1.
Người chịu trách nhiệm: từng thành viên ghi rõ phần mình.
```

:::solution 
**Nhận dạng.** Hoạt động cho phép AI, nhóm dùng để giải thích lỗi chỉ số.

**Giải.**

1. Ghi đúng công cụ/ngày và mục đích.
2. Nêu phần gợi ý được giữ, phần bị bác bỏ.
3. Liên kết cách kiểm chứng: chạy test, vẽ vết, đọc API.

**Kiểm tra.** Reviewer hỏi tác giả vết vòng lặp và lý do biên; không chỉ xem có form hay chưa.

**Đáp số.** Khai báo phân biệt hỗ trợ với đóng góp do người học chịu trách nhiệm.
:::

:::
:::example Ví dụ 7 — Đối chiếu ca đơn phần tử {level=2 dang=D7}
Kiểm trường hợp reviewer đã đề nghị trong hồi quy.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 6 };

int s = 0;

for (int x : a) s += x;

System.out.print(s);
```

:::solution 
**Nhận dạng.** Kiểm trường hợp reviewer đã đề nghị trong hồi quy.

**Giải.**

1. Có đúng một lần lặp với x=6.
2. sum từ 0 thành 6; bản cũ dùng length-1 sẽ cho 0.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `6`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Ảnh PASS thay toàn bộ test log. **Đúng:** Nêu input, expected, actual và phiên bản.
- **Sai:** Reviewer sửa luôn mã rồi không ghi phát hiện. **Đúng:** Lưu phiếu lỗi và để tác giả phản hồi.
- **Sai:** Nhắc CP5 nên mặc nhiên AI được phép. **Đúng:** Theo hướng dẫn hoạt động do nhãn syllabus mâu thuẫn.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Peer review / chấm cuối | Góp ý có checklist / giảng viên xác nhận. |
| Source / evidence | Chương trình / dữ kiện kiểm chương trình. |
| AI declaration / tính đúng | Minh bạch hỗ trợ / vẫn cần test và giải thích. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-12-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Artifact | Nội dung tối thiểu |
|---|---|
| README | JDK, lệnh chạy, input/output, giới hạn |
| Test log | ID, input, expected, actual, PASS/FAIL |
| Debug log | Quan sát, giả thuyết, thử nghiệm, sửa, hồi quy |
| Change log | Thay đổi, lý do, người phụ trách, evidence |
| AI declaration | Công cụ, mục đích, phạm vi, cách xác minh |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| checkpoint | mốc kiểm tiến độ |
| peer review | kiểm tra chéo |
| reproducibility | khả năng tái hiện |
| test oracle | căn cứ xác định kết quả đúng |
| change log | nhật ký thay đổi |
| AI-use declaration | khai báo sử dụng AI |

## Tự kiểm tra

:::quiz Câu 1
README nói lưu file nhưng code chỉ giữ RAM: có đạt hồ sơ khớp mã không?

:::answer Không
README phải nêu đúng giới hạn; cập nhật mô tả hoặc làm tính năng theo đặc tả.
:::

:::
:::quiz Câu 2
Reviewer chỉ ghi “sai” có đủ không?

:::answer Chưa
Cần input, expected, actual, nơi nghi lỗi và các bước tái hiện.
:::

:::
:::quiz Câu 3
Ai xác nhận điểm CP cuối theo syllabus?

:::answer Giảng viên
Peer review cung cấp dữ kiện; giảng viên quan sát, kiểm ngẫu nhiên và tổng hợp.
:::

:::
:::quiz Câu 4
Mảng [2, 9] phải có tổng bao nhiêu?

:::answer 11
Cộng cả hai phần tử, không bỏ ô cuối.
:::

:::
:::quiz Câu 5
Khai báo AI có thay yêu cầu tự giải thích không?

:::answer Không
Người nộp vẫn phải vết, test và bảo vệ mã.
:::

:::
:::quiz Câu 6
Có thể coi bài luyện trên site là CQ5 chính thức không?

:::answer Không
Không có nội dung guide chính thức đính kèm; bài trên site tự biên soạn.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: Scanner nhập thử, unit test, stack trace và kiểm thử lặp lại.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở phần đặc tả, tiền/hậu điều kiện, bất biến và kiểm đầu vào.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở phần trách nhiệm lớp và tách mối quan tâm; trang này là tổng kết ngắn.
