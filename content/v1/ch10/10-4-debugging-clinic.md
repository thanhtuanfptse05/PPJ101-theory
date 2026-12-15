---
id: v1-10-4
section: "10.4"
vol: 1
chapter: 10
title: Debugging Clinic
titleVi: Giả thuyết, sửa lỗi và hồi quy
sessions: [48]
clo: [CLO9, CLO10]
exams: [PT3]
tag: core
prereq: [v1-10-3]
next: [v1-11-1]
---

# 10.4 Giả thuyết, sửa lỗi và hồi quy (Debugging Clinic)

:::summary Tóm tắt 1 phút
Gỡ lỗi có hệ thống là tìm nguyên nhân từ bằng chứng, không thay mã ngẫu nhiên đến khi một input chạy được. Ta tái hiện lỗi nhỏ nhất, dự đoán trạng thái, đặt giả thuyết và thực hiện kiểm phân biệt. Mỗi sửa đổi đi cùng ca hồi quy và ghi chú vì sao đúng.
:::
:::goals Học xong làm được
- Viết debugging log gồm expected/actual, giả thuyết, thí nghiệm và sửa.
- Dùng print/debugger/bảng vết để tìm trạng thái lệch đầu tiên.
- Kiểm và sửa gợi ý AI với cùng chuẩn bằng chứng như mã tự viết.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-10-3]].
:::
:::intuition Bức tranh lớn
Một thiết bị hỏng có nhiều bộ phận; thay tất cả cùng lúc khiến không biết bộ phận nào là nguyên nhân. Trong mã cũng vậy: sửa một giả thuyết có căn cứ, chạy lại ca lỗi rồi kiểm phần còn lại.
:::
:::figure v1-10-4-h1
Mỗi bước tạo thông tin giúp quyết định bước sau, không sửa ngẫu nhiên.
:::

## 1. Quy trình gỡ lỗi theo giả thuyết

:::definition Quy trình gỡ lỗi theo giả thuyết
Reproduce: lưu input và lệnh gây sai. Localize: thu nhỏ case và tìm điểm state đầu tiên khác expected. Hypothesize: nêu một nguyên nhân có thể bị bác bỏ. Experiment: quan sát biến hoặc chạy case phân biệt. Repair: sửa nguyên nhân tối thiểu. Verify: chạy test lỗi và hồi quy. Không biến bước “giả thuyết” thành khẳng định khi chưa thử.
:::
:::figure v1-10-4-h2
Trạng thái đầu tiên sai là cho phép i=n đi vào thân.
:::

## 2. Chọn công cụ quan sát

:::definition Chọn công cụ quan sát
Print debugging in tên biến, chỉ số và giai đoạn; log vào stderr khi stdout phải giữ định dạng chấm bài. Debugger cho breakpoint, step into/over và xem biến/stack. Visualizer hữu ích cho alias và recursion. Chọn chỗ trước/sau cập nhật nghi ngờ, không in vô số dòng thiếu nhãn. Xóa/giới hạn log tạm trước bàn giao.
:::

## 3. Từ triệu chứng đến nguyên nhân

:::definition Từ triệu chứng đến nguyên nhân
ArrayIndexOutOfBoundsException là triệu chứng; nguyên nhân có thể i<=n hoặc i+1 khi đã ở ô cuối. Tổng sai có thể do sentinel bị cộng, reset sum trong vòng hoặc tràn kiểu. Dùng bảng vết cho dữ liệu nhỏ để xác định bước đầu sai; đừng chỉ chỉnh dòng println vì output hiển thị sai.
:::

## 4. Debugging log và bằng chứng sửa

:::definition Debugging log và bằng chứng sửa
Log gồm ID/test, expected, actual, giả thuyết, quan sát, thay đổi và kết quả trước/sau. Ví dụ AGE18: expectedADULT, actualMINOR; giả thuyết > thay>=; xem nhánh tại18; sửa>=; ca17/18/19 đều đúng. Giữ test cũ, không đổi expected để hợp thức hóa output sai.
:::

## 5. Repair mã AI và phản biện

:::definition Repair mã AI và phản biện
Xem mã AI như một đề xuất chưa được chứng minh. Đọc theo đặc tả và dependencies; kiểm compiler/API trước, rồi dữ liệu thường/sai/biên. Có thể bác bỏ gợi ý không phù hợp thay vì sửa theo mọi lời AI. Trong hoạt động được phép, bản khai nêu phần gợi ý, test thất bại và sửa do người học giải thích; quy định cấm AI ở Lab/PT/PE/viva vẫn giữ.
:::

## Quy tắc và vì sao đúng

:::theorem Sửa có thể kiểm chứng bằng ca phân biệt
**Điều kiện.** Có test tái hiện trước sửa, expected từ đặc tả, thay đổi nguyên nhân được giải thích và bộ test cũ được giữ.

**Kết luận.** Kết quả trước/sau cho thấy sửa giải quyết ca lỗi đã biết và chưa phá hành vi trên các ca hồi quy đã chạy.

**Nếu bỏ điều kiện.** Đổi cả thuật toán và expected cùng lúc rồi chỉ thử một input mới không chứng minh bug cũ đã được xử lý.
:::
:::proof Giải thích quy tắc
Ca lỗi cố định cô lập sự khác biệt giữa hai phiên bản. Test cũ phát hiện một phần tác dụng ngoài ý muốn; kết luận vẫn giới hạn theo phạm vi kiểm, không hứa không còn mọi bug.
:::
:::figure v1-10-4-h3
Đổi expected theo code sai sẽ làm mất khả năng phát hiện bug.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi input tối thiểu và output mong/nhận được.
2. Lập bảng vết hoặc breakpoint ở state nghi sai đầu tiên.
3. Viết giả thuyết và case có thể phân biệt đúng/sai giả thuyết.
4. Sửa một nguyên nhân, không nới oracle hoặc xóa test.
5. Chạy lỗi cũ + hồi quy; ghi giải thích và dọn log tạm.
:::
:::figure v1-10-4-h4
Ghi rõ điều được giữ, điều bị bác và test chứng minh thay đổi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Khởi tạo max không theo miền {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống khởi tạo max không theo miền.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { -9, -4 };

int before = 0;

for (int x : a) before = Math.max(before, x);

int after = a[0];

for (int x : a) after = Math.max(after, x);

System.out.println(before);

System.out.print(after);
```

:::solution 
**Nhận dạng.** Case toàn âm phân biệt giả thuyết max=0.

**Giải.**

1. Expected−4 vì nó là phần tử lớn nhất.
2. Before không bao giờ nhận giá trị âm nên0.
3. Khởi tạo từ ô thật cho after−4; cần n>0.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `0` rồi `-4`.
:::

:::
:::example Ví dụ 2 — Lệch biên vòng lặp {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống lệch biên vòng lặp.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 5 };

try {
    int s = 0;
    for (int i = 0; i <= a.length; i++) s += a[i];
    System.out.print(s);
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("BAD_BOUND");
}

int fixed = 0;

for (int i = 0; i < a.length; i++) fixed += a[i];

System.out.print(fixed);
```

:::solution 
**Nhận dạng.** i=n là trạng thái đầu tiên không có ô.

**Giải.**

1. Vòng cũ vào i2 với length2, gây lỗi.
2. Sửa dấu<= thành<, chỉ cộng ô0 và1:2+5=7.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `BAD_BOUND` rồi `7`.
:::

:::
:::example Ví dụ 3 — Sentinel bị cộng nhầm {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống sentinel bị cộng nhầm.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] in = { 3, 1, -1 };

int before = 0,
    after = 0;

for (int x : in) {
    before += x;
    if (x == -1) break;
}

for (int x : in) {
    if (x == -1) break;
    after += x;
}

System.out.println(before);

System.out.print(after);
```

:::solution 
**Nhận dạng.** Sentinel là điều khiển, không phải dữ liệu.

**Giải.**

1. Bản trước cộng3+1−1=3.
2. Bản sau kiểm−1 trước cộng nên chỉ3+1=4.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `3` rồi `4`.
:::

:::
:::example Ví dụ 4 — So chuỗi theo tham chiếu {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống so chuỗi theo tham chiếu.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String x = new String("yes");

System.out.println(x == "yes");

System.out.print(x.equals("yes"));
```

:::solution 
**Nhận dạng.** Hai đối tượng có thể cùng chữ.

**Giải.**

1. new String tạo đối tượng khác literal.
2. == sai đồng nhất nhưng equals đúng nội dung; sửa theo yêu cầu so chữ.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `false` rồi `true`.
:::

:::
:::example Ví dụ 5 — Chia nguyên sai thứ tự ép {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống chia nguyên sai thứ tự ép.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int s = 9,
    n = 2;

System.out.println((double) (s / n));

System.out.print((double) s / n);
```

:::solution 
**Nhận dạng.** Ép sau chia không khôi phục phần đã mất.

**Giải.**

1. s/n là int4 rồi mới thành4.0.
2. Ép s trước chia cho4.5; đây là thay nguyên nhân chọn phép chia.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `4.0` rồi `4.5`.
:::

:::
:::example Ví dụ 6 — Clone để ngăn tác dụng phụ {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống clone để ngăn tác dụng phụ.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] original = { 4, 8 };

int[] alias = original;

alias[0] = 0;

System.out.println(Arrays.toString(original));

int[] source = { 4, 8 };

int[] copy = source.clone();

copy[0] = 0;

System.out.print(Arrays.toString(source));
```

:::solution 
**Nhận dạng.** Yêu cầu giữ đầu vào nhưng code dùng alias.

**Giải.**

1. alias=original cùng mảng nên làm hỏng ô0 gốc.
2. clone tạo ô độc lập; source vẫn[4,8].

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[0, 8]` rồi `[4, 8]`.
:::

:::
:::example Ví dụ 7 — Bộ hồi quy sau sửa ngưỡng {level=3 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống bộ hồi quy sau sửa ngưỡng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] ages = { 17, 18, 19 };

String[] expected = { "MINOR", "ADULT", "ADULT" };

for (int i = 0; i < ages.length; i++) {
    String got = ages[i] >= 18 ? "ADULT" : "MINOR";
    if (!got.equals(expected[i])) throw new AssertionError();
    System.out.println(ages[i] + ":" + got);
}
```

:::solution 
**Nhận dạng.** Ca18 bắt bug, hai ca lân cận ngăn sửa quá tay.

**Giải.**

1. Giữ expected theo đặc tả.
2. Chạy17/18/19 sau sửa>=; mỗi dòng có nhãn input để tái hiện.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `17:MINOR` rồi `18:ADULT` rồi `19:ADULT`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Thay nhiều đoạn rồi không biết vì sao hết lỗi. **Đúng:** Thử giả thuyết có case phân biệt và thay đổi tối thiểu.
- **Sai:** Sửa expected để test xanh. **Đúng:** Giữ oracle theo đặc tả, sửa implementation.
- **Sai:** Để log tạm vào stdout bài chấm. **Đúng:** Dùng stderr khi debug và dọn trước bàn giao.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Triệu chứng / nguyên nhân | Nơi thấy sai / quy tắc làm state sai. |
| Fix / workaround | Sửa nguyên nhân / né ca mà có thể còn lỗi. |
| Retest / regression | Chạy ca lỗi lại / chạy hành vi cũ liên quan. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-11-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Log | Ghi gì |
|---|---|
| Reproduce | Lệnh, input, expected, actual |
| Hypothesis | Nguyên nhân có thể bác bỏ |
| Experiment | State/trace/case phân biệt |
| Repair | Diff nhỏ và lý do |
| Verify | Lỗi cũ + regression; giới hạn kết luận |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| debugging | gỡ lỗi |
| hypothesis | giả thuyết |
| breakpoint | điểm dừng |
| root cause | nguyên nhân gốc |
| regression | hồi quy |
| debugging log | nhật ký gỡ lỗi |

## Tự kiểm tra

:::quiz Câu 1
Dòng println sai output có luôn là nguyên nhân?

:::answer Không
State có thể đã sai từ trước; tìm bước đầu lệch.
:::

:::
:::quiz Câu 2
Muốn bắt max=0 sai nên chọn dữ liệu nào?

:::answer Toàn âm không rỗng
0 ngoài dữ liệu sẽ lộ rõ giả định sai.
:::

:::
:::quiz Câu 3
3,1 với sentinel−1 có tổng dữ liệu bao nhiêu?

:::answer 4
Sentinel không tính vào tổng.
:::

:::
:::quiz Câu 4
(double)(9/2) có bằng4.5?

:::answer Không,4.0
Phép chia nguyên thực hiện trước cast.
:::

:::
:::quiz Câu 5
Sau sửa ca lỗi có cần test cũ không?

:::answer Có
Để tìm tác dụng ngoài ý muốn của thay đổi.
:::

:::
:::quiz Câu 6
Log “đã sửa” đã đủ chưa?

:::answer Chưa
Cần input, expected/actual, nguyên nhân, thay đổi và kết quả kiểm.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part3.1](https://java-programming.mooc.fi/part-3/1-discovering-errors/) — Đã mở: print debugging, đọc mã và tránh chỉ nhìn phần tưởng là lỗi.
- [MOOC.fi Part6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test độc lập, Scanner với chuỗi và giải quyết lỗi từng bước.
- [Javanotes9 §8.1](https://math.hws.edu/javanotes/c8/s1.html) — Đã mở: tính đúng theo đặc tả và tính vững trước dữ liệu sai.
