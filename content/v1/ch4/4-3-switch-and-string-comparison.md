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

## Thử ngay · Chọn đồ uống theo số trên menu

Menu ghi 1 là trà sữa,2 là ca cao. Bạn chọn 2. Hãy đoán dòng được in trước khi chạy.

```java
public class Main {

    public static void main(String[] args) {
        int choice = 2;
        switch (choice) {
            case 1 -> System.out.println("Tra sua");
            case 2 -> System.out.println("Ca cao");
            default -> System.out.println("Khong co mon nay");
        }
    }
}
```

```text
Ca cao
```

1. `choice` giữ số 2 mà bạn chọn.
2. switch lấy số đó để tìm nhãn case tương ứng.
3. case 2 khớp, nên máy in Ca cao. Dấu mũi tên cho biết chỉ làm phần của lựa chọn này.
4. case 1 và default không chạy.

**Thử sửa.** Đổi `int choice = 2;` thành `int choice = 1;`. Bạn sẽ nhận thức uống nào?

```text
Tra sua
```

Số 1 khớp case 1 nên in Tra sua. switch hợp với menu có các mã rời rạc; còn câu hỏi “đủ 20 nghìn chưa?” thường dùng if dễ đọc hơn.

:::summary Tóm tắt 1 phút
switch là cách chọn theo mã menu, mã ngày hoặc một tên lệnh. Bài này giúp bạn viết từng lựa chọn, hiểu khi nào chương trình chạy sang nhánh kế tiếp và so sánh chuỗi đúng cách. Hai chuỗi cùng chữ chưa chắc là cùng một đối tượng, nên cần biết lúc nào dùng equals.
:::

:::goals Học xong làm được
- Viết được menu có case và default.
- Đọc được switch dấu: và dạngmũi tên của Java 21.
- Phân biệt so nội dung chuỗi với so hai tham chiếu.
:::

:::recall Dùng lại kiến thức
Đọc if ở [[v1-4-2]] và chuỗi ở [[v1-3-3]] nếu bạn chưa quen cách chọn nhánh hay gọi phương thức chuỗi.
:::

:::intuition Bức tranh lớn
Menu là một bảng tra: chọn 1 thì làm việcA, chọn 2 thì làm việcB. Còn hai tờ giấy đều ghi “OK” có thể là hai tờ khác nhau. equals hỏi chữ có giống nhau không; == hỏi có phải cùng tờ hay không.
:::

:::figure v1-4-3-h1
Menu chọn theo một giá trị đã tính; default là đường cho mã không khớp.
:::

## 1. Switch truyền thống

:::definition Switch truyền thống
Với switch cơ bản trong bài, bạn có thể chọn theo int, byte, short, char, các kiểu bao tương ứng, String hoặc enum. case là giá trị cụ thể, như case 1; nó không phải một điều kiện kiểu “lớn hơn 5”. default dành cho giá trị không khớp nhãn nào. Không dùng long, float, double hay boolean làm giá trị chọn cho các switch cơ bản này trong Java 21.
:::

:::figure v1-4-3-h2
Hai mũi tên có thể đi đến hai chuỗi riêng cùng ghi OK; equals và== hỏi hai điều khác nhau.
:::

## 2. Fall-through và break

:::definition Fall-through và break
Ở dạng `case 1:`, sau khi đã vào nhánh, máy sẽ tiếp tục chạy các câu lệnh phía dưới cho tới break, return, throw hoặc hết switch. Nó không kiểm lại xem nhãn tiếp theo có bằng 1 không. Việc chạy sang nhánh dưới gọi là fall-through. break thoát switch gần nhất; nếu switch nằm trong vòng lặp, break này không tự thoát luôn vòng lặp.
:::

## 3. Mũi tên, biểu thức và yield

:::definition Mũi tên, biểu thức và yield
Ở dạng `case 1 ->`, máy không chạy sang case sau. Switch còn có thể tạo một giá trị để gán, chẳng hạn giá vé. Khi viết switch trả giá trị, bạn phải bao phủ mọi trường hợp cần xử lý. Nếu một nhánh cần nhiều dòng trong ngoặc nhọn, dùng yield để đưa giá trị của nhánh ra ngoài. Không trộn dạng: và dạng-> trong cùng một switch.
:::

## 4. Đồng nhất và bằng nội dung

:::definition Đồng nhất và bằng nội dung
Hai biến a, b có thể giữ hai chuỗi cùng chữ nhưng được tạo riêng. Khi đó a==b có thể false còn a.equals(b) là true. Với String, hãy dùng equals khi câu hỏi là “cùng nội dung không?”. Một số chuỗi viết trực tiếp được Java dùng chung nên == đôi lúc true; đừng lấy sự trùng hợp ấy làm cách so chữ. Nếu a có thể null, dùng Objects.equals(a, b) hoặc gọi equals từ một chuỗi biết chắc đang có.
:::

## 5. Null và dữ liệu menu

:::definition Null và dữ liệu menu
Nếu chuỗi nhận từ đâu đó có thể null, cần xử lý trước. Switch String thông thường không có case null sẽ ném NullPointerException khi nhận null; default không tự cứu trường hợp ấy. Java 21 có cách viết case null ở switch nâng cao, nhưng trong bài nhập liệu cơ bản, kiểm null trước thường dễ hiểu hơn. Khi switch so một String với case, nó so nội dung, không đòi hai phía phải cùng tham chiếu.
:::

## Điều cần nhớ khi viết mã

:::theorem Dùng mũi tên để giữ mỗi lựa chọn riêng
**Cần thỏa những gì?** Giá trị chọn được tính bình thường, có case khớp hoặc default, và nhánh dùng dấu->.

**Khi đó điều gì xảy ra?** Máy chỉ chạy phần của nhánh đã chọn. Nó không tự chạy sang nhánh sau. Với String, nhãn được khớp theo nội dung.

**Nếu viết khác đi.** Trong dạng:, bỏ break có thể làm in cảA lẫnB. Còn null vẫn cần được xử lý riêng; có default chưa đủ để tránh lỗi null.
:::

:::proof Giải thích quy tắc
Hai kiểu viết có cách kết thúc nhánh khác nhau. Dạng mũi tên nói rõ phần việc của một lựa chọn. Dạng: là các nhãn trên một dãy câu lệnh, nên cần break nếu không muốn đi tiếp.
:::

:::figure v1-4-3-h3
Dạng: có thể chạy tiếp xuống dưới; dạng-> dừng ở phần việc của case được chọn.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Xem đầu vào là mã cụ thể hay một khoảng số.
2. Nếu là mã, liệt kê từng case và thông báo cần in.
3. Ưu tiên mũi tên khi mỗi mã làm một việc riêng.
4. Nếu dùng:, xem từng đường chạy đã có break chưa.
5. Thử các mã có trong menu, một mã lạ và null nếu hợp đồng cho phép nhận nó.
:::

:::figure v1-4-3-h4
Muốn so chữ thì dùng equals; chỉ dùng== khi thực sự cần hỏi có cùng đối tượng.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Switch dấu hai chấm {level=1 dang=D1}
Mã 2 cần mở chức năng list. Hãy đi theo switch dấu:.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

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
**Đọc từng bước.**

1. code=2 khớp case 2. Máy in list.
2. break kết thúc switch nên không in invalid.

**Đáp số.** list.
:::

:::

:::example Ví dụ 2 — Fall-through có chủ ý {level=2 dang=D2}
Mã 1 nhưng sau case 1 không có break. Hãy dự đoán output.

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
**Đọc từng bước.**

1. Máy vào case 1 và inA.
2. Vì chưa gặp break, nó tiếp tục inB ở phía dưới rồi mới thoát. Nó không hỏi lại code có bằng 2 không.

**Đáp số.** AB.
:::

:::

:::example Ví dụ 3 — Gộp nhiều case arrow {level=2 dang=D3}
Mã 1 và 2 cùng được xếp vào nhóm basic.

```java
int code = 2;

switch (code) {
    case 1, 2 -> System.out.print("basic");
    case 3 -> System.out.print("premium");
    default -> System.out.print("invalid");
}
```
:::solution
**Đọc từng bước.**

1. code=2 nằm trong nhóm nhãn 1,2 nên chọn basic.
2. Dấu-> giữ máy trong nhánh này; premium và invalid không được in.

**Đáp số.** basic.
:::

:::

:::example Ví dụ 4 — Switch expression {level=2 dang=D4}
switch trả phí, rồi ta cộng thêm 2.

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
**Đọc từng bước.**

1. code=3 chọn nhánh trả 25. Giá trị 25 được gán vào fee.
2. Caller tính fee+2 thành 27 rồi in.

**Đáp số.** 27.
:::

:::

:::example Ví dụ 5 — Block và yield {level=2 dang=D5}
Nhánh đầu có hai bước nên được đặt trong ngoặc nhọn.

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
**Đọc từng bước.**

1. Máy tạo base=10 trong nhánh được chọn.
2. yield base+4 đưa 14 ra khỏi switch để gán vào fee.

**Đáp số.** 14.
:::

:::

:::example Ví dụ 6 — Hai String cùng chữ {level=2 dang=D6}
a, b đều ghi GO nhưng được tạo bằng hai lần new.

```java
String a = new String("GO"),
    b = new String("GO");

System.out.println(a == b);

System.out.print(a.equals(b));
```
:::solution
**Đọc từng bước.**

1. Hai lần tạo cho hai đối tượng khác nhau nên a==b là false.
2. Nội dung đều là GO nên a.equals(b) là true.

**Đáp số.** false rồi true.
:::

:::

:::example Ví dụ 7 — So chuỗi null an toàn {level=2 dang=D7}
s đang null. Hãy so chữ mà không gọi phương thức trên s.

```java
String s = null;

System.out.println("GO".equals(s));

System.out.print(Objects.equals(s, null));
```
:::solution
**Đọc từng bước.**

1. "GO" có thật nên gọi "GO".equals(s) an toàn; nó nhận ra null không phải chuỗi GO và trả false.
2. Objects.equals nhận được cả hai phía null, nên Objects.equals(s, null) trả true.

**Đáp số.** false rồi true.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Dùng== để so chữ vì thử với literal từng thấy true. **Nên viết:** Dùng equals khi bạn cần so nội dung.
- **Dễ viết nhầm:** Nghĩ default luôn xử lý được null. **Nên viết:** Kiểm null trước hoặc xử lý case null có chủ ý khi đã học cách viết phù hợp.
- **Dễ viết nhầm:** Quên break trong dạng:. **Nên viết:** Thêm break hoặc dùng-> nếu không muốn chạy sang nhánh dưới.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| if / switch | Điều kiện tùy ý / nhãn trên selector. |
| : / -> | Có thể fall-through / không fall-through. |
| break / yield | Kết thúc statement / cung cấp giá trị switch expression. |
| == / equals | Cùng tham chiếu / cùng nội dung String. |

:::note Nhìn trước
Biết viết nhánh rồi, bạn cần thử đủ tình huống để tìm chỗ viết sai. Bài [[v1-4-4]] bắt đầu từ một lỗi ở đúng mốc tuổi.
:::

## Bảng nhớ nhanh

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
Hai lần new String("A") có khiến== trả true không?
:::answer false
Không. Chúng tạo hai đối tượng riêng; chữ giống nhau không làm hai tham chiếu bằng nhau.
:::

:::

:::quiz Câu 2
"A".equals(new String("A")) trả gì?
:::answer true
true vì equals xét nội dung chữA. Nó không yêu cầu hai phía là cùng đối tượng.
:::

:::

:::quiz Câu 3
Chọn case 1, inA rồi case 2 inB, không break ở giữa: kết quả?
:::answer AB
AB. Nhãn case 2 không chặn luồng đang chạy từ phía trên xuống.
:::

:::

:::quiz Câu 4
Dùng mũi tên ở case 1 thì có chạy sang case 2 không?
:::answer Không
Không. Sau phần việc của case 1, switch kết thúc bình thường.
:::

:::

:::quiz Câu 5
Objects.equals(null, null) có an toàn không và trả gì?
:::answer true
An toàn và trả true. Đây là cách tiện để so khi cả hai biến đều có thể null.
:::

:::

:::quiz Câu 6
Switch một String null mà chỉ có default thì có inD được không?
:::answer NullPointerException
Không. Với switch này, null gây NullPointerException trước khi default làm việc.
:::

:::

## Nguồn đối chiếu

- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
- [String 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) — Đã mở ở tác vụ cha: equals, nội dung và bất biến; kiểm hành vi bằng Java 21.
