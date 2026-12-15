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

## Thử ngay · Tính tiền nhiều hộp bánh bằng một tên gọi

Mỗi hộp bánh giá 15 nghìn. Thay vì nhân lại ở nhiều chỗ, bạn muốn có một chỗ tên cost để hỏi tiền của 3 hộp. Dòng cuối sẽ in bao nhiêu?

```java
public class Main {

    public static void main(String[] args) {
        int boxes = 3;
        int total = cost(boxes);
        System.out.println("Phai tra: " + total);
    }

    static int cost(int count) {
        return count * 15000;
    }
}
```

```text
Phai tra: 45000
```

1. `boxes=3` là dữ liệu đầu vào của lần tính này.
2. `cost(boxes)` gọi phần việc có tên cost và gửi giá trị 3.
3. Bên trong cost, biến count nhận 3; count*15000 được 45000. `return` gửi con số ấy về chỗ đã gọi.
4. `total` nhận 45000, rồi main quyết định in nó. cost không tự in ra.

**Thử sửa.** Đổi `int boxes = 3;` thành `int boxes = 0;`. Nếu không lấy hộp nào, cost trả lại số nào?

```text
Phai tra: 0
```

Gửi 0 thì count nhận 0; phép nhân cho 0 và return gửi 0 về. Bạn vừa dùng lại cùng một phần việc với dữ liệu khác. Phần việc có tên như cost gọi là phương thức (method).

:::summary Tóm tắt 1 phút
Khi một phần việc cần dùng lại hoặc làm chương trình dễ đọc hơn, hãy đặt nó vào phương thức. Bạn gửi dữ liệu vào qua tham số và có thể nhận một kết quả qua return. Bài này còn giải thích vì sao hai phương thức cùng tên có thể hợp lệ khi nhận loại dữ liệu khác nhau.
:::

:::goals Học xong làm được
- Viết và gọi được một phương thức nhỏ có tên dễ hiểu.
- Phân biệt trả kết quả về với in kết quả ra màn hình.
- Đọc được cách Java chọn một trong các phương thức cùng tên.
:::

:::recall Dùng lại kiến thức
Phân rã việc lớn thành việc nhỏ đã có ở [[v1-2-2]]. Các kiểu int, double ở [[v1-3-1]] giúp bạn hiểu phương thức nhận/trả dữ liệu gì.
:::

:::intuition Bức tranh lớn
Hãy coi cost là quầy tính tiền: bạn đưa số hộp, quầy trả tổng tiền. Người dùng quầy không cần chép lại công thức mỗi lần. Điều quan trọng là tên quầy, nó nhận gì và nó trả gì; thân phương thức là nơi thực hiện cách tính.
:::

:::figure v1-6-1-h1
square nhận 4, tính 4*4 và trả 16; main có thể tiếp tục dùng 16.
:::

## 1. Khai báo và lời gọi

:::definition Khai báo và lời gọi
`static int square(int x){return x*x;}` đặt tên cho việc bình phương một số. int trước tên nói kết quả là số nguyên; int x là chỗ nhận dữ liệu; thân trong ngoặc nhọn nói cách tính. Gọi square(4) đưa 4 vào x và nhận 16 về. Trong Java, đặt phương thức trong lớp nhưng ngoài main; không khai báo một phương thức ngay bên trong phương thức khác.
:::

:::figure v1-6-1-h2
Nhìn tên cùng các kiểu trong ngoặc để phân biệt overload, không nhìn tên a, b.
:::

## 2. void, return và tác dụng phụ

:::definition void, return và tác dụng phụ
Một phương thức có thể chỉ in lời chào và không gửi kết quả nào về: khi ấy dùng void. Ngược lại, phương thức trả int cần return một giá trị dùng được như int trên các đường kết thúc bình thường. In 16 lên màn hình không tự cho caller dùng con số 16 để cộng tiếp. Return 16 cho caller thì có thể dùng trong square(4)+1 dù phương thức chưa in gì.
:::

## 3. Chữ ký và overloading

:::definition Chữ ký và overloading
Bạn có thể viết add(int, int) và add(int, int, int) để cộng hai hoặc ba số. Cùng tên nhưng khác danh sách kiểu/số tham số gọi là nạp chồng (overloading). Tên cùng danh sách kiểu tham số theo thứ tự tạo chữ ký (method signature) trong phạm vi cơ bản này. Đổi tên x thành y không tạo chữ ký mới; chỉ đổi kiểu trả về cũng không đủ để tạo overload.
:::

## 4. Chọn overload lúc biên dịch

:::definition Chọn overload lúc biên dịch
Nếu có show(int) và show(double), gọi show(3) chọn int còn show(3.0) chọn double. Java chọn dựa vào kiểu của đối số lúc biên dịch. Trong cặp long/double khi gửi int, long là lựa chọn cụ thể hơn. Máy không tự thu hẹp double sang int để giúp lời gọi hợp lệ. Boxing, varargs hay null có quy tắc thêm và đôi khi gây nhập nhằng; đừng áp mẹo “chọn kiểu nhỏ nhất” cho mọi trường hợp.
:::

## 5. Đặt tên và hợp đồng nhỏ

:::definition Đặt tên và hợp đồng nhỏ
Tên như calculateTotal hoặc isValidScore giúp người đọc đoán việc phương thức làm. Dùng kiểu lowerCamelCase: từ đầu thường, đầu các từ sau viết hoa. Mỗi phương thức nên có một trách nhiệm rõ, nêu dữ liệu nhận, kết quả trả và việc khác như sửa dữ liệu/in ra nếu có. Các overload cùng tên nên làm cùng một ý nghĩa, không dùng một tên cho hai công việc không liên quan.
:::

## Điều cần nhớ khi viết mã

:::theorem Chọn phương thức cùng tên bằng dữ liệu gửi vào
**Cần thỏa những gì?** Các phương thức không generic trong ví dụ có cùng tên, khác chữ ký; lời gọi có một phương thức phù hợp cụ thể nhất theo quy tắc Java.

**Khi đó điều gì xảy ra?** Java quyết định gọi bản nào dựa vào số lượng và kiểu đối số lúc biên dịch. Kiểu của biến nhận kết quả không tự giúp phân biệt hai phương thức chỉ khác kiểu trả về.

**Nếu viết khác đi.** int f(int) và double f(int) trong cùng lớp vẫn trùng chữ ký f(int). Không thể giữ cả hai rồi hy vọng Java chọn nhờ biến nhận là int hay double.
:::

:::proof Giải thích quy tắc
Trước khi chạy lời gọi, compiler cần biết chính xác thân phương thức nào sẽ chạy. Tên và các kiểu đầu vào là cách nhận diện trong trường hợp này; thay kiểu đầu ra không tạo thêm một danh sách đầu vào khác.
:::

:::figure v1-6-1-h3
3 là int nên bản nhận int được chọn nếu có; việc chọn diễn ra trước lúc chạy.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Nói phần việc bằng một câu ngắn, chẳng hạn tính tiền từ số hộp.
2. Chọn tên dễ đoán, dữ liệu cần nhận và kết quả cần trả.
3. Định nghĩa phương thức ngoài main rồi gọi bằng dữ liệu mẫu.
4. Nếu có nhiều bản cùng tên, viết ra từng danh sách kiểu đầu vào để so.
5. Thử kết quả return riêng; để main quyết định cần in gì.
:::

:::figure v1-6-1-h4
Return đưa giá trị cho nơi gọi; println ghi chữ lên màn hình.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Gọi phương thức void {level=1 dang=D1}
Viết một lời chào dùng lại cho nhiều người.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void greet(String name) {
    System.out.print("Hello " + name);
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
greet("Lan");
```
:::solution
**Đọc từng bước.**

1. greet nhận chuỗi Lan vào name.
2. Thân phương thức ghép Hello với name rồi in. Vì dùng void, nó không gửi một giá trị về cho main.

**Đáp số.** Hello Lan.
:::

:::

:::example Ví dụ 2 — Giá trị trả về dùng tiếp {level=1 dang=D2}
Lấy bình phương 4 rồi cộng thêm 1 trong main.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int square(int x) {
    return x * x;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
int result = square(4) + 1;

System.out.print(result);
```
:::solution
**Đọc từng bước.**

1. square(4) tính 4*4 và return 16.
2. Biểu thức ở main tiếp tục 16+1 thành 17 rồi gán result. Đây là lý do cần return chứ không chỉ print.

**Đáp số.** 17.
:::

:::

:::example Ví dụ 3 — Hai tham số {level=2 dang=D3}
Gửi hai số 9 và 4 vào phương thức tìm số nhỏ hơn.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int min(int a, int b) {
    return a < b ? a : b;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(min(9, 4));
```
:::solution
**Đọc từng bước.**

1. Đối số đầu 9 vào a, đối số sau 4 vào b; vị trí phải giữ đúng.
2. 9<4 sai nên biểu thức chọn b=4 và trả về.

**Đáp số.** 4.
:::

:::

:::example Ví dụ 4 — Khớp chính xác {level=2 dang=D4}
Có hai phương thức show nhận hai kiểu khác nhau.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void show(int x) {
    System.out.print("int");
}

static void show(double x) {
    System.out.print("double");
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
show(3);

System.out.print(",");

show(3.0);
```
:::solution
**Đọc từng bước.**

1. Literal 3 có kiểu int nên show(3) in int.
2. Literal 3.0 có kiểu double nên show(3.0) in double. Dấu phẩy ở main chỉ ngăn hai kết quả cho dễ nhìn.

**Đáp số.** int, double.
:::

:::

:::example Ví dụ 5 — Mở rộng kiểu cơ bản {level=2 dang=D5}
Không có show(int); chỉ có bản long và double.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void show(long x) {
    System.out.print("long");
}

static void show(double x) {
    System.out.print("double");
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
show(3);
```
:::solution
**Đọc từng bước.**

1. Số 3 kiểu int có thể chuyển rộng sang cả long lẫn double.
2. Trong cặp này, Java chọn show(long) cụ thể hơn nên in long. Không phải giá trị 3 tự đổi kiểu ngẫu nhiên.

**Đáp số.** long.
:::

:::

:::example Ví dụ 6 — Khác số tham số {level=2 dang=D6}
Cùng tên add nhưng lần này ta gửi hai số, lần sau gửi ba số.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int add(int a, int b) {
    return a + b;
}

static int add(int a, int b, int c) {
    return a + b + c;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.println(add(2, 5));

System.out.print(add(2, 5, 4));
```
:::solution
**Đọc từng bước.**

1. add(2,5) khớp bản hai tham số và trả 7.
2. add(2,5,4) khớp bản ba tham số và trả 11. Số đối số giúp phân biệt ngay.

**Đáp số.** 7 rồi 11.
:::

:::

:::example Ví dụ 7 — Return type không đủ {level=3 dang=D7}
Hai khai báo f nhận cùng một int nhưng trả hai kiểu khác nhau có được không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int f(int x) {
    return x;
}

static double f(int x) {
    return x;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(f(1));
```
:::solution
**Đọc từng bước.**

1. Cả hai đều có chữ ký f(int); kiểu trả int hay double không làm đầu vào khác đi.
2. Compiler báo trùng trước khi chương trình chạy. Cần đổi danh sách tham số hoặc chọn một cách trả về phù hợp.

**Đáp số.** Lỗi biên dịch trùng f(int).
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Đặt khai báo phương thức bên trong main. **Nên viết:** Đặt nó trong lớp, ngang cấp với main.
- **Dễ viết nhầm:** Đổi tên x thành y để tạo overload. **Nên viết:** Phải khác kiểu, thứ tự kiểu hoặc số lượng tham số.
- **Dễ viết nhầm:** In kết quả nhưng caller cần cộng tiếp nó. **Nên viết:** Return giá trị; main nhận rồi tự chọn có in hay không.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Parameter / argument | Biến nhận trong khai báo / biểu thức gửi khi gọi. |
| Return / print | Đưa giá trị cho caller / ghi chữ ra console. |
| Overload / khác return | Khác chữ ký hợp lệ / chỉ khác return không đủ. |

:::note Nhìn trước
Tiếp theo, [[v1-6-2]] sẽ cho bạn theo dõi xem biến ở main có đổi khi phương thức sửa tham số không.
:::

## Bảng nhớ nhanh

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
square(5) trả gì nếu thân là return x*x?
:::answer 25
25. Phương thức gửi con số 25 về nơi gọi; chỉ có in khi một lệnh print sử dụng nó.
:::

:::

:::quiz Câu 2
Có f(int), f(double); f(2.0) chọn bản nào?
:::answer double
Bản double vì 2.0 có kiểu double. Java không tự bỏ phần kiểu để ép xuống int.
:::

:::

:::quiz Câu 3
add(1,2,3) gửi mấy đối số?
:::answer 3
Ba đối số 1,2,3. Bản ba tham số nhận lần lượt từng giá trị và ví dụ trả tổng 6.
:::

:::

:::quiz Câu 4
Một phương thức void có làm toán hạng trong phép cộng được không?
:::answer Không
Không, vì nó không cung cấp giá trị. Bạn vẫn có thể gọi nó như một câu lệnh để thực hiện việc in hoặc tác dụng khác.
:::

:::

:::quiz Câu 5
Đổi tên tham số a thành x có làm doubleIt(4) đổi kết quả không?
:::answer Không,8
Không. Cả hai tên đều nhận giá trị 4; nếu thân vẫn nhân 2 thì kết quả vẫn 8.
:::

:::

:::quiz Câu 6
Có f(long), f(double), gửi int 1 thì ví dụ này chọn gì?
:::answer long
Bản long. Trong cặp kiểu nguyên thủy này, quy tắc chọn phương thức cụ thể hơn chọn long.
:::

:::

## Nguồn đối chiếu

- [Oracle · Defining Methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html) — Đã mở: định nghĩa, chữ ký và overloading; kiểm chạy Java 21.
- [Javanotes 9 §4.2](https://math.hws.edu/javanotes/c4/s2.html) — Đã mở: static methods và định nghĩa chương trình.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, phạm vi và nạp chồng.
