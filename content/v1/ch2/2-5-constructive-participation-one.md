---
id: v1-2-5
section: "2.5"
vol: 1
chapter: 2
title: Constructive Participation One
titleVi: CP1: từ đặc tả đến kiểm tra chéo
sessions: [9]
clo: [CLO5]
exams: [PT1, PE, CP1]
tag: core
prereq: [v1-2-4]
next: [v1-3-1]
---

# 2.5 CP1: từ đặc tả đến kiểm tra chéo (Constructive Participation One)

:::note Phạm vi và lưu ý
CP1 ở S9 theo bảng đánh giá; làm cặp đôi, kiểm tra chéo và giảng viên điều tiết. Syllabus không kèm CQ1.1–CQ1.5 hoặc rubric chính thức. Các tình huống dưới đây được viết mới để luyện quy trình, không phải đáp án đề giảng viên.
:::
:::summary Tóm tắt 1 phút
CP1 kết hợp IPO, phân rã, mã giả/lưu đồ, vết và test trong một sản phẩm có thể kiểm tra chéo. Hai người cùng chịu trách nhiệm giải thích từng bước, không chỉ chia file cho xong. Người review kiểm theo checklist có bằng chứng, và người làm sửa lại điểm chưa đạt. Bài này hướng dẫn một vòng làm việc cụ thể cho bài tính tiền và đổi đơn vị.
:::
:::goals Học xong làm được
- Tạo bộ hồ sơ IPO→thuật toán→vết→test cho một đề nhỏ.
- Review chéo bằng tiêu chí có thể quan sát.
- Phân biệt bằng chứng đúng với nhận xét cảm tính và ghi bản sửa.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-2-1]], [[v1-2-2]], [[v1-2-3]], [[v1-2-4]].
:::
:::intuition Bức tranh lớn
Người khác không thể kiểm một thuật toán chỉ qua lời “mình nghĩ là đúng”. Họ cần đề, input cụ thể, các trạng thái và expected. Checklist giúp biến cuộc trao đổi thành câu hỏi kiểm được: nhánh biên có đi đến đây không, đơn vị có khớp không?
:::
:::figure v1-2-5-h1
Nếu test kiểm bài khác với IPO thì hồ sơ không thể chứng minh yêu cầu ban đầu.
:::

## 1. Hồ sơ CP1

:::definition Hồ sơ CP1
Bộ sản phẩm gồm đặc tả IPO và ràng buộc, phân rã hai mức, mã giả hoặc lưu đồ, bảng vết và bảng test. Mọi phần phải nói cùng một bài toán và cùng quy ước. Ghi tên người làm, người review, phiên bản và ngày kiểm để tránh nhầm bản.
:::
:::figure v1-2-5-h2
Đổi vai giúp mỗi thành viên hiểu toàn bộ quy trình.
:::

## 2. Vai trò và kiểm tra chéo

:::definition Vai trò và kiểm tra chéo
Trong cặp, người giải thích thuật toán và người vết/đặt phản ví dụ đổi vai cho nhau. Cặp khác kiểm theo checklist, ghi đạt/chưa đạt kèm vị trí và dữ kiện. Giảng viên có thể audit ngẫu nhiên và quyết định điểm cuối; peer score không tự là điểm chính thức.
:::

## 3. Tiêu chí quan sát được

:::definition Tiêu chí quan sát được
Ví dụ tiêu chí tốt: input n=0 cho tổng 0; mỗi hình thoi có cạnh nhãn; bảng vết ghi kết thúc vòng lặp; expected tính độc lập. “Mã đẹp” hoặc “làm tốt” không nói người làm cần sửa điều gì. Chọn ca phá giả thiết để kiểm, không chỉ lặp ca đẹp đã cho.
:::

## 4. Sửa sau phản hồi

:::definition Sửa sau phản hồi
Một bản sửa ghi lỗi→nguyên nhân→thay đổi→test trước/sau. Không xóa dấu vết thất bại để tạo ấn tượng chưa từng sai. Với CP có nhãn AI không rõ, áp dụng guide giảng viên, không suy từ worksheet CP3/CP5 sang CP1.
:::

## Quy tắc và vì sao đúng

:::theorem Review chỉ có giá trị trong phạm vi bằng chứng
**Điều kiện.** Checklist gắn với đặc tả, reviewer dùng đúng phiên bản và mỗi kết luận có input/vết hoặc đoạn tương ứng.

**Kết luận.** Có thể xác nhận những tiêu chí đã kiểm và chỉ rõ phần cần sửa. Không được kết luận “mọi input đúng” chỉ từ một ca test.

**Nếu bỏ điều kiện.** Một cặp chỉ thử n=2 rồi đánh dấu đạt biên n=0, dù chưa vết ca 0; kết luận đó không có bằng chứng.
:::
:::proof Giải thích quy tắc
Mỗi nhận định dựa trên dữ liệu quan sát. Ca thường không thực hiện mọi nhánh hoặc chạm mọi biên, nên không suy rộng tùy ý.
:::
:::figure v1-2-5-h3
Tiêu chí, ca kiểm và kết luận nối được với nhau.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Đọc guide và chia vai; chốt IPO chung.
2. Tạo phân rã, mã giả/lưu đồ và vết trước khi nhờ review.
3. Tự đặt test thường/biên/sai; tính expected.
4. Đổi hồ sơ với cặp khác, review từng tiêu chí và chỉ rõ chứng cứ.
5. Sửa theo phản hồi; chạy/vết lại cả ca cũ và mới.
6. Mỗi người giải thích một quyết định, lưu phiên bản và ghi đóng góp.
:::
:::figure v1-2-5-h4
Giữ bằng chứng trước/sau thay vì chỉ nộp file cuối.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — IPO cho tiền vé {level=2 dang=D1}
Giá 20 nghìn, n nguyên 0..50. Hoàn thiện một hàng test n=3.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(20 * 3);
```

:::solution 
**Nhận dạng.** Dạng ipo cho tiền vé: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. I:n; P:20*n; O:tổng nghìn.
2. n=3 thuộc miền; expected60.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Test(3,60), lý do ca thường.
:::

:::
:::example Ví dụ 2 — Test biên bằng 0 {level=2 dang=D2}
Reviewer thêm n=0 cho cùng bài.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(20 * 0);
```

:::solution 
**Nhận dạng.** Dạng test biên bằng 0: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. 0 là biên hợp lệ; không cần mua ít nhất 1 nếu đề không nói.
2. 20*0=0; nhánh in output phải hoạt động.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Test(0,0).
:::

:::
:::example Ví dụ 3 — Test ngoài miền {level=2 dang=D3}
Input n=-2 cần báo INVALID.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = -2;

System.out.print(n < 0 || n > 50 ? "INVALID" : Integer.toString(20 * n));
```

:::solution 
**Nhận dạng.** Dạng test ngoài miền: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. -2<0 nên vi phạm miền.
2. Không lấy tổng âm làm kết quả nghiệp vụ.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** INVALID.
:::

:::
:::example Ví dụ 4 — Review thiếu bước lưu giá trị {level=2 dang=D4}
Hồ sơ swap dùng a=b;b=a choa=1, b=7.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 1,
    b = 7;

a = b;

b = a;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** Dạng review thiếu bước lưu giá trị: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Reviewer vết saua=b:(7,7).
2. b=a giữ(7,7); yêu cầu swap cần(7,1).
3. Đề xuất biến tạm, không ghi nhận chung “sai”.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Bằng chứng phản ví dụ(7,7) khác(7,1).
:::

:::
:::example Ví dụ 5 — Sửa và kiểm lại {level=2 dang=D5}
Sửa bài đổi chỗ vừa review.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 1,
    b = 7;

int t = a;

a = b;

b = t;

System.out.println(a + " " + b);

a = 4;

b = 4;

t = a;

a = b;

b = t;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** Dạng sửa và kiểm lại: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Lưu temp=a; gán a=b; b=temp.
2. Chạy lại ca(1,7), thêm hai giá trị bằng nhau(4,4).

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** (7,1) và(4,4).
:::

:::
:::example Ví dụ 6 — Review lỗi đơn vị {level=2 dang=D6}
Input250 cm, rộng 4 m; bảng test ghi1000 m².

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print((250 / 100.0) * 4);
```

:::solution 
**Nhận dạng.** Dạng review lỗi đơn vị: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. 250 cm=2,5 m.
2. Diện tích=2,5*4=10 m², không 1000.
3. Sửa IPO/thuật toán/test cùng lúc để tránh mâu thuẫn.

**Kiểm tra.** Tính tay từ dữ kiện rồi đối chiếu với chương trình Java21; giữ expected độc lập với actual.

**Đáp số.** Expected10 m².
:::

:::
:::example Ví dụ 7 — Ghi kết luận vừa đủ {level=2 dang=D7}
Nhóm đã kiểm 3 ca thường/biên/sai, có thể ghi “chứng minh đúng mọi input” không?

:::solution 
**Nhận dạng.** Dạng ghi kết luận vừa đủ: bắt đầu từ yêu cầu, không đoán từ output.

**Giải.**

1. Liệt kê rõ 3 ca và kết quả tương ứng.
2. Nêu miền chưa thử hoặc thêm lập luận quy tắc nếu muốn kết luận tổng quát.

**Kiểm tra.** Nhận định có cùng phạm vi với bằng chứng; không dùng test hữu hạn thay chứng minh.

**Đáp số.** Ghi “đạt các ca đã kiểm”; không tự suy chứng minh.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Chỉ nộp bảng test, không expected. **Đúng:** Ghi expected từ đề và actual riêng.
- **Sai:** Review bằng lời khen/chê chung. **Đúng:** Gắn vị trí, dữ kiện và hướng sửa.
- **Sai:** Peerreview xong là điểm cuối. **Đúng:** Giảng viên audit/điều tiết theo syllabus.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Tự kiểm / kiểm tra chéo | Nhóm gốc kiểm / nhóm khác đặt câu hỏi. |
| Hồi quy / ca mới | Giữ ca cũ để tránh tái lỗi / thêm ca lộ lỗi khác. |
| Đóng góp / sở hữu file | Công việc và khả năng giải thích / chỉ người giữ file. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-3-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Hồ sơ | Cần có |
|---|---|
| IPO | Input, output, miền, đơn vị |
| Thuật toán | Bước rõ, kết thúc, giữ đặc tả |
| Vết | Trạng thái theo thời điểm đã chốt |
| Test | Input/expected/actual/lý do |
| Review | Tiêu chí/kết luận/bằng chứng/người kiểm |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| constructive participation | tham gia xây dựng |
| peer review | đánh giá chéo |
| checklist | danh sách tiêu chí |
| regression test | kiểm thử hồi quy |
| contribution evidence | bằng chứng đóng góp |

## Tự kiểm tra

:::quiz Câu 1
Bài luyện trong site có là CQ1 chính thức không?

:::answer Không
Syllabus không đính kèm đề đó; tình huống được tự viết.
:::

:::
:::quiz Câu 2
Review test n=0 với giá 20 mong đợi?

:::answer 0
Miền cho phép 0 vé.
:::

:::
:::quiz Câu 3
Ai chốt điểm CP theo syllabus?

:::answer Giảng viên
Peer review là dữ liệu, giảng viên audit và moderate.
:::

:::
:::quiz Câu 4
Có nên xóa test từng thất bại sau khi sửa?

:::answer Không
Giữ làm regression test và bằng chứng lỗi đã được xử lý.
:::

:::
:::quiz Câu 5
Một người chỉ biết phần file của mình đủ chưa?

:::answer Chưa
Hoạt động yêu cầu giải thích quyết định và sản phẩm; cần hiểu giao tiếp.
:::

:::
:::quiz Câu 6
Expected có từ actual của bản mã đang sai được không?

:::answer Không
Expected phải từ đặc tả hoặc phép kiểm độc lập.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
