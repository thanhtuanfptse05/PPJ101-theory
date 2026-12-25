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

:::intuition Bức tranh lớn
Hãy coi chuỗi là dãy ô đánh số từ 0. Với "JAVA", ô đầu là J ở chỉ số 0, ô cuối A ở chỉ số 3. Vạch sau ô cuối có vị trí 4: vạch này dùng được làm điểm kết thúc substring nhưng không phải chỉ số charAt hợp lệ.
:::

## 1. Chuỗi là một dãy ô, đánh số từ 0

Chuỗi `"JAVA"` là bốn ô liền nhau:

| Vị trí | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Ký tự | J | A | V | A |

- `s.length()` cho **số ô**: 4.
- `s.charAt(i)` lấy ký tự ở **vị trí** i.

Vì đếm từ 0, ô cuối cùng ở vị trí `length() - 1`.

```java run
public class Main {

    public static void main(String[] args) {
        String s = "JAVA";
        System.out.println("Do dai: " + s.length());
        System.out.println("Dau: " + s.charAt(0));
        System.out.println("Cuoi: " + s.charAt(s.length() - 1));
    }
}
```

```text
Do dai: 4
Dau: J
Cuoi: A
```

:::wrong Đọc ô thứ length()
```java run
public class Main {

    public static void main(String[] args) {
        String s = "JAVA";
        System.out.println(s.charAt(4));
    }
}
```

```text
Exception in thread "main" java.lang.StringIndexOutOfBoundsException: Index 4 out of bounds for length 4
	... (các dòng bên trong thư viện Java)
	at Main.main(Main.java:5)
```
Không có ô số 4. Thông báo lỗi nói rất rõ: vị trí 4 nằm ngoài độ dài 4.
:::

:::figure v1-3-3-h1
Đọc chỉ số ô ở giữa: 4 là độ dài và vạch cuối, không phải ô có thể đọc bằng charAt.
:::

Đi qua từng ký tự bằng vòng `for` quen thuộc:

```java run
public class Main {

    public static void main(String[] args) {
        String word = "banana";
        int count = 0;
        for (int i = 0; i < word.length(); i++) {
            if (word.charAt(i) == 'a') {
                count++;
            }
        }
        System.out.println("Co " + count + " chu a");
    }
}
```

```text
Co 3 chu a
```

Ký tự `char` so bằng `==` và viết trong nháy **đơn**. Chuỗi thì phải dùng `equals`.

## 2. Cắt chuỗi: lấy đầu, bỏ cuối

`s.substring(begin, end)` lấy từ ô `begin` tới **ngay trước** ô `end`. Số ký tự lấy được là `end - begin`.

```java run
public class Main {

    public static void main(String[] args) {
        String date = "25/12/2026";
        String day = date.substring(0, 2);
        String month = date.substring(3, 5);
        String year = date.substring(6);
        System.out.println(day + "-" + month + "-" + year);
    }
}
```

```text
25-12-2026
```

Vị trí của từng ký tự:

| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| 2 | 5 | / | 1 | 2 | / | 2 | 0 | 2 | 6 |

`substring(3, 5)` lấy ô 3 và 4, dừng trước ô 5. Chỉ có một số thì lấy tới hết chuỗi.

:::figure v1-3-3-h2
Mốc end đứng sau ô cuối cần lấy: không lấy ký tự A ở chỉ số 3.
:::

## 3. Tìm vị trí với indexOf

Thường bạn không biết trước dấu `@` hay dấu cách nằm ở đâu. `indexOf` trả về vị trí **đầu tiên** tìm thấy, hoặc **−1** nếu không có.

```java run
public class Main {

    public static void main(String[] args) {
        String email = "tuan@fpt.edu.vn";
        int at = email.indexOf("@");
        String user = email.substring(0, at);
        String domain = email.substring(at + 1);
        System.out.println("@ o vi tri " + at);
        System.out.println("Ten: " + user);
        System.out.println("Mien: " + domain);
    }
}
```

```text
@ o vi tri 4
Ten: tuan
Mien: fpt.edu.vn
```

`at + 1` để bước qua chính dấu `@`. Luôn kiểm tra −1 trước khi cắt:

```java run
public class Main {

    public static void main(String[] args) {
        String input = "khong co a cong";
        int at = input.indexOf("@");
        if (at == -1) {
            System.out.println("Email khong hop le");
        } else {
            System.out.println(input.substring(0, at));
        }
    }
}
```

```text
Email khong hop le
```

Bỏ phần kiểm này thì `substring(0, -1)` làm chương trình sập.

:::figure v1-3-3-h4
Mỗi nhánh là một lựa chọn theo yêu cầu. Kiểm null và miền trước khi truy cập; indexOf trả −1 cần được xử lý riêng.
:::

## 4. Chuỗi không bao giờ tự đổi

Đây là điều gây bực mình nhất cho người mới:

```java run
public class Main {

    public static void main(String[] args) {
        String name = "tuan";
        name.toUpperCase();
        System.out.println(name);
        name = name.toUpperCase();
        System.out.println(name);
    }
}
```

```text
tuan
TUAN
```

`toUpperCase()` **không sửa** chuỗi cũ. Nó tạo ra một chuỗi **mới** và đưa cho bạn. Dòng 2 nhận xong rồi vứt đi, nên `name` vẫn như cũ. Phải gán lại thì mới giữ được.

Tính chất này gọi là **bất biến** (immutable). Nó đúng với **mọi** phương thức của `String`: `replace`, `trim`, `substring`...

:::figure v1-3-3-h3
Theo dõi biến s đổi tham chiếu; đối tượng t đang trỏ đến giữ nguyên nội dung.
:::

| Phương thức | Ví dụ | Kết quả |
|---|---|---|
| `toUpperCase()` | `"abc".toUpperCase()` | `"ABC"` |
| `toLowerCase()` | `"ABC".toLowerCase()` | `"abc"` |
| `trim()` | `"  hi  ".trim()` | `"hi"` |
| `replace(a, b)` | `"a-b-c".replace("-", "")` | `"abc"` |
| `contains(s)` | `"banana".contains("nan")` | `true` |
| `startsWith(s)` | `"Mr An".startsWith("Mr")` | `true` |
| `isEmpty()` | `"".isEmpty()` | `true` |
| `split(s)` | `"a,b".split(",")` | mảng `{"a", "b"}` |

## 5. So sánh nội dung bằng equals

```java run
public class Main {

    public static void main(String[] args) {
        String a = "java";
        String b = "JA".toLowerCase() + "va";
        System.out.println(b);
        System.out.println(a == b);
        System.out.println(a.equals(b));
        System.out.println(a.equalsIgnoreCase("JAVA"));
    }
}
```

```text
java
false
true
true
```

Cùng hiện ra `java` nhưng `==` nói `false`, vì đó là hai chuỗi được tạo riêng. `==` hỏi “có phải cùng một vật?”, `equals` hỏi “nội dung có giống nhau?”. Với chuỗi, **luôn dùng `equals`**. Bài [[v1-4-3]] nói kỹ hơn.

Muốn xếp theo thứ tự từ điển: `a.compareTo(b)` cho số âm nếu `a` đứng trước, 0 nếu bằng, số dương nếu đứng sau.

## 6. Bên trong char là một con số

Mỗi ký tự có một mã số. `'A'` là 65, `'a'` là 97, `'0'` là 48. Các chữ cái liền nhau có mã liền nhau, nên có thể tính toán:

```java run
public class Main {

    public static void main(String[] args) {
        char c = 'A';
        System.out.println((int) c);
        System.out.println((char) (c + 1));
        char digit = '7';
        int value = digit - '0';
        System.out.println(value + 1);
        System.out.println(Character.isLetter('x') + " " + Character.isDigit('x'));
    }
}
```

```text
65
B
8
true false
```

`'7' - '0'` là 55 − 48 = 7. Đây là mẹo đổi **ký tự** `'7'` thành **số** 7.

Với tiếng Việt có dấu, hầu hết chữ chiếm một ô. Một số biểu tượng như 😀 chiếm **hai** ô `char`, nên `"😀".length()` là 2.

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Ký tự và chuỗi một ô {level=1 dang=D1}
Dự đoán hai giá trị sau.

```java run
public class Main {

    public static void main(String[] args) {
        char c = 'Q';
        String s = "Q";
        System.out.println((int) c);
        System.out.println(s.length());
    }
}
```

:::solution
```text
81
1
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "CODE";
        System.out.println(s.charAt(0));
        System.out.println(s.charAt(s.length() - 1));
    }
}
```

:::solution
```text
C
E
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "ROBOT";
        System.out.println(s.substring(1, 4));
        System.out.println(s.substring(4));
    }
}
```

:::solution
```text
OBO
T
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "age=19";
        int p = s.indexOf("=");
        System.out.println(p);
        System.out.println(s.substring(0, p));
        System.out.println(s.substring(p + 1));
    }
}
```

:::solution
```text
3
age
19
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "name";
        int p = s.indexOf("=");
        System.out.println(p);
        System.out.println(p < 0 ? "missing" : s.substring(p + 1));
    }
}
```

:::solution
```text
-1
missing
```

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

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("N=" + 3 + 8);
        System.out.println("N=" + (3 + 8));
    }
}
```

:::solution
```text
N=38
N=11
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "DOG";
        System.out.println("[" + s.substring(2, 2) + "]");
        System.out.println("".length());
        System.out.println("".indexOf(""));
    }
}
```

:::solution
```text
[]
0
0
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "java";
        String t = s;
        s.toUpperCase();
        System.out.println(s);
        s = s.toUpperCase();
        System.out.println(s);
        System.out.println(t);
    }
}
```

:::solution
```text
java
JAVA
java
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "CAT";
        System.out.print(s.charAt(3));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.StringIndexOutOfBoundsException: Index 3 out of bounds for length 3
	... (các dòng bên trong thư viện Java)
	at Main.main(Main.java:5)
```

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

```java run
public class Main {

    public static void main(String[] args) {
        String s = "A😀";
        System.out.println(s.length());
        System.out.println(s.codePointCount(0, s.length()));
    }
}
```

:::solution
```text
3
2
```

**Nhận dạng.** Tách số ô lưu trữ khỏi số điểm mã.

**Giải.**

1. A chiếm một ô, còn 😀 chiếm hai ô liền nhau.
2. Khi đếm điểm mã, cặp ô của emoji chỉ tính một lần.

**Kiểm tra.** Nhìn lại hai tên hàm, mỗi hàm đang đếm một loại đơn vị.

**Đáp số.** 3 đơn vị mã UTF-16 và 2 điểm mã.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Kiểm tra có chuỗi để đọc hay chưa.
2. Viết chỉ số bắt đầu từ 0.
3. Tìm dấu phân cách và xử lý riêng kết quả −1.
4. Đặt vạch đầu, vạch cuối rồi cắt.
5. Ghép lại để kiểm tra xem có mất chữ nào không.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Viết tắt {level=1}
Cho họ `"Nguyen"`, tên `"Tuan"`. In `N.T` và email `tuan.nguyen@fpt.edu.vn` (toàn chữ thường).

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        String last = "Nguyen";
        String first = "Tuan";
        System.out.println(last.charAt(0) + "." + first.charAt(0));
        String email =
            first.toLowerCase() + "." + last.toLowerCase() + "@fpt.edu.vn";
        System.out.println(email);
    }
}
```

```text
N.T
tuan.nguyen@fpt.edu.vn
```

`"."` phải là nháy kép. Viết `last.charAt(0) + '.' + first.charAt(0)` sẽ cộng ba **mã số** và in ra 208.
:::
:::

:::exercise Bài 2. Đảo chuỗi và đối xứng {level=2}
Cho `String s = "level";`. Tạo chuỗi đảo ngược rồi cho biết nó có đọc xuôi ngược như nhau không.

:::hint
Chạy `i` từ `s.length() - 1` về 0, mỗi lượt ghép thêm một ký tự vào `reversed`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        String s = "level";
        String reversed = "";
        for (int i = s.length() - 1; i >= 0; i--) {
            reversed += s.charAt(i);
        }
        System.out.println(reversed);
        System.out.println(s.equals(reversed) ? "Doi xung" : "Khong doi xung");
    }
}
```

```text
level
Doi xung
```

Dùng `s == reversed` sẽ luôn ra `false`, vì `reversed` là chuỗi mới tạo.
:::
:::

:::exercise Bài 3. Đếm từ {level=3}
Đếm số từ trong `"  Hoc  lap trinh   Java "`. Có nhiều dấu cách thừa. Kết quả đúng là 4.

:::hint
Một từ bắt đầu tại ô **không** phải dấu cách mà ngay trước nó là dấu cách (hoặc là đầu chuỗi). Đếm số chỗ bắt đầu.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        String s = "  Hoc  lap trinh   Java ";
        int words = 0;
        for (int i = 0; i < s.length(); i++) {
            boolean here = s.charAt(i) != ' ';
            boolean before = i > 0 && s.charAt(i - 1) != ' ';
            if (here && !before) {
                words++;
            }
        }
        System.out.println(words);
    }
}
```

```text
4
```

`i > 0 &&` đứng trước để không đọc ô −1 khi `i = 0`. Đây chính là đánh giá ngắn mạch. Cách ngắn hơn: `s.trim().split("\\s+").length`.
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cách tự kiểm tra vị trí cắt
**Điều kiện.** Chuỗi `s` khác `null`, có độ dài `n`. Hai mốc nguyên thỏa `0 <= a <= b <= n` (đây là cách viết toán học).

**Kết luận.** `s.substring(a, b)` có đúng `b - a` ô. Ghép `s.substring(0, a)` với `s.substring(a, n)` được chuỗi ban đầu. Chỉ dùng `charAt(i)` khi `0 <= i && i < n`.

**Nếu bỏ điều kiện.** Với CAT, cắt từ 0 đến 3 hợp lệ nhưng đọc ô 3 gây `StringIndexOutOfBoundsException`. Nếu `s` là `null`, gọi `length()` đã gây `NullPointerException`.
:::

:::proof Giải thích quy tắc
Ba ô có bốn vạch. Cắt ở một vạch sẽ chia chuỗi thành hai phần kề nhau, không bỏ sót hay lấy lặp ô nào. Cách lấy đầu và bỏ cuối còn gọi là khoảng nửa kín.
:::
:::

:::recall Dùng lại kiến thức
Biến có kiểu và chứa giá trị ([[v1-3-1]]). Phép cộng và thứ tự tính biểu thức ở [[v1-3-2]] sẽ ảnh hưởng phép nối chuỗi.
:::

## Nguồn đối chiếu

- [Javanotes9 §2.3](https://math.hws.edu/javanotes/c2/s3.html) — Đã mở: String, thao tác chuỗi và mô hình đối tượng.
- [MOOC.fi Part3.4](https://java-programming.mooc.fi/part-3/4-using-strings/) — Đối chiếu thao tác chuỗi, so sánh và bài tập.
- [JLS21 §3.1](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.1) — Đã mở: Unicode và UTF-16.
- [Java 21 String API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) — Đối chiếu điều kiện và ngoại lệ của API.
