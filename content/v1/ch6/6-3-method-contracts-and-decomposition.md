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

## Thử ngay · Viết một chỗ tính tiền có kiểm đầu vào

Mỗi món giá 12 nghìn. Bạn muốn phương thức chỉ làm việc tính tiền và từ chối số lượng âm. Với 3 món, chương trình trả bao nhiêu?

```java
public class Main {

    public static void main(String[] args) {
        int quantity = 3;
        int total = totalPrice(quantity);
        System.out.println("Thanh tien: " + total);
    }

    static int totalPrice(int quantity) {
        if (quantity < 0) {
            throw new IllegalArgumentException("So luong phai khong am");
        }
        return quantity * 12000;
    }
}
```

```text
Thanh tien: 36000
```

1. Main gửi quantity=3 vào totalPrice.
2. Phương thức hỏi quantity<0; 3 không âm nên đi tiếp.
3. Nó nhân 3*12000=36000 và return kết quả. Main mới là nơi in số tiền.
4. Từ mã có thể đọc ra lời hứa: nhận số lượng không âm, trả tổng bằng số lượng nhân 12000; số âm thì báo lỗi rõ ràng.

**Thử sửa.** Đổi `int quantity = 3;` thành `int quantity = 0;`. Không mua món nào có phải là đầu vào sai theo mã này không?

```text
Thanh tien: 0
```

0 không nhỏ hơn 0 nên vẫn hợp lệ. Phép nhân cho 0 và phương thức trả 0. Nếu bạn muốn chỉ nhận số dương, cần thay cả yêu cầu lẫn phép kiểm; không nên âm thầm coi 0 là lỗi khi hợp đồng đang cho phép nó.

:::summary Tóm tắt 1 phút
Một phương thức dễ dùng cần nói rõ nhận dữ liệu gì, trả gì và khi nào báo lỗi. Đó là một hợp đồng nhỏ giữa chỗ gọi và chỗ xử lý. Bài này giúp bạn tách nhập/xuất khỏi tính toán, ghi lời hứa cạnh mã bằng Javadoc và chọn test để kiểm lời hứa ấy.
:::

:::goals Học xong làm được
- Tách một chương trình dài thành các phần việc rõ ràng.
- Nêu đầu vào hợp lệ và kết quả mong đợi của từng phương thức.
- Viết Javadoc có ý nghĩa và test từng phần lẫn cách ghép chúng.
:::

:::recall Dùng lại kiến thức
Xem IPO ở [[v1-2-1]], phương thức ở [[v1-6-1]] và cách dữ liệu đi qua lời gọi ở [[v1-6-2]].
:::

:::intuition Bức tranh lớn
Một máy tính hóa đơn không nên bất chợt hỏi tên khách khi bạn chỉ đang muốn tính 3*12000. Nếu phần tính chỉ nhận số lượng/giá và trả tổng, bạn có thể gọi thử bằng vài số ngay lập tức. Nhập liệu và in menu nên là phần việc khác.
:::

:::figure v1-6-3-h1
Phần tính chỉ cần quantity, unitPrice; việc đọc hoặc in nằm ở hai phía ngoài.
:::

## 1. Trách nhiệm và phân rã chức năng

:::definition Trách nhiệm và phân rã chức năng
Trước hết hãy đặt câu hỏi “phương thức này làm đúng một việc gì?”. Phần nhập, phần kiểm, phần tính và phần in có thể tách khi mỗi phần có đầu vào/ra rõ. Các dòng cùng phục vụ một mục đích gọi là có tính gắn kết (cohesion). Không cần tách mỗi dòng thành một phương thức chỉ để tăng số phương thức. Ưu tiên tham số rõ ràng hơn việc lén đọc nhiều biến chung.
:::

:::figure v1-6-3-h2
Bên trái là điều caller phải đưa đúng; bên phải là điều phương thức hứa trả.
:::

## 2. Hợp đồng trước và sau

:::definition Hợp đồng trước và sau
Với average(sum, count), bạn có thể yêu cầu count>0. Điều cần có trước khi gọi là tiền điều kiện (precondition). Khi nhận dữ liệu đúng và chạy xong bình thường, nó hứa trả sum/count dạng số thực; đó là hậu điều kiện (postcondition). Cũng nói rõ null, dữ liệu rỗng, làm tròn, ngoại lệ và việc sửa dữ liệu nếu có. Comment không tự kiểm đầu vào; cần guard nếu muốn kiểm lúc chạy.
:::

## 3. Phương thức thuần và kiểm thử

:::definition Phương thức thuần và kiểm thử
square(3) luôn trả 9 và không sửa gì bên ngoài là ví dụ hàm thuần (pure function). Cùng dữ liệu sẽ có cùng kết quả nên test dễ. Phương thức có nhập/xuất vẫn hữu ích, nhưng cần nói rõ việc đó và có nguồn nhập/output kiểm soát được khi test. Đừng giấu Scanner trong một phương thức chỉ mang tên calculate.
:::

## 4. Javadoc đúng vị trí và tags

:::definition Javadoc đúng vị trí và tags
Javadoc là comment bắt đầu bằng /**, đặt ngay trước khai báo cần ghi tài liệu. Câu đầu nói mục đích, @param giải thích từng tham số, @return giải thích kết quả của phương thức không void và @throws nêu khi nào có ngoại lệ. Standard doclet không có tag chuẩn @pre: viết tiền điều kiện bằng câu thường. Có thể chạy `javadoc -d api Demo.java` để sinh HTML khi lớp và phương thức public phù hợp.
:::

## 5. Ghép theo hợp đồng

:::definition Ghép theo hợp đồng
Nếu A gọi B, A cần gửi dữ liệu thỏa điều kiện B nhận. B trả đúng lời hứa thì A mới dùng kết quả ấy cho bước tiếp theo. Bạn nên test riêng từng phần và test thêm đường ghép. Tách hoặc đổi tên mà vẫn giữ hành vi gọi là refactor; chạy lại cùng test để kiểm. Nếu thay yêu cầu, hãy nói rõ đó là thay hợp đồng chứ không chỉ dọn mã.
:::

## Điều cần nhớ khi viết mã

:::theorem Ghép các phần bằng lời hứa rõ ràng
**Cần thỏa những gì?** Trước khi gọi B, A bảo đảm dữ liệu hợp lệ cho B. B thực hiện đúng kết quả và các thay đổi trạng thái đã hứa; A dùng kết quả trong giới hạn lời hứa đó.

**Khi đó điều gì xảy ra?** Bạn có thể hiểu phần A dựa trên hợp đồng của B, không phải chép lại mọi dòng của B vào đầu. Tuy nhiên vẫn cần test để tìm lỗi cài đặt hoặc giả thiết bị hiểu sai.

**Nếu viết khác đi.** Nếu A gửi count=0 trong khi average chỉ nhận count>0, A không thể đòi kết quả trung bình hợp lệ. Viết precondition trong comment không tự làm count khác 0.
:::

:::proof Giải thích quy tắc
Lời hứa có dạng “nếu bạn đưa dữ liệu như thế này, tôi trả kết quả như thế kia”. Phải kiểm vế “nếu” trước. Một kết quả của phần trước chỉ dùng an toàn khi nó thực sự thỏa đầu vào của phần sau.
:::

:::figure v1-6-3-h3
Comment nằm ngay trước khai báo mới được Javadoc nhận đúng chỗ.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Viết IPO, rồi liệt kê từng phần việc nhỏ và dữ liệu cần dùng.
2. Với mỗi phần, ghi dữ liệu hợp lệ, kết quả, ngoại lệ và việc sửa gì bên ngoài.
3. Đặt Javadoc ngay trước phương thức public.
4. Tự tính expected cho ca thường, ca biên và ca sai rồi test riêng từng phần.
5. Ghép lại, kiểm xem dữ liệu giữa các phần có khớp hợp đồng và chạy test toàn đường.
:::

:::figure v1-6-3-h4
Test từng hàm và test khi ghép bổ sung nhau; một loại không thay hoàn toàn loại kia.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Hàm tính không nhập/xuất {level=1 dang=D1}
Tính tiền 3 món, mỗi món 1200 bằng một phương thức chỉ lo tính.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long subtotal(int quantity, int unitPrice) {
    if (quantity < 0 || unitPrice < 0) throw new IllegalArgumentException(
        "negative"
    );
    return (long) quantity * unitPrice;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(subtotal(3, 1200));
```
:::solution
**Đọc từng bước.**

1. quantity=3 và unitPrice=1200 đều không âm nên qua kiểm.
2. Ép số lượng sang long trước khi nhân cho tổng 3600; caller nhận rồi in.

**Đáp số.** 3600.
:::

:::

:::example Ví dụ 2 — Tiền điều kiện được kiểm {level=2 dang=D2}
Gửi số lượng −1 để thử đường bị từ chối.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long subtotal(int q, int price) {
    if (q < 0 || price < 0) throw new IllegalArgumentException();
    return (long) q * price;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(subtotal(-1, 1200));
```
:::solution
**Đọc từng bước.**

1. −1<0 đúng nên phương thức ném IllegalArgumentException ngay.
2. Phép nhân không chạy. Test đạt nếu yêu cầu vốn nói số lượng âm phải bị báo lỗi.

**Đáp số.** IllegalArgumentException.
:::

:::

:::example Ví dụ 3 — Tách chiết khấu {level=2 dang=D3}
Tổng 12000 được giảm 10% vì đã tới mốc 10000.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static long payable(long s) {
    if (s < 0) throw new IllegalArgumentException();
    return s >= 10000 ? s - s / 10 : s;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
long subtotal = 12000;

System.out.print(payable(subtotal));
```
:::solution
**Đọc từng bước.**

1. 12000>=10000 đúng, phần giảm tính bằng 12000/10=1200.
2. Trả 12000−1200=10800. Cách xử lý tổng không âm đã được ghi trong hợp đồng.

**Đáp số.** 10800.
:::

:::

:::example Ví dụ 4 — Javadoc đầy đủ {level=2 dang=D4}
Đọc Javadoc rồi tính diện tích với hai cạnh 4 và 7.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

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

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(area(4, 7));
```
:::solution
**Đọc từng bước.**

1. Hai cạnh đều không âm nên là dữ liệu hợp lệ như comment mô tả.
2. Phương thức nhân 4*7 và trả 28; @return giải thích con số này là diện tích, không phải chu vi.

**Đáp số.** 28.
:::

:::

:::example Ví dụ 5 — Hợp đồng count>0 {level=2 dang=D5}
Trung bình của tổng 9 từ hai mục.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static double average(long sum, int count) {
    if (count <= 0) throw new IllegalArgumentException();
    return (double) sum / count;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(average(9, 2));
```
:::solution
**Đọc từng bước.**

1. count=2>0 nên được gọi average.
2. sum được đổi sang double trước phép chia, nên 9/2 cho 4.5 chứ không bị cắt thành 4.

**Đáp số.** 4.5.
:::

:::

:::example Ví dụ 6 — Ghép hai phương thức {level=2 dang=D6}
Ghép tính tiền 3 món giá 4000 với phần giảm giá.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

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

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(payable(subtotal(3, 4000)));
```
:::solution
**Đọc từng bước.**

1. subtotal trả 12000, là số không âm nên hợp lệ để gửi tiếp vào payable.
2. payable áp dụng giảm 10%, trả 10800. Ta kiểm cả kết quả từng phần và đường ghép.

**Đáp số.** 10800.
:::

:::

:::example Ví dụ 7 — Refactor và test giữ nguyên {level=3 dang=D7}
Tách biểu thức thành phương thức mới nhưng muốn giữ kết quả cũ.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int squarePlusTwice(int n) {
    return n * (n + 2);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
for (int n : new int[] { 0, 1, 5 }) {
    int old = n * n + 2 * n;
    int ref = squarePlusTwice(n);
    System.out.println(old == ref);
}
```
:::solution
**Đọc từng bước.**

1. Với 0,1,5, tính bản cũ n*n+2*n rồi tính bản mới n*(n+2).
2. Ba lần so đều true. Đây là bằng chứng trên các ca đã thử, không phải tự chứng minh mọi phép biến đổi máy đều an toàn khi số lớn có thể tràn.

**Đáp số.** Ba true; bằng chứng trên các test đã chọn.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Tự thêm @pre rồi coi là tag Javadoc chuẩn. **Nên viết:** Viết điều kiện bằng câu mô tả và dùng tag chuẩn cho param/return/throws.
- **Dễ viết nhầm:** Có comment là đủ ngăn dữ liệu sai. **Nên viết:** Viết phép kiểm khi cần báo lỗi ở runtime hoặc buộc caller giữ tiền điều kiện.
- **Dễ viết nhầm:** calculate vừa đọc Scanner, vừa tính, vừa in menu. **Nên viết:** Tách khi cần để biết mỗi phần nhận gì và kiểm thử riêng được.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Precondition / postcondition | Caller cung cấp / callee bảo đảm có điều kiện. |
| Unit / integration | Một thành phần / cách ghép các thành phần. |
| Doc comment / block comment | /** dùng cho tài liệu / /* chỉ comment thông thường. |

:::note Nhìn trước
Một phương thức có thể dùng chính nó để giải phần việc nhỏ hơn. [[v1-6-4]] sẽ bắt đầu từ cộng các số nhỏ, rồi mới gọi tên đệ quy.
:::

## Bảng nhớ nhanh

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
Hợp đồng cho số lượng 0 trở lên: subtotal(0,500) trả gì?
:::answer 0
0. Số lượng 0 hợp lệ; không có món thì tổng tiền 0.
:::

:::

:::quiz Câu 2
average(7,2) với ép sang double trước chia trả gì?
:::answer 3.5
3.5. Phải đổi kiểu trước phép chia để giữ phần lẻ.
:::

:::

:::quiz Câu 3
average kiểm count<=0 rồi throw: gọi với count 0 sẽ ra sao?
:::answer IllegalArgumentException
IllegalArgumentException. Đây là cách thực hiện hợp đồng đã nêu, không phải tự bịa một trung bình cho dữ liệu rỗng.
:::

:::

:::quiz Câu 4
Cạnh không âm có cho phép area(0,8) không?
:::answer Có,0
Có và diện tích 0. Nếu muốn chỉ nhận cạnh dương, bạn đang đặt một hợp đồng khác.
:::

:::

:::quiz Câu 5
Doc comment có tự làm chương trình kiểm count không?
:::answer Không
Không. Comment chỉ mô tả; muốn kiểm phải có mã. Phép chia số thực 1.0/0 vẫn cho Infinity nếu không chặn.
:::

:::

:::quiz Câu 6
square thuần gọi hai lần cùng 3 có trả 9 cả hai lần không?
:::answer 9,9
Có. Không có trạng thái ẩn làm đổi kết quả; cùng input nhận cùng output.
:::

:::

## Nguồn đối chiếu

- [Javadoc 21 specification](https://docs.oracle.com/en/java/javase/21/docs/specs/javadoc/doc-comment-spec.html) — Đã mở: vị trí doc comments, nội dung mô tả và tags.
- [Javanotes 9 §4.2](https://math.hws.edu/javanotes/c4/s2.html) — Đã mở: static methods và định nghĩa chương trình.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: tham số, đối số và truyền theo giá trị.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test và bằng chứng sửa lỗi.
