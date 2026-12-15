---
id: v1-6-3
section: "6.3"
vol: 1
chapter: 6
title: Method Contracts and Decomposition
titleVi: Hợp đồng phương thức và Javadoc
sessions: [28]
clo: [CLO5, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-6-2]
next: [v1-6-4]
---

# 6.3 Hợp đồng phương thức và Javadoc (Method Contracts and Decomposition)

:::summary Tóm tắt 1 phút
Phân rã tốt tạo phương thức có một trách nhiệm và một hợp đồng kiểm được. Tiền điều kiện nói caller phải cung cấp gì; hậu điều kiện nói callee bảo đảm gì khi kết thúc đúng. Javadoc giữ hợp đồng cạnh mã, còn test xác nhận ví dụ bình thường, biên và dữ liệu bị từ chối.
:::
:::goals Học xong làm được
- Tách nhập/xuất khỏi hàm tính toán thuần.
- Viết tiền điều kiện, hậu điều kiện, tác dụng phụ và Javadoc.
- Chọn test độc lập cho từng phương thức và ghép lại.
:::
:::recall Dùng lại kiến thức
Đặc tả IPO [[v1-2-1]], phương thức [[v1-6-1]], tham số [[v1-6-2]].
:::
:::intuition Bức tranh lớn
Một công thức tính hóa đơn không nên tự hỏi tên khách hoặc in menu. Khi trạm tính tiền chỉ nhận số lượng/đơn giá và trả tổng, ta có thể thử nó bằng bộ số nhỏ mà không phải diễn lại cả buổi giao dịch.
:::
:::figure v1-6-3-h1
Phần tính không trực tiếp đọc console nên test dễ lặp lại.
:::

## 1. Trách nhiệm và phân rã chức năng

:::definition Trách nhiệm và phân rã chức năng
Cohesion là mức các lệnh trong phương thức phục vụ cùng một mục đích. Tách readInput, validate, calculate, format khi mỗi phần có lý do và test riêng; không tách một dòng thành phương thức chỉ vì muốn nhiều method. Tránh phụ thuộc ngầm vào global state: tham số thể hiện dữ liệu cần dùng.
:::
:::figure v1-6-3-h2
Chỉ dùng hậu điều kiện khi tiền điều kiện được thỏa.
:::

## 2. Hợp đồng trước và sau

:::definition Hợp đồng trước và sau
Tiền điều kiện (precondition) là điều caller phải bảo đảm, như n>=0; hậu điều kiện (postcondition) mô tả kết quả khi tiền điều kiện được thỏa và lời gọi kết thúc bình thường. Ghi null/empty và quy tắc làm tròn. Ngoại lệ và thay đổi trạng thái (side effects) cũng thuộc hợp đồng. Ghi precondition trong comment không tự làm runtime kiểm tra.
:::

## 3. Phương thức thuần và kiểm thử

:::definition Phương thức thuần và kiểm thử
Hàm thuần cho cùng đầu vào cùng kết quả, không sửa trạng thái quan sát được. Dễ kiểm bằng input→expected. Một method có I/O vẫn hợp lệ nhưng phải ghi tác dụng phụ và test cần nguồn nhập/đầu ra kiểm soát. Không giấu phép đọc Scanner trong hàm chỉ mang tên calculate.
:::

## 4. Javadoc đúng vị trí và tags

:::definition Javadoc đúng vị trí và tags
Doc comment bắt đầu /**, đặt ngay trước khai báo được tài liệu hóa, không trong thân. Câu đầu tóm tắt mục đích; @param cho mỗi tham số, @return cho method không void, @throws cho ngoại lệ được hợp đồng nêu. Không có tag chuẩn @pre trong standard doclet: viết tiền điều kiện bằng văn bản. Dùng `javadoc -d api Demo.java` sinh HTML khi Demo và method public.
:::

## 5. Ghép theo hợp đồng

:::definition Ghép theo hợp đồng
Khi A gọiB, A phải bảo đảm tiền điều kiệnB; sau khi B trả về, A có thể dùng hậu điều kiệnB. Test unit cho từng phần và integration cho đường ghép bổ sung nhau. Refactor giữ hành vi với cùng test; thay hợp đồng phải ghi rõ là đổi yêu cầu, không chỉ đổi cấu trúc.
:::

## Quy tắc và vì sao đúng

:::theorem Ghép phương thức theo hợp đồng
**Điều kiện.** A thỏa tiền điều kiệnB trước khi gọi; B đáp ứng hậu điều kiện đã nêu khi kết thúc; A chỉ dùng kết quả theo hậu điều kiện đó; các tác dụng phụ được tính đến.

**Kết luận.** Có thể suy luận phần ghép từ các hợp đồng, không cần chép thânB vào mọi nơi gọi; test vẫn cần để tìm sai cài đặt và giả thiết.

**Nếu bỏ điều kiện.** A gửi count 0 vào average yêu cầu count>0 rồi chia không thể viện hậu điều kiện average. Javadoc không làm dữ liệu tự hợp lệ.
:::
:::proof Giải thích quy tắc
Hậu điều kiệnB là lời hứa có điều kiện. Chỉ khi phần “nếu” được caller bảo đảm, lời hứa mới được sử dụng cho bước tiếp theo.
:::
:::figure v1-6-3-h3
Vị trí comment quyết định công cụ có lấy tài liệu hay không.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết IPO và chia trách nhiệm có đầu vào/ra riêng.
2. Nêu miền, empty/null, tác dụng phụ và ngoại lệ.
3. Viết Javadoc ngay trước mỗi public method.
4. Cài đặt và test unit với expected từ đặc tả.
5. Ghép các phương thức, test luồng đầy đủ và rà xem caller thỏa precondition.
:::
:::figure v1-6-3-h4
Đạt unit không thay được test cách các phần nối với nhau.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Hàm tính không nhập/xuất {level=1 dang=D1}
Tổng giá trị 3 món, giá 1200 đ/món.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long subtotal(int quantity, int unitPrice) {
    if (quantity < 0 || unitPrice < 0) throw new IllegalArgumentException(
        "negative"
    );
    return (long) quantity * unitPrice;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(subtotal(3, 1200));
```

:::solution 
**Nhận dạng.** Một trách nhiệm tính tiền đơn vị nguyên.

**Giải.**

1. 3*1200=3600.
2. Dùng long cho tổng, caller in kết quả.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 3600.

**Đáp số.** 3600.
:::

:::
:::example Ví dụ 2 — Tiền điều kiện được kiểm {level=2 dang=D2}
Gửi số lượng âm vào method có guard.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long subtotal(int q, int price) {
    if (q < 0 || price < 0) throw new IllegalArgumentException();
    return (long) q * price;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(subtotal(-1, 1200));
```

:::solution 
**Nhận dạng.** Invalid input phải bị từ chối theo hợp đồng.

**Giải.**

1. quantity−1<0.
2. Throw trước nhân nên không trả tiềnâm.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: IllegalArgumentException.

**Đáp số.** IllegalArgumentException.
:::

:::
:::example Ví dụ 3 — Tách chiết khấu {level=2 dang=D3}
Chính sách giảm 10% khi subtotal>=10000.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long payable(long s) {
    if (s < 0) throw new IllegalArgumentException();
    return s >= 10000 ? s - s / 10 : s;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
long subtotal = 12000;

System.out.print(payable(subtotal));
```

:::solution 
**Nhận dạng.** Hàm nghiệp vụ riêng nhận tổng hợp lệ.

**Giải.**

1. 12000>=10000 nên discount 1200.
2. payable=12000−1200=10800.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 10800.

**Đáp số.** 10800.
:::

:::
:::example Ví dụ 4 — Javadoc đầy đủ {level=2 dang=D4}
Đọc hợp đồng và chạy method area.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
/** Returns the rectangle area. Preconditions: sides are nonnegative.
 * @param width nonnegative width
 * @param height nonnegative height
 * @return product of the two sides
 * @throws IllegalArgumentException if a side is negative
 */
public static long area(int width, int height) {
    if (width < 0 || height < 0) throw new IllegalArgumentException();
    return (long) width * height;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(area(4, 7));
```

:::solution 
**Nhận dạng.** Tài liệu mô tả đầu vào và kết quả.

**Giải.**

1. Hai cạnh 4,7 không âm.
2. Kết quả long 4*7=28.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 28.

**Đáp số.** 28.
:::

:::
:::example Ví dụ 5 — Hợp đồng count>0 {level=2 dang=D5}
Trung bình sum 9, count 2 có kết quả gì?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static double average(long sum, int count) {
    if (count <= 0) throw new IllegalArgumentException();
    return (double) sum / count;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(average(9, 2));
```

:::solution 
**Nhận dạng.** Caller thỏa precondition count dương.

**Giải.**

1. count 2>0 nên guard cho phép.
2. Ép sum sang double trước chia.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 4.5.

**Đáp số.** 4.5.
:::

:::
:::example Ví dụ 6 — Ghép hai phương thức {level=2 dang=D6}
Tính tiền 3×4000 rồi giảm 10%.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long subtotal(int q, int p) {
    if (q < 0 || p < 0) throw new IllegalArgumentException();
    return (long) q * p;
}

static long payable(long s) {
    if (s < 0) throw new IllegalArgumentException();
    return s >= 10000 ? s - s / 10 : s;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(payable(subtotal(3, 4000)));
```

:::solution 
**Nhận dạng.** Hậu điều kiện subtotal trở thành đầu vào payable.

**Giải.**

1. subtotal trả 12000 không âm, thỏa payable.
2. payable giảm 1200 còn 10800.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 10800.

**Đáp số.** 10800.
:::

:::
:::example Ví dụ 7 — Refactor và test giữ nguyên {level=3 dang=D7}
So công thức cũ với method mới cho các input.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int squarePlusTwice(int n) {
    return n * (n + 2);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int n : new int[] { 0, 1, 5 }) {
    int old = n * n + 2 * n;
    int ref = squarePlusTwice(n);
    System.out.println(old == ref);
}
```

:::solution 
**Nhận dạng.** Test cùng hợp đồng trước/sau tách method.

**Giải.**

1. Tính expected bằng biểu thức cũ cho 0,1,5.
2. Method mới phải khớp cả ba.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: Ba true; bằng chứng trên các test đã chọn.

**Đáp số.** Ba true; bằng chứng trên các test đã chọn.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Đặt @pre như tag chuẩn. **Đúng:** Viết tiền điều kiện bằng mô tả; standard doclet không định nghĩa@pre.
- **Sai:** Có comment là dữ liệu tự được kiểm. **Đúng:** Guard rõ hoặc yêu cầu caller chịu tiền điều kiện.
- **Sai:** Hàm calculate đọc Scanner và in menu. **Đúng:** Tách I/O để trách nhiệm và test rõ.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Precondition / postcondition | Caller cung cấp / callee bảo đảm có điều kiện. |
| Unit / integration | Một thành phần / cách ghép các thành phần. |
| Doc comment / block comment | /** dùng cho tài liệu / /* chỉ comment thông thường. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-6-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Hợp đồng | Cần ghi |
|---|---|
| Purpose | Một trách nhiệm cụ thể |
| @param | Miền và ý nghĩa tham số |
| @return | Ý nghĩa, đơn vị, empty policy |
| @throws | Khi nào phát sinh ngoại lệ |
| Precondition | Văn bản mô tả; kiểm runtime nếu cần |
| Sinh tài liệu | javadoc -d api Demo.java |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| functional decomposition | phân rã chức năng |
| cohesion | tính gắn kết trách nhiệm |
| precondition | tiền điều kiện |
| postcondition | hậu điều kiện |
| pure function | hàm thuần |
| method contract | hợp đồng phương thức |

## Tự kiểm tra

:::quiz Câu 1
subtotal(0,500) phải là bao nhiêu theo hợp đồng?

:::answer 0
Số lượng 0 hợp lệ và tổng 0.
:::

:::
:::quiz Câu 2
average(7,2) nếu ép trước chia?

:::answer 3.5
Dùng double trước phép chia.
:::

:::
:::quiz Câu 3
count 0 với average có guard?

:::answer IllegalArgumentException
Không có trung bình theo hợp đồng count>0.
:::

:::
:::quiz Câu 4
area(0,8) có hợp lệ với cạnh không âm?

:::answer Có,0
Không âm cho phép 0; điều kiện>0 sẽ là hợp đồng khác.
:::

:::
:::quiz Câu 5
Doc comment có tự chạy kiểm count không?

:::answer Không
Comment không là mã thực thi; ví dụ không guard cho 1/0.0 thành Infinity.
:::

:::
:::quiz Câu 6
Cùng input 3 mà hàm thuần square trả gì mỗi lần?

:::answer 9,9
Không trạng thái ẩn nên cùng kết quả cho cùng input.
:::

:::

## Nguồn đối chiếu

- [Javadoc 21 specification](https://docs.oracle.com/en/java/javase/21/docs/specs/javadoc/doc-comment-spec.html) — Đã mở: vị trí doc comments, nội dung mô tả và tags.
- [Javanotes 9 §4.2](https://math.hws.edu/javanotes/c4/s2.html) — Đã mở: static methods và định nghĩa chương trình.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: tham số, đối số và truyền theo giá trị.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test và bằng chứng sửa lỗi.
