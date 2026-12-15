---
id: v1-4-3
section: "4.3"
vol: 1
chapter: 4
title: Switch and String Comparison
titleVi: Switch và so sánh chuỗi
sessions: [20]
clo: [CLO1, CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-4-2]
next: [v1-4-4]
---

# 4.3 Switch và so sánh chuỗi (Switch and String Comparison)

:::summary Tóm tắt 1 phút
switch chọn theo một giá trị rời rạc; so sánh String cần phân biệt nội dung và tham chiếu. Bài này trình bày switch dấu hai chấm, fall-through, dạng mũi tên và switch expression chuẩn Java 21. Sơ đồ tham chiếu giải thích vì sao == có thể sai cho hai chuỗi cùng chữ.
:::
:::goals Học xong làm được
- Viết switch đủ trường hợp và default.
- Giải thích break, fall-through, arrow và yield.
- Dùng equals để so chuỗi và xử lý null có chủ ý.
:::
:::recall Dùng lại kiến thức
Chuỗi bất biến và chỉ số ở [[v1-3-3]]; lựa chọn theo điều kiện ở [[v1-4-2]].
:::
:::intuition Bức tranh lớn
switch giống bảng tra một mã menu: mã 1 mở mụcA, mã 2 mở mụcB. if phù hợp câu hỏi về miền “lớn hơn”; switch phù hợp nhãn bằng nhau. Hai tờ giấy ghi cùng chữ có thể là hai tờ khác nhau: equals hỏi chữ, == hỏi có phải cùng tờ.
:::
:::figure v1-4-3-h1
Các nhãn là giá trị rời rạc; khoảng điểm nên dùng if.
:::

## 1. Switch truyền thống

:::definition Switch truyền thống
Với miền cơ bản bài học: selector int/byte/short/char, wrapper tương ứng, String hoặc enum. case truyền thống dùng nhãn hằng phù hợp; không dùng khoảng `case x>5`. Khi chọn case có dấu :, chương trình tiếp tục xuống nhóm sau nếu chưa break/return/throw. default xử lý mã không khớp. long, float, double, boolean không phải selector cơ bản cho switch Java 21 này.
:::
:::figure v1-4-3-h2
Hình có hai đối tượng chứ không chỉ hai tên biến.
:::

## 2. Fall-through và break

:::definition Fall-through và break
Fall-through là tiếp tục chạy xuống case sau trong switch dấu hai chấm. Nó có thể dùng để gộp trường hợp nhưng dễ gây lỗi. break không nhãn kết thúc switch gần nhất nếu switch là cấu trúc breakable gần nhất. Một switch nằm trong vòng lặp: break trong switch không tự thoát vòng lặp.
:::

## 3. Mũi tên, biểu thức và yield

:::definition Mũi tên, biểu thức và yield
`case 1 -> ...` không fall-through sang case khác. Switch expression trả giá trị, ví dụ `int fee=switch(code){case 1 -> 20;default -> 0;};`; phải bao phủ đủ khả năng. Nếu nhánh là block có nhiều lệnh, dùng yield để đưa giá trị ra expression. Không trộn nhóm : và -> trong cùng switch block. Không dùng preview pattern để học phần cơ bản.
:::

## 4. Đồng nhất và bằng nội dung

:::definition Đồng nhất và bằng nội dung
a==b so giá trị tham chiếu. a.equals(b) so nội dung theo String, với a không null. Literal có thể được intern dùng chung, nên == đôi lúc true không chứng minh đó là cách so nội dung. Dùng Objects.equals(a, b) nếu cả hai có thể null; literal.equals(value) khi chỉ value có thể null.
:::

## 5. Null và dữ liệu menu

:::definition Null và dữ liệu menu
Switch String thông thường không có case null sẽ ném NullPointerException nếu selector null; default không tự bắt null. Java 21 cho case null trong switch nâng cao, nhưng guard trước là cách rõ trong phạm vi nhập console. Khi chọn theo nội dung String, switch dùng quy tắc nội dung, không đòi cùng tham chiếu.
:::

## Quy tắc và vì sao đúng

:::theorem Lựa chọn không fall-through với arrow
**Điều kiện.** Selector được đánh giá bình thường và có case khớp hoặc default; nhánh dùng ->.

**Kết luận.** Chỉ nhánh được chọn thực hiện; không chạy tiếp nhánh sau. Với String, nhãn khớp theo nội dung.

**Nếu bỏ điều kiện.** Trong dạng :, bỏ break có thể in nhiều nhánh; selector null không guard và không case null có thể ném lỗi trước default.
:::
:::proof Giải thích quy tắc
Quy tắc switch rule mũi tên giới hạn hành động trong nhánh. Khác nhóm statement dấu:, nó không dùng việc rơi qua nhóm tiếp theo.
:::
:::figure v1-4-3-h3
Mũi tên chặn fall-through theo cấu trúc.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định miền selector và cần statement hay giá trị expression.
2. Chọn arrow khi không cần fall-through.
3. Liệt kê case và default/guard invalid.
4. Nếu dùng :, kiểm break cho từng đường đi.
5. Test mọi nhãn, default và null nếu hợp đồng cho phép.
:::
:::figure v1-4-3-h4
Phân loại câu hỏi trước khi chọn toán tử.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Switch dấu hai chấm {level=1 dang=D1}
Mã 2 chọn hành động nào?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int code = 2;

switch (code) {
    case 1:
        System.out.print("add");
        break;
    case 2:
        System.out.print("list");
        break;
    default:
        System.out.print("invalid");
}
```

:::solution 
**Nhận dạng.** Bảng tra có break.

**Giải.**

1. Selector 2 khớp case 2.
2. In list rồi break bỏ qua default.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: list.

**Đáp số.** list.
:::

:::
:::example Ví dụ 2 — Fall-through có chủ ý {level=2 dang=D2}
Bỏ break sau case 1 thì sao?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int code = 1;

switch (code) {
    case 1:
        System.out.print("A");
    case 2:
        System.out.print("B");
        break;
    default:
        System.out.print("X");
}
```

:::solution 
**Nhận dạng.** Theo dõi điều khiển chứ không so lại nhãn.

**Giải.**

1. Vào case 1 và inA.
2. Không break nên inB rồi dừng switch.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: AB.

**Đáp số.** AB.
:::

:::
:::example Ví dụ 3 — Gộp nhiều case arrow {level=2 dang=D3}
Menu 2 nằm trong nhóm 1,2.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int code = 2;

switch (code) {
    case 1, 2 -> System.out.print("basic");
    case 3 -> System.out.print("premium");
    default -> System.out.print("invalid");
}
```

:::solution 
**Nhận dạng.** Một rule có nhiều nhãn.

**Giải.**

1. 2 thuộc nhóm 1,2.
2. Chỉ basic được in.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: basic.

**Đáp số.** basic.
:::

:::
:::example Ví dụ 4 — Switch expression {level=2 dang=D4}
Tính phí từ mã rồi dùng kết quả.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int code = 3;

int fee = switch (code) {
    case 1 -> 12;
    case 3 -> 25;
    default -> 0;
};

System.out.print(fee + 2);
```

:::solution 
**Nhận dạng.** Switch tạo một giá trị int.

**Giải.**

1. code 3 trả 25.
2. Cộng 2 sau switch thành 27.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: 27.

**Đáp số.** 27.
:::

:::
:::example Ví dụ 5 — Block và yield {level=2 dang=D5}
Nhánh nhiều bước phải đưa giá trị ra expression.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int code = 1;

int fee = switch (code) {
    case 1 -> {
        int base = 10;
        yield base + 4;
    }
    default -> 0;
};

System.out.print(fee);
```

:::solution 
**Nhận dạng.** yield trả giá trị nhánh switch expression.

**Giải.**

1. Tính base 10.
2. yield 14 gán fee.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: 14.

**Đáp số.** 14.
:::

:::
:::example Ví dụ 6 — Hai String cùng chữ {level=2 dang=D6}
Dự đoán == và equals với new.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String a = new String("GO"),
    b = new String("GO");

System.out.println(a == b);

System.out.print(a.equals(b));
```

:::solution 
**Nhận dạng.** Hai đối tượng khác nhưng cùng nội dung.

**Giải.**

1. new tạo hai String khác nhau.
2. == false; equals xét chữ GO nên true.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: false rồi true.

**Đáp số.** false rồi true.
:::

:::
:::example Ví dụ 7 — So chuỗi null an toàn {level=2 dang=D7}
So null với hằng và với null.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = null;

System.out.println("GO".equals(s));

System.out.print(Objects.equals(s, null));
```

:::solution 
**Nhận dạng.** Dùng receiver không null hoặc Objects.equals.

**Giải.**

1. GO không cùng nội dung với null nên false.
2. Objects.equals(null, null) được định nghĩa true.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: false rồi true.

**Đáp số.** false rồi true.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng == vì literal từng cho true. **Đúng:** Dùng equals cho nội dung; intern không đổi ý nghĩa ==.
- **Sai:** Cho rằng default bắt null. **Đúng:** Guard null trước, hoặc case null có chủ ý khi học switch nâng cao.
- **Sai:** Quên break ở dạng:. **Đúng:** Dùng arrow hoặc ghi fall-through có chủ ý và kiểm thử.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| if / switch | Điều kiện tùy ý / nhãn trên selector. |
| : / -> | Có thể fall-through / không fall-through. |
| break / yield | Kết thúc statement / cung cấp giá trị switch expression. |
| == / equals | Cùng tham chiếu / cùng nội dung String. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-4-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Nhu cầu | Cách làm |
|---|---|
| So nội dung | "OK".equals(s) hoặc Objects.equals(a, b) |
| Nhãn rời rạc | switch(selector) |
| Không rơi nhánh | case value -> action |
| Trả giá trị | switch expression đủ trường hợp |
| Nhánh block trả giá trị | yield expression; |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| selector | giá trị chọn nhánh |
| case label | nhãn trường hợp |
| fall-through | rơi qua nhánh kế |
| identity | đồng nhất đối tượng |
| content equality | bằng nội dung |
| yield | đưa giá trị ra nhánh |

## Tự kiểm tra

:::quiz Câu 1
new String("A")==new String("A")?

:::answer false
Hai new tạo hai đối tượng; nội dung giống không làm tham chiếu giống.
:::

:::
:::quiz Câu 2
"A".equals(new String("A"))?

:::answer true
equals String xét nội dung.
:::

:::
:::quiz Câu 3
case 1: inA; case 2: inB; selector 1 không break sauA?

:::answer AB
Sau khi chọn case 1 không so nhãn lần nữa; chạy tiếp đến break/cuối.
:::

:::
:::quiz Câu 4
Arrow case 1 có rơi sang case 2 không?

:::answer Không
Mỗi rule arrow kết thúc riêng.
:::

:::
:::quiz Câu 5
Objects.equals(null, null)?

:::answer true
Được định nghĩa an toàn cho null ở cả hai phía.
:::

:::
:::quiz Câu 6
String selector null, chỉ có default?

:::answer NullPointerException
Default chỉ xử lý không khớp thông thường, không tự xử lý null.
:::

:::

## Nguồn đối chiếu

- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
- [String 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) — Đã mở ở tác vụ cha: equals, nội dung và bất biến; kiểm hành vi bằng Java 21.
