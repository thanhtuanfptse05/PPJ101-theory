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
        class Bottle {

            int amount;

            void fill(int ml) {
                amount += ml;
            }
        }
        Bottle first = new Bottle();
        Bottle second = new Bottle();
        first.fill(200);
        System.out.println("Chai 1: " + first.amount);
        System.out.println("Chai 2: " + second.amount);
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
:::recall Dùng lại kiến thức
Tham chiếu, stack/heap ở [[v1-3-5]] và [[v1-7-4]]; phương thức ở [[v1-6-1]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Bản thiết kế chai nước dùng được để làm nhiều chai. Mỗi chai có lượng nước riêng, dù đều có thao tác đổ thêm. Trong Java, lớp giống bản thiết kế; đối tượng giống từng chai thật.
:::
:::figure v1-8-1-h1
Lớp dùng chung mô tả; giá trị count thuộc từng thể hiện.
:::

## 1. Lớp và thể hiện

:::definition Lớp và thể hiện
Ở ví dụ mở đầu, Bottle là lớp (class); first và second là các biến trỏ tới hai đối tượng (object). Mỗi đối tượng là một thể hiện (instance) của lớp. new Counter() hay new Bottle() tạo một đối tượng, còn chỉ khai báo Counter c; chưa tạo gì. Hai lần new thường cho hai đối tượng riêng dù dữ liệu ban đầu bằng nhau. Tên lớp thường viết CamelCase, tên biến và phương thức viết lowerCamelCase.
:::
:::figure v1-8-1-h2
Hành vi được mô tả bằng thay đổi trạng thái cụ thể, không chỉ tên method.
:::

## 2. Trạng thái và hành vi

:::definition Trạng thái và hành vi
amount đang bằng bao nhiêu là trạng thái (state) của chai. fill làm gì là hành vi (behavior). Trong mã, dữ liệu thường nằm ở trường (field), hành vi nằm ở phương thức (method). Một phương thức có thể chỉ hỏi thông tin, hoặc làm thay đổi dữ liệu. Hãy nói rõ nó nhận gì, trả gì và sửa dữ liệu nào, chứ đừng chỉ học tên gọi.
:::

## 3. Thành viên thể hiện và cách gọi

:::definition Thành viên thể hiện và cách gọi
Khi viết c.increment(), c là đối tượng nhận lời gọi (receiver). Phương thức chạy trên đối tượng c đang trỏ tới; this bên trong phương thức chỉ đối tượng ấy. Mỗi đối tượng có các trường riêng. Nếu c là null thì không có đối tượng để gọi và sẽ có NullPointerException. Các trường chưa private trong ví dụ quan sát là bước học ban đầu; thiết kế bảo vệ dữ liệu nằm ở [[v1-8-3]].
:::

## 4. Mô hình miền và trách nhiệm

:::definition Mô hình miền và trách nhiệm
Muốn làm ứng dụng mượn sách, hãy bắt đầu từ câu hỏi dữ liệu nào đi với việc gì. Book giữ thông tin sách, Member giữ thông tin người mượn, Loan nối sách với người mượn và hạn trả. Cách chọn các khái niệm ấy gọi là mô hình miền (domain model). Không phải mọi danh từ đều cần một lớp mới; chỉ tạo khi nó có dữ liệu, thao tác hoặc trách nhiệm cần tách rõ. ConsoleUI nên lo nhập và in, không ôm mọi quy tắc mượn.
:::

## 5. Sơ đồ lớp và sơ đồ đối tượng

:::definition Sơ đồ lớp và sơ đồ đối tượng
Sơ đồ lớp cho biết lớp có trường kiểu gì, phương thức nào và quan hệ gì. Sơ đồ đối tượng giống ảnh chụp khi chương trình chạy: đối tượng nào có count bằng 2, biến nào trỏ tới nó. Một lớp Counter có thể tạo nhiều đối tượng với số đếm khác nhau. Có một thành phần (has-a) cũng khác với hai tên cùng trỏ một đối tượng; đừng gom hai quan hệ này làm một.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** a và b trỏ hai đối tượng riêng; count là trường thể hiện; thao tác chỉ sửa count của đối tượng nhận, không sửa dữ liệu dùng chung.

**Điều bạn có thể tin vào.** Gọi a.increment() làm a đổi mà b không đổi.

**Nếu làm sai điều kiện.** Nếu b = a thì chỉ có một đối tượng. Nếu count là static thì dữ liệu lại thuộc lớp và được dùng chung.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Mỗi đối tượng có ô count của mình. Lời gọi a.increment() chọn a làm người nhận, nên lệnh trong phương thức chỉ đến ô của a. Không có lệnh nào đi tới b thì b không tự đổi.
:::
:::figure v1-8-1-h3
Loan liên kết hai đối tượng theo trách nhiệm nghiệp vụ; tên lớp không thay cho giải thích quan hệ.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Đọc đề rồi liệt kê dữ liệu và các việc cần làm.
2. Nhóm dữ liệu với thao tác trực tiếp sử dụng hoặc bảo vệ chúng.
3. Viết lớp nhỏ với trường có kiểu và phương thức có nhiệm vụ rõ.
4. Tạo hai đối tượng mẫu, ghi dữ liệu trước và sau lời gọi.
5. Thử hai đối tượng riêng, hai biến cùng tham chiếu và biến null.
:::
:::figure v1-8-1-h4
Mỗi thao tác phải có kết quả có thể quan sát và kiểm.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tạo một đối tượng {level=1 dang=D1}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Counter c = new Counter();

c.inc();

System.out.print(c.value);
```

:::solution
new Counter() tạo một đối tượng có value int ban đầu là 0. inc tăng value của đối tượng ấy một lần, thành 1. Biến c giúp bạn gọi đúng đối tượng đó.

**Kết quả để đối chiếu.** Chương trình in: `1`.
:::

:::
:::example Ví dụ 2 — Hai đối tượng riêng {level=2 dang=D2}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Counter a = new Counter(),
    b = new Counter();

a.inc();

a.inc();

System.out.println(a.value);

System.out.print(b.value);
```

:::solution
a và b được tạo bởi hai lần new nên có hai value riêng. Hai lần gọi a.inc() làm a.value thành 2. Chưa có lời gọi nào tới b nên b.value vẫn là 0.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `0`.
:::

:::
:::example Ví dụ 3 — Alias không tạo bản sao {level=2 dang=D3}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Counter a = new Counter();

Counter b = a;

b.inc();

System.out.print(a.value);
```

:::solution
b = a chỉ chép tham chiếu. Khi b.inc() chạy, nó sửa đúng Counter mà a cũng trỏ tới. Vì vậy a.value đọc 1, không phải một số riêng của a.

**Kết quả để đối chiếu.** Chương trình in: `1`.
:::

:::
:::example Ví dụ 4 — Lệnh và truy vấn {level=2 dang=D4}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Meter {

    int total;

    void add(int x) {
        total += x;
    }

    int read() {
        return total;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Meter m = new Meter();

m.add(4);

m.add(3);

System.out.print(m.read());
```

:::solution
m.add(4) làm total từ 0 thành 4; add(3) làm nó thành 7. read chỉ trả số hiện có, không cộng thêm. Đây là cách phân biệt thao tác đổi dữ liệu với thao tác hỏi dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `7`.
:::

:::
:::example Ví dụ 5 — Chọn đối tượng nhận {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Lamp {

    boolean lit;

    void on() {
        lit = true;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Lamp a = new Lamp(),
    b = new Lamp();

b.on();

System.out.println(a.lit);

System.out.print(b.lit);
```

:::solution
Hai Lamp đều bắt đầu lit bằng false. b.on() chọn b làm người nhận và chỉ đặt b.lit thành true. a chưa được bật nên vẫn false.

**Kết quả để đối chiếu.** Chương trình in: `false` rồi `true`.
:::

:::
:::example Ví dụ 6 — Receiver null {level=2 dang=D6}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Counter c = null;

c.inc();
```

:::solution
Counter c = null chưa tạo Counter. Gọi c.inc() không có đối tượng nhận nên Java báo lỗi. Nó không tự tạo một Counter thay cho bạn.

**Kết quả để đối chiếu.** Phát sinh `NullPointerException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 7 — Mô hình hàng hóa {level=3 dang=D7}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Item {

    int unitPrice, quantity;

    int total() {
        return unitPrice * quantity;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Item i = new Item();

i.unitPrice = 12;

i.quantity = 3;

System.out.print(i.total());
```

:::solution
i giữ unitPrice bằng 12 và quantity bằng 3. i.total() dùng chính hai dữ liệu của i để tính 12 * 3 = 36. Người dùng lớp chỉ cần hỏi tổng, không phải tự nhân lại công thức ở nhiều nơi.

**Kết quả để đối chiếu.** Chương trình in: `36`.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-2]].
:::

## Mở lại khi quên cú pháp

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

## Nguồn đối chiếu

- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
