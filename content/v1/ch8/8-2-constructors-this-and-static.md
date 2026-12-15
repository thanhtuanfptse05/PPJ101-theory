---
id: v1-8-2
section: "8.2"
vol: 1
chapter: 8
title: Constructors This and Static
titleVi: Hàm tạo, this và static
sessions: [40]
clo: [CLO3, CLO8]
exams: [PT3]
tag: core
prereq: [v1-8-1]
next: [v1-8-3]
---

# 8.2 Hàm tạo, this và static (Constructors This and Static)

:::summary Tóm tắt 1 phút
Hàm tạo (constructor) thiết lập trạng thái ban đầu khi new tạo đối tượng. this chỉ đối tượng đang nhận thao tác; static gắn với lớp thay vì từng thể hiện. Phân biệt ba điều này giúp bạn giải vết khởi tạo, che khuất tên và dữ liệu dùng chung.
:::
:::goals Học xong làm được
- Viết constructor có tham số và dùng this để chọn field.
- Phân biệt constructor mặc định, không tham số tự viết và nạp chồng.
- Dự đoán fields thể hiện/static và mô hình vòng đời đối tượng.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-8-1]].
:::
:::intuition Bức tranh lớn
Mỗi vé được tạo với mã và giá riêng, còn bộ đếm vé đã phát hành dùng chung cho cả loại vé. Constructor giống bước bàn giao vé đủ dữ liệu; nó không phải phương thức trả một vé mới sau khi gọi thông thường.
:::
:::figure v1-8-2-h1
Đi từ trái sang phải theo thứ tự trong lớp đơn giản của bài.
:::

## 1. Cú pháp và vai trò constructor

:::definition Cú pháp và vai trò constructor
Constructor có cùng tên lớp, không ghi kiểu trả về, được gọi trong quá trình new. Nó có thể có tham số và nạp chồng theo danh sách tham số. `void Ticket()` là phương thức tên Ticket, không phải constructor. Với lớp thường, nếu không khai báo constructor nào, trình biên dịch cung cấp constructor mặc định không tham số phù hợp quyền truy cập lớp.
:::
:::figure v1-8-2-h2
this chỉ đúng field khi tham số cùng tên che khuất nó.
:::

## 2. Khởi tạo và this

:::definition Khởi tạo và this
Fields nhận giá trị mặc định trước phần khởi tạo fields và thân constructor. Với `Box(int size){this.size=size;}`, vế trái this.size là field; size bên phải là tham số đang che khuất tên (shadowing). Gán `size=size` chỉ tự gán tham số, field không được cập nhật. this không dùng được trong ngữ cảnh static.
:::

## 3. Constructor có tham số và ủy quyền

:::definition Constructor có tham số và ủy quyền
Khi tự khai báo một constructor có tham số, Java không tự thêm constructor không tham số. Có thể tự viết nhiều constructor. Trong Java21, `this(...)` gọi constructor khác của cùng lớp phải là câu lệnh đầu của constructor đó; chuỗi gọi không được tạo vòng. Các ví dụ chỉ dùng lớp đơn giản, không đi vào kế thừa.
:::

## 4. Instance và static

:::definition Instance và static
Field thể hiện có một bộ cho mỗi đối tượng; field static có một bộ gắn với lớp trong ngữ cảnh lớp được nạp đó. Gọi thành viên static qua tên lớp như Ticket.created để thể hiện quyền sở hữu. Method static không có this và không đọc trực tiếp field thể hiện nếu chưa có đối tượng. Không dùng static cho dữ liệu cần độc lập ở mỗi đối tượng.
:::

## 5. Vòng đời và khả năng thu gom

:::definition Vòng đời và khả năng thu gom
new khởi tạo đối tượng và trả tham chiếu; đối tượng được dùng qua các tham chiếu reachable. Khi không còn đường truy cập mạnh từ các gốc đang sống theo mô hình đơn giản, đối tượng có thể đủ điều kiện GC. Không suy ra nó bị xóa ngay khi biến ra khỏi scope; không gọi System.gc như bảo đảm thu gom tức thời. Mô hình heap không mô tả mọi tối ưu JIT.
:::

## Quy tắc và vì sao đúng

:::theorem Quyền sở hữu quyết định chia sẻ trạng thái
**Điều kiện.** count khai báo static; value là field thể hiện; mọi constructor tăng count đúng một lần cho mỗi lần new thành công của ví dụ.

**Kết luận.** Các đối tượng có value riêng nhưng quan sát cùng count thuộc lớp.

**Nếu bỏ điều kiện.** Nếu value bị khai báo static, tạo đối tượng thứ hai rồi gán value có thể làm thay trạng thái nhìn qua đối tượng thứ nhất.
:::
:::proof Giải thích quy tắc
static không được nhân bản theo thể hiện; fields thể hiện được khởi tạo cho từng đối tượng. Constructor nhận this để ghi vào đối tượng mới, còn tên lớp truy cập bộ đếm chung.
:::
:::figure v1-8-2-h3
Hai price độc lập; created thuộc lớp, không có bản riêng cho từng vé.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Kiểm constructor đúng tên và không có kiểu trả về.
2. Liệt kê fields mặc định, field initializers rồi thân constructor.
3. Phân biệt this.field với tham số cùng tên.
4. Tách bảng state theo đối tượng và theo lớp.
5. Vết từng new/gọi method; không suy thời điểm GC.
:::
:::figure v1-8-2-h4
Khả năng thu gom không bảo đảm thời điểm bộ nhớ được thu hồi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tham số constructor {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống tham số constructor.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Box {

    int size;

    Box(int size) {
        this.size = size;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Box b = new Box(5);

System.out.print(b.size);
```

:::solution 
**Nhận dạng.** this.size phân biệt field và tham số.

**Giải.**

1. Field size mặc định0.
2. Constructor chép tham số5 vào field.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `5`.
:::

:::
:::example Ví dụ 2 — Che khuất gây tự gán {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống che khuất gây tự gán.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Box {

    int size;

    Box(int size) {
        size = size;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Box b = new Box(5);

System.out.print(b.size);
```

:::solution 
**Nhận dạng.** size=size chỉ tác động tham số.

**Giải.**

1. Tên size không kèm this được hiểu là tham số trong constructor.
2. Field chưa được ghi nên vẫn0. Sửa vế trái thành this.size.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `0`.
:::

:::
:::example Ví dụ 3 — Constructor mặc định {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống constructor mặc định.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Box {

    int size;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Box b = new Box();

System.out.print(b.size);
```

:::solution 
**Nhận dạng.** Không khai báo constructor nào.

**Giải.**

1. Trình biên dịch cung cấp constructor mặc định không tham số.
2. Field int nhận0.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `0`.
:::

:::
:::example Ví dụ 4 — Ủy quyền constructor {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống ủy quyền constructor.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Box {

    int size;

    Box() {
        this(1);
    }

    Box(int size) {
        this.size = size;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Box a = new Box(),
    b = new Box(7);

System.out.println(a.size);

System.out.print(b.size);
```

:::solution 
**Nhận dạng.** Constructor không tham số chọn giá trị mặc định hợp đồng.

**Giải.**

1. Box() gọi this(1).
2. Box(7) chép7 vào field riêng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `1` rồi `7`.
:::

:::
:::example Ví dụ 5 — Static đếm thể hiện {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống static đếm thể hiện.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Ticket {

    static int created;
    int price;

    Ticket(int p) {
        price = p;
        created++;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Ticket a = new Ticket(10),
    b = new Ticket(20);

System.out.println(a.price + ":" + b.price);

System.out.print(Ticket.created);
```

:::solution 
**Nhận dạng.** Bộ đếm dùng chung, giá thể hiện riêng.

**Giải.**

1. Lần new đầu tăng created1 và price10.
2. Lần sau tăng created2, price20; a.price vẫn10.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `10:20` rồi `2`.
:::

:::
:::example Ví dụ 6 — Field initializer trước thân {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống field initializer trước thân.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Box {

    int size = 2;

    Box() {
        size += 3;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Box b = new Box();

System.out.print(b.size);
```

:::solution 
**Nhận dạng.** Giá trị khai báo field được xử lý trước thân constructor.

**Giải.**

1. size được đặt2 tại khai báo.
2. Thân cộng3 nên được5.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `5`.
:::

:::
:::example Ví dụ 7 — Cập nhật thể hiện không đổi hàng xóm {level=2 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống cập nhật thể hiện không đổi hàng xóm.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Box {

    int size;

    Box(int n) {
        size = n;
    }

    void grow() {
        this.size++;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Box a = new Box(4),
    b = new Box(9);

a.grow();

System.out.println(a.size);

System.out.print(b.size);
```

:::solution 
**Nhận dạng.** Method thể hiện ghi field của receiver.

**Giải.**

1. a.size4 tăng1 thành5.
2. b.size9 giữ nguyên.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `5` rồi `9`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Viết void Box() để làm constructor. **Đúng:** Bỏ void; constructor không có kiểu trả về.
- **Sai:** Đã có Box(int) nhưng gọi new Box() mà không tự khai báo Box(). **Đúng:** Tự viết constructor không tham số hoặc truyền đúng đối số.
- **Sai:** Đặt mọi field static cho gọi tiện. **Đúng:** Chọn static chỉ khi trạng thái thực sự thuộc lớp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Constructor / method | Cùng tên lớp, không kiểu trả về / có kiểu hoặc void. |
| this.field / parameter | Trạng thái đối tượng / biến trong frame. |
| Instance / static | Mỗi đối tượng / thuộc lớp. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Nội dung | Quy tắc Java21 |
|---|---|
| Constructor | Cùng tên lớp; không kiểu trả về |
| Mặc định | Chỉ tự sinh nếu không khai báo constructor |
| this(...) | Đầu constructor, không gọi vòng |
| static | Không có this; gọi qua tên lớp |
| GC | Unreachable ⇒ có thể thu gom, không hứa tức thời |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| constructor | hàm tạo |
| initialization | khởi tạo |
| shadowing | che khuất tên |
| instance member | thành viên thể hiện |
| static member | thành viên thuộc lớp |
| garbage collection | thu gom rác |

## Tự kiểm tra

:::quiz Câu 1
Box(int x) đã có; new Box() luôn hợp lệ?

:::answer Không
Không tự sinh constructor mặc định khi đã khai báo constructor bất kỳ.
:::

:::
:::quiz Câu 2
int x; field của đối tượng ban đầu là?

:::answer 0
Field có giá trị mặc định trước thân constructor.
:::

:::
:::quiz Câu 3
Constructor B(){this(6);} B(int n){x=n;} cho x?

:::answer 6
Lời gọi this(6) ủy quyền cùng đối tượng.
:::

:::
:::quiz Câu 4
Một static field có bản riêng mỗi instance không?

:::answer Không
Nó thuộc lớp trong ngữ cảnh nạp lớp đang xét.
:::

:::
:::quiz Câu 5
Có dùng this trong method static không?

:::answer Không
Method static không có receiver this.
:::

:::
:::quiz Câu 6
Gán biến cuối cùng thành null bảo đảm GC chạy ngay?

:::answer Không
Mới có thể làm đối tượng không reachable; thời điểm GC do runtime quyết định.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §5.2](https://math.hws.edu/javanotes/c5/s2.html) — Đã mở: khởi tạo, constructor và thu gom rác.
- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
