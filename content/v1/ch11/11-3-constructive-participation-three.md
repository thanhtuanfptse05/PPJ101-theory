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

## Thử ngay · Kiểm lại ba kết quả trước khi nộp

Bạn và bạn cùng nhóm có ba ca thử. Hai kết quả đầu đúng, nhưng ca thứ ba cần 7 mà chương trình lại cho 6. Hãy đoán dòng nào sẽ báo SAI.

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int[] actual = { 15, 0, 6 };
        int[] expected = { 15, 0, 7 };
        for (int i = 0; i < n; i++) {
            String result = actual[i] == expected[i] ? "DAT" : "SAI";
            System.out.println("Ca " + (i + 1) + ": " + result);
        }
        System.out.println("Da chay: " + n);
    }
}
```

```text
Ca 1: DAT
Ca 2: DAT
Ca 3: SAI
Da chay: 3
```

1. Hai mảng ghi kết quả thực tế và kết quả cần có. Các ô được đánh số 0,1,2.
2. Với i=0, hai giá trị cùng là 15 nên result nhận DAT. Với i=1, cả hai cùng 0 nên cũng DAT.
3. Với i=2, giá trị 6 khác 7 nên result nhận SAI. i+1 chỉ để in tên ca bắt đầu từ 1 cho người đọc.
4. Dòng cuối cho biết đã chọn chạy 3 ca; nó không có nghĩa cả 3 ca đều đúng.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu không chạy ca nào, ta có được nói “mọi ca đều đạt” không?

```text
Da chay: 0
```

Khi n=0, điều kiện i<n sai ngay nên không có phép so sánh nào. Chỉ có dòng Da chay: 0. Chưa có lỗi được tìm thấy không đồng nghĩa đã có bằng chứng chương trình đúng; đó là điều cần nhớ khi kiểm tra bài theo cặp.

:::summary Bài này giúp bạn làm được gì?
Trước khi nộp bài nhóm, hãy để một người khác lấy mã và chạy lại theo hướng dẫn của bạn. Nếu họ không biết nhập gì hoặc dự kiến nhận gì, hồ sơ của bạn còn thiếu. Bài này ghép đọc mã, kiểm thử, sửa và tài liệu thành một bộ có thể kiểm lại.
:::
:::goals Sau bài này, bạn có thể
- Chuẩn bị mã, hướng dẫn chạy, các ca thử và nhật ký thay đổi khớp nhau.
- Ghi một lỗi để người khác tái hiện được, rồi sửa và kiểm lại.
- Trình bày đúng đóng góp cá nhân và việc dùng AI khi hoạt động cho phép.
:::
:::recall Nhớ lại một chút
Cách đọc tài liệu ở [[v1-11-1]], sửa cấu trúc mã ở [[v1-11-2]] và kiểm chứng AI ở [[v1-10-3]] đều được dùng trong buổi này.
:::
:::intuition Hiểu bằng một tình huống gần gũi
Bạn đưa bài cho người khác mà chỉ nói “máy mình chạy được” thì họ chưa biết bắt đầu từ đâu. Hãy thử đứng ở vị trí người nhận: cần file nào, gõ lệnh gì, nhập gì, và kết quả đúng trông ra sao?
:::
:::figure v1-11-3-h1
Người nhận cần cả mã, cách chạy, dữ liệu thử và lời giải thích về thay đổi. Các phần phải khớp cùng một bản.
:::

## 1. Một bộ bài nộp để người khác chạy được

:::definition Một bộ bài nộp để người khác chạy được
Ngoài mã nguồn, bạn cần README hướng dẫn JDK, lệnh biên dịch/chạy và cách nhập dữ liệu. Bảng kiểm thử ghi đầu vào, kết quả dự kiến, kết quả chạy thật và đạt/chưa đạt. Nhật ký ghi lỗi đã sửa, thay đổi đã làm; nếu dùng AI trong hoạt động cho phép thì có khai báo.

Mốc kiểm tra (mốc kiểm tra) hỏi về trạng thái hiện tại của bài. Mọi giấy tờ cần khớp đúng bản mã đang nộp. File .class không thay được mã nguồn, và ảnh chụp kết quả của bản cũ không chứng minh bản mới chạy đúng.
:::
:::figure v1-11-3-h2
Cặp kiểm chạy lại theo yêu cầu; cặp tác giả phản hồi; giảng viên xác nhận đánh giá.
:::

## 2. Năm việc nhỏ để tự luyện

:::definition Năm việc nhỏ để tự luyện
Bạn có thể chia buổi tự luyện thành năm việc: đọc và lần theo mã; chọn ca thường, sai và biên; tìm nguyên nhân một lỗi; sắp xếp lại mã mà giữ hành vi; cập nhật hướng dẫn và khai báo. Mỗi việc nên để lại thứ có thể xem, như bảng vết hoặc bảng kết quả trước/sau.

Đây là cách tự luyện của website, không phải nội dung CQ chính thức. Syllabus nói có guide năm câu nhưng không cung cấp các câu đó trong dữ liệu đã nhận. Khi vào lớp, hãy theo đúng guide giảng viên phát.
:::

## 3. Đổi bài cho cặp khác kiểm

:::definition Đổi bài cho cặp khác kiểm
Một cặp làm, cặp khác nhận mã và kiểm theo danh sách yêu cầu. Khi thấy lỗi, người kiểm ghi rõ chỗ nào, dữ liệu nào, cần ra gì và thực tế ra gì. Đừng chỉ viết “code sai”.

Cặp viết bài có thể sửa hoặc giải thích vì sao cách hiểu yêu cầu khác. Giảng viên kiểm ngẫu nhiên, quan sát và tổng hợp kết quả để xác nhận điểm. Nhận xét của bạn học là dữ kiện để cải thiện, không tự thay điểm cuối của giảng viên.
:::

## 4. Khai báo AI và tự chịu trách nhiệm

:::definition Khai báo AI và tự chịu trách nhiệm
Nếu hoạt động cho phép dùng AI, hãy ghi đúng công cụ, thời điểm dùng, việc được hỗ trợ, gợi ý đã giữ hoặc bác bỏ và cách bạn kiểm lại. Không cần bịa một công cụ nếu mình không dùng. Cũng không nhận toàn bộ mã được hỗ trợ là do mình tự nghĩ ra.

Người nộp vẫn phải giải thích và sửa được bài. Khi hoạt động cấm AI, việc có tờ khai không làm nó thành được phép. Syllabus vẫn cho dùng tài liệu môn, API, thông báo compiler/IDE và công cụ trực quan hóa; quyền AI của các worksheet CP có nhãn mâu thuẫn thì cần theo hướng dẫn giảng viên.
:::

## 5. Nhận góp ý rồi sửa đúng thứ cần sửa

:::definition Nhận góp ý rồi sửa đúng thứ cần sửa
Hãy dùng tiêu chí nhìn thấy được: mã biên dịch, ca bắt buộc có kết quả đúng, README chạy theo được và mỗi phần có người giải thích. Phân biệt lỗi chức năng với gợi ý làm mã dễ đọc để ưu tiên sửa.

Sau mỗi lần sửa, cập nhật mã, ca thử và lời hướng dẫn cùng nhau. Nếu README hứa lưu dữ liệu ra tệp mà mã chỉ giữ trong RAM, bộ bài vẫn chưa khớp, dù các phép tính riêng lẻ đều đúng.
:::

## Quy tắc và vì sao đúng

:::theorem Một nhận xét tốt phải cho người khác kiểm lại được
**Khi nào dùng được?** Người kiểm có đúng phiên bản mã, môi trường, dữ liệu và kết quả cần có theo yêu cầu; các bước chạy được ghi rõ.

**Điều bạn có thể kết luận.** Người khác có thể lặp lại một ca để xác nhận nhận xét ấy. Sau khi sửa, cần chạy lại ca lỗi và những ca trước đó đã đúng.

**Thử bỏ một điều kiện xem sao.** Ảnh chỉ có chữ PASS mà không có dữ liệu và bản mã thì chưa cho biết ta đã kiểm gì. Lấy kết quả đang chạy làm đáp án sẽ có thể giữ nguyên chính lỗi.
:::
:::proof Vì sao cách này đúng?
Kết quả không chỉ phụ thuộc mã. Nó còn phụ thuộc dữ liệu, trạng thái ban đầu và cách bạn biết đâu là đúng. Ghi các phần này giúp người khác lặp lại việc kiểm. Vì vậy, một báo cáo có thể chạy lại hữu ích hơn một câu “em đã test rồi”.
:::
:::figure v1-11-3-h3
Đi từ dữ liệu và hiện tượng tới giả thuyết, rồi mới sửa. Không nhảy ngay sang một cách sửa đoán mò.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Nhận đúng danh sách việc cần làm từ giảng viên và chốt bản mã sẽ kiểm.
2. Tính kết quả dự kiến trước khi chạy, cho cả dữ liệu thường, biên và sai.
3. Đổi bài cho cặp khác; người kiểm ghi các bước và kết quả thực tế.
4. Sửa từng lỗi, kiểm lại rồi mới làm mã dễ đọc hơn.
5. Cập nhật hồ sơ và để mỗi người tự giải thích phần mình phụ trách.
:::
:::figure v1-11-3-h4
Hãy tự hỏi: mã có chạy, tài liệu có khớp, và từng người có giải thích được không?
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Viết README để người khác chạy {level=1 dang=D1}
Một người mới nhận Main.java của nhóm. Hãy ghi đủ để họ chạy mà không phải hỏi lại.

```text
Yêu cầu: JDK21.
Biên dịch: javac -encoding UTF-8 Main.java
Chạy: java Main
Input: mỗi dòng một số nguyên; dòng end kết thúc.
Dữ liệu chỉ ở RAM, mất khi thoát.
```

:::solution
**Cùng đọc mã.** Người đọc chưa biết máy cần gì hay các dòng nhập có nghĩa gì.

1. Ghi yêu cầu JDK 21 và cách biên dịch với UTF-8.
2. Ghi lệnh chạy và thứ tự nhập dữ liệu.
3. Nói rõ chương trình chỉ giữ dữ liệu trong RAM, nên thoát là mất dữ liệu.

**Tự đối chiếu.** Mở một terminal mới và làm đúng những bước đã ghi. Nếu phải đoán thêm, README chưa đủ.

**Đáp số.** README có mục yêu cầu, chạy, dữ liệu vào/ra và giới hạn.
:::

:::
:::example Ví dụ 2 — Đọc vòng lặp trước khi phê bình {level=1 dang=D2}
Mảng là [3,5,7]. Vòng lặp hiện có cộng hết cả ba số không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3, 5, 7 };

int sum = 0;

for (int i = 0; i < a.length - 1; i++) sum += a[i];

System.out.print(sum);
```

:::solution
**Cùng đọc mã.** Hãy ghi các giá trị i thật sự được phép đi qua.

1. length=3 nên điều kiện i<length-1 trở thành i<2.
2. i chỉ nhận 0 và 1, cộng 3 rồi 5 thành 8.
3. Số 7 ở ô 2 chưa được cộng; theo yêu cầu tổng phải là 15.

**Tự đối chiếu.** So tổng chạy ra 8 với tổng tính độc lập 3+5+7=15 để chứng minh lỗi.

**Đáp số.** kết quả thực tế `8`; đúng theo đề phải `15`.
:::

:::
:::example Ví dụ 3 — Sửa giới hạn vòng lặp {level=2 dang=D3}
Đổi điều kiện để cộng đủ mảng [3,5,7].

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3, 5, 7 };

int sum = 0;

for (int i = 0; i < a.length; i++) sum += a[i];

System.out.print(sum);
```

:::solution
**Cùng đọc mã.** Đi tới mọi ô hợp lệ nhưng dừng trước ô bằng length.

1. Với i<length, i chạy 0,1,2.
2. sum lần lượt là 3,8,15.
3. Khi i=3, điều kiện sai nên không đọc ra ngoài mảng.

**Tự đối chiếu.** Ca vừa sai cần thành đúng; sau đó vẫn phải thử mảng rỗng và mảng một phần tử.

**Đáp số.** `15`.
:::

:::
:::example Ví dụ 4 — Thêm ca mảng rỗng {level=2 dang=D4}
Nếu không có phần tử, chương trình tính tổng nên làm gì?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = {};

int sum = 0;

for (int x : a) sum += x;

System.out.print(sum);
```

:::solution
**Cùng đọc mã.** Tổng bắt đầu từ 0; vòng lặp không có số nào để cộng.

1. a.length bằng 0.
2. Vòng for-each không chạy lần nào.
3. sum giữ giá trị 0 ban đầu.

**Tự đối chiếu.** Không được sửa vòng lặp bằng cách đọc a[0] khi chưa chắc mảng có phần tử.

**Đáp số.** `0`.
:::

:::
:::example Ví dụ 5 — Viết phiếu lỗi có dữ liệu {level=2 dang=D5}
Bạn đã tìm ra lỗi bỏ phần tử cuối. Hãy ghi để cặp tác giả chạy lại được.

```text
RV01 | tổng mảng | [3,5,7]
Expected:15 | Actual:8 | FAIL
Giả thuyết: điều kiện i<length-1 bỏ ô cuối.
Sửa: i<length | Actual sau:15 | PASS
Hồi quy: []→0, [6]→6.
```

:::solution
**Cùng đọc mã.** Tách điều quan sát được khỏi điều mình đang đoán là nguyên nhân.

1. Ghi nơi tính tổng và đầu vào [3,5,7].
2. Ghi cần 15 nhưng thực tế được 8.
3. Nêu giả thuyết i<length-1 làm mất ô cuối, rồi ghi cách sửa và kết quả 15 sau sửa.
4. Giữ thêm ca [] và [6] để kiểm lại các biên.

**Tự đối chiếu.** Cặp nhận phiếu cần tái hiện được 8 trước sửa và 15 sau sửa, chứ không chỉ tin tên lỗi RV01.

**Đáp số.** RV01 có thể được tác giả kiểm lại và đóng bằng chứng.
:::

:::
:::example Ví dụ 6 — Khai báo phần AI đã hỗ trợ {level=2 dang=D6}
Giả sử hoạt động cho phép AI và bạn dùng nó để hiểu lỗi chỉ số. Cần ghi điều gì?

```text
Công cụ/ngày: ghi đúng công cụ và ngày thực dùng.
Mục đích: giải thích lỗi bỏ phần tử cuối.
Đã dùng: gợi ý kiểm giới hạn for.
Đã bác bỏ: đổi mảng sang cấu trúc ngoài yêu cầu.
Xác minh: RV01, EMPTY, SINGLE; vết i=0..n-1.
Người chịu trách nhiệm: từng thành viên ghi rõ phần mình.
```

:::solution
**Cùng đọc mã.** Tờ khai cần kể đúng việc đã xảy ra và cách bạn tự kiểm.

1. Ghi đúng công cụ và ngày dùng.
2. Nêu gợi ý kiểm giới hạn vòng lặp đã được dùng; nêu gợi ý ngoài yêu cầu đã bị bỏ.
3. Dẫn tới ca thử và bảng vết mà bạn tự kiểm lại.

**Tự đối chiếu.** Người kiểm có thể yêu cầu bạn giải thích vì sao i cần chạy tới n-1. Tờ khai không thay câu trả lời đó.

**Đáp số.** Khai báo phân biệt hỗ trợ với đóng góp do người học chịu trách nhiệm.
:::

:::
:::example Ví dụ 7 — Một phần tử cũng phải được cộng {level=2 dang=D7}
Mảng [6] là ca ngắn để tìm lỗi giới hạn. Kết quả phải ra sao?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 6 };

int s = 0;

for (int x : a) s += x;

System.out.print(s);
```

:::solution
**Cùng đọc mã.** Một phần tử nghĩa là có đúng một lượt xử lý.

1. sum khởi đầu bằng 0.
2. Vòng lặp nhận x=6 và cộng một lần.
3. sum thành 6; bản cũ dùng length-1 sẽ không chạy lượt nào.

**Tự đối chiếu.** Giữ ca này sau khi sửa vì nó nhanh chóng cho thấy bạn có bỏ ô cuối không.

**Đáp số.** `6`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Dùng ảnh PASS thay cả bảng thử.
  **Cách nên làm:** Ghi dữ liệu, kết quả cần có, kết quả thực tế và bản mã.
- **Cách dễ sai:** Người kiểm sửa luôn mà không ghi lỗi.
  **Cách nên làm:** Để lại phiếu nhận xét để tác giả hiểu, sửa và giải thích.
- **Cách dễ sai:** Thấy nhãn CP5 thì tự cho phép dùng AI.
  **Cách nên làm:** Theo hướng dẫn hoạt động vì các nhãn trong syllabus đang mâu thuẫn.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| kiểm tra chéo / chấm cuối | Góp ý có checklist / giảng viên xác nhận. |
| mã nguồn / bằng chứng | Chương trình / dữ kiện kiểm chương trình. |
| khai báo việc dùng AI / tính đúng | Minh bạch hỗ trợ / vẫn cần test và giải thích. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-12-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| sản phẩm cần nộp | Nội dung tối thiểu |
|---|---|
| README | JDK, lệnh chạy, dữ liệu vào/ra, giới hạn |
| bảng ghi kết quả kiểm thử | ID, dữ liệu đầu vào, kết quả dự kiến, kết quả thực tế, PASS/FAIL |
| nhật ký tìm lỗi | Quan sát, giả thuyết, thử nghiệm, sửa, hồi quy |
| nhật ký thay đổi | Thay đổi, lý do, người phụ trách, bằng chứng |
| khai báo việc dùng AI | Công cụ, mục đích, phạm vi, cách xác minh |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| mốc kiểm tra | mốc kiểm tiến độ |
| kiểm tra chéo | kiểm tra chéo |
| reproducibility | khả năng tái hiện |
| test oracle | căn cứ xác định kết quả đúng |
| nhật ký thay đổi | nhật ký thay đổi |
| khai báo việc dùng AI | khai báo sử dụng AI |

## Tự kiểm tra

:::quiz Câu 1
README nói có lưu tệp nhưng mã chỉ giữ RAM. Hồ sơ có khớp không?
:::answer Không
Không. Hãy sửa lời hướng dẫn cho đúng hoặc triển khai tính năng theo yêu cầu; đừng để người dùng tin một việc chưa có.
:::
:::
:::quiz Câu 2
Nhận xét “sai rồi” đã đủ cho tác giả sửa chưa?
:::answer Chưa
Chưa. Cần biết nhập gì, cần ra gì, thực tế ra gì và chạy bằng bản nào.
:::
:::
:::quiz Câu 3
Ai xác nhận điểm CP cuối cùng?
:::answer Giảng viên
Giảng viên tổng hợp quan sát và kiểm tra; nhận xét chéo hỗ trợ việc đánh giá chứ không tự chốt điểm.
:::
:::
:::quiz Câu 4
Tổng của [2,9] cần bằng bao nhiêu?
:::answer 11
Bằng 11, vì cả hai phần tử đều được cộng: 2+9=11.
:::
:::
:::quiz Câu 5
Đã ghi khai báo AI thì có thể không hiểu mã mình nộp không?
:::answer Không
Không. Bạn vẫn phải lần theo, chạy thử và giải thích được bài.
:::
:::
:::quiz Câu 6
Các câu tự luyện trên website có phải CQ5 chính thức không?
:::answer Không
Không. Guide chính thức chưa được cung cấp trong dữ liệu; các tình huống này do website tự biên soạn.
:::
:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: Scanner nhập thử, unit test, stack trace và kiểm thử lặp lại.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở phần đặc tả, tiền/hậu điều kiện, bất biến và kiểm đầu vào.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở phần trách nhiệm lớp và tách mối quan tâm; trang này là tổng kết ngắn.
