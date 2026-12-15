---
id: v1-3-4
section: "3.4"
vol: 1
chapter: 3
title: Conversions and Typing
titleVi: Chuyển kiểu và kiểm tra kiểu
sessions: [15]
clo: [CLO2, CLO3, CLO6]
exams: [PT1, PE]
tag: core
prereq: [v1-3-3]
next: [v1-3-5]
---

# 3.4 Chuyển kiểu và kiểm tra kiểu (Conversions and Typing)

## Thử ngay · Vì sao điểm trung bình bị mất nửa điểm?

Bạn được 7 và 8. Đã chọn `double` để lưu số có phần lẻ, vậy dòng này sẽ in 7.5 hay 7.0?

```java
public class Main {

    public static void main(String[] args) {
        int total = 7 + 8;
        double average = total / 2;
        System.out.println(average);
    }
}
```

```text
7.0
```

1. `total` đang là số nguyên 15. Số 2 bên phải cũng là số nguyên.
2. Java tính `15 / 2` trước. Phép chia nguyên bỏ phần lẻ, chỉ còn 7.
3. Bây giờ mới tới lúc lưu vào `double`. Giá trị máy có trong tay chỉ còn 7 nên nó lưu 7,0.

**Thử sửa.** Đổi `total / 2` thành `total / 2.0`. Bạn đoán màn hình sẽ in gì?

```text
7.5
```

Dấu chấm trong `2.0` làm phép chia ngay từ đầu đã giữ được phần lẻ. Bạn có thể kiểm ngược bằng cách nhân trung bình với số điểm để lấy lại tổng.

:::summary Tóm tắt 1 phút
Trước khi hỏi kết quả được lưu ở đâu, hãy xem hai số tham gia phép tính thuộc kiểu gì. Đổi kiểu quá muộn có thể làm mất phần lẻ. Còn nếu thứ bạn nhận được là chữ, hãy đọc nó thành số trước khi tính.
:::
:::goals Học xong làm được
- Chọn chỗ cần đổi kiểu trước phép chia hoặc nhân.
- Đổi chữ số thành số để tính rồi chuyển kết quả thành chữ.
- Giải thích vì sao khai báo bằng `var` vẫn có thể bị báo sai kiểu.
:::
:::recall Dùng lại kiến thức
Kiểu nguyên thủy [[v1-3-1]], toán tử [[v1-3-2]], chuỗi [[v1-3-3]].
:::
:::intuition Bức tranh lớn
Hãy coi chuyển kiểu như đổi cách ghi một lượng. Đổi sang một “hộp” có miền lớn hơn không đồng nghĩa nó ghi chính xác từng giá trị cũ: double có miền rất rộng nhưng số bit độ chính xác hữu hạn. Thứ tự cũng quan trọng: làm tròn hoặc mất bit trước rồi đổi hộp không lấy lại được thông tin.
:::
:::figure v1-3-4-h1
Miền biểu diễn rộng hơn không có nghĩa mọi số nguyên cũ đều biểu diễn chính xác.
:::

## 1. Khi nào Java tự đổi kiểu?

:::definition Khi nào Java tự đổi kiểu?
Bạn có thể đưa `int` sang `long` hoặc `double` mà không cần viết thêm lệnh ép kiểu. Đây là chuyển kiểu nới rộng (widening conversion). Một kiểu chứa được số lớn hơn vẫn có thể mất chi tiết, như khi đưa một số `long` rất lớn sang `double`.

Khi tính, Java chọn kiểu dùng chung cho phép toán (numeric promotion). `byte` và `short` thường được đưa lên `int`. Khi một bên là `double`, phép chia số dùng `double`. Đó là lý do chỉ cần đổi số 2 ở đầu bài.
:::
:::figure v1-3-4-h2
Phần lẻ bị mất ở phép chia int. Cast sau đó chỉ đổi số 3 thành 3.0; không khôi phục 3.5.
:::

## 2. Chủ động bỏ phần lẻ bằng cách nào?

:::definition Chủ động bỏ phần lẻ bằng cách nào?
Viết tên kiểu trong ngoặc trước giá trị muốn đổi, chẳng hạn `(int) -6.9`. Phép ép kiểu (cast) này bỏ phần lẻ về phía 0, nên được −6. Nếu muốn làm tròn, hãy xem `Math.round`.

Khi đưa `double` sang `int`, số vượt hai đầu khoảng bị chặn ở đầu tương ứng, `NaN` thành 0. Ép `int` sang `byte` chỉ giữ 8 bit thấp nên có thể đổi dấu. Không ép trực tiếp `boolean` thành số.
:::

## 3. Chữ số và mã của nó

:::definition Chữ số và mã của nó
Ép một `char` sang `int` cho mã của ô chữ. Theo chiều ngược lại, `(char) n` giữ 16 bit thấp của số nguyên để tạo một đơn vị mã UTF-16.

Với chữ số từ `'0'` đến `'9'`, dùng `c - '0'` để lấy giá trị số vì các mã này đứng liền nhau. Ký hiệu số Unicode khác có thể cần dùng các hàm của `Character`.
:::

## 4. Đọc một chuỗi thành số

:::definition Đọc một chuỗi thành số
`"42"` là hai ký tự. Dùng `Integer.parseInt("42")` để phân tích chữ thành số nguyên (parse). Chuỗi sai dạng hoặc số vượt giới hạn `int` gây `NumberFormatException`. Viết `(int) "42"` sẽ không biên dịch.

`Double.parseDouble` đọc số có phần lẻ và cũng nhận `NaN` hoặc `Infinity`. Kiểm tra số hữu hạn nếu đề yêu cầu. Khi cần chuyển ngược, `String.valueOf` tạo chữ từ giá trị, còn `printf` cho bạn chọn cách in.
:::

## 5. Dùng var có được đổi kiểu tùy ý không?

:::definition Dùng var có được đổi kiểu tùy ý không?
`var n = 3;` để Java tự suy ra `n` có kiểu `int` khi dịch. Sau đó gán chữ vào `n` vẫn bị từ chối. Đây là kiểm tra kiểu tĩnh (static typing).

Python kiểm tra kiểu khi chạy (dynamic typing). Cùng một tên có thể trỏ sang giá trị loại khác. Giá trị vẫn có kiểu, và cộng số với chữ có thể gây `TypeError`. Cả hai ngôn ngữ đều cần thử xem chương trình có làm đúng yêu cầu không.
:::

## Quy tắc và vì sao đúng

:::theorem Muốn giữ phần lẻ, hãy đổi kiểu trước khi chia
**Điều kiện.** Phép tính bên trong có kiểu do các giá trị tham gia quyết định. Việc chuyển kết quả xảy ra sau phép tính đó.

**Kết luận.** Phần lẻ bị bỏ hoặc phần vượt quá giới hạn số nguyên không thể lấy lại bằng cách đổi kiểu kết quả. Chọn kiểu đủ rộng trước phép tính.

**Nếu bỏ điều kiện.** `(double) (7 / 2)` cho 3,0 còn `(double) 7 / 2` cho 3,5. Tương tự, đưa `50000 * 50000` vào `long` vẫn quá muộn.
:::
:::proof Giải thích quy tắc
Máy chỉ nhận được kết quả của bước trước. Đổi kiểu giá trị này không yêu cầu máy quay lại thực hiện phép chia.
:::
:::figure v1-3-4-h3
Đổi văn bản số thành giá trị cần parse; không thể thay bằng cast tham chiếu.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi kiểu bên cạnh từng số.
2. Khoanh phép tính sẽ chạy trước.
3. Nếu cần phần lẻ hoặc số lớn, đổi một bên trước khi tính.
4. Thử nhân ngược hoặc so với kết quả tính tay.
:::
:::figure v1-3-4-h4
Trục kiểu tĩnh/động nói về kiểm kiểu; nó không gắn nhãn chương trình đúng hoặc sai đặc tả.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Nới int sang double {level=2 dang=D1}
Gán int n=9 vào double x.

```java
int n = 9;

double x = n;

System.out.print(x);
```

:::solution
**Nhận dạng.** Đưa một số nguyên nhỏ sang kiểu có phần lẻ.

**Giải.**

1. `n` là 9. Java tự chuyển số này sang `double` khi gán.
2. Biến mới giữ đúng giá trị đó, khi in ra có phần thập phân bằng 0.

**Kiểm tra.** Số 9 nằm trong khoảng mà `double` giữ chính xác.

**Đáp số.** `9.0`.
:::

:::
:::example Ví dụ 2 — Thu hẹp double âm {level=2 dang=D2}
Ép -6.9 sang int.

```java
System.out.print((int) -6.9);
```

:::solution
**Nhận dạng.** Hãy nhìn hướng bỏ phần lẻ của số âm.

**Giải.**

1. Số đang nằm giữa −7 và −6.
2. Bỏ phần thập phân về phía 0, ta tới −6.

**Kiểm tra.** Nếu chọn −7 là bạn đã làm tròn xuống thay vì ép kiểu.

**Đáp số.** `-6`.
:::

:::
:::example Ví dụ 3 — Thu hẹp sang byte {level=2 dang=D3}
(byte)130 cho giá trị gì?

```java
System.out.print((byte) 130);
```

:::solution
**Nhận dạng.** 130 lớn hơn giới hạn trên của `byte` là 127.

**Giải.**

1. Ép sang `byte` chỉ giữ 8 bit thấp. Tám bit của 130 là `10000010`.
2. Bit đầu bằng 1, do đó giá trị có dấu tương ứng là 130 trừ 256.

**Kiểm tra.** Lấy −126 cộng 256 được 130, hai số có cùng 8 bit thấp.

**Đáp số.** `-126`.
:::

:::
:::example Ví dụ 4 — Đặt cast trước hoặc sau phép chia {level=2 dang=D4}
So (double)(9/4) với (double)9/4.

```java
System.out.println((double) (9 / 4));

System.out.print((double) 9 / 4);
```

:::solution
**Nhận dạng.** So lúc đổi kiểu với lúc chia.

**Giải.**

1. Dòng đầu tính 9 chia nguyên cho 4 được 2 rồi mới đổi thành `double`.
2. Dòng sau đổi số 9 trước, vì vậy chia được cả phần lẻ.

**Kiểm tra.** Chỉ kết quả thứ hai nhân 4 mới bằng 9.

**Đáp số.** `2.0` và `2.25`.
:::

:::
:::example Ví dụ 5 — char và trị số chữ số ASCII {level=2 dang=D5}
Lấy mã của B và trị số của ký tự 8.

```java
System.out.println((int) 'B');

System.out.print('8' - '0');
```

:::solution
**Nhận dạng.** Hai dòng đều tạo số nhưng câu hỏi khác nhau.

**Giải.**

1. Dòng đầu hỏi mã UTF-16 của chữ B, kết quả 66.
2. Dòng sau hỏi chữ số 8 đứng cách chữ số 0 mấy vị trí, kết quả 8.

**Kiểm tra.** Đừng dùng mã của chữ 8 làm giá trị số 8.

**Đáp số.** `66` và `8`.
:::

:::
:::example Ví dụ 6 — Parse rồi đổi ngược về chuỗi {level=2 dang=D6}
Đọc chuỗi "42", cộng 3, rồi tạo lại String.

```java
int x = Integer.parseInt("42");

String s = String.valueOf(x + 3);

System.out.print(s);
```

:::solution
**Nhận dạng.** Đổi chữ thành số trước khi cộng.

**Giải.**

1. `parseInt` đọc hai chữ số thành số 42.
2. Cộng thêm 3 rồi dùng `String.valueOf` để tạo chuỗi mang kết quả.

**Kiểm tra.** Nếu cộng thẳng vào chuỗi ban đầu thì Java sẽ nối chữ.

**Đáp số.** `45`.
:::

:::
:::example Ví dụ 7 — Parse văn bản không hợp lệ {level=2 dang=D7}
Integer.parseInt("4.2") xảy ra điều gì?

```java
System.out.print(Integer.parseInt("4.2"));
```

:::solution
**Nhận dạng.** Hàm đọc số nguyên gặp dấu chấm.

**Giải.**

1. Chuỗi có phần thập phân nên sai định dạng mà `parseInt` chấp nhận.
2. Lỗi xảy ra khi đọc, trước khi có giá trị để in.

**Kiểm tra.** Nếu đề cho phép số có phần lẻ, hãy dùng bộ đọc số thực.

**Đáp số.** `NumberFormatException`.
:::

:::
:::example Ví dụ 8 — Mất chính xác khi nới rộng {level=3 dang=D8}
Chuyển 9007199254740993L sang double rồi về long.

```java
long n = 9007199254740993L;

double d = n;

System.out.print((long) d);
```

:::solution
**Nhận dạng.** Số lớn đến mức hai số nguyên kề nhau không còn được lưu phân biệt.

**Giải.**

1. Số ban đầu lớn hơn 2 mũ 53 đúng một đơn vị. Ở khoảng này, hai giá trị `double` kề nhau cách nhau 2.
2. Số nằm giữa được làm tròn về 9 007 199 254 740 992. Đổi về `long` không khôi phục phần mất.

**Kiểm tra.** So chữ số cuối của số ban đầu với số in ra.

**Đáp số.** `9007199254740992`, khác số nguyên ban đầu.
:::

:::
:::example Ví dụ 9 — var vẫn có kiểu tĩnh {level=2 dang=D9}
Sau var n=3, có thể gán n="x" không?

```java
var n = 3;

n = "x";
```

:::solution
**Nhận dạng.** `var` suy kiểu một lần ở chỗ khai báo.

**Giải.**

1. Số 3 khiến Java chọn kiểu `int` cho `n`.
2. `"x"` thuộc kiểu `String` nên không gán vào ô đó được.

**Kiểm tra.** Thay `var` bằng `int` sẽ thấy ngay cùng lỗi.

**Đáp số.** Lỗi biên dịch: không thể gán String vào int.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Cast sang int là làm tròn gần nhất. **Đúng:** Trong miền xét, nó cắt phần lẻ về 0.
- **Sai:** Đổi sang kiểu có khoảng giá trị rộng hơn luôn giữ nguyên từng chữ số. **Đúng:** Khi đổi một số nguyên rất lớn sang `double`, kết quả có thể bị làm tròn.
- **Sai:** Java var là kiểu động. **Đúng:** var suy kiểu tĩnh từ giá trị khởi tạo.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Cast / parse | Đổi kiểu một giá trị / phân tích văn bản. |
| Truncate / round | Cắt phần lẻ / làm tròn theo quy tắc đã chọn. |
| Static / dynamic typing | Nhiều ràng buộc kiểm trước chạy / nhiều phép tương thích kiểm khi thực hiện. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-3-5]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Quy tắc |
|---|---|
| (int)x | Cắt về 0 khi x trong miền; trường hợp ngoài miền/NaN theo JLS |
| (byte)n | Giữ 8 bit thấp |
| Numeric promotion | Xác định kiểu trước phép toán |
| parseInt | String → int hoặc NumberFormatException |
| String.valueOf | Giá trị → văn bản |
| var | Suy luận kiểu tĩnh từ initializer |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| widening conversion | chuyển kiểu nới rộng |
| narrowing conversion | chuyển kiểu thu hẹp |
| cast | ép kiểu |
| parsing | phân tích văn bản |
| static typing | kiểu tĩnh |
| dynamic typing | kiểu động |
| numeric promotion | thăng hạng số học |

## Tự kiểm tra

:::quiz Câu 1
`(int) 5.9` được mấy?

:::answer 5
Bỏ phần lẻ nên còn 5, không làm tròn thành 6.
:::

:::
:::quiz Câu 2
`(double) (5 / 2)` cho gì?

:::answer 2.0
Phần trong ngoặc đã chia nguyên được 2 trước khi đổi.
:::

:::
:::quiz Câu 3
`(byte) 255` cho gì?

:::answer -1
Tám bit thấp đều là 1, biểu diễn −1 trong `byte`.
:::

:::
:::quiz Câu 4
`Integer.parseInt("abc")` có trả 0 không?

:::answer Không
Nó gây `NumberFormatException` vì không đọc được số nguyên.
:::

:::
:::quiz Câu 5
Khai báo `var` có cho biến nhận mọi kiểu về sau không?

:::answer Không
Kiểu đã được xác định lúc dịch.
:::

:::
:::quiz Câu 6
Kiểm tra kiểu khi dịch có loại được mọi lỗi tính sai không?

:::answer Không
Bạn vẫn có thể dùng phép cộng thay vì phép nhân mà cả hai bên đều đúng kiểu.
:::

:::

## Nguồn đối chiếu

- [JLS21 Ch 5](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [JLS21 Ch 4](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Integer.parseInt](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Python execution model](https://docs.python.org/3/reference/executionmodel.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
