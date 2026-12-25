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
- Đọc được switch dấu: và dạng mũi tên của Java 21.
- Phân biệt so nội dung chuỗi với so hai tham chiếu.
:::

:::intuition Bức tranh lớn
Menu là một bảng tra: chọn 1 thì làm việc A, chọn 2 thì làm việc B. Còn hai tờ giấy đều ghi “OK” có thể là hai tờ khác nhau. equals hỏi chữ có giống nhau không; == hỏi có phải cùng tờ hay không.
:::

## 1. switch: chọn theo giá trị cụ thể

Khi so **một biến** với nhiều **giá trị cố định**, chuỗi `else if` dài và lặp lại. `switch` viết gọn hơn:

```java run
public class Main {

    public static void main(String[] args) {
        int day = 3;
        switch (day) {
            case 2:
                System.out.println("Thu hai");
                break;
            case 3:
                System.out.println("Thu ba");
                break;
            case 8:
                System.out.println("Chu nhat");
                break;
            default:
                System.out.println("Ngay khac");
        }
    }
}
```

```text
Thu ba
```

- `switch (day)`: giá trị đem ra so.
- `case 3:`: nếu `day` bằng 3 thì nhảy vào đây.
- `break`: ra khỏi `switch`.
- `default`: không khớp cái nào thì vào đây, giống `else` cuối cùng.

`case` chỉ nhận **giá trị cố định**. Không viết được `case > 5:`. Cần so khoảng thì dùng `if`.

:::figure v1-4-3-h1
Menu chọn theo một giá trị đã tính; default là đường cho mã không khớp.
:::

## 2. Quên break thì chạy lan xuống dưới

`case` chỉ là **điểm nhảy vào**. Vào rồi thì máy chạy tiếp xuống dưới, không kiểm lại các `case` sau, cho tới khi gặp `break`. Hiện tượng này gọi là **fall-through**.

```java run
public class Main {

    public static void main(String[] args) {
        int size = 1;
        switch (size) {
            case 1:
                System.out.println("Ly nho");
            case 2:
                System.out.println("Ly vua");
            case 3:
                System.out.println("Ly lon");
                break;
            default:
                System.out.println("Khong co co nay");
        }
    }
}
```

```text
Ly nho
Ly vua
Ly lon
```

Gọi một ly nhỏ mà máy làm cả ba. Thêm `break;` vào cuối `case 1` và `case 2` là hết lỗi.

Đôi khi người ta cố ý để lan xuống, nhằm gộp nhiều giá trị cùng xử lý:

```java run
public class Main {

    public static void main(String[] args) {
        int month = 4;
        int days;
        switch (month) {
            case 4:
            case 6:
            case 9:
            case 11:
                days = 30;
                break;
            case 2:
                days = 28;
                break;
            default:
                days = 31;
        }
        System.out.println("Thang " + month + " co " + days + " ngay");
    }
}
```

```text
Thang 4 co 30 ngay
```

## 3. Cách viết mới bằng mũi tên

Java 14 trở lên có dạng `->`. Mỗi nhánh tự dừng, **không cần `break`**, và gộp giá trị bằng dấu phẩy:

```java run
public class Main {

    public static void main(String[] args) {
        int month = 4;
        switch (month) {
            case 4, 6, 9, 11 -> System.out.println("30 ngay");
            case 2 -> System.out.println("28 hoac 29 ngay");
            default -> System.out.println("31 ngay");
        }
    }
}
```

```text
30 ngay
```

`switch` dạng này còn **trả ra một giá trị** để gán vào biến:

```java run
public class Main {

    public static void main(String[] args) {
        char size = 'M';
        int price = switch (size) {
            case 'S' -> 25;
            case 'M' -> 30;
            case 'L' -> 35;
            default -> 0;
        };
        System.out.println("Gia " + price);
    }
}
```

```text
Gia 30
```

Để ý dấu `;` sau ngoặc nhọn cuối: cả khối `switch` là vế phải của một câu lệnh gán. Vì phải luôn có giá trị để gán nên thường bắt buộc có `default`.

Nhánh cần nhiều dòng thì dùng ngoặc nhọn và **`yield`** để đưa giá trị ra:

```java run
public class Main {

    public static void main(String[] args) {
        String drink = "tra sua";
        int price = switch (drink) {
            case "ca phe" -> 25;
            case "tra sua" -> {
                int base = 30;
                int topping = 7;
                yield base + topping;
            }
            default -> 0;
        };
        System.out.println(price);
    }
}
```

```text
37
```

| | `case 1:` | `case 1 ->` |
|---|---|---|
| Cần `break` | có | không |
| Có thể chạy lan | có | không |
| Gộp giá trị | nhiều dòng `case` | `case 1, 2, 3 ->` |

Không trộn hai dạng trong cùng một `switch`.

:::figure v1-4-3-h3
Dạng: có thể chạy tiếp xuống dưới; dạng-> dừng ở phần việc của case được chọn.
:::

## 4. So sánh chuỗi: dùng equals, đừng dùng ==

Đây là lỗi nổi tiếng nhất của người mới học Java:

```java run in="yes"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String answer = sc.next();
        System.out.println("Ban go: " + answer);
        System.out.println("answer == \"yes\"      : " + (answer == "yes"));
        System.out.println("answer.equals(\"yes\") : " + answer.equals("yes"));
    }
}
```

```text
Ban go: yes
answer == "yes"      : false
answer.equals("yes") : true
```

Gõ đúng `yes` mà `==` trả lời `false`! Lý do: biến `String` không chứa chữ, nó giữ **mũi tên** tới nơi chứa chữ. `==` hỏi “hai mũi tên có chỉ vào **cùng một chỗ** không?”, còn `equals` hỏi “**nội dung** có giống nhau không?”.

Giống hai tờ 10 nghìn: cùng giá trị (`equals` đúng) nhưng là hai tờ khác nhau (`==` sai).

:::figure v1-4-3-h2
Hai mũi tên có thể đi đến hai chuỗi riêng cùng ghi OK; equals và == hỏi hai điều khác nhau.
:::

:::wrong == đôi khi vẫn ra true
```java run
public class Main {

    public static void main(String[] args) {
        String a = "hi";
        String b = "hi";
        System.out.println(a == b);
    }
}
```

```text
true
```
Java dùng chung một chỗ cho các chuỗi giống nhau viết thẳng trong code, nên ở đây `==` tình cờ đúng. Vì thế nhiều bạn thử thấy chạy được, tới lúc nhập từ bàn phím mới hỏng.
:::

Không phân biệt hoa thường thì dùng `equalsIgnoreCase`: `"Yes".equalsIgnoreCase("YES")` là `true`.

`switch` với `String` tự so nội dung như `equals`, nên bạn không phải lo.

:::figure v1-4-3-h4
Muốn so chữ thì dùng equals; chỉ dùng == khi thực sự cần hỏi có cùng đối tượng.
:::

## 5. Khi chuỗi có thể là null

`null` nghĩa là biến chưa trỏ tới chuỗi nào. Gọi phương thức trên `null` làm chương trình sập:

```java run
public class Main {

    public static void main(String[] args) {
        String name = null;
        System.out.println("An".equals(name));
        System.out.println(name.equals("An"));
    }
}
```

```text
false
Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.equals(Object)" because "name" is null
	at Main.main(Main.java:6)
```

Dòng đầu an toàn vì `"An"` chắc chắn có thật. Dòng sau sập với `NullPointerException`. Mẹo: **đặt chuỗi biết chắc bên trái**. `switch` với chuỗi `null` cũng ném lỗi này, và `default` không cứu được.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Dùng == để so chữ vì thử với literal từng thấy true. **Nên viết:** Dùng equals khi bạn cần so nội dung.
- **Dễ viết nhầm:** Nghĩ default luôn xử lý được null. **Nên viết:** Kiểm null trước hoặc xử lý case null có chủ ý khi đã học cách viết phù hợp.
- **Dễ viết nhầm:** Quên break trong dạng:. **Nên viết:** Thêm break hoặc dùng-> nếu không muốn chạy sang nhánh dưới.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| if / switch | Điều kiện tùy ý / nhãn trên selector. |
| : / -> | Có thể fall-through / không fall-through. |
| break / yield | Kết thúc statement / cung cấp giá trị switch expression. |
| == / equals | Cùng tham chiếu / cùng nội dung String. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Switch dấu hai chấm {level=1 dang=D1}
Mã 2 cần mở chức năng list. Hãy đi theo switch dấu:.

```java run
public class Main {

    public static void main(String[] args) {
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
    }
}
```

:::solution
```text
list
```

**Đọc từng bước.**

1. code=2 khớp case 2. Máy in list.
2. break kết thúc switch nên không in invalid.

**Đáp số.** list.
:::

:::

:::example Ví dụ 2 — Fall-through có chủ ý {level=2 dang=D2}
Mã 1 nhưng sau case 1 không có break. Hãy dự đoán output.

```java run
public class Main {

    public static void main(String[] args) {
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
    }
}
```

:::solution
```text
AB
```

**Đọc từng bước.**

1. Máy vào case 1 và inA.
2. Vì chưa gặp break, nó tiếp tục inB ở phía dưới rồi mới thoát. Nó không hỏi lại code có bằng 2 không.

**Đáp số.** AB.
:::

:::

:::example Ví dụ 3 — Gộp nhiều case arrow {level=2 dang=D3}
Mã 1 và 2 cùng được xếp vào nhóm basic.

```java run
public class Main {

    public static void main(String[] args) {
        int code = 2;
        switch (code) {
            case 1, 2 -> System.out.print("basic");
            case 3 -> System.out.print("premium");
            default -> System.out.print("invalid");
        }
    }
}
```

:::solution
```text
basic
```

**Đọc từng bước.**

1. code=2 nằm trong nhóm nhãn 1,2 nên chọn basic.
2. Dấu-> giữ máy trong nhánh này; premium và invalid không được in.

**Đáp số.** basic.
:::

:::

:::example Ví dụ 4 — Switch expression {level=2 dang=D4}
switch trả phí, rồi ta cộng thêm 2.

```java run
public class Main {

    public static void main(String[] args) {
        int code = 3;
        int fee = switch (code) {
            case 1 -> 12;
            case 3 -> 25;
            default -> 0;
        };
        System.out.print(fee + 2);
    }
}
```

:::solution
```text
27
```

**Đọc từng bước.**

1. code=3 chọn nhánh trả 25. Giá trị 25 được gán vào fee.
2. Caller tính fee+2 thành 27 rồi in.

**Đáp số.** 27.
:::

:::

:::example Ví dụ 5 — Block và yield {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int code = 1;
        int fee = switch (code) {
            case 1 -> {
                int base = 10;
                yield base + 4;
            }
            default -> 0;
        };
        System.out.print(fee);
    }
}
```

:::solution
```text
14
```

**Đọc từng bước.**

1. Máy tạo base=10 trong nhánh được chọn.
2. yield base+4 đưa 14 ra khỏi switch để gán vào fee.

**Đáp số.** 14.
:::

:::

:::example Ví dụ 6 — Hai String cùng chữ {level=2 dang=D6}
a, b đều ghi GO nhưng được tạo bằng hai lần new.

```java run
public class Main {

    public static void main(String[] args) {
        String a = new String("GO"),
            b = new String("GO");
        System.out.println(a == b);
        System.out.print(a.equals(b));
    }
}
```

:::solution
```text
false
true
```

**Đọc từng bước.**

1. Hai lần tạo cho hai đối tượng khác nhau nên a==b là false.
2. Nội dung đều là GO nên a.equals(b) là true.

**Đáp số.** false rồi true.
:::

:::

:::example Ví dụ 7 — So chuỗi null an toàn {level=2 dang=D7}
s đang null. Hãy so chữ mà không gọi phương thức trên s.

```java run
import java.util.Objects;

public class Main {

    public static void main(String[] args) {
        String s = null;
        System.out.println("GO".equals(s));
        System.out.print(Objects.equals(s, null));
    }
}
```

:::solution
```text
false
true
```

**Đọc từng bước.**

1. "GO" có thật nên gọi "GO".equals(s) an toàn; nó nhận ra null không phải chuỗi GO và trả false.
2. Objects.equals nhận được cả hai phía null, nên Objects.equals(s, null) trả true.

**Đáp số.** false rồi true.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Xem đầu vào là mã cụ thể hay một khoảng số.
2. Nếu là mã, liệt kê từng case và thông báo cần in.
3. Ưu tiên mũi tên khi mỗi mã làm một việc riêng.
4. Nếu dùng:, xem từng đường chạy đã có break chưa.
5. Thử các mã có trong menu, một mã lạ và null nếu hợp đồng cho phép nhận nó.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đèn giao thông {level=1}
Cho `String light = "yellow";`. Dùng `switch` in `Dung` (red), `Cham lai` (yellow), `Di` (green), còn lại in `Den hong`.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        String light = "yellow";
        switch (light) {
            case "red" -> System.out.println("Dung");
            case "yellow" -> System.out.println("Cham lai");
            case "green" -> System.out.println("Di");
            default -> System.out.println("Den hong");
        }
    }
}
```

```text
Cham lai
```
:::
:::

:::exercise Bài 2. Tìm lỗi {level=2}
Đoạn này định in giá vé: 1 là 50, 2 là 80. Nó in gì khi `type = 1`? Sửa lại.

```java
int type = 1;

int price = 0;

switch (type) {
    case 1:
        price = 50;
    case 2:
        price = 80;
}

System.out.println(price);
```

:::hint
Theo từng dòng sau khi nhảy vào `case 1`. Có gì chặn máy đi tiếp xuống `case 2` không?
:::

:::solution
In **80**: gán 50 xong chạy lan xuống gán đè 80. Thêm `break`:

```java run
public class Main {

    public static void main(String[] args) {
        int type = 1;
        int price = 0;
        switch (type) {
            case 1:
                price = 50;
                break;
            case 2:
                price = 80;
                break;
        }
        System.out.println(price);
    }
}
```

```text
50
```
:::
:::

:::exercise Bài 3. Menu lặp lại {level=3}
Viết menu: `1` in `Xin chao`, `2` in `Tam biet`, `0` thoát, số khác in `Khong co lua chon nay`. Chạy tới khi người dùng chọn 0. Thử `1`, `5`, `2`, `0`.

:::hint
Menu luôn hiện ít nhất một lần nên dùng `do-while`. Trong thân là `switch`.
:::

:::solution
```java run in="1|5|2|0"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int choice;
        do {
            System.out.println("1.Chao 2.Tam biet 0.Thoat");
            choice = sc.nextInt();
            switch (choice) {
                case 1 -> System.out.println("Xin chao");
                case 2 -> System.out.println("Tam biet");
                case 0 -> System.out.println("Thoat");
                default -> System.out.println("Khong co lua chon nay");
            }
        } while (choice != 0);
    }
}
```

```text
1.Chao 2.Tam biet 0.Thoat
Xin chao
1.Chao 2.Tam biet 0.Thoat
Khong co lua chon nay
1.Chao 2.Tam biet 0.Thoat
Tam biet
1.Chao 2.Tam biet 0.Thoat
Thoat
```

Khung này dùng được cho hầu hết bài console có menu, kể cả dự án cuối môn. Lưu ý với dạng `case 0:` thì `break` chỉ thoát `switch`, không thoát vòng lặp. Vòng dừng nhờ điều kiện `choice != 0`.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Hai lần new String("A") có khiến == trả true không?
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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Dùng mũi tên để giữ mỗi lựa chọn riêng
**Cần thỏa những gì?** Giá trị chọn được tính bình thường, có case khớp hoặc default, và nhánh dùng dấu->.

**Khi đó điều gì xảy ra?** Máy chỉ chạy phần của nhánh đã chọn. Nó không tự chạy sang nhánh sau. Với String, nhãn được khớp theo nội dung.

**Nếu viết khác đi.** Trong dạng:, bỏ break có thể làm in cảA lẫnB. Còn null vẫn cần được xử lý riêng; có default chưa đủ để tránh lỗi null.
:::

:::proof Giải thích quy tắc
Hai kiểu viết có cách kết thúc nhánh khác nhau. Dạng mũi tên nói rõ phần việc của một lựa chọn. Dạng: là các nhãn trên một dãy câu lệnh, nên cần break nếu không muốn đi tiếp.
:::
:::

:::recall Dùng lại kiến thức
Đọc if ở [[v1-4-2]] và chuỗi ở [[v1-3-3]] nếu bạn chưa quen cách chọn nhánh hay gọi phương thức chuỗi.
:::

## Nguồn đối chiếu

- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
- [String 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) — Đã mở ở tác vụ cha: equals, nội dung và bất biến; kiểm hành vi bằng Java 21.
