---
id: v1-3-3
section: "3.3"
vol: 1
chapter: 3
title: Strings and Characters
titleVi: Chuỗi và ký tự
sessions: [12]
clo: [CLO1, CLO3, CLO6]
exams: [PT1, PE]
tag: core
prereq: [v1-3-2]
next: [v1-3-4]
---

# 3.3 Chuỗi và ký tự (Strings and Characters)

## Thử ngay · Tách mã sinh viên khỏi địa chỉ email

Địa chỉ của bạn là `an23@uni.vn`. Nếu muốn chào bạn bằng phần trước dấu `@`, Java cần dừng ở đâu?

```java
public class Main {

    public static void main(String[] args) {
        String email = "an23@uni.vn";
        int at = email.indexOf("@");
        String name = email.substring(0, at);
        System.out.println(name);
    }
}
```

```text
an23
```

| Chữ | a | n | 2 | 3 | @ |
|---|---|---|---|---|---|
| Vị trí | 0 | 1 | 2 | 3 | 4 |

`indexOf` tìm thấy dấu `@` ở vị trí 4 và lưu số đó vào `at`. `substring(0, at)` lấy từ vị trí 0 đến **ngay trước** vị trí 4. Vì thế tên gồm bốn chữ và số đầu, không kèm dấu `@`.

**Thử sửa.** Đổi `"an23@uni.vn"` thành `"linh@uni.vn"`. Bạn đoán màn hình sẽ in gì?

```text
linh
```

Bạn thử thay tiếp bằng tên dài hơn. Vì máy tự tìm vị trí dấu `@`, bạn không cần sửa độ dài phần tên. Nếu thiếu dấu đó, phải kiểm tra kết quả tìm trước khi cắt như ở ví dụ 5.

:::summary Tóm tắt 1 phút
Khi xử lý chữ, hãy đánh số từ 0 rồi chỉ vào đúng phần muốn lấy. Phân biệt vị trí một ô chữ với ranh giới giữa hai ô. Như vậy bạn sẽ biết khi nào được dùng độ dài làm điểm cuối.
:::
:::goals Học xong làm được
- Tìm, cắt và ghép văn bản.
- Xử lý khi không có dấu cần tìm hoặc chuỗi rỗng.
- Phân biệt so chữ với so xem hai biến có trỏ đến cùng một chuỗi không.
:::
:::recall Dùng lại kiến thức
Biến có kiểu và chứa giá trị ([[v1-3-1]]). Phép cộng và thứ tự tính biểu thức ở [[v1-3-2]] sẽ ảnh hưởng phép nối chuỗi.
:::
:::intuition Bức tranh lớn
Hãy coi chuỗi là dãy ô đánh số từ 0. Với "JAVA", ô đầu là J ở chỉ số 0, ô cuối A ở chỉ số 3. Vạch sau ô cuối có vị trí 4: vạch này dùng được làm điểm kết thúc substring nhưng không phải chỉ số charAt hợp lệ.
:::
:::figure v1-3-3-h1
Đọc chỉ số ô ở giữa: 4 là độ dài và vạch cuối, không phải ô có thể đọc bằng charAt.
:::

## 1. Một ô chữ và một dãy chữ

:::definition Một ô chữ và một dãy chữ
`'Q'` dùng nháy đơn và có kiểu `char`. `"Q"` dùng nháy kép và là một chuỗi (`String`). Một chuỗi có thể chứa nhiều ô hoặc không có ô nào. `""` là chuỗi rỗng. `null` nghĩa là biến chưa trỏ tới chuỗi nào.

Trong Java, một `char` giữ một đơn vị mã UTF-16, tức số 16 bit không dấu. Một `String` giữ một dãy các đơn vị này. Khi gõ trong chuỗi, `\n` xuống dòng, `\t` tạo tab và `\"` viết dấu nháy kép.
:::
:::figure v1-3-3-h2
Mốc end đứng sau ô cuối cần lấy: không lấy ký tự A ở chỉ số 3.
:::

## 2. Đếm từ 0 có gì dễ nhầm?

:::definition Đếm từ 0 có gì dễ nhầm?
`"JAVA"` dài 4 nhưng chữ cuối ở vị trí 3. `s.length()` đếm số ô và `s.charAt(i)` đọc ô thứ `i`. Chỉ đọc khi `i` từ 0 đến nhỏ hơn độ dài.

Một số ký tự ngoài vùng Unicode cơ bản (BMP) như 😀 chiếm **hai ô**. `length()` đếm đơn vị UTF-16. `codePointCount` đếm điểm mã (code point). Khi nhiều điểm mã ghép thành một hình chữ (grapheme cluster), cả hai con số đều có thể khác số chữ bạn nhìn thấy.
:::

## 3. Lấy một phần bằng substring

:::definition Lấy một phần bằng substring
Hãy đặt hai vạch trước và sau đoạn muốn lấy. `s.substring(begin, end)` bắt đầu ở vạch `begin` và dừng ngay trước ô `end`. Muốn lấy đến hết, chỉ cần `s.substring(begin)`.

Vạch đầu không được âm. Vạch cuối phải từ vạch đầu đến tối đa bằng độ dài. Đặt hai vạch trùng nhau cho chuỗi rỗng.
:::

## 4. Tìm dấu phân cách bằng indexOf

:::definition Tìm dấu phân cách bằng indexOf
`s.indexOf(t)` trả về vị trí đầu tiên tìm thấy `t`. Nếu kết quả là −1 thì dừng lại, đừng dùng nó làm vị trí đọc hay cắt. Tìm chuỗi rỗng cho vị trí 0.

Để tách `age=19`, tìm dấu bằng, lưu vị trí vào `p`. Khi `p` không âm, lấy `s.substring(0, p)` và `s.substring(p + 1)`. Cộng một để đi qua dấu bằng.
:::

## 5. Nối thêm chữ có làm mất chuỗi cũ?

:::definition Nối thêm chữ có làm mất chuỗi cũ?
Khi một bên là chữ, dấu `+` dùng để nối. `"K=" + 2 + 5` nối lần lượt thành `K=25`. Thêm ngoặc quanh phép cộng số thì được `K=7`.

Chuỗi giữ nguyên nội dung sau khi tạo, tính chất gọi là **bất biến** (immutable). Muốn lưu chữ hoa, dùng `s = s.toUpperCase();`. Nếu trước đó bạn đã gán `t = s;`, biến `t` vẫn trỏ tới chuỗi ban đầu.
:::

## 6. So chữ bằng equals

:::definition So chữ bằng equals
Khi `a` có giá trị khác `null`, dùng `a.equals(b)` để hỏi hai chuỗi có cùng nội dung không. `a == b` hỏi hai biến có cùng trỏ tới một đối tượng không. Java có thể dùng chung một đối tượng cho các chuỗi viết trực tiếp giống nhau (interning). Vì thế dùng `==` đôi khi cho kết quả bạn muốn dù đang hỏi sai câu.

Nếu có thể gặp `null`, dùng `"OK".equals(value)` hoặc `Objects.equals(a, b)`. Xem [[v1-4-3]].
:::

## Quy tắc và vì sao đúng

:::theorem Cách tự kiểm tra vị trí cắt
**Điều kiện.** Chuỗi `s` khác `null`, có độ dài `n`. Hai mốc nguyên thỏa `0 <= a <= b <= n` (đây là cách viết toán học).

**Kết luận.** `s.substring(a, b)` có đúng `b - a` ô. Ghép `s.substring(0, a)` với `s.substring(a, n)` được chuỗi ban đầu. Chỉ dùng `charAt(i)` khi `0 <= i && i < n`.

**Nếu bỏ điều kiện.** Với CAT, cắt từ 0 đến 3 hợp lệ nhưng đọc ô 3 gây `StringIndexOutOfBoundsException`. Nếu `s` là `null`, gọi `length()` đã gây `NullPointerException`.
:::
:::proof Giải thích quy tắc
Ba ô có bốn vạch. Cắt ở một vạch sẽ chia chuỗi thành hai phần kề nhau, không bỏ sót hay lấy lặp ô nào. Cách lấy đầu và bỏ cuối còn gọi là khoảng nửa kín.
:::
:::figure v1-3-3-h3
Theo dõi biến s đổi tham chiếu; đối tượng t đang trỏ đến giữ nguyên nội dung.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Kiểm tra có chuỗi để đọc hay chưa.
2. Viết chỉ số bắt đầu từ 0.
3. Tìm dấu phân cách và xử lý riêng kết quả −1.
4. Đặt vạch đầu, vạch cuối rồi cắt.
5. Ghép lại để kiểm tra xem có mất chữ nào không.
:::
:::figure v1-3-3-h4
Mỗi nhánh là một lựa chọn theo yêu cầu. Kiểm null và miền trước khi truy cập; indexOf trả −1 cần được xử lý riêng.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Ký tự và chuỗi một ô {level=1 dang=D1}
Dự đoán hai giá trị sau.

```java
char c = 'Q';

String s = "Q";

System.out.println((int) c);

System.out.println(s.length());
```

:::solution
**Nhận dạng.** Hai dòng in đo hai thứ khác nhau.

**Giải.**

1. Ép ký tự Q sang `int` để đọc mã số của nó là 81.
2. Hỏi độ dài của chuỗi chỉ chứa Q, ta đếm được một ô.

**Kiểm tra.** Nhìn xem lệnh nào đổi kiểu và lệnh nào đếm ô.

**Đáp số.** Hai dòng `81` và `1`.
:::

:::
:::example Ví dụ 2 — Đọc ô đầu và ô cuối {level=1 dang=D2}
Với chuỗi dưới đây, đọc ký tự đầu/cuối.

```java
String s = "CODE";

System.out.println(s.charAt(0));

System.out.println(s.charAt(s.length() - 1));
```

:::solution
**Nhận dạng.** Viết các vị trí bên dưới bốn chữ.

**Giải.**

1. C đứng ở vị trí 0. Đó là nơi lệnh đầu đọc.
2. Độ dài 4 trừ 1 bằng 3. Ô 3 là E.

**Kiểm tra.** Đếm từ 0 qua C, O, D, E.

**Đáp số.** `C`, rồi `E`.
:::

:::
:::example Ví dụ 3 — Tách đoạn ở giữa {level=2 dang=D3}
Lấy substring trong chuỗi năm ô.

```java
String s = "ROBOT";

System.out.println(s.substring(1, 4));

System.out.println(s.substring(4));
```

:::solution
**Nhận dạng.** Đánh số năm chữ trong ROBOT từ 0.

**Giải.**

1. Giữa vạch 1 và 4 có các ô 1, 2, 3 tương ứng O, B, O.
2. Lệnh sau chỉ ghi vạch đầu 4, nên lấy phần còn lại là T.

**Kiểm tra.** Độ dài đoạn đầu bằng 4 trừ 1, tức ba ô.

**Đáp số.** Hai dòng `OBO`, `T`.
:::

:::
:::example Ví dụ 4 — Tách dữ liệu theo dấu bằng {level=2 dang=D4}
Tách tên dữ liệu và giá trị ở hai phía của dấu bằng.

```java
String s = "age=19";

int p = s.indexOf("=");

System.out.println(p);

System.out.println(s.substring(0, p));

System.out.println(s.substring(p + 1));
```

:::solution
**Nhận dạng.** Dấu bằng chia đôi dữ liệu.

**Giải.**

1. Trước dấu bằng có ba chữ nên `p` bằng 3. Đoạn từ 0 đến trước 3 là age.
2. Bắt đầu đoạn sau ở `p + 1`, tức vị trí 4, thu được 19.

**Kiểm tra.** Ghép hai phần với dấu bằng ở giữa sẽ lấy lại chuỗi ban đầu.

**Đáp số.** `3`, `age`, `19` trên ba dòng.
:::

:::
:::example Ví dụ 5 — Xử lý tìm không thấy {level=2 dang=D5}
Tìm dấu phân cách không có và xử lý an toàn.

```java
String s = "name";

int p = s.indexOf("=");

System.out.println(p);

System.out.println(p < 0 ? "missing" : s.substring(p + 1));
```

:::solution
**Nhận dạng.** Hãy kiểm tra kết quả tìm trước.

**Giải.**

1. Trong name không có dấu bằng nên `p` bằng −1.
2. `p < 0` đúng, máy chọn chữ missing và bỏ qua cách cắt ở phía sau.

**Kiểm tra.** Không có lần cắt chuỗi nào được thực hiện.

**Đáp số.** `-1` rồi `missing`.
:::

:::
:::example Ví dụ 6 — Nối số hay cộng số {level=2 dang=D6}
So sánh hai biểu thức nối.

```java
System.out.println("N=" + 3 + 8);

System.out.println("N=" + (3 + 8));
```

:::solution
**Nhận dạng.** Chỉ một cặp ngoặc làm thay đổi kết quả.

**Giải.**

1. Dòng đầu nối chữ N= với 3 rồi nối tiếp với 8.
2. Dòng sau phải tính 3 cộng 8 được 11 rồi mới nối.

**Kiểm tra.** Đọc xem tại dấu cộng đầu tiên, bên phải là một số hay cả phép tính.

**Đáp số.** `N=38` và `N=11`.
:::

:::
:::example Ví dụ 7 — Chuỗi rỗng và mốc bằng nhau {level=2 dang=D7}
Kiểm hai cách tạo đoạn rỗng.

```java
String s = "DOG";

System.out.println("[" + s.substring(2, 2) + "]");

System.out.println("".length());

System.out.println("".indexOf(""));
```

:::solution
**Nhận dạng.** Không lấy ô nào vẫn tạo được chuỗi.

**Giải.**

1. Hai mốc 2 trùng nhau. Đặt ngoặc vuông hai bên sẽ thấy chúng sát nhau.
2. Chuỗi rỗng có độ dài 0. Vị trí đầu tiên tìm thấy chuỗi rỗng cũng là 0.

**Kiểm tra.** Phân biệt vị trí 0 với tín hiệu không tìm thấy là −1.

**Đáp số.** `[]`, `0`, `0`.
:::

:::
:::example Ví dụ 8 — Bất biến và phép gán {level=2 dang=D8}
Theo dõi s, t qua hai lần gọi phương thức.

```java
String s = "java";

String t = s;

s.toUpperCase();

System.out.println(s);

s = s.toUpperCase();

System.out.println(s);

System.out.println(t);
```

:::solution
**Nhận dạng.** Xem lần gọi nào có lưu kết quả.

**Giải.**

1. Ban đầu `s` và `t` cùng trỏ tới java. Lần đổi chữ đầu không lưu lại nên `s` vẫn là java.
2. Lần sau gán chữ hoa cho `s`. Biến `t` vẫn giữ chữ thường.

**Kiểm tra.** So lần in đầu với lần cuối, chúng giống nhau.

**Đáp số.** `java`, `JAVA`, `java`.
:::

:::
:::example Ví dụ 9 — Ngoại lệ ở biên phải {level=2 dang=D9}
Chương trình gặp điều gì khi đọc ô cuối sai?

```java
String s = "CAT";

System.out.print(s.charAt(3));
```

:::solution
**Nhận dạng.** Máy được yêu cầu đọc sau ô cuối.

**Giải.**

1. CAT có ba ô mang số 0, 1, 2.
2. Đọc ô 3 gây lỗi trước khi lệnh in nhận được ký tự.

**Kiểm tra.** Muốn đọc T, lấy độ dài trừ 1.

**Đáp số.** Ném `StringIndexOutOfBoundsException`; không có ký tự được in.
:::

:::
:::example Ví dụ 10 — Unicode không luôn một char {level=3 dang=D10}
Đếm đơn vị mã và code point của emoji.

```java
String s = "A😀";

System.out.println(s.length());

System.out.println(s.codePointCount(0, s.length()));
```

:::solution
**Nhận dạng.** Tách số ô lưu trữ khỏi số điểm mã.

**Giải.**

1. A chiếm một ô, còn 😀 chiếm hai ô liền nhau.
2. Khi đếm điểm mã, cặp ô của emoji chỉ tính một lần.

**Kiểm tra.** Nhìn lại hai tên hàm, mỗi hàm đang đếm một loại đơn vị.

**Đáp số.** 3 đơn vị mã UTF-16 và 2 điểm mã.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng charAt(s.length()). **Đúng:** Dùng charAt(s.length()-1) khi s không rỗng.
- **Sai:** Cho rằng substring(a, b) lấy cả ô b. **Đúng:** Dừng trước ô b. Đoạn nhận được có b − a ô.
- **Sai:** Gọi toUpperCase rồi nghĩ s đã đổi. **Đúng:** Gán giá trị trả về; String bất biến.
- **Sai:** Dùng == để so chữ. **Đúng:** Dùng equals hoặc Objects.equals, xử lý null.
- **Sai:** Coi một char luôn là một ký tự người đọc. **Đúng:** Phân biệt đơn vị UTF-16, code point và grapheme.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| char / String | Một đơn vị mã / dãy đơn vị mã; nháy đơn / nháy kép. |
| length / chỉ số cuối | n / n −1 với n>0. |
| substring / charAt | Mốc kết thúc có thể=n / chỉ số bắt buộc<n. |
| "" / null | Đối tượng rỗng / không trỏ đối tượng. |
| == / equals | Đồng nhất tham chiếu / bằng nội dung. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-3-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Quy tắc |
|---|---|
| length | Số đơn vị mã UTF-16 |
| charAt(i) | s khác null, 0≤i<n |
| substring(a, b) | 0≤a≤b≤n; độ dài b−a |
| indexOf(t) | Vị trí đầu hoặc −1 |
| Nối + | Tính trái sang phải ở cùng mức ưu tiên |
| So nội dung | a.equals(b) khi a khác null; Objects.equals cho null |
| Bất biến | Gán kết quả nếu muốn biến trỏ tới chuỗi đã biến đổi |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| character / code unit | ký tự / đơn vị mã |
| String | chuỗi |
| index | chỉ số |
| substring | chuỗi con |
| immutable | bất biến |
| concatenation | phép nối |
| code point | điểm mã |
| reference | tham chiếu |

## Tự kiểm tra

:::quiz Câu 1
`"BOOK".charAt(3)` cho O, K hay báo lỗi?

:::answer K
K ở ô 3. Hai chữ O ở ô 1 và 2. Ô 3 vẫn nhỏ hơn độ dài 4 nên không báo lỗi.
:::

:::
:::quiz Câu 2
`"STONE".substring(1, 4)` cho gì?

:::answer TON
Lấy các ô 1, 2 và 3. Dừng ngay trước E ở ô 4.
:::

:::
:::quiz Câu 3
`"abc".indexOf("z")` có trả về 0 không?

:::answer Không, trả −1
0 nghĩa là tìm thấy ngay đầu. Không tìm thấy thì trả về −1.
:::

:::
:::quiz Câu 4
`s` đang giữ chữ ok. Gọi `s.toUpperCase()` nhưng không lưu, `s` còn gì?

:::answer ok
Kết quả chữ hoa không được gán lại nên biến vẫn giữ chuỗi cũ.
:::

:::
:::quiz Câu 5
`"S=" + 4 + 6` khác `"S=" + (4 + 6)` ở đâu?

:::answer S=46 và S=10
Cách đầu nối từng số. Cách sau tính tổng trước khi nối.
:::

:::
:::quiz Câu 6
Với chuỗi rỗng, `charAt(0)` hay `substring(0, 0)` dùng được?

:::answer Chỉ substring(0,0)
Chuỗi này có vạch số 0 nhưng không có ô chữ nào để đọc.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §2.3](https://math.hws.edu/javanotes/c2/s3.html) — Đã mở: String, thao tác chuỗi và mô hình đối tượng.
- [MOOC.fi Part3.4](https://java-programming.mooc.fi/part-3/4-using-strings/) — Đối chiếu thao tác chuỗi, so sánh và bài tập.
- [JLS21 §3.1](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.1) — Đã mở: Unicode và UTF-16.
- [Java 21 String API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) — Đối chiếu điều kiện và ngoại lệ của API.
