---
id: v1-9-1
section: "9.1"
vol: 1
chapter: 9
title: Separation of Concerns
titleVi: Tách giao diện và logic nghiệp vụ
sessions: [43]
clo: [CLO4]
exams: [PT3]
tag: core
prereq: [v1-8-4]
next: [v1-9-2]
---

# 9.1 Tách giao diện và logic nghiệp vụ (Separation of Concerns)

:::summary Tóm tắt 1 phút
Chương8 bảo vệ trạng thái trong từng lớp; chương9 tách các trách nhiệm của toàn chương trình. UI đọc và trình bày dữ liệu, logic nghiệp vụ tính toán và bảo vệ quy tắc. Khi hai phần có hợp đồng rõ, bạn kiểm logic mà không phải nhập bàn phím và có thể đổi thông báo mà giữ nguyên kết quả.
:::
:::goals Học xong làm được
- Phân biệt kiểm cú pháp đầu vào ở UI với ràng buộc nghiệp vụ.
- Tách method tính toán khỏi Scanner và println.
- Kiểm cùng một logic qua dữ liệu trực tiếp và kịch bản console.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-8-4]].
:::
:::intuition Bức tranh lớn
Máy bán vé có bảng nút bấm và bộ phận tính giá. Đổi vị trí nút không nên thay giá vé. Tương tự, thay câu nhắc nhập không nên buộc sửa công thức tính trong lớp nghiệp vụ.
:::
:::figure v1-9-1-h1
Chỉ UI biết câu nhắc; logic biết quy tắc tính.
:::

## 1. Tách mối quan tâm

:::definition Tách mối quan tâm
Tách mối quan tâm (separation of concerns) chia chương trình theo các lý do thay đổi. UI chịu trách nhiệm giao tiếp; domain/service chịu trách nhiệm quy tắc. Một lớp có thể dùng lớp khác qua giao diện công khai nhưng không nên đọc/ghi fields nội bộ. Đọc thành lời: mỗi phần tập trung một vấn đề, liên lạc bằng dữ liệu có hợp đồng.
:::
:::figure v1-9-1-h2
Cùng service có thể được gọi từ UI và test mà không chờ nhập.
:::

## 2. Hợp đồng giữa UI và logic

:::definition Hợp đồng giữa UI và logic
Ví dụ PriceService.total(unitPrice,quantity) nhận dữ liệu đã parse, yêu cầu không âm và tính tổng; không tự gọi Scanner hoặc in thông báo. UI quyết định đọc một dòng, chuyển int, bắt lỗi phù hợp và trình bày. Điều kiện nghiệp vụ vẫn phải được logic kiểm, vì logic có thể được gọi từ nơi khác ngoài UI.
:::

## 3. Độ kết dính và phụ thuộc

:::definition Độ kết dính và phụ thuộc
Độ kết dính (cohesion) cao khi các fields/methods phục vụ cùng trách nhiệm; ghép nối (coupling) thấp khi chỉ phụ thuộc hợp đồng cần thiết. Không có nghĩa mọi method phải thành một lớp mới. Chia quá nhỏ mà mỗi lớp không có vai trò làm tăng khó đọc. Main chỉ dựng các đối tượng và gọi luồng ứng dụng khi chương trình đã đủ lớn.
:::

## 4. Kiểm thử độc lập và phụ thuộc đầu vào

:::definition Kiểm thử độc lập và phụ thuộc đầu vào
Method thuần (pure function) trả cùng kết quả cho cùng đối số và không có tác dụng phụ quan sát được; dễ test bằng lời gọi trực tiếp. Lớp giữ trạng thái cần tạo lại dữ liệu giữa các test độc lập. Truyền Scanner hoặc dữ liệu vào UI giúp chạy kịch bản chuỗi đầu vào cố định, tránh test phụ thuộc người gõ.
:::

## 5. Tổ chức mã và lỗi ở biên

:::definition Tổ chức mã và lỗi ở biên
UI chuyển chuỗi thành số, xử lý NumberFormatException hoặc Scanner mismatch; service từ chối đối số ngoài miền bằng IllegalArgumentException. Không bắt mọi Exception rồi giả vờ trả0 vì0 có thể là kết quả đúng. Ghi rõ hợp đồng lỗi và giữ nguyên state khi từ chối, nối với [[v1-10-1]].
:::

## Quy tắc và vì sao đúng

:::theorem Tách tính toán khỏi trình bày
**Điều kiện.** Hàm nghiệp vụ không đọc console, không in và không dùng trạng thái ngoài hợp đồng; UI gọi cùng hàm với cùng dữ liệu hợp lệ.

**Kết luận.** Đổi câu nhắc nhập hoặc cách định dạng UI không làm đổi giá trị nghiệp vụ trả về.

**Nếu bỏ điều kiện.** Nếu service tự gọi nextInt hoặc cộng thêm phụ phí từ biến UI ẩn, cùng lời gọi có thể cho hành vi khác và khó tái hiện.
:::
:::proof Giải thích quy tắc
Giá trị hàm chỉ phụ thuộc đối số/hợp đồng. Thay văn bản trình bày không thay các đối số và quy tắc tính thì không có nguyên nhân đổi kết quả.
:::
:::figure v1-9-1-h3
Phân biệt sai biểu diễn với sai ràng buộc nghiệp vụ.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Đánh dấu lệnh nhập/in và lệnh nghiệp vụ trong mã cũ.
2. Tách logic thành method/lớp với tham số, kết quả và điều kiện rõ.
3. Giữ parse/format ở UI, kiểm ràng buộc miền ở logic.
4. Chạy test trực tiếp logic trước rồi test kịch bản UI.
5. Đổi một chi tiết hiển thị và chạy lại cùng bộ test giá trị.
:::
:::figure v1-9-1-h4
Tách theo trách nhiệm rồi dùng cùng dữ liệu kiểm thay đổi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Logic tính độc lập {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống logic tính độc lập.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long total(int price, int qty) {
    if (price < 0 || qty < 0) throw new IllegalArgumentException();
    return (long) price * qty;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(total(12, 3));
```

:::solution 
**Nhận dạng.** Hàm không cần Scanner hoặc println bên trong.

**Giải.**

1. Giá12 nhân số lượng3.
2. Hàm trả36; main quyết định in.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `36`.
:::

:::
:::example Ví dụ 2 — Parse rồi gọi logic {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống parse rồi gọi logic.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long total(int p, int q) {
    if (p < 0 || q < 0) throw new IllegalArgumentException();
    return (long) p * q;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner sc = new Scanner("12 3");

int p = sc.nextInt(),
    q = sc.nextInt();

System.out.print(total(p, q));
```

:::solution 
**Nhận dạng.** UI chuyển biểu diễn thành dữ liệu có kiểu.

**Giải.**

1. Scanner tách hai token12,3.
2. Gọi cùng total như test trực tiếp, được36.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `36`.
:::

:::
:::example Ví dụ 3 — Dữ liệu sai biểu diễn {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống dữ liệu sai biểu diễn.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String raw = "abc";

try {
    int q = Integer.parseInt(raw);
    System.out.print(q);
}

catch(NumberFormatException e) {
    System.out.print("INVALID NUMBER");
}
```

:::solution 
**Nhận dạng.** Parse là trách nhiệm biên UI.

**Giải.**

1. abc không biểu diễn số nguyên.
2. Catch đúng loại lỗi và báo rõ, không thay bằng số0.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `INVALID NUMBER`.
:::

:::
:::example Ví dụ 4 — Dữ liệu sai nghiệp vụ {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống dữ liệu sai nghiệp vụ.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long total(int p, int q) {
    if (p < 0 || q < 0) throw new IllegalArgumentException();
    return (long) p * q;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(total(12, -1));
```

:::solution 
**Nhận dạng.** Parse được -1 nhưng miền số lượng không cho âm.

**Giải.**

1. Điều kiện q<0 đúng.
2. Logic từ chối, không tạo tổng âm.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 5 — Thay định dạng không đổi giá trị {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống thay định dạng không đổi giá trị.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static long total(int p, int q) {
    return (long) p * q;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
long value = total(9, 4);

System.out.println(value);

System.out.printf(Locale.ROOT, "Total: %d units", value);
```

:::solution 
**Nhận dạng.** Giá trị được tách khỏi cách trình bày.

**Giải.**

1. Tính một lần thành36.
2. Hai lệnh in dùng cùng value, chỉ khác nhãn.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `36` rồi `Total: 36 units`.
:::

:::
:::example Ví dụ 6 — Tạo state test độc lập {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống tạo state test độc lập.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Counter {

    private int n;

    void add(int x) {
        n += x;
    }

    int value() {
        return n;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Counter a = new Counter();

a.add(2);

Counter b = new Counter();

b.add(5);

System.out.println(a.value());

System.out.print(b.value());
```

:::solution 
**Nhận dạng.** Mỗi test có đối tượng riêng.

**Giải.**

1. a giữ2.
2. b bắt đầu0 rồi thêm5, không kế thừa state a.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `2` rồi `5`.
:::

:::
:::example Ví dụ 7 — UI nhận logic qua constructor {level=3 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống ui nhận logic qua constructor.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Service {

    int multiply(int a, int b) {
        return a * b;
    }
}

static class UI {

    private Scanner in;
    private Service s;

    UI(Scanner in, Service s) {
        this.in = in;
        this.s = s;
    }

    void run() {
        System.out.print(s.multiply(in.nextInt(), in.nextInt()));
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Service service = new Service();

UI ui = new UI(new Scanner("6 7"), service);

ui.run();
```

:::solution 
**Nhận dạng.** UI cộng tác với service thay vì chứa quy tắc.

**Giải.**

1. UI đọc6,7.
2. Service trả42; UI in kết quả.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `42`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Logic tự nhập/in để tiện. **Đúng:** Nhận tham số và trả kết quả, UI xử lý I/O.
- **Sai:** Chỉ UI kiểm miền nên service nhận gì cũng được. **Đúng:** Logic tự bảo vệ tiền điều kiện khi được gọi từ nơi khác.
- **Sai:** Catch lỗi rồi trả0 vô điều kiện. **Đúng:** Giữ hợp đồng lỗi rõ, không nhầm kết quả hợp lệ với lỗi.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| UI / logic | Đọc-parse-format / quy tắc và state miền. |
| Sai cú pháp đầu vào / sai miền | abc không phải int / -1 là int nhưng không hợp lệ. |
| Pure / stateful | Không side effect / kết quả phụ thuộc state được hợp đồng hóa. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-9-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Trách nhiệm | Đặt ở đâu |
|---|---|
| Scanner, println, định dạng | UI |
| Tính và ràng buộc nghiệp vụ | Model/service |
| Tạo và nối đối tượng | Main hoặc nơi khởi động |
| Kiểm độc lập | Gọi logic với dữ liệu cố định |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| separation of concerns | tách mối quan tâm |
| user interface | giao diện người dùng |
| program logic | logic chương trình |
| cohesion | độ kết dính |
| coupling | mức ghép nối |
| pure function | hàm thuần |

## Tự kiểm tra

:::quiz Câu 1
Scanner thuộc UI hay công thức tính giá?

:::answer UI
Nó xử lý giao tiếp đầu vào, không phải quy tắc giá.
:::

:::
:::quiz Câu 2
Service nhận số lượng âm có nên tự kiểm?

:::answer Có
Có thể được gọi từ nơi khác, không chỉ UI.
:::

:::
:::quiz Câu 3
total(7,5) giá trị nào?

:::answer 35
Hai đối số xác định quy tắc nhân; format không đổi giá trị.
:::

:::
:::quiz Câu 4
Đổi "Total" thành "Tổng" có cần đổi thuật toán?

:::answer Không
Đó là thay trình bày nếu ranh giới đã tách đúng.
:::

:::
:::quiz Câu 5
Dùng chung state giữa test có nguy cơ gì?

:::answer Test phụ thuộc thứ tự
Kết quả test sau có thể chịu tác dụng của test trước.
:::

:::
:::quiz Câu 6
Tách mọi dòng thành một lớp có luôn tốt?

:::answer Không
Cần trách nhiệm rõ; chia vụn thiếu mục đích làm khó theo dõi.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part6.2](https://java-programming.mooc.fi/part-6/2-separating-user-interface-from-program-logic/) — Đã tìm và đọc trang đúng URL: tách UI và logic, truyền Scanner và logic cho UI.
- [MOOC.fi Part6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở: tách mối quan tâm và trách nhiệm; phần này là tổng hợp ngắn.
