---
id: v1-11-1
section: "11.1"
vol: 1
chapter: 11
title: API Documentation and Javadoc
titleVi: Đọc API và sinh Javadoc
sessions: [49]
clo: [CLO1, CLO2]
exams: [PT3]
tag: core
prereq: [v1-6-3, v1-8-4]
next: [v1-11-2]
---

# 11.1 Đọc API và sinh Javadoc (API Documentation and Javadoc)

:::summary Tóm tắt 1 phút
API là hợp đồng để dùng lớp mà không cần đọc toàn bộ cài đặt. Một trang API cho biết tên đầy đủ, cách tạo đối tượng, tham số, kết quả và điều kiện gây ngoại lệ. Javadoc biến doc comment trong mã thành HTML; tài liệu chỉ đáng tin khi đúng với hành vi đã kiểm thử.
:::
:::goals Học xong làm được
- Tìm đúng API Java 21 và đọc chữ ký constructor/phương thức.
- Phân biệt static, instance, overload, giá trị trả về và ngoại lệ.
- Viết @param, @return, @throws và chạy javadoc để sinh HTML.
- Đối chiếu tài liệu với ca kiểm thử thường, biên, không hợp lệ.
:::
:::recall Dùng lại kiến thức
Hợp đồng phương thức ở [[v1-6-3]]; ArrayList ở [[v1-8-4]]. Với String, chỉ số đọc luôn nhỏ hơn length ([[v1-3-3]]).
:::
:::intuition Bức tranh lớn
Dùng API giống đọc hướng dẫn một thiết bị: bạn cần biết nút nhận gì và làm gì, không cần tháo máy. Nếu nhầm remove(int) với remove(Object), cùng tên nhưng hành động khác: hãy đọc cả kiểu tham số và kiểu trả về.
:::
:::figure v1-11-1-h1
Đi từ tên lớp tới chi tiết phương thức; bảng tóm tắt chưa đủ để biết miền đầu vào.
:::

## 1. Cấu trúc một trang API

:::definition Cấu trúc một trang API
**API (application programming interface)** là phần giao diện công khai để mã khác sử dụng. Trên trang lớp, đọc module/package, tên lớp, mô tả, constructor summary, method summary rồi mục chi tiết. Đọc thành lời `java.util.ArrayList`: lớp ArrayList thuộc package java.util. `java.lang` được nhập ngầm; java.util thường cần import. Chọn đúng phiên bản 21, tránh lấy API mới hơn mà JDK21 chưa có.
:::
:::figure v1-11-1-h2
Đọc kiểu của biểu thức đối số; literal int chọn overload chỉ số.
:::

## 2. Đọc chữ ký và hợp đồng

:::definition Đọc chữ ký và hợp đồng
Chữ ký hiển thị cho biết modifier, kiểu trả về, tên và danh sách tham số. `public E get(int index)` nghĩa gọi trên đối tượng list, đưa chỉ số int, nhận phần tử E; tài liệu chi tiết còn nêu IndexOutOfBoundsException. Kiểu trả về không phải thành phần phân biệt overload của Java. Mô tả, Parameters, Returns, Throws và API Note bổ sung các điều chữ ký không thể diễn đạt.
:::

## 3. Static, instance và overload

:::definition Static, instance và overload
`Math.max(a,b)` là static: gọi qua tên lớp. `list.size()` là instance: cần một đối tượng. Overload cùng tên có danh sách tham số khác; compiler chọn theo kiểu đối số lúc biên dịch. Với ArrayList<Integer>, remove(1) xóa phần tử ở chỉ số 1; remove(Integer.valueOf(1)) xóa lần xuất hiện đầu của giá trị 1. Không chọn API chỉ bằng tên.
:::

## 4. Doc comment và các thẻ

:::definition Doc comment và các thẻ
Javadoc đọc comment `/** ... */` đặt ngay trước khai báo. Câu đầu tóm tắt mục đích; mô tả ghi miền đầu vào, tác dụng phụ và quy ước. `@param name` mô tả từng tham số, `@return` mô tả kết quả của phương thức không void, `@throws Type` nêu điều kiện ngoại lệ. Dùng `{@code ...}` để hiển thị mã và `{@link Type#method(...)}` để liên kết. Thẻ không tự kiểm dữ liệu; cài đặt vẫn phải thi hành hợp đồng.
:::

## 5. Sinh HTML và kiểm tài liệu

:::definition Sinh HTML và kiểm tài liệu
Lưu class public thành file cùng tên, ví dụ DocMath.java. Chạy `javadoc -encoding UTF-8 -docencoding UTF-8 -charset UTF-8 -d docs DocMath.java`, rồi mở docs/DocMath.html. Đọc cảnh báo DocLint, sửa thẻ thiếu hoặc HTML sai. Javadoc phân tích source; sinh HTML thành công không chứng minh thuật toán đúng. Kiểm mã bằng javac/java và đối chiếu ca thử với tài liệu.
:::

## Quy tắc và vì sao đúng

:::theorem Dùng API đúng trong miền hợp đồng
**Điều kiện.** Đã chọn đúng phiên bản API, đúng overload, tham số thỏa tiền điều kiện và đối tượng nhận khác null khi gọi instance.

**Kết luận.** Có thể dựa vào hành vi đã đặc tả để suy kết quả và ngoại lệ; không cần giả định chi tiết cài đặt nội bộ.

**Nếu bỏ điều kiện.** get(size()) vượt biên dù size là số hợp lệ; gọi remove(1) khi muốn xóa giá trị 1 có thể xóa phần tử khác.
:::
:::proof Giải thích quy tắc
Hợp đồng nối trách nhiệm của người gọi với bảo đảm của người cung cấp. Khi vi phạm điều kiện chỉ số, bảo đảm trả phần tử không còn áp dụng; mục Throws cho biết hành vi lỗi.
:::
:::figure v1-11-1-h3
Cần cả kiểm mã và kiểm HTML; javadoc không chạy các ví dụ để chứng minh chúng.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định tác vụ và kiểu dữ liệu, ví dụ xóa theo vị trí hay theo giá trị.
2. Mở tài liệu Java 21, tìm lớp và overload đúng.
3. Đọc Parameters, Returns, Throws; viết ví dụ nhỏ trước tích hợp.
4. Ghi hợp đồng mới của mã bạn bằng doc comment.
5. Sinh HTML, kiểm cảnh báo, chạy test cho từng điều kiện quan trọng.
:::
:::figure v1-11-1-h4
Đối chiếu từng lời hứa với một ca thử, đặc biệt miền không hợp lệ.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đọc size và get {level=1 dang=D1}
Tạo danh sách rồi chọn phần tử theo hợp đồng API.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<String> a = new ArrayList<>();

a.add("Lua");

a.add("Java");

System.out.println(a.size());

System.out.print(a.get(1));
```

:::solution 
**Nhận dạng.** Tạo danh sách rồi chọn phần tử theo hợp đồng API.

**Giải.**

1. size đếm 2 phần tử, không phải chỉ số cuối.
2. get(1) nhận ô thứ hai Java.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** Hai dòng `2` và `Java`.
:::

:::
:::example Ví dụ 2 — Nhận diện ngoại lệ {level=1 dang=D2}
Dự đoán get tại mốc bằng size.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<String> a = new ArrayList<>();

a.add("Java");

System.out.print(a.get(a.size()));
```

:::solution 
**Nhận dạng.** Dự đoán get tại mốc bằng size.

**Giải.**

1. size=1, chỉ số hợp lệ chỉ là 0.
2. get(1) bị API từ chối trước khi in phần tử.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `IndexOutOfBoundsException`.
:::

:::
:::example Ví dụ 3 — Chọn overload remove {level=2 dang=D3}
Xóa theo vị trí rồi theo giá trị.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<Integer> a = new ArrayList<>(Arrays.asList(8, 1, 9));

System.out.println(a.remove(1));

System.out.println(a.remove(Integer.valueOf(8)));

System.out.print(a);
```

:::solution 
**Nhận dạng.** Xóa theo vị trí rồi theo giá trị.

**Giải.**

1. remove(1) trả phần tử ở ô 1 là 1 và list còn [8, 9].
2. remove(Integer.valueOf(8)) trả true vì tìm thấy 8; list còn [9].

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** Ba dòng `1`, `true`, `[9]`.
:::

:::
:::example Ví dụ 4 — Static và giá trị trả về {level=2 dang=D4}
Chọn Math.max để lấy số lớn hơn.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 7,
    b = 12;

int result = Math.max(a, b);

System.out.print(result);
```

:::solution 
**Nhận dạng.** Chọn Math.max để lấy số lớn hơn.

**Giải.**

1. Hai đối số int chọn overload max(int, int).
2. Không cần tạo đối tượng Math; kết quả 12 được gán cho result.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `12`.
:::

:::
:::example Ví dụ 5 — Viết hợp đồng có đầu vào hợp lệ {level=2 dang=D5}
Kiểm phương thức chuyển giờ nguyên thành phút.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
/**
 * Tính số phút của một số giờ nguyên không âm.
 * @param hours số giờ, phải không âm
 * @return số phút tương ứng
 * @throws IllegalArgumentException nếu hours âm
 */
public static long toMinutes(int hours) {
    if (hours < 0) throw new IllegalArgumentException("hours < 0");
    return 60L * hours;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(toMinutes(0));

System.out.print(toMinutes(3));
```

:::solution 
**Nhận dạng.** Kiểm phương thức chuyển giờ nguyên thành phút.

**Giải.**

1. 0 là biên hợp lệ, nhận 0 phút.
2. 3×60=180; dùng 60 L tránh phép nhân int bị tràn trước khi chuyển long.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `0`, `180`.
:::

:::
:::example Ví dụ 6 — Đối chiếu @throws {level=2 dang=D6}
Gọi ngoài tiền điều kiện đã ghi.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
/**
 * Tính số phút của một số giờ nguyên không âm.
 * @param hours số giờ, phải không âm
 * @return số phút tương ứng
 * @throws IllegalArgumentException nếu hours âm
 */
public static long toMinutes(int hours) {
    if (hours < 0) throw new IllegalArgumentException("hours < 0");
    return 60L * hours;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(toMinutes(-1));
```

:::solution 
**Nhận dạng.** Gọi ngoài tiền điều kiện đã ghi.

**Giải.**

1. hours âm bị kiểm trước phép nhân.
2. throw chuyển luồng sang xử lý ngoại lệ, không trả số phút âm.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `IllegalArgumentException`.
:::

:::
:::example Ví dụ 7 — Sinh Javadoc thật {level=3 dang=D7}
Tạo file public để người khác đọc được hợp đồng.

```java
/** Công cụ chuyển đổi thời gian nguyên. */
public class DocMath {

    /** Tạo đối tượng tiện ích; không cần dùng trong bài. */
    public DocMath() {}

    /**
     * Tính số phút của một số giờ nguyên không âm.
     * @param hours số giờ, phải không âm
     * @return số phút tương ứng
     * @throws IllegalArgumentException nếu hours âm
     */
    public static long toMinutes(int hours) {
        if (hours < 0) throw new IllegalArgumentException("hours < 0");
        return 60L * hours;
    }
}
```

```powershell
javac -encoding UTF-8 DocMath.java
javadoc -encoding UTF-8 -docencoding UTF-8 -charset UTF-8 -d docs DocMath.java
```

:::solution 
**Nhận dạng.** Tạo file public để người khác đọc được hợp đồng.

**Giải.**

1. Lưu mã đầy đủ dưới đây thành DocMath.java.
2. Chạy lệnh trong terminal tại thư mục file.
3. Mở docs/DocMath.html, tìm toMinutes, Parameters, Returns và Throws.
4. Chạy lại javac DocMath.java để xác nhận mã hợp lệ.

**Kiểm tra.** Bộ kiểm phụ chạy javadoc thật trong thư mục tạm, kiểm tồn tại HTML và các mục hợp đồng.

**Đáp số.** Có trang `docs/DocMath.html` mô tả phương thức và điều kiện hours<0.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng tài liệu mới nhất mà không nhìn phiên bản. **Đúng:** Chọn API21 và biên dịch --release 21.
- **Sai:** @throws tự động ngăn dữ liệu sai. **Đúng:** Thẻ mô tả; if/throw trong mã mới thực thi.
- **Sai:** Javadoc thành công nghĩa phương thức đúng. **Đúng:** Chạy test riêng cho hợp đồng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Signature / description | Kiểu và tên / ý nghĩa, miền và tác dụng phụ. |
| static / instance | Gọi qua lớp / gọi trên đối tượng. |
| @return / return | Tài liệu kết quả / lệnh thực sự trả kết quả. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-11-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Cần biết | Đọc / làm |
|---|---|
| Đúng lớp | package + tên đầy đủ + phiên bản 21 |
| Đúng overload | Kiểu và thứ tự đối số |
| Tránh lỗi | Parameters, Throws, miền chỉ số |
| Hợp đồng | Mục đích, @param, @return, @throws |
| Sinh tài liệu | javadoc -d docs File.java |
| Xác nhận | Đọc HTML và chạy test độc lập |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| API | giao diện lập trình ứng dụng |
| signature | chữ ký |
| overload | nạp chồng |
| documentation comment | chú thích tài liệu |
| precondition | tiền điều kiện |
| return value | giá trị trả về |

## Tự kiểm tra

:::quiz Câu 1
size=3 thì get(3) có hợp lệ không?

:::answer Không
Chỉ số 0, 1, 2 mới hợp lệ; 3 là mốc sau cùng.
:::

:::
:::quiz Câu 2
remove(2) trên ArrayList<Integer> xóa giá trị 2 hay ô 2?

:::answer Ô2
Kiểu đối số là int; dùng Integer.valueOf(2) nếu muốn xóa theo giá trị.
:::

:::
:::quiz Câu 3
Math.max(4, 9) nhận giá trị gì?

:::answer 9
max trả số lớn hơn; không cần new Math.
:::

:::
:::quiz Câu 4
@param phải ghi tên nào?

:::answer Tên tham số trong khai báo
Tên chỉ dùng trong lời giải không gắn đúng hợp đồng; dùng đúng name để Javadoc đối chiếu.
:::

:::
:::quiz Câu 5
Một phương thức void có cần @return không?

:::answer Không
Không có giá trị trả về; mô tả tác dụng phụ trong phần mô tả.
:::

:::
:::quiz Câu 6
Sinh HTML xong mà toMinutes(-2) trả -120: hợp đồng trên có đúng không?

:::answer Không
Hợp đồng yêu cầu ngoại lệ khi âm; tài liệu không thay kiểm tra thực thi.
:::

:::

## Nguồn đối chiếu

- [Java 21 ArrayList API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) — Đã mở trang lớp: chữ ký, trả về, chỉ số và remove overload.
- [Đặc tả doc comment Java 21](https://docs.oracle.com/en/java/javase/21/docs/specs/javadoc/doc-comment-spec.html) — Đã mở quy tắc mô tả, block tag và inline tag.
- [Lệnh javadoc Java 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html) — Đã mở cách sinh HTML từ source và lựa chọn encoding/output.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return, kiểu trả về và dùng kết quả hàm.
