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

## Thử ngay · Tạo vé với giá ban đầu

Bạn tạo một vé và muốn vé có giá ngay từ đầu, không phải tạo xong rồi nhớ gán riêng. Hãy xem price của vé nhận số nào.

```java
public class Main {

    public static void main(String[] args) {
        int offer = 15;
        Ticket ticket = new Ticket(offer);
        System.out.println("Giá vé: " + ticket.price);
    }
}

class Ticket {

    int price;

    Ticket(int price) {
        this.price = price;
    }
}
```

```text
Giá vé: 15
```

Ticket(int price) chạy khi new Ticket(offer) tạo vé. offer đang là 15 nên tham số price nhận 15.

this.price là trường của vé mới; price ở bên phải là tham số. this.price = price chép số được đưa vào cho đúng trường của đối tượng.

**Thử sửa.** Đổi `int offer = 15;` thành `int offer = 0;`. Vì sao vé mới nhận giá 0 chứ không tự giữ 15?

```text
Giá vé: 0
```

offer đổi thành 0 nên lần tạo này đưa 0 vào hàm tạo. Ví dụ chưa cấm giá 0, nên kết quả là 0. Hàm tạo giúp thiết lập trạng thái; quy tắc hợp lệ cần do bạn viết rõ.

:::summary Bài này giúp bạn làm gì?
Hàm tạo giúp đối tượng có dữ liệu ban đầu đúng ý bạn. this giúp phân biệt trường với tham số cùng tên. Bạn cũng sẽ phân biệt dữ liệu thuộc từng đối tượng với dữ liệu static dùng chung ở lớp.
:::

:::goals Học xong, bạn tự làm được
- Viết và đọc hàm tạo có tham số.
- Dùng this đúng khi tên tham số trùng tên trường.
- Theo dõi thứ tự khởi tạo và phân biệt trường riêng với static.
:::

:::intuition Hình dung trước khi đọc tên gọi
Mỗi vé nhận một giá riêng lúc phát hành, nhưng tổng số vé đã phát hành là con số chung. Cùng một lớp có thể cần cả dữ liệu riêng của vé và bộ đếm dùng chung; đừng tự đặt tất cả thành static.
:::

## 1. Hàm tạo: có đủ dữ liệu ngay từ lúc sinh ra

Ở bài trước, tạo xong phải gán từng trường. Quên một trường là có một sinh viên tên `null`. **Hàm tạo** (constructor) bắt buộc đưa dữ liệu ngay lúc `new`:

```java run
public class Main {

    public static void main(String[] args) {
        Ticket t1 = new Ticket("Mai", 90);
        Ticket t2 = new Ticket("Dune", 120);
        System.out.println(t1.movie + " " + t1.price);
        System.out.println(t2.movie + " " + t2.price);
    }
}

class Ticket {

    String movie;
    int price;

    Ticket(String m, int p) {
        movie = m;
        price = p;
    }
}
```

```text
Mai 90
Dune 120
```

Hai dấu hiệu nhận ra hàm tạo:

- Tên **trùng khớp** với tên lớp.
- **Không có** kiểu trả về, kể cả `void`.

`new Ticket("Mai", 90)` làm ba việc: tạo đối tượng với các trường mặc định, chạy hàm tạo để điền dữ liệu, rồi đưa ra mũi tên tới đối tượng đó.

:::figure v1-8-2-h1
Đi từ trái sang phải theo thứ tự trong lớp đơn giản của bài.
:::

:::wrong Viết void trước hàm tạo
```java run
public class Main {

    public static void main(String[] args) {
        Ticket t = new Ticket();
        System.out.println(t.price);
    }
}

class Ticket {

    int price;

    void Ticket(int p) {
        price = p;
    }
}
```

```text
0
```
Có `void` thì nó thành một phương thức bình thường tình cờ trùng tên. Không ai gọi nó, nên giá vẫn là 0. Máy không báo lỗi gì.
:::

## 2. this: “của chính đối tượng này”

Đặt tham số trùng tên trường cho dễ đọc thì gặp rắc rối: tên gần nhất (tham số) **che** mất trường.

```java run
public class Main {

    public static void main(String[] args) {
        Box b = new Box(5);
        System.out.println(b.size);
    }
}

class Box {

    int size;

    Box(int size) {
        size = size;
    }
}
```

```text
0
```

`size = size` gán tham số cho chính nó. Trường không được đụng tới, vẫn là 0. Dùng `this` để chỉ rõ:

```java run
public class Main {

    public static void main(String[] args) {
        Box b = new Box(5);
        System.out.println(b.size);
    }
}

class Box {

    int size;

    Box(int size) {
        this.size = size;
    }
}
```

```text
5
```

`this.size` là trường **của đối tượng đang được tạo**, `size` trơn là tham số. Khi không trùng tên thì `this.` có thể bỏ.

:::figure v1-8-2-h2
this chỉ đúng field khi tham số cùng tên che khuất nó.
:::

## 3. Nhiều cách tạo

Hàm tạo nạp chồng được như phương thức. Dùng `this(...)` để hàm tạo này gọi hàm tạo kia, tránh chép lại code:

```java run
public class Main {

    public static void main(String[] args) {
        Drink a = new Drink("Tra", 700);
        Drink b = new Drink("Ca phe");
        System.out.println(a.name + " " + a.size);
        System.out.println(b.name + " " + b.size);
    }
}

class Drink {

    String name;
    int size;

    Drink(String name, int size) {
        this.name = name;
        this.size = size;
    }

    Drink(String name) {
        this(name, 500);
    }
}
```

```text
Tra 700
Ca phe 500
```

`this(...)` phải là **dòng đầu tiên** trong hàm tạo.

Nếu bạn **không** viết hàm tạo nào, Java tặng sẵn một cái rỗng `Ticket()`. Nhưng hễ đã viết một cái thì quà đó **biến mất**:

```java bad
public class Main {

    public static void main(String[] args) {
        Ticket t = new Ticket();
        System.out.println(t.price);
    }
}

class Ticket {

    int price;

    Ticket(int price) {
        this.price = price;
    }
}
```

```text
Main.java:4: error: constructor Ticket in class Ticket cannot be applied to given types;
        Ticket t = new Ticket();
                   ^
  required: int
  found:    no arguments
  reason: actual and formal argument lists differ in length
1 error
```

Đọc lỗi: lớp cần (`required`) một `int`, bạn đưa (`found`) không gì cả. Đây là điều tốt: không ai tạo được vé thiếu giá.

## 4. static: của chung cả lớp

Trường thường: mỗi đối tượng một bản riêng. Trường `static`: **một bản duy nhất** cho cả lớp.

```java run
public class Main {

    public static void main(String[] args) {
        Student a = new Student("An");
        Student b = new Student("Binh");
        Student c = new Student("Chi");
        System.out.println(a.name + " ma so " + a.id);
        System.out.println(c.name + " ma so " + c.id);
        System.out.println("Tong so: " + Student.count);
    }
}

class Student {

    static int count = 0;
    String name;
    int id;

    Student(String name) {
        this.name = name;
        count++;
        id = count;
    }
}
```

```text
An ma so 1
Chi ma so 3
Tong so: 3
```

`count` là bảng đếm treo ở cửa lớp học: ai vào cũng tăng cùng một con số. `id` là thẻ của từng người.

Gọi thành viên `static` qua **tên lớp**: `Student.count`, `Math.max(3, 5)`, `Integer.parseInt("5")`.

:::figure v1-8-2-h3
Hai price độc lập; created thuộc lớp, không có bản riêng cho từng vé.
:::

| | Thường (instance) | `static` |
|---|---|---|
| Thuộc về | từng đối tượng | cả lớp |
| Gọi | `a.name` | `Student.count` |
| Cần `new` trước? | có | không |
| Dùng `this` được? | có | **không** |
| Dùng cho | dữ liệu riêng | hằng số, bộ đếm chung, hàm tính thuần |

Phương thức `static` không gắn với đối tượng nào, nên không thể hỏi “tên của tôi”:

```java bad
public class Main {

    public static void main(String[] args) {
        Student.hello();
    }
}

class Student {

    String name = "An";

    static void hello() {
        System.out.println("Toi la " + name);
    }
}
```

```text
Main.java:13: error: non-static variable name cannot be referenced from a static context
        System.out.println("Toi la " + name);
                                       ^
1 error
```

`main` cũng là `static`. Vì vậy từ `main` muốn dùng trường và phương thức thường thì phải `new` một đối tượng trước.

## 5. Thứ tự lúc tạo đối tượng

1. Các trường nhận giá trị mặc định (0, `false`, `null`).
2. Các trường có gán sẵn (`int size = 1;`) được gán.
3. Thân hàm tạo chạy, có thể ghi đè.

```java run
public class Main {

    public static void main(String[] args) {
        Demo d = new Demo();
        System.out.println("xong: a=" + d.a + " b=" + d.b);
    }
}

class Demo {

    int a = 1;
    int b;

    Demo() {
        System.out.println("vao ham tao: a=" + a + " b=" + b);
        a = 10;
        b = 20;
    }
}
```

```text
vao ham tao: a=1 b=0
xong: a=10 b=20
```

Đối tượng sống chừng nào còn mũi tên đi tới được nó. Không còn ai giữ thì đủ điều kiện để bộ dọn rác thu hồi, xem [[v1-3-5]].

:::figure v1-8-2-h4
Khả năng thu gom không bảo đảm thời điểm bộ nhớ được thu hồi.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Viết void Box() để tạo hàm tạo. **Hãy sửa thế này:** Bỏ void; hàm tạo không có kiểu trả về.
- **Dễ viết nhầm:** Đã viết Box(int) nhưng vẫn nghĩ new Box() tự có. **Hãy sửa thế này:** Tự viết hàm tạo không tham số hoặc truyền đối số phù hợp.
- **Dễ viết nhầm:** Đặt trường nào cũng static cho dễ gọi. **Hãy sửa thế này:** Chỉ dùng static khi dữ liệu thật sự thuộc lớp và cần dùng chung.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Constructor / method | Cùng tên lớp, không kiểu trả về / có kiểu hoặc void. |
| this.field / parameter | Trạng thái đối tượng / biến trong frame. |
| Instance / static | Mỗi đối tượng / thuộc lớp. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tham số constructor {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Box b = new Box(5);
        System.out.print(b.size);
    }
}

class Box {

    int size;

    Box(int size) {
        this.size = size;
    }
}
```

:::solution
```text
5
```

size của đối tượng mới bắt đầu là 0. Tham số nhận 5, và this.size = size ghi 5 vào trường. Bởi vậy đọc b.size được 5.

**Kết quả để đối chiếu.** Chương trình in: `5`.
:::

:::

:::example Ví dụ 2 — Che khuất gây tự gán {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Box b = new Box(5);
        System.out.print(b.size);
    }
}

class Box {

    int size;

    Box(int size) {
        size = size;
    }
}
```

:::solution
```text
0
```

Trong size = size, cả hai tên đều chỉ tham số đang che trường cùng tên. Tham số tự gán lại chính nó; trường vẫn giữ 0. Sửa vế trái thành this.size mới ghi vào đối tượng.

**Kết quả để đối chiếu.** Chương trình in: `0`.
:::

:::

:::example Ví dụ 3 — Constructor mặc định {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Box b = new Box();
        System.out.print(b.size);
    }
}

class Box {

    int size;
}
```

:::solution
```text
0
```

Lớp Box không viết hàm tạo nào nên Java cung cấp hàm tạo mặc định không tham số. Field int chưa gán riêng nên nhận 0. Đây không phải quy tắc tự thêm Box() sau mọi hàm tạo có tham số.

**Kết quả để đối chiếu.** Chương trình in: `0`.
:::

:::

:::example Ví dụ 4 — Ủy quyền constructor {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Box a = new Box(),
            b = new Box(7);
        System.out.println(a.size);
        System.out.print(b.size);
    }
}

class Box {

    int size;

    Box() {
        this(1);
    }

    Box(int size) {
        this.size = size;
    }
}
```

:::solution
```text
1
7
```

Box() gọi this(1), nên a nhận size bằng 1. Box(7) nhận tham số 7 nên b có size riêng bằng 7. Hai cách tạo cùng dùng phần gán ở hàm tạo có tham số.

**Kết quả để đối chiếu.** Chương trình in: `1` rồi `7`.
:::

:::

:::example Ví dụ 5 — Static đếm thể hiện {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Ticket a = new Ticket(10),
            b = new Ticket(20);
        System.out.println(a.price + ":" + b.price);
        System.out.print(Ticket.created);
    }
}

class Ticket {

    static int created;
    int price;

    Ticket(int p) {
        price = p;
        created++;
    }
}
```

:::solution
```text
10:20
2
```

Lần tạo đầu đặt price của a là 10 và tăng created lên 1. Lần sau đặt price của b là 20 và tăng bộ đếm chung lên 2. a.price vẫn là 10 vì giá không khai báo static.

**Kết quả để đối chiếu.** Chương trình in: `10:20` rồi `2`.
:::

:::

:::example Ví dụ 6 — Field initializer trước thân {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Box b = new Box();
        System.out.print(b.size);
    }
}

class Box {

    int size = 2;

    Box() {
        size += 3;
    }
}
```

:::solution
```text
5
```

Trước thân hàm tạo, size được gán 2 tại dòng khai báo trường. Thân sau đó cộng thêm 3. Vì thế giá trị cuối là 5, không phải chỉ 3.

**Kết quả để đối chiếu.** Chương trình in: `5`.
:::

:::

:::example Ví dụ 7 — Cập nhật thể hiện không đổi hàng xóm {level=2 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Box a = new Box(4),
            b = new Box(9);
        a.grow();
        System.out.println(a.size);
        System.out.print(b.size);
    }
}

class Box {

    int size;

    Box(int n) {
        size = n;
    }

    void grow() {
        this.size++;
    }
}
```

:::solution
```text
5
9
```

a nhận size 4, b nhận 9. a.grow() dùng this của a để tăng riêng size của nó lên 5. Không có lời gọi tới b nên size của b vẫn là 9.

**Kết quả để đối chiếu.** Chương trình in: `5` rồi `9`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Kiểm hàm tạo đúng tên lớp và không có kiểu trả về.
2. Ghi giá trị mặc định, phần khởi tạo trường và việc thân hàm tạo làm.
3. Với tên trùng, chỉ rõ bên nào là this.field và bên nào là tham số.
4. Vẽ bảng riêng cho từng đối tượng và một ô riêng cho static.
5. Đi từng lần new và lời gọi; không tự đoán thời điểm thu gom rác.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Lớp Điểm {level=1}
Lớp `Point` có `x`, `y`, hàm tạo hai tham số, hàm tạo không tham số cho gốc tọa độ (0, 0), và phương thức `distanceToOrigin()`. Thử (3, 4).

:::hint
Khoảng cách = `Math.sqrt(x * x + y * y)`. Hàm tạo không tham số gọi `this(0, 0)`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(new Point(3, 4).distanceToOrigin());
        System.out.println(new Point().distanceToOrigin());
    }
}

class Point {

    int x;
    int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    Point() {
        this(0, 0);
    }

    double distanceToOrigin() {
        return Math.sqrt(x * x + y * y);
    }
}
```

```text
5.0
0.0
```
:::
:::

:::exercise Bài 2. Mã đơn tự tăng {level=2}
Lớp `Order` tự cấp mã `DH1`, `DH2`... mỗi khi tạo. Hàm tạo chỉ nhận số tiền. In mã và tiền của ba đơn.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        Order a = new Order(50);
        Order b = new Order(70);
        Order c = new Order(20);
        System.out.println(a.code + " " + a.money);
        System.out.println(b.code + " " + b.money);
        System.out.println(c.code + " " + c.money);
    }
}

class Order {

    static int next = 1;
    String code;
    int money;

    Order(int money) {
        this.money = money;
        code = "DH" + next;
        next++;
    }
}
```

```text
DH1 50
DH2 70
DH3 20
```

Nếu bỏ `static`, mỗi đơn có `next` riêng bằng 1 và cả ba đều mang mã `DH1`.
:::
:::

:::exercise Bài 3. Đoán kết quả {level=3}
```java
class Counter {

    static int total = 0;
    int mine = 0;

    void hit() {
        total++;
        mine++;
    }
}

// main
Counter a = new Counter();

Counter b = new Counter();

Counter c = a;

a.hit();

b.hit();

c.hit();

System.out.println(a.mine + " " + b.mine + " " + c.mine + " " + Counter.total);
```

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        Counter c = a;
        a.hit();
        b.hit();
        c.hit();
        System.out.println(
            a.mine + " " + b.mine + " " + c.mine + " " + Counter.total
        );
    }
}

class Counter {

    static int total = 0;
    int mine = 0;

    void hit() {
        total++;
        mine++;
    }
}
```

```text
2 1 2 3
```

Chỉ có hai đối tượng. `c.hit()` tăng `mine` của chính đối tượng mà `a` đang chỉ, nên `a.mine` là 2. `total` dùng chung nên đếm cả ba lần.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Lớp đã có Box(int x). Gọi new Box() có luôn được không?

:::answer Không
Không. Khi có hàm tạo do bạn khai báo, Java không tự thêm bản không tham số.
:::
:::
:::quiz Câu 2
Trường int x của đối tượng mới nhận gì trước khi bạn gán?

:::answer 0
Nhận 0 theo quy tắc giá trị mặc định của trường.
:::
:::
:::quiz Câu 3
B() gọi this(6), còn B(int n) gán x = n. Tạo new B() có x bằng gì?

:::answer 6
Bằng 6: hàm tạo đầu chuyển việc khởi tạo cho hàm tạo có tham số.
:::
:::
:::quiz Câu 4
Mỗi đối tượng có bản static field riêng không?

:::answer Không
Không. Trường static thuộc lớp trong ngữ cảnh nạp lớp đang xét.
:::
:::
:::quiz Câu 5
Bạn có thể dùng this trong phương thức static không?

:::answer Không
Không. Phương thức static không nhận một đối tượng this.
:::
:::
:::quiz Câu 6
Gán biến cuối cùng thành null có bảo đảm thu gom rác ngay không?

:::answer Không
Không. Đối tượng có thể trở nên không truy cập được, nhưng runtime quyết định khi nào thu gom.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Cần nhớ | Cách dùng |
|---|---|
| Hàm tạo | Cùng tên lớp, không kiểu trả về |
| Hàm tạo mặc định | Chỉ được tự cung cấp nếu không khai báo hàm tạo nào |
| this.field | Trường của đối tượng đang nhận thao tác |
| this(...) trong Java 21 | Đứng đầu hàm tạo, không gọi vòng |
| static | Thuộc lớp; không có this |
| Đủ điều kiện GC | Không có nghĩa được thu gom tức thì |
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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** count là static; value là trường riêng; mỗi lần new thành công trong ví dụ tăng count đúng một lần.

**Điều bạn có thể tin vào.** Mỗi đối tượng có value của mình nhưng cùng quan sát count thuộc lớp.

**Nếu làm sai điều kiện.** Nếu khai báo value là static, việc gán khi tạo đối tượng sau có thể ảnh hưởng số nhìn qua đối tượng trước.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Trường riêng được tạo cho từng đối tượng; trường static không được nhân một bản mỗi lần new. Hàm tạo dùng this để đi tới đối tượng mới và dùng tên lớp để đi tới dữ liệu chung.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-8-1]].
:::

## Nguồn đối chiếu

- [Javanotes9 §5.2](https://math.hws.edu/javanotes/c5/s2.html) — Đã mở: khởi tạo, constructor và thu gom rác.
- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
