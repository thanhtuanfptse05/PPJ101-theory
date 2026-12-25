---
id: v1-8-1
section: "8.1"
vol: 1
chapter: 8
title: State and Behavior
titleVi: Trạng thái, hành vi và mô hình miền
sessions: [39]
clo: [CLO8]
exams: [PT3]
tag: core
prereq: [v1-7-4]
next: [v1-8-2]
---

# 8.1 Trạng thái, hành vi và mô hình miền (State and Behavior)

## Thử ngay · Hai chai nước có lượng nước riêng

Có hai chai mới đều chưa có nước. Bạn đổ 200 ml vào chai đầu. Hãy đoán chai thứ hai có tự đầy theo không.

```java
public class Main {

    public static void main(String[] args) {
        Bottle first = new Bottle();
        Bottle second = new Bottle();
        first.fill(200);
        System.out.println("Chai 1: " + first.amount);
        System.out.println("Chai 2: " + second.amount);
    }
}

class Bottle {

    int amount;

    void fill(int ml) {
        amount += ml;
    }
}
```

```text
Chai 1: 200
Chai 2: 0
```

Bottle mô tả mỗi chai có amount và thao tác fill. Hai lần new tạo hai chai riêng; amount của mỗi chai int mới bắt đầu bằng 0.

first.fill(200) chỉ cộng 200 vào chai first. second chưa nhận lời gọi nào nên vẫn là 0. Hai chai dùng chung cách hoạt động, không dùng chung lượng nước.

**Thử sửa.** Đổi `first.fill(200);` thành `second.fill(200);`. Đổi đối tượng được gọi thì chai nào có nước?

```text
Chai 1: 0
Chai 2: 200
```

Lời gọi giờ gửi tới second nên amount của second tăng. Từ đây bạn có thể phân biệt lớp mô tả chung với từng đối tượng có dữ liệu riêng.

:::summary Bài này giúp bạn làm gì?
Một lớp mô tả dữ liệu và các thao tác đi cùng dữ liệu. Một đối tượng là một thứ cụ thể được tạo theo lớp đó. Bài này giúp bạn đọc được lời gọi gửi cho đối tượng nào và dữ liệu của ai thay đổi.
:::

:::goals Học xong, bạn tự làm được
- Phân biệt lớp với đối tượng bằng ví dụ tự chạy.
- Tìm dữ liệu và thao tác cần giữ cùng nhau.
- Vẽ hai đối tượng riêng và nhận ra hai biến cùng trỏ một đối tượng.
:::

:::intuition Hình dung trước khi đọc tên gọi
Bản thiết kế chai nước dùng được để làm nhiều chai. Mỗi chai có lượng nước riêng, dù đều có thao tác đổ thêm. Trong Java, lớp giống bản thiết kế; đối tượng giống từng chai thật.
:::

## 1. Vấn đề: dữ liệu đi lạc nhau

Quản lý điểm bằng các mảng song song:

```java
String[] names = { "An", "Binh" };
int[] scores = { 7, 9 };
```

Xóa một tên mà quên xóa điểm là lệch hết. Thêm số điện thoại lại phải thêm một mảng nữa. Thứ bạn muốn thật ra là **một** thứ gọi là “sinh viên”, gồm tên và điểm **đi cùng nhau**.

**Lớp** (class) cho phép tự định nghĩa một kiểu dữ liệu mới như vậy:

```java run
public class Main {

    public static void main(String[] args) {
        Student a = new Student();
        a.name = "An";
        a.score = 7;
        Student b = new Student();
        b.name = "Binh";
        b.score = 9;
        System.out.println(a.name + " " + a.score);
        System.out.println(b.name + " " + b.score);
    }
}

class Student {

    String name;
    int score;
}
```

```text
An 7
Binh 9
```

- `class Student { ... }` là **bản thiết kế**. Bản thân nó chưa phải một sinh viên nào.
- `new Student()` tạo ra một sinh viên cụ thể, gọi là **đối tượng** (object).
- `name`, `score` là **trường** (field): dữ liệu mà mỗi đối tượng có riêng.
- Dấu chấm đọc là “của”: `a.name` là “tên của a”.

Một khuôn bánh làm ra nhiều cái bánh. Rắc đường lên một cái thì cái kia không ngọt theo.

:::figure v1-8-1-h1
Lớp dùng chung mô tả; giá trị count thuộc từng thể hiện.
:::

:::wrong Chỉ khai báo, chưa tạo
```java run
public class Main {

    public static void main(String[] args) {
        Student s = null;
        s.name = "An";
        System.out.println(s.name);
    }
}

class Student {

    String name;
}
```

```text
Exception in thread "main" java.lang.NullPointerException: Cannot assign field "name" because "s" is null
	at Main.main(Main.java:5)
```
Khai báo biến `Student s` mới tạo ra **mũi tên**, chưa có sinh viên nào. Phải có `new Student()` thì mới có thứ để gán tên.
:::

## 2. Đối tượng còn biết làm việc

Dữ liệu và thao tác trên dữ liệu đó nên ở cùng một chỗ. Phương thức viết trong lớp dùng thẳng được các trường:

```java run
public class Main {

    public static void main(String[] args) {
        Bottle mine = new Bottle();
        Bottle yours = new Bottle();
        mine.fill(200);
        mine.fill(100);
        System.out.println("mine : " + mine.amount + ", rong? " + mine.isEmpty());
        System.out.println("yours: " + yours.amount + ", rong? " + yours.isEmpty());
    }
}

class Bottle {

    int amount;

    void fill(int ml) {
        amount = amount + ml;
    }

    boolean isEmpty() {
        return amount == 0;
    }
}
```

```text
mine : 300, rong? false
yours: 0, rong? true
```

`mine.fill(200)` đọc là: “nhờ **mine** thực hiện `fill` với 200”. Bên trong `fill`, `amount` chính là `amount` **của đối tượng được gọi**. Vì vậy `yours` không bị ảnh hưởng.

Hai khái niệm trong đề thi:

- **Trạng thái** (state): giá trị các trường lúc này. `mine` đang có 300 ml.
- **Hành vi** (behavior): những việc đối tượng làm được. `fill`, `isEmpty`.

Để ý các phương thức này **không có** `static`. Có `static` thì thuộc về lớp, không có thì phải gọi qua một đối tượng cụ thể.

:::figure v1-8-1-h2
Hành vi được mô tả bằng thay đổi trạng thái cụ thể, không chỉ tên method.
:::

## 3. Biến đối tượng là mũi tên

Mọi điều đã học về mảng đều đúng với đối tượng:

```java run
public class Main {

    public static void main(String[] args) {
        Bottle a = new Bottle();
        Bottle b = a;
        Bottle c = new Bottle();
        b.amount = 500;
        System.out.println(a.amount + " " + b.amount + " " + c.amount);
        System.out.println((a == b) + " " + (a == c));
    }
}

class Bottle {

    int amount;
}
```

```text
500 500 0
true false
```

Chạy từng dòng sẽ thấy `a` và `b` cùng là `Bottle#1`, còn `c` là `Bottle#2`. Đếm số lần `new` là biết có bao nhiêu đối tượng: ở đây là **hai**, dù có ba biến.

Trường chưa gán có giá trị mặc định giống ô mảng: số là 0, `boolean` là `false`, `String` là `null`.

## 4. Phương thức tính từ trạng thái

Đừng lưu thứ có thể tính ra được. Nếu lưu `total` trong một trường, đổi `quantity` mà quên cập nhật `total` là sai.

```java run
public class Main {

    public static void main(String[] args) {
        Item pen = new Item();
        pen.name = "But";
        pen.price = 5;
        pen.quantity = 3;
        System.out.println(pen.name + ": " + pen.total());
        pen.addMore(2);
        System.out.println(pen.name + ": " + pen.total());
    }
}

class Item {

    String name;
    int price;
    int quantity;

    int total() {
        return price * quantity;
    }

    void addMore(int n) {
        quantity += n;
    }
}
```

```text
But: 15
But: 25
```

Có hai loại phương thức nên phân biệt: loại chỉ **hỏi** (`total`) và loại làm **thay đổi** (`addMore`). Nên để mỗi phương thức chỉ thuộc một loại.

:::figure v1-8-1-h4
Mỗi thao tác phải có kết quả có thể quan sát và kiểm.
:::

## 5. Từ đề bài tìm ra lớp

Đề: “Thư viện quản lý **sách** và **thành viên**. Mỗi lần **mượn** ghi ai mượn sách nào, hạn trả ngày nào.”

1. Gạch chân **danh từ** quan trọng: sách, thành viên, lượt mượn → ứng viên cho lớp.
2. Với mỗi lớp hỏi “**nó biết gì?**” → trường.
3. Hỏi “**nó làm được gì?**” → phương thức.

| Lớp | Biết gì | Làm gì |
|---|---|---|
| `Book` | mã, tên, đang cho mượn? | cho mượn, trả lại |
| `Member` | mã, tên | |
| `Loan` | sách nào, ai mượn, hạn trả | có quá hạn không? |

“Hạn trả ngày nào” cũng là danh từ nhưng chỉ là một **trường** của `Loan`, vì nó không có dữ liệu hay hành vi riêng. Tập hợp các lớp mô tả bài toán gọi là **mô hình miền** (domain model).

:::figure v1-8-1-h3
Loan liên kết hai đối tượng theo trách nhiệm nghiệp vụ; tên lớp không thay cho giải thích quan hệ.
:::

Khi vẽ: **sơ đồ lớp** ghi kiểu và phương thức (bản thiết kế), **sơ đồ đối tượng** ghi giá trị cụ thể tại một thời điểm (ảnh chụp).

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Coi lớp là một đối tượng đã có dữ liệu. **Hãy sửa thế này:** Lớp là mô tả; hãy tìm new để biết lúc tạo đối tượng.
- **Dễ viết nhầm:** Gặp danh từ nào cũng lập lớp. **Hãy sửa thế này:** Hỏi dữ liệu và trách nhiệm của nó có đáng tách riêng không.
- **Dễ viết nhầm:** Nghĩ b = a tạo thêm một bản sao. **Hãy sửa thế này:** Nó chỉ chép tham chiếu; muốn đối tượng mới cần thao tác tạo phù hợp.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Class / object | Mô tả kiểu / thể hiện cụ thể có trạng thái. |
| State / behavior | Giá trị fields / thao tác truy vấn hoặc thay đổi. |
| Class diagram / object diagram | Cấu trúc tổng quát / ảnh trạng thái tại lúc chạy. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tạo một đối tượng {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Counter c = new Counter();
        c.inc();
        System.out.print(c.value);
    }
}

class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

:::solution
```text
1
```

new Counter() tạo một đối tượng có value int ban đầu là 0. inc tăng value của đối tượng ấy một lần, thành 1. Biến c giúp bạn gọi đúng đối tượng đó.

**Kết quả để đối chiếu.** Chương trình in: `1`.
:::

:::

:::example Ví dụ 2 — Hai đối tượng riêng {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Counter a = new Counter(),
            b = new Counter();
        a.inc();
        a.inc();
        System.out.println(a.value);
        System.out.print(b.value);
    }
}

class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

:::solution
```text
2
0
```

a và b được tạo bởi hai lần new nên có hai value riêng. Hai lần gọi a.inc() làm a.value thành 2. Chưa có lời gọi nào tới b nên b.value vẫn là 0.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `0`.
:::

:::

:::example Ví dụ 3 — Alias không tạo bản sao {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = a;
        b.inc();
        System.out.print(a.value);
    }
}

class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

:::solution
```text
1
```

b = a chỉ chép tham chiếu. Khi b.inc() chạy, nó sửa đúng Counter mà a cũng trỏ tới. Vì vậy a.value đọc 1, không phải một số riêng của a.

**Kết quả để đối chiếu.** Chương trình in: `1`.
:::

:::

:::example Ví dụ 4 — Lệnh và truy vấn {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Meter m = new Meter();
        m.add(4);
        m.add(3);
        System.out.print(m.read());
    }
}

class Meter {

    int total;

    void add(int x) {
        total += x;
    }

    int read() {
        return total;
    }
}
```

:::solution
```text
7
```

m.add(4) làm total từ 0 thành 4; add(3) làm nó thành 7. read chỉ trả số hiện có, không cộng thêm. Đây là cách phân biệt thao tác đổi dữ liệu với thao tác hỏi dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `7`.
:::

:::

:::example Ví dụ 5 — Chọn đối tượng nhận {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Lamp a = new Lamp(),
            b = new Lamp();
        b.on();
        System.out.println(a.lit);
        System.out.print(b.lit);
    }
}

class Lamp {

    boolean lit;

    void on() {
        lit = true;
    }
}
```

:::solution
```text
false
true
```

Hai Lamp đều bắt đầu lit bằng false. b.on() chọn b làm người nhận và chỉ đặt b.lit thành true. a chưa được bật nên vẫn false.

**Kết quả để đối chiếu.** Chương trình in: `false` rồi `true`.
:::

:::

:::example Ví dụ 6 — Receiver null {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Counter c = null;
        c.inc();
    }
}

class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.NullPointerException: Cannot invoke "Counter.inc()" because "c" is null
	at Main.main(Main.java:5)
```

Counter c = null chưa tạo Counter. Gọi c.inc() không có đối tượng nhận nên Java báo lỗi. Nó không tự tạo một Counter thay cho bạn.

**Kết quả để đối chiếu.** Phát sinh `NullPointerException` trước khi hoàn tất thao tác.
:::

:::

:::example Ví dụ 7 — Mô hình hàng hóa {level=3 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Item i = new Item();
        i.unitPrice = 12;
        i.quantity = 3;
        System.out.print(i.total());
    }
}

class Item {

    int unitPrice, quantity;

    int total() {
        return unitPrice * quantity;
    }
}
```

:::solution
```text
36
```

i giữ unitPrice bằng 12 và quantity bằng 3. i.total() dùng chính hai dữ liệu của i để tính 12 * 3 = 36. Người dùng lớp chỉ cần hỏi tổng, không phải tự nhân lại công thức ở nhiều nơi.

**Kết quả để đối chiếu.** Chương trình in: `36`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Đọc đề rồi liệt kê dữ liệu và các việc cần làm.
2. Nhóm dữ liệu với thao tác trực tiếp sử dụng hoặc bảo vệ chúng.
3. Viết lớp nhỏ với trường có kiểu và phương thức có nhiệm vụ rõ.
4. Tạo hai đối tượng mẫu, ghi dữ liệu trước và sau lời gọi.
5. Thử hai đối tượng riêng, hai biến cùng tham chiếu và biến null.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Hình chữ nhật {level=1}
Viết lớp `Rectangle` có `width`, `height`, phương thức `area()` và `perimeter()`. Tạo hai hình khác nhau và in kết quả.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        Rectangle r1 = new Rectangle();
        r1.width = 4;
        r1.height = 3;
        Rectangle r2 = new Rectangle();
        r2.width = 10;
        r2.height = 1;
        System.out.println(r1.area() + " " + r1.perimeter());
        System.out.println(r2.area() + " " + r2.perimeter());
    }
}

class Rectangle {

    int width;
    int height;

    int area() {
        return width * height;
    }

    int perimeter() {
        return 2 * (width + height);
    }
}
```

```text
12 14
10 22
```

`area()` không cần tham số, vì đối tượng đã biết chiều dài và chiều rộng của chính nó.
:::
:::

:::exercise Bài 2. Công tắc đèn {level=2}
Lớp `Lamp` có `boolean on` và `int switched` (số lần bấm). Phương thức `toggle()` đổi trạng thái và tăng số lần bấm. Bấm đèn phòng khách 3 lần, đèn bếp 0 lần.

:::hint
Đổi đúng thành sai và ngược lại: `on = !on;`
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        Lamp living = new Lamp();
        Lamp kitchen = new Lamp();
        living.toggle();
        living.toggle();
        living.toggle();
        System.out.println(
            "Phong khach: " + living.on + ", bam " + living.switched
        );
        System.out.println("Bep: " + kitchen.on + ", bam " + kitchen.switched);
    }
}

class Lamp {

    boolean on;
    int switched;

    void toggle() {
        on = !on;
        switched++;
    }
}
```

```text
Phong khach: true, bam 3
Bep: false, bam 0
```
:::
:::

:::exercise Bài 3. Phân tích đề {level=2}
“Rạp phim có nhiều **suất chiếu**. Mỗi suất chiếu một phim, có giờ chiếu và số ghế còn trống. Khách mua vé cho một suất, hết ghế thì không bán.” Liệt kê lớp, trường, phương thức. Viết lớp quan trọng nhất.

:::solution
Lớp `Showtime` biết tên phim, giờ chiếu, số ghế trống; làm được việc bán vé.

```java run
public class Main {

    public static void main(String[] args) {
        Showtime s = new Showtime();
        s.movie = "Mai";
        s.time = "19:30";
        s.seats = 5;
        System.out.println(s.sell(3) + ", con " + s.seats);
        System.out.println(s.sell(3) + ", con " + s.seats);
    }
}

class Showtime {

    String movie;
    String time;
    int seats;

    boolean sell(int count) {
        if (count <= 0 || count > seats) {
            return false;
        }
        seats -= count;
        return true;
    }
}
```

```text
true, con 2
false, con 2
```

Quy tắc “hết ghế không bán” nằm trong chính `Showtime`, nên mọi nơi gọi đều phải tuân theo.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Hai lần new Counter() có chắc là cùng một Counter không?

:::answer Không
Không. Mỗi lần tạo một đối tượng riêng trong ví dụ này.
:::
:::
:::quiz Câu 2
Một trường int chưa gán trong đối tượng mới có gì?

:::answer 0
Có giá trị mặc định 0. Đừng áp dụng điều này cho biến cục bộ chưa được gán.
:::
:::
:::quiz Câu 3
a và b trỏ cùng đối tượng, b sửa dữ liệu thì a có thấy không?

:::answer Có
Có. Hai biến dẫn tới cùng dữ liệu, không phải hai bộ dữ liệu riêng.
:::
:::
:::quiz Câu 4
Phương thức chỉ đọc thông tin mà không đổi dữ liệu thường được gọi là gì?

:::answer Truy vấn (query)
Là truy vấn (query). Hãy phân biệt nó với thao tác làm trạng thái đổi.
:::
:::
:::quiz Câu 5
Một món giá 9, số lượng 4 thì total bằng gì?

:::answer 36
Bằng 9 * 4 = 36, với dữ liệu nằm trong miền phép tính.
:::
:::
:::quiz Câu 6
Số count = 7 của một Counter cụ thể nên ghi ở sơ đồ nào?

:::answer Thông thường không
Sơ đồ đối tượng tại một thời điểm. Sơ đồ lớp chỉ mô tả trường và kiểu của nó.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Muốn nhận biết | Hãy nhìn |
|---|---|
| Lớp | Mô tả trường và phương thức |
| Tạo đối tượng | new Type(...) |
| Đọc trường | x.field thuộc đối tượng x đang trỏ |
| Gọi thao tác | x.method(...) |
| Trạng thái | Các giá trị trường tại thời điểm đó |
| Mô hình miền | Dữ liệu, thao tác, trách nhiệm và quan hệ |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| class | lớp |
| object | đối tượng |
| instance | thể hiện |
| state | trạng thái |
| behavior | hành vi |
| receiver | đối tượng nhận |
| domain model | mô hình miền |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** a và b trỏ hai đối tượng riêng; count là trường thể hiện; thao tác chỉ sửa count của đối tượng nhận, không sửa dữ liệu dùng chung.

**Điều bạn có thể tin vào.** Gọi a.increment() làm a đổi mà b không đổi.

**Nếu làm sai điều kiện.** Nếu b = a thì chỉ có một đối tượng. Nếu count là static thì dữ liệu lại thuộc lớp và được dùng chung.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Mỗi đối tượng có ô count của mình. Lời gọi a.increment() chọn a làm người nhận, nên lệnh trong phương thức chỉ đến ô của a. Không có lệnh nào đi tới b thì b không tự đổi.
:::
:::

:::recall Dùng lại kiến thức
Tham chiếu, stack/heap ở [[v1-3-5]] và [[v1-7-4]]; phương thức ở [[v1-6-1]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
