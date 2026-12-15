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
        class Ticket {

            int price;

            Ticket(int price) {
                this.price = price;
            }
        }
        int offer = 15;
        Ticket ticket = new Ticket(offer);
        System.out.println("Giá vé: " + ticket.price);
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
:::recall Dùng lại kiến thức
Ôn [[v1-8-1]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Mỗi vé nhận một giá riêng lúc phát hành, nhưng tổng số vé đã phát hành là con số chung. Cùng một lớp có thể cần cả dữ liệu riêng của vé và bộ đếm dùng chung; đừng tự đặt tất cả thành static.
:::
:::figure v1-8-2-h1
Đi từ trái sang phải theo thứ tự trong lớp đơn giản của bài.
:::

## 1. Cú pháp và vai trò constructor

:::definition Cú pháp và vai trò constructor
Trong new Ticket(15), phần Ticket(int price) được chọn là hàm tạo (constructor). Nó có cùng tên lớp và không có kiểu trả về, kể cả void. Viết void Ticket() sẽ tạo một phương thức thường chứ không phải hàm tạo. Nếu lớp thường không khai báo hàm tạo nào, trình biên dịch cung cấp hàm tạo mặc định không tham số với quyền phù hợp.
:::
:::figure v1-8-2-h2
this chỉ đúng field khi tham số cùng tên che khuất nó.
:::

## 2. Khởi tạo và this

:::definition Khởi tạo và this
Trường nhận giá trị mặc định trước, rồi các phần khởi tạo trường và thân hàm tạo của lớp đơn giản trong bài chạy. Với Box(int size), this.size là trường của đối tượng còn size là tham số. size = size chỉ gán tham số cho chính nó, không đi tới trường. this là đối tượng hiện tại, nên không dùng nó trong phương thức static.
:::

## 3. Constructor có tham số và ủy quyền

:::definition Constructor có tham số và ủy quyền
Nếu bạn đã viết Box(int size), Java không tự thêm Box(). Muốn tạo theo hai cách, bạn viết hai hàm tạo. Trong Java 21, this(...) để gọi hàm tạo khác của cùng lớp phải là câu lệnh đầu; không được tạo chuỗi gọi vòng. Ví dụ Box() có thể gọi this(1) để chọn kích thước mặc định. Bài này chưa yêu cầu bạn học kế thừa.
:::

## 4. Instance và static

:::definition Instance và static
Hai vé có thể có price khác nhau vì price là trường thể hiện (instance field). Ngược lại, static int created giữ bộ đếm thuộc lớp trong ngữ cảnh lớp được nạp đó. Hãy gọi Ticket.created để nhắc người đọc ai sở hữu dữ liệu. Phương thức static không có this; muốn đọc trường riêng của một vé, nó cần một đối tượng cụ thể.
:::

## 5. Vòng đời và khả năng thu gom

:::definition Vòng đời và khả năng thu gom
new tạo và khởi tạo đối tượng rồi trả tham chiếu để chương trình dùng. Khi không còn đường tham chiếu mạnh từ những nơi đang sống đi tới đối tượng, nó có thể được bộ thu gom rác (garbage collector) thu hồi. Đừng kết luận ra khỏi scope là đối tượng biến mất ngay, hoặc System.gc() bắt máy thu gom ngay. Sơ đồ heap là cách hiểu hoạt động, không khẳng định mọi tối ưu JIT bố trí bộ nhớ y hệt hình.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** count là static; value là trường riêng; mỗi lần new thành công trong ví dụ tăng count đúng một lần.

**Điều bạn có thể tin vào.** Mỗi đối tượng có value của mình nhưng cùng quan sát count thuộc lớp.

**Nếu làm sai điều kiện.** Nếu khai báo value là static, việc gán khi tạo đối tượng sau có thể ảnh hưởng số nhìn qua đối tượng trước.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Trường riêng được tạo cho từng đối tượng; trường static không được nhân một bản mỗi lần new. Hàm tạo dùng this để đi tới đối tượng mới và dùng tên lớp để đi tới dữ liệu chung.
:::
:::figure v1-8-2-h3
Hai price độc lập; created thuộc lớp, không có bản riêng cho từng vé.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Kiểm hàm tạo đúng tên lớp và không có kiểu trả về.
2. Ghi giá trị mặc định, phần khởi tạo trường và việc thân hàm tạo làm.
3. Với tên trùng, chỉ rõ bên nào là this.field và bên nào là tham số.
4. Vẽ bảng riêng cho từng đối tượng và một ô riêng cho static.
5. Đi từng lần new và lời gọi; không tự đoán thời điểm thu gom rác.
:::
:::figure v1-8-2-h4
Khả năng thu gom không bảo đảm thời điểm bộ nhớ được thu hồi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tham số constructor {level=1 dang=D1}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Box {

    int size;

    Box(int size) {
        this.size = size;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Box b = new Box(5);

System.out.print(b.size);
```

:::solution
size của đối tượng mới bắt đầu là 0. Tham số nhận 5, và this.size = size ghi 5 vào trường. Bởi vậy đọc b.size được 5.

**Kết quả để đối chiếu.** Chương trình in: `5`.
:::

:::
:::example Ví dụ 2 — Che khuất gây tự gán {level=2 dang=D2}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Box {

    int size;

    Box(int size) {
        size = size;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Box b = new Box(5);

System.out.print(b.size);
```

:::solution
Trong size = size, cả hai tên đều chỉ tham số đang che trường cùng tên. Tham số tự gán lại chính nó; trường vẫn giữ 0. Sửa vế trái thành this.size mới ghi vào đối tượng.

**Kết quả để đối chiếu.** Chương trình in: `0`.
:::

:::
:::example Ví dụ 3 — Constructor mặc định {level=2 dang=D3}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Box {

    int size;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Box b = new Box();

System.out.print(b.size);
```

:::solution
Lớp Box không viết hàm tạo nào nên Java cung cấp hàm tạo mặc định không tham số. Field int chưa gán riêng nên nhận 0. Đây không phải quy tắc tự thêm Box() sau mọi hàm tạo có tham số.

**Kết quả để đối chiếu.** Chương trình in: `0`.
:::

:::
:::example Ví dụ 4 — Ủy quyền constructor {level=2 dang=D4}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Box a = new Box(),
    b = new Box(7);

System.out.println(a.size);

System.out.print(b.size);
```

:::solution
Box() gọi this(1), nên a nhận size bằng 1. Box(7) nhận tham số 7 nên b có size riêng bằng 7. Hai cách tạo cùng dùng phần gán ở hàm tạo có tham số.

**Kết quả để đối chiếu.** Chương trình in: `1` rồi `7`.
:::

:::
:::example Ví dụ 5 — Static đếm thể hiện {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Ticket a = new Ticket(10),
    b = new Ticket(20);

System.out.println(a.price + ":" + b.price);

System.out.print(Ticket.created);
```

:::solution
Lần tạo đầu đặt price của a là 10 và tăng created lên 1. Lần sau đặt price của b là 20 và tăng bộ đếm chung lên 2. a.price vẫn là 10 vì giá không khai báo static.

**Kết quả để đối chiếu.** Chương trình in: `10:20` rồi `2`.
:::

:::
:::example Ví dụ 6 — Field initializer trước thân {level=2 dang=D6}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Box {

    int size = 2;

    Box() {
        size += 3;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Box b = new Box();

System.out.print(b.size);
```

:::solution
Trước thân hàm tạo, size được gán 2 tại dòng khai báo trường. Thân sau đó cộng thêm 3. Vì thế giá trị cuối là 5, không phải chỉ 3.

**Kết quả để đối chiếu.** Chương trình in: `5`.
:::

:::
:::example Ví dụ 7 — Cập nhật thể hiện không đổi hàng xóm {level=2 dang=D7}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Box a = new Box(4),
    b = new Box(9);

a.grow();

System.out.println(a.size);

System.out.print(b.size);
```

:::solution
a nhận size 4, b nhận 9. a.grow() dùng this của a để tăng riêng size của nó lên 5. Không có lời gọi tới b nên size của b vẫn là 9.

**Kết quả để đối chiếu.** Chương trình in: `5` rồi `9`.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-3]].
:::

## Mở lại khi quên cú pháp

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

## Nguồn đối chiếu

- [Javanotes9 §5.2](https://math.hws.edu/javanotes/c5/s2.html) — Đã mở: khởi tạo, constructor và thu gom rác.
- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
