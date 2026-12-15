---
id: v1-6-1
section: "6.1"
vol: 1
chapter: 6
title: Method Basics and Overloading
titleVi: Khai báo, gọi và nạp chồng
sessions: [26]
clo: [CLO1, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-5-4]
next: [v1-6-2]
---

# 6.1 Khai báo, gọi và nạp chồng (Method Basics and Overloading)

:::summary Tóm tắt 1 phút
Phương thức đặt tên cho một trách nhiệm để gọi lại, kiểm thử riêng và ghép thành chương trình lớn. Bạn sẽ đọc chữ ký, phân biệt tham số với đối số, trả về với in ra, và hiểu cách trình biên dịch chọn overload. Khác kiểu trả về đơn thuần không tạo thành hai phương thức nạp chồng.
:::
:::goals Học xong làm được
- Khai báo và gọi phương thức static rõ trách nhiệm.
- Đọc tên, kiểu trả về, danh sách tham số và chữ ký.
- Chọn overload cơ bản theo kiểu/độ dài danh sách đối số.
:::
:::recall Dùng lại kiến thức
Phân rã chức năng ở [[v1-2-2]], kiểu số ở [[v1-3-1]].
:::
:::intuition Bức tranh lớn
Phương thức giống một trạm làm việc có đầu vào, tên trách nhiệm và sản phẩm đầu ra. Hai trạm cùng tên có thể nhận loại kiện khác nhau; nhãn trên kiện gửi tới giúp chọn trạm. Không thể phân biệt trạm chỉ bằng loại sản phẩm mà chưa biết trạm nào đã nhận kiện.
:::
:::figure v1-6-1-h1
Tên trách nhiệm nối đầu vào với kết quả; caller có thể dùng tiếp 16.
:::

## 1. Khai báo và lời gọi

:::definition Khai báo và lời gọi
Mẫu `static int square(int x){return x*x;}` gồm modifier static, kiểu trả về int, tên square, tham số int x và thân. Đặt phương thức trong lớp, ngoài main; Java không khai báo phương thức trực tiếp bên trong phương thức khác. Lời gọi `square(4)` tính đối số, tạo lời gọi mới và nhận giá trị trả về.
:::
:::figure v1-6-1-h2
Không đưa tên a, b hoặc kiểu trả về vào phần phân biệt overload.
:::

## 2. void, return và tác dụng phụ

:::definition void, return và tác dụng phụ
void nghĩa không có giá trị trả về, vẫn có thể in hay cập nhật đối tượng. Phương thức trả int phải return giá trị tương thích trên các đường hoàn tất bình thường. In kết quả không giống trả kết quả: giá trị return có thể dùng tiếp trong biểu thức và test; thông báo console là tác dụng phụ. Không dùng return type như một “output tự in”.
:::

## 3. Chữ ký và overloading

:::definition Chữ ký và overloading
Trong phạm vi phương thức không generic ở đây, chữ ký gồm tên và thứ tự các kiểu tham số. Nạp chồng (overloading) là cùng tên nhưng khác số lượng hoặc kiểu/thứ tự tham số. Tên tham số và kiểu trả về không tự phân biệt chữ ký. `f(int x)` và `f(int y)` là cùng chữ ký dù tên biến khác.
:::

## 4. Chọn overload lúc biên dịch

:::definition Chọn overload lúc biên dịch
Compiler xét kiểu biên dịch của đối số, số lượng và phép chuyển kiểu áp dụng. Trong ví dụ cơ bản chỉ kiểu nguyên thủy: khớp chính xác thường được chọn; int có thể mở rộng long hoặc double, overload long cụ thể hơn double. Không tự thu hẹp double thành int khi gọi. Trường hợp boxing, varargs, null có thể gây nhập nhằng; không dựa vào đoán “kiểu nhỏ nhất” cho mọi Java.
:::

## 5. Đặt tên và hợp đồng nhỏ

:::definition Đặt tên và hợp đồng nhỏ
Đặt tên động từ lowerCamelCase phản ánh một trách nhiệm, như calculateTotal, isValidScore. Mỗi phương thức nêu miền đầu vào, kết quả, ngoại lệ/tác dụng phụ. Tách tính toán khỏi nhập/xuất giúp test mà không nhập tay. Một tên overload chỉ nên đại diện cùng ý nghĩa, không dùng cùng tên cho việc không liên quan.
:::

## Quy tắc và vì sao đúng

:::theorem Chọn overload dựa vào đối số
**Điều kiện.** Các phương thức cơ bản không generic có cùng tên, khác chữ ký; lời gọi có đúng một overload áp dụng cụ thể nhất theo quy tắc Java.

**Kết luận.** Overload được chọn lúc biên dịch dựa vào kiểu đối số và số lượng; kiểu biến nhận kết quả không tự chọn một overload chỉ khác return type.

**Nếu bỏ điều kiện.** Hai định nghĩa int f(int) và double f(int) trong cùng lớp bị lỗi trùng chữ ký, dù nơi gọi muốn gán vào double.
:::
:::proof Giải thích quy tắc
Compiler phải xác định phương thức từ lời gọi và danh sách đối số. Return type không nằm trong chữ ký nạp chồng cơ bản nên không loại được xung đột định nghĩa.
:::
:::figure v1-6-1-h3
Compiler dùng kiểu đối số, không nhìn giá trị 3 rồi chọn tùy ý.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định một trách nhiệm và hợp đồng.
2. Chọn tên, tham số có kiểu và return/void.
3. Viết phương thức ngoài main và gọi bằng đối số phù hợp.
4. Nếu overload, liệt kê chữ ký rồi đối chiếu kiểu biên dịch của đối số.
5. Kiểm giá trị trả về riêng với test; không nhầm output console.
:::
:::figure v1-6-1-h4
Phương thức không in gì vẫn có thể trả giá trị hữu ích.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Gọi phương thức void {level=1 dang=D1}
Định nghĩa và gọi lời chào.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void greet(String name) {
    System.out.print("Hello " + name);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
greet("Lan");
```

:::solution 
**Nhận dạng.** Phương thức thực hiện tác dụng phụ in.

**Giải.**

1. Đối số Lan gán bản sao giá trị tham chiếu vào name.
2. Thân nối chữ rồi in; không có giá trị trả về.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: Hello Lan.

**Đáp số.** Hello Lan.
:::

:::
:::example Ví dụ 2 — Giá trị trả về dùng tiếp {level=1 dang=D2}
Tính bình phương 4 rồi cộng 1.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int square(int x) {
    return x * x;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int result = square(4) + 1;

System.out.print(result);
```

:::solution 
**Nhận dạng.** Lời gọi là biểu thức int.

**Giải.**

1. square(4) trả 16.
2. Caller cộng 1 thành 17.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 17.

**Đáp số.** 17.
:::

:::
:::example Ví dụ 3 — Hai tham số {level=2 dang=D3}
Tìm số nhỏ hơn giữa 9 và 4.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int min(int a, int b) {
    return a < b ? a : b;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(min(9, 4));
```

:::solution 
**Nhận dạng.** Thứ tự đối số ghép theo vị trí.

**Giải.**

1. a nhận 9, b nhận 4.
2. a<b sai nên trảb=4.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 4.

**Đáp số.** 4.
:::

:::
:::example Ví dụ 4 — Khớp chính xác {level=2 dang=D4}
So overload int và double.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void show(int x) {
    System.out.print("int");
}

static void show(double x) {
    System.out.print("double");
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
show(3);

System.out.print(",");

show(3.0);
```

:::solution 
**Nhận dạng.** Kiểu literal phân biệt overload.

**Giải.**

1. 3 có kiểu int chọn show(int).
2. 3.0 có kiểu double chọn show(double).

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: int, double.

**Đáp số.** int, double.
:::

:::
:::example Ví dụ 5 — Mở rộng kiểu cơ bản {level=2 dang=D5}
Không có f(int), chỉ long và double.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void show(long x) {
    System.out.print("long");
}

static void show(double x) {
    System.out.print("double");
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
show(3);
```

:::solution 
**Nhận dạng.** int có thể widen; long cụ thể hơn double trong trường hợp này.

**Giải.**

1. show(long) và show(double) đều nhận được int.
2. Quy tắc chọn overload cụ thể hơn chọn long.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: long.

**Đáp số.** long.
:::

:::
:::example Ví dụ 6 — Khác số tham số {level=2 dang=D6}
Hai overload tính tổng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int add(int a, int b) {
    return a + b;
}

static int add(int a, int b, int c) {
    return a + b + c;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(add(2, 5));

System.out.print(add(2, 5, 4));
```

:::solution 
**Nhận dạng.** Arity khác nhau.

**Giải.**

1. Lời gọi 2 đối số dùng add(int, int) trả 7.
2. Lời gọi 3 đối số dùng add(int, int, int) trả 11.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 7 rồi 11.

**Đáp số.** 7 rồi 11.
:::

:::
:::example Ví dụ 7 — Return type không đủ {level=3 dang=D7}
Hai khai báo dưới đây có hợp lệ không?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int f(int x) {
    return x;
}

static double f(int x) {
    return x;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(f(1));
```

:::solution 
**Nhận dạng.** Trùng tên và danh sách kiểu tham số.

**Giải.**

1. Cả hai chữ ký đều f(int).
2. Compiler từ chối định nghĩa trước khi chạy.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: Lỗi biên dịch trùng f(int).

**Đáp số.** Lỗi biên dịch trùng f(int).
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Viết phương thức bên trong main. **Đúng:** Định nghĩa ngoài main nhưng trong lớp.
- **Sai:** Đổi tên tham số để nạp chồng. **Đúng:** Đổi danh sách kiểu/số lượng tham số.
- **Sai:** Dùng print thay return khi caller cần kết quả. **Đúng:** Return giá trị, caller quyết định in.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Parameter / argument | Biến nhận trong khai báo / biểu thức gửi khi gọi. |
| Return / print | Đưa giá trị cho caller / ghi chữ ra console. |
| Overload / khác return | Khác chữ ký hợp lệ / chỉ khác return không đủ. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-6-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thành phần | Quy tắc |
|---|---|
| Khai báo | static ReturnType name(Type p){...} |
| Gọi | name(argument) |
| Chữ ký cơ bản | Tên + danh sách kiểu tham số theo thứ tự |
| void | Không trả giá trị |
| Overload | Chọn lúc biên dịch từ đối số |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| method | phương thức |
| method signature | chữ ký phương thức |
| parameter | tham số |
| argument | đối số |
| return value | giá trị trả về |
| overloading | nạp chồng |

## Tự kiểm tra

:::quiz Câu 1
square(5) trả gì?

:::answer 25
5*5, caller nhận int chứ không tự in.
:::

:::
:::quiz Câu 2
f(int), f(double), gọi f(2.0) chọn gì?

:::answer double
2.0 là literal double; không tự thu hẹp int.
:::

:::
:::quiz Câu 3
add(1,2,3) có mấy đối số?

:::answer 3
Đếm biểu thức truyền vào, không đếm tên phương thức.
:::

:::
:::quiz Câu 4
Phương thức void có dùng làm toán hạng cộng được không?

:::answer Không
void không cung cấp giá trị. Lệnh gọi in chỉ là statement.
:::

:::
:::quiz Câu 5
Tên tham số a hay x có thay kết quả doubleIt(4)?

:::answer Không,8
Kiểu/vị trí quyết định nhận giá trị; tên chỉ dùng trong thân.
:::

:::
:::quiz Câu 6
f(long), f(double), đối số int 1 chọn gì?

:::answer long
Trong cặp primitive này long cụ thể hơn double khi widening int.
:::

:::

## Nguồn đối chiếu

- [Oracle · Defining Methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html) — Đã mở: định nghĩa, chữ ký và overloading; kiểm chạy Java 21.
- [Javanotes 9 §4.2](https://math.hws.edu/javanotes/c4/s2.html) — Đã mở: static methods và định nghĩa chương trình.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, phạm vi và nạp chồng.
