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

:::summary Tóm tắt 1 phút
Lớp (class) mô tả dữ liệu và thao tác chung; đối tượng (object) là một thể hiện cụ thể có trạng thái riêng. Ta chọn lớp từ miền bài toán thay vì biến mọi danh từ thành lớp. Bài học nối đặc tả thực tế với fields, methods và sơ đồ đối tượng có thể kiểm thử.
:::
:::goals Học xong làm được
- Phân biệt lớp, đối tượng, trạng thái và hành vi.
- Chọn lớp và trách nhiệm cho miền nhỏ.
- Tạo hai đối tượng và giải thích trạng thái độc lập hoặc chia sẻ qua alias.
:::
:::recall Dùng lại kiến thức
Tham chiếu, stack/heap ở [[v1-3-5]] và [[v1-7-4]]; phương thức ở [[v1-6-1]].
:::
:::intuition Bức tranh lớn
Bản thiết kế đồng hồ giống lớp, mỗi chiếc đồng hồ giống đối tượng. Hai chiếc cùng có thao tác tick nhưng số phút có thể khác nhau. Ghi hai nhãn cho cùng chiếc không tạo thêm chiếc mới.
:::
:::figure v1-8-1-h1
Lớp dùng chung mô tả; giá trị count thuộc từng thể hiện.
:::

## 1. Lớp và thể hiện

:::definition Lớp và thể hiện
Lớp định nghĩa kiểu đối tượng cùng các fields và methods của nó. `new Counter()` tạo một thể hiện (instance), trả giá trị tham chiếu. Khai báo `Counter c;` chưa tạo đối tượng. Hai lần new thông thường tạo hai đối tượng riêng, dù ban đầu fields cùng giá trị. Dùng CamelCase cho tên lớp, lowerCamelCase cho biến/phương thức.
:::
:::figure v1-8-1-h2
Hành vi được mô tả bằng thay đổi trạng thái cụ thể, không chỉ tên method.
:::

## 2. Trạng thái và hành vi

:::definition Trạng thái và hành vi
Trạng thái (state) là tập giá trị fields tại một thời điểm. Hành vi (behavior) được biểu diễn bằng phương thức: truy vấn trả thông tin, lệnh thay đổi trạng thái. Ví dụ Counter có count, increment và getCount. Hành vi cần nêu tiền điều kiện, hậu điều kiện và các fields bị thay đổi; không chỉ liệt kê tên.
:::

## 3. Thành viên thể hiện và cách gọi

:::definition Thành viên thể hiện và cách gọi
Mỗi đối tượng có fields thể hiện riêng. Gọi `c.increment()` chọn đối tượng nhận (receiver) c; bên trong phương thức, this là tham chiếu tới đối tượng đó. Gọi phương thức thể hiện qua null ném NullPointerException. Tạm dùng fields public trong ví dụ quan sát trạng thái; thiết kế hoàn chỉnh sẽ dùng private ở [[v1-8-3]].
:::

## 4. Mô hình miền và trách nhiệm

:::definition Mô hình miền và trách nhiệm
Mô hình miền (domain model) chọn khái niệm liên quan đến yêu cầu và quan hệ của chúng. Quản lý mượn sách có Book, Member, Loan; Loan biết sách, người mượn và ngày trả. ConsoleUI chỉ đọc/in; không nên chứa toàn bộ quy tắc mượn. Chỉ tạo lớp khi cần trạng thái/hành vi hoặc trách nhiệm rõ; một ngày tháng có thể dùng kiểu sẵn có thay vì tự dựng lớp không cần thiết.
:::

## 5. Sơ đồ lớp và sơ đồ đối tượng

:::definition Sơ đồ lớp và sơ đồ đối tượng
Sơ đồ lớp ghi tên, kiểu fields, chữ ký phương thức và quan hệ. Sơ đồ đối tượng là ảnh chụp tại thời điểm chạy: tên đối tượng, giá trị fields, các tham chiếu. Một sơ đồ lớp Counter có thể ứng với nhiều đối tượng c1,c2. Không nhầm quan hệ has-a (chứa/tham chiếu thành phần) với cùng định danh đối tượng.
:::

## Quy tắc và vì sao đúng

:::theorem Trạng thái thể hiện độc lập
**Điều kiện.** a và b trỏ hai đối tượng riêng; field count là field thể hiện; thao tác chỉ thay this.count, không ghi thành viên dùng chung.

**Kết luận.** Gọi a.increment() thay count của a mà không đổi count của b.

**Nếu bỏ điều kiện.** Nếu b=a thì hai biến cùng đối tượng; nếu count là static thì nó thuộc lớp và được dùng chung.
:::
:::proof Giải thích quy tắc
Field thể hiện được gắn với từng đối tượng. Receiver của lời gọi xác định đối tượng có field được đọc/ghi; không có đường ghi tới đối tượng khác nếu thân phương thức không làm việc đó.
:::
:::figure v1-8-1-h3
Loan liên kết hai đối tượng theo trách nhiệm nghiệp vụ; tên lớp không thay cho giải thích quan hệ.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Đọc yêu cầu, liệt kê dữ liệu và quy tắc của miền.
2. Nhóm dữ liệu với hành vi chịu trách nhiệm bảo vệ chúng.
3. Viết skeleton lớp gồm fields có kiểu và method có hợp đồng.
4. Tạo đối tượng với dữ liệu mẫu, vẽ sơ đồ trạng thái trước/sau.
5. Test hai đối tượng riêng, alias và receiver null.
:::
:::figure v1-8-1-h4
Mỗi thao tác phải có kết quả có thể quan sát và kiểm.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tạo một đối tượng {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống tạo một đối tượng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Counter c = new Counter();

c.inc();

System.out.print(c.value);
```

:::solution 
**Nhận dạng.** new tạo thể hiện có field int mặc định0.

**Giải.**

1. Counter mới có value0.
2. inc tăng field receiver lên1.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `1`.
:::

:::
:::example Ví dụ 2 — Hai đối tượng riêng {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống hai đối tượng riêng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Counter a = new Counter(),
    b = new Counter();

a.inc();

a.inc();

System.out.println(a.value);

System.out.print(b.value);
```

:::solution 
**Nhận dạng.** Mỗi đối tượng có field thể hiện.

**Giải.**

1. a tăng hai lần thành2.
2. b chưa được gọi nên vẫn0.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `2` rồi `0`.
:::

:::
:::example Ví dụ 3 — Alias không tạo bản sao {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống alias không tạo bản sao.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Counter a = new Counter();

Counter b = a;

b.inc();

System.out.print(a.value);
```

:::solution 
**Nhận dạng.** Hai tên cùng receiver.

**Giải.**

1. b=a sao tham chiếu.
2. b.inc thay đối tượng mà a cũng trỏ đến.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `1`.
:::

:::
:::example Ví dụ 4 — Lệnh và truy vấn {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống lệnh và truy vấn.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Meter m = new Meter();

m.add(4);

m.add(3);

System.out.print(m.read());
```

:::solution 
**Nhận dạng.** add thay state, read chỉ trả state.

**Giải.**

1. State bắt đầu0.
2. Hai lệnh cộng4 rồi3; truy vấn trả7 không tăng thêm.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `7`.
:::

:::
:::example Ví dụ 5 — Chọn đối tượng nhận {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống chọn đối tượng nhận.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Lamp {

    boolean lit;

    void on() {
        lit = true;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Lamp a = new Lamp(),
    b = new Lamp();

b.on();

System.out.println(a.lit);

System.out.print(b.lit);
```

:::solution 
**Nhận dạng.** Receiver b quyết định field bị ghi.

**Giải.**

1. Hai field lit mặc địnhfalse.
2. b.on chỉ đặt b.lit=true.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `false` rồi `true`.
:::

:::
:::example Ví dụ 6 — Receiver null {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống receiver null.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Counter {

    int value;

    void inc() {
        value++;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Counter c = null;

c.inc();
```

:::solution 
**Nhận dạng.** Không có đối tượng nhận lời gọi.

**Giải.**

1. Khai báo c với null không tạo Counter.
2. Gọi method thể hiện không thể xác định field nên lỗi.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `NullPointerException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 7 — Mô hình hàng hóa {level=3 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống mô hình hàng hóa.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Item {

    int unitPrice, quantity;

    int total() {
        return unitPrice * quantity;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Item i = new Item();

i.unitPrice = 12;

i.quantity = 3;

System.out.print(i.total());
```

:::solution 
**Nhận dạng.** Item giữ dữ liệu và quy tắc tổng giá.

**Giải.**

1. Giá mỗi đơn vị12, số lượng3.
2. total tính12*3=36; UI không cần tự nhân lại.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `36`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Coi lớp là một đối tượng đang chạy. **Đúng:** Lớp là mô tả kiểu; new tạo thể hiện.
- **Sai:** Cứ có danh từ là tạo lớp. **Đúng:** Chọn theo trách nhiệm, dữ liệu và hành vi cần quản lý.
- **Sai:** b=a tạo đối tượng thứ hai. **Đúng:** Chỉ new hoặc thao tác tạo tương ứng mới tạo đối tượng mới.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Class / object | Mô tả kiểu / thể hiện cụ thể có trạng thái. |
| State / behavior | Giá trị fields / thao tác truy vấn hoặc thay đổi. |
| Class diagram / object diagram | Cấu trúc tổng quát / ảnh trạng thái tại lúc chạy. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Khái niệm | Mẫu |
|---|---|
| Tạo | Type x=new Type(...) |
| Field thể hiện | x.field thuộc đối tượng x trỏ tới |
| Gọi | receiver.method(args) |
| Truy vấn | Trả giá trị, tránh thay state nếu hợp đồng nói vậy |
| Mô hình miền | Dữ liệu + hành vi + trách nhiệm + quan hệ |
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
Hai lần new Counter() có nhất thiết cùng đối tượng?

:::answer Không
Mỗi lần tạo thể hiện riêng trong ví dụ thường này.
:::

:::
:::quiz Câu 2
int field chưa gán trong đối tượng nhận gì?

:::answer 0
Field có giá trị mặc định, khác biến cục bộ chưa gán.
:::

:::
:::quiz Câu 3
a và b cùng tham chiếu; b đổi state thì a thấy?

:::answer Có
Cả hai đi tới cùng đối tượng, không có hai state độc lập.
:::

:::
:::quiz Câu 4
Phương thức chỉ đọc thông tin gọi là gì?

:::answer Truy vấn (query)
Phân biệt với lệnh làm thay đổi state.
:::

:::
:::quiz Câu 5
Giá9, số lượng4 thì Item.total()?

:::answer 36
Nhân hai giá trị miền hợp lệ.
:::

:::
:::quiz Câu 6
Sơ đồ lớp có chứa giá trị count=7 của riêng c1 không?

:::answer Thông thường không
Đó thuộc sơ đồ đối tượng ở một thời điểm; sơ đồ lớp ghi kiểu và chữ ký.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
