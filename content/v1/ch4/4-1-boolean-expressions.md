---
id: v1-4-1
section: "4.1"
vol: 1
chapter: 4
title: Boolean Expressions
titleVi: Biểu thức Boolean
sessions: [18]
clo: [CLO1, CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-3-5]
next: [v1-4-2]
---

# 4.1 Biểu thức Boolean (Boolean Expressions)

## Thử ngay · Ai được mua vé giảm giá?

Quầy vé chỉ giảm giá cho học sinh từ 18 tuổi trở lên. Lan có thẻ học sinh nhưng mới 17 tuổi. Bạn đoán chương trình sẽ in true hay false?

```java
public class Main {

    public static void main(String[] args) {
        int age = 17;
        boolean hasStudentCard = true;
        boolean discount = age >= 18 && hasStudentCard;
        System.out.println("Giam gia: " + discount);
    }
}
```

```text
Giam gia: false
```

1. `age` giữ tuổi 17. `hasStudentCard` là `true`, nghĩa là có thẻ.
2. `age >= 18` hỏi “17 có từ 18 trở lên không?”. Câu trả lời là `false`.
3. `&&` có nghĩa là “và”: phải đủ tuổi **và** có thẻ. Chỉ cần thiếu tuổi là chưa được giảm giá.
4. Vì vậy `discount` nhận `false`; lệnh cuối in dòng kết quả.

**Thử sửa.** Đổi `int age = 17;` thành `int age = 18;`. Lần này Lan có đủ cả hai điều kiện không?

```text
Giam gia: true
```

Tuổi 18 thỏa `age >= 18`; thẻ vẫn có, nên cả hai điều kiện đều đúng. Loại câu hỏi chỉ nhận “đúng” hoặc “sai” này được gọi là biểu thức Boolean (Boolean expression).

:::summary Tóm tắt 1 phút
Khi chương trình hỏi “đủ tuổi chưa?”, “còn hàng không?” hoặc “có đúng mật khẩu không?”, nó cần một câu trả lời đúng/sai. Java dùng `true` và `false` cho hai câu trả lời ấy. Bài này giúp bạn ghép nhiều câu hỏi, đọc kết quả và kiểm điều kiện an toàn trước khi tính.
:::

:::goals Học xong làm được
- Đọc được true/false từ một phép so sánh cụ thể.
- Ghép điều kiện bằng và, hoặc, không.
- Tránh chia cho 0 hoặc đọc một chuỗi chưa tồn tại.
:::

:::intuition Bức tranh lớn
Hãy thử nói điều kiện thành câu trước khi viết. “Có vé **và** đúng giờ” cần cả hai. “Có mã giảm giá **hoặc** có thẻ thành viên” chỉ cần một. Máy cũng làm theo cách này, nhưng nó đọc phía trái trước.
:::

## 1. Câu hỏi chỉ có hai câu trả lời

Kiểu `boolean` chỉ chứa `true` (đúng) hoặc `false` (sai). Mỗi phép so sánh tạo ra một giá trị như vậy, và bạn có thể lưu nó vào biến y như lưu một con số.

```java run
public class Main {

    public static void main(String[] args) {
        int age = 17;
        boolean adult = age >= 18;
        boolean teen = age >= 13 && age <= 19;
        System.out.println("Nguoi lon? " + adult);
        System.out.println("Tuoi teen? " + teen);
    }
}
```

```text
Nguoi lon? false
Tuoi teen? true
```

Máy tính vế phải `age >= 18` trước, được `false`, rồi mới lưu vào `adult`.

| Phép so sánh | Đọc là | Với `x = 5` |
|---|---|---|
| `x == 5` | bằng | `true` |
| `x != 5` | khác | `false` |
| `x < 5` | nhỏ hơn | `false` |
| `x <= 5` | nhỏ hơn hoặc bằng | `true` |
| `x > 3` | lớn hơn | `true` |
| `x >= 6` | lớn hơn hoặc bằng | `false` |

:::wrong Nhầm = với ==
```java bad
public class Main {
    public static void main(String[] args) {
        int score = 10;
        if (score = 10) {
            System.out.println("Diem toi da");
        }
    }
}
```

```text
Main.java:4: error: incompatible types: int cannot be converted to boolean
        if (score = 10) {
                  ^
1 error
```
`=` là **gán** (ghi giá trị vào biến), `==` là **hỏi** (có bằng nhau không). Lỗi `int cannot be converted to boolean` nghĩa là: chỗ này cần câu trả lời đúng/sai, bạn lại đưa một con số.
:::

## 2. Ghép nhiều câu hỏi: và, hoặc, không

| Viết | Đọc | Kết quả đúng khi |
|---|---|---|
| `a && b` | a **và** b | cả hai cùng đúng |
| `a \|\| b` | a **hoặc** b | ít nhất một cái đúng |
| `!a` | **không** a | a sai |

Bảng đủ bốn trường hợp (bảng chân trị, truth table):

| a | b | a && b | a \|\| b |
|---|---|---|---|
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

Áp dụng: được miễn phí vé nếu dưới 6 tuổi **hoặc** từ 60 tuổi trở lên. Được vào phòng gym nếu có thẻ **và** không nợ phí.

```java run
public class Main {

    public static void main(String[] args) {
        int age = 65;
        boolean hasCard = true;
        boolean owes = true;
        boolean freeTicket = age < 6 || age >= 60;
        boolean canEnter = hasCard && !owes;
        System.out.println("Mien phi ve: " + freeTicket);
        System.out.println("Duoc vao gym: " + canEnter);
    }
}
```

```text
Mien phi ve: true
Duoc vao gym: false
```

:::figure v1-4-1-h1
Ba ô giúp bạn nhớ: AND cần cả hai, OR cần một, NOT đảo kết quả.
:::

## 3. Kiểm tra một khoảng

Toán viết `0 ≤ x ≤ 10`. Java **không** cho viết như vậy:

```java bad
public class Main {

    public static void main(String[] args) {
        int x = 7;
        boolean ok = 0 <= x <= 10;
        System.out.println(ok);
    }
}
```

```text
Main.java:5: error: bad operand types for binary operator '<='
        boolean ok = 0 <= x <= 10;
                            ^
  first type:  boolean
  second type: int
1 error
```

Máy tính `0 <= x` trước, được `true`, rồi thành `true <= 10`, so sánh đúng/sai với số nên vô nghĩa. Phải tách thành hai câu hỏi nối bằng `&&`:

```java run
public class Main {

    public static void main(String[] args) {
        int x = 7;
        boolean inside = x >= 0 && x <= 10;
        boolean outside = x < 0 || x > 10;
        System.out.println("Trong khoang: " + inside);
        System.out.println("Ngoai khoang: " + outside);
    }
}
```

```text
Trong khoang: true
Ngoai khoang: false
```

:::remember Trong dùng &&, ngoài dùng ||
Ở **trong** khoảng phải vượt qua cả hai đầu, dùng `&&`. Ở **ngoài** khoảng chỉ cần lệch một phía, dùng `||`.

Viết nhầm `x < 0 && x > 10` thì luôn sai, vì không số nào vừa nhỏ hơn 0 vừa lớn hơn 10.
:::

:::figure v1-4-1-h3
Trong khoảng thì cần cả hai giới hạn; ngoài khoảng chỉ cần vượt một phía.
:::

## 4. Máy bỏ qua phần không cần tính

Với `a && b`, nếu `a` đã sai thì cả câu chắc chắn sai, máy **không tính `b` nữa**. Với `a || b`, nếu `a` đã đúng thì máy cũng bỏ qua `b`. Đây là **đánh giá ngắn mạch** (short-circuit).

Tính chất này dùng để tránh lỗi. Chia cho 0 làm chương trình sập, nên hãy hỏi mẫu số trước:

```java run
public class Main {

    public static void main(String[] args) {
        int people = 0;
        int cakes = 10;
        if (people != 0 && cakes / people >= 2) {
            System.out.println("Moi nguoi duoc it nhat 2 cai");
        } else {
            System.out.println("Khong chia duoc hoac khong du");
        }
    }
}
```

```text
Khong chia duoc hoac khong du
```

`people != 0` sai nên phép chia không bao giờ chạy. Đảo thứ tự hai vế thì hỏng ngay:

```java run
public class Main {

    public static void main(String[] args) {
        int people = 0;
        int cakes = 10;
        if (cakes / people >= 2 && people != 0) {
            System.out.println("Du banh");
        }
    }
}
```

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.main(Main.java:6)
```

Hai chương trình chỉ khác thứ tự viết. **Điều kiện bảo vệ phải đứng bên trái.**

:::figure v1-4-1-h2
Đọc phép kiểm d!=0 trước; nếu sai, mũi tên tính phép chia không được đi tiếp.
:::

## 5. Đảo ngược điều kiện cho đúng

Muốn phủ định cả một câu ghép, quy tắc De Morgan: **đổi `&&` thành `||` (và ngược lại), rồi phủ định từng vế**.

- `!(a && b)` giống `!a || !b`
- `!(a || b)` giống `!a && !b`

Ví dụ “được giảm giá nếu là sinh viên **và** dưới 25 tuổi”. Vậy “không được giảm” nghĩa là không phải sinh viên **hoặc** từ 25 tuổi trở lên.

```java run
public class Main {

    public static void main(String[] args) {
        boolean student = true;
        int age = 30;
        boolean no1 = !(student && age < 25);
        boolean no2 = !student || age >= 25;
        System.out.println(no1 + " " + no2);
    }
}
```

```text
true true
```

Phủ định của `<` là `>=`, không phải `>`. Quên dấu bằng là bỏ sót đúng trường hợp 25 tuổi.

Về thứ tự tính: `!` trước, rồi so sánh, rồi `&&`, cuối cùng `||`. Vậy `a || b && c` được hiểu là `a || (b && c)`. Không cần cố nhớ, cứ **thêm ngoặc** cho rõ ý.

:::figure v1-4-1-h4
Một biểu thức có thể không gọi phần bên phải. Hãy xem cả số lần gọi, không chỉ true/false cuối.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Viết 0<=x<=10 như trong toán. **Nên viết:** Tách thành x>=0 && x<=10 để Java nhận hai câu hỏi rõ ràng.
- **Dễ viết nhầm:** Dùng & để thay && cho ngắn. **Nên viết:** Giữ && nếu cần bỏ phép tính phía phải khi phía trái sai.
- **Dễ viết nhầm:** Đảo x<5 thành x>5. **Nên viết:** Phủ định phải là x>=5 vì còn trường hợp x bằng 5.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| && / & | Cùng bảng AND Boolean, khác đánh giá ngắn mạch. |
| Trong / ngoài miền | AND hai giới hạn / OR hai phần ngoài. |
| = / == | Gán / so sánh; tránh gán boolean trong điều kiện vì khó đọc. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Đọc so sánh {level=1 dang=D1}
Với x=7, hãy đọc từng câu hỏi trước khi chạy.

```java run
public class Main {

    public static void main(String[] args) {
        int x = 7;
        System.out.println(x >= 7);
        System.out.println(x < 7);
        System.out.print(x != 4);
    }
}
```

:::solution
```text
true
false
true
```

**Đọc từng bước.**

1. 7>=7 đúng vì có cả dấu bằng.
2. 7<7 sai vì 7 không nhỏ hơn chính nó.
3. 7!=4 đúng vì hai số khác nhau; ba lệnh in theo đúng thứ tự ấy.

**Đáp số.** `true`, `false`, `true`.
:::

:::

:::example Ví dụ 2 — Lập bảng AND/OR {level=1 dang=D2}
Ta thử cả bốn cặp đúng/sai của p và q. Đọc từng dòng của bảng in ra.

```java run
public class Main {

    public static void main(String[] args) {
        for (boolean p : new boolean[] { false, true })
            for (boolean q : new boolean[] { false, true })
                System.out.println(p + " " + q + " " + (p && q) + " " + (p || q));
    }
}
```

:::solution
```text
false false false false
false true false true
true false false true
true true true true
```

**Đọc từng bước.**

1. Khi p=false, && luôn cho false; || còn tùy q.
2. Khi p=true, || luôn cho true; && còn tùy q.
3. Vì thế chỉ dòng cả p và q đều true mới có cột AND là true.

**Đáp số.** Bốn dòng đúng bảng chân trị.
:::

:::

:::example Ví dụ 3 — Kiểm miền {level=2 dang=D3}
Bạn muốn nhận x=8 nếu x nằm trong đoạn 2..8.

```java run
public class Main {

    public static void main(String[] args) {
        int x = 8;
        System.out.println(x >= 2 && x <= 8);
        System.out.print(x < 2 || x > 8);
    }
}
```

:::solution
```text
true
false
```

**Đọc từng bước.**

1. 8>=2 đúng và 8<=8 cũng đúng, nên && trả true.
2. 8<2 sai,8>8 cũng sai, nên điều kiện “ở ngoài” trả false.

**Đáp số.** Trong miền true; ngoài miền false.
:::

:::

:::example Ví dụ 4 — Bảo vệ phép chia {level=2 dang=D4}
Dữ liệu có d=0. Ta cần kiểm trước để không chia cho 0.

```java run
public class Main {

    public static void main(String[] args) {
        int n = 12,
            d = 0;
        System.out.print(d != 0 && n / d > 2);
    }
}
```

:::solution
```text
false
```

**Đọc từng bước.**

1. Máy tính d!=0 và nhận false.
2. Vì đang dùng &&, máy bỏ n/d; kết quả false nhưng chương trình vẫn chạy an toàn.

**Đáp số.** false, không có ngoại lệ.
:::

:::

:::example Ví dụ 5 — Đếm tác dụng phụ {level=2 dang=D5}
Hai lệnh có ++k ở bên phải. Hãy đoán k có tăng không.

```java run
public class Main {

    public static void main(String[] args) {
        int k = 0;
        boolean a = false && ++k > 0;
        boolean b = true || ++k > 0;
        System.out.print(k);
    }
}
```

:::solution
```text
0
```

**Đọc từng bước.**

1. Ở lệnh đầu, false đứng trước && nên ++k không chạy.
2. Ở lệnh sau, true đứng trước || nên ++k cũng không chạy.
3. k bắt đầu 0 và vẫn là 0.

**Đáp số.** k=0.
:::

:::

:::example Ví dụ 6 — Phủ định De Morgan {level=2 dang=D6}
Ta viết cùng điều kiện “x ở ngoài đoạn 2..8” bằng hai cách.

```java run
public class Main {

    public static void main(String[] args) {
        int x = 1;
        System.out.println(!(x >= 2 && x <= 8));
        System.out.print(x < 2 || x > 8);
    }
}
```

:::solution
```text
true
true
```

**Đọc từng bước.**

1. x=1 không đạt điều kiện ở trong đoạn; phủ định câu đó cho true.
2. Cách thứ hai hỏi x<2 hoặc x>8. Phía x<2 đã đúng nên kết quả cũng true.

**Đáp số.** Hai kết quả true.
:::

:::

:::example Ví dụ 7 — Guard chuỗi null {level=2 dang=D7}
s chưa trỏ tới chuỗi nào. Ta có được gọi isEmpty không?

```java run
public class Main {

    public static void main(String[] args) {
        String s = null;
        System.out.print(s != null && !s.isEmpty());
    }
}
```

:::solution
```text
false
```

**Đọc từng bước.**

1. s!=null là false.
2. && dừng ở đó, không gọi isEmpty trên null; kết quả là false.

**Đáp số.** false; không NullPointerException.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Nói yêu cầu thành một câu đời thường.
2. Chia câu đó thành từng câu hỏi nhỏ, như “tuổi từ 18 trở lên” và “có thẻ”.
3. Dùng && cho “và”, || cho “hoặc”, ! cho “không”; thêm ngoặc nếu câu dài.
4. Đặt phép kiểm an toàn trước phép chia hoặc đọc dữ liệu.
5. Thử cả trường hợp đúng, sai và đúng ngay tại mốc giới hạn.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Viết điều kiện từ lời văn {level=1}
Viết biểu thức cho từng câu rồi in kết quả với `n = 12`:
(a) n là số chẵn; (b) n nằm từ 10 đến 20; (c) n chia hết cho 3 hoặc cho 5; (d) n **không** chia hết cho 4.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int n = 12;
        System.out.println(n % 2 == 0);
        System.out.println(n >= 10 && n <= 20);
        System.out.println(n % 3 == 0 || n % 5 == 0);
        System.out.println(n % 4 != 0);
    }
}
```

```text
true
true
true
false
```

`n % 2` là phần dư khi chia cho 2. Dư 0 nghĩa là chia hết.
:::
:::

:::exercise Bài 2. Năm nhuận {level=2}
Năm nhuận là năm chia hết cho 4 nhưng không chia hết cho 100, **hoặc** chia hết cho 400. Viết một biểu thức và thử với 2024, 2023, 1900, 2000.

:::hint
Dịch từng cụm: “chia hết cho 4 nhưng không cho 100” là một cụm nối bằng `&&`. Cụm đó nối với “chia hết cho 400” bằng `||`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int[] years = { 2024, 2023, 1900, 2000 };
        for (int y : years) {
            boolean leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
            System.out.println(y + " " + leap);
        }
    }
}
```

```text
2024 true
2023 false
1900 false
2000 true
```

1900 chia hết cho 100 mà không chia hết cho 400 nên không nhuận. Đây là trường hợp nhiều bạn quên thử.
:::
:::

:::exercise Bài 3. Tam giác hợp lệ {level=2}
Ba cạnh `a, b, c` tạo thành tam giác khi cả ba đều dương và tổng hai cạnh bất kỳ lớn hơn cạnh còn lại. Thử với (3, 4, 5) và (1, 2, 3).

:::solution
```java run
public class Main {

    static boolean isTriangle(int a, int b, int c) {
        return a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;
    }

    public static void main(String[] args) {
        System.out.println(isTriangle(3, 4, 5));
        System.out.println(isTriangle(1, 2, 3));
    }
}
```

```text
true
false
```

1 + 2 bằng đúng 3 nên ba cạnh nằm thẳng hàng, không thành tam giác. Vì vậy phải dùng `>` chứ không phải `>=`. (Phương thức `isTriangle` sẽ học ở chương 6, tạm hiểu nó là một phép tính được đặt tên.)
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Đảo câu trả lời true bằng ! thì được gì?
:::answer false
! có nghĩa là “không”. “Không đúng” là false; nó không tạo ra số 0.
:::

:::

:::quiz Câu 2
Hãy tính false || true && false. Phần nào được tính thành nhóm trước?
:::answer false
&& được nhóm trước: true&&false cho false, rồi false||false vẫn false. Nếu khó nhớ, bạn có thể viết thêm ngoặc.
:::

:::

:::quiz Câu 3
x=5: x<5 || x>5 có đúng không?
:::answer false
Cả hai phía đều sai. Điều kiện này cố ý bỏ trường hợp bằng 5; muốn gồm mốc 5 bạn phải viết dấu bằng ở phía thích hợp.
:::

:::

:::quiz Câu 4
Trong true||f(), f có nhất thiết chạy không?
:::answer Không
Không. Phía trái đã đủ làm câu “hoặc” đúng nên máy bỏ lời gọi f. Vì vậy không nên trông chờ f sẽ tăng biến hay in ra.
:::

:::

:::quiz Câu 5
d=0: d!=0 && 10/d>1 có gây lỗi chia không?
:::answer false, an toàn
Không. Phần d!=0 sai nên phép chia bị bỏ qua, cả biểu thức trả false. Đảo hai phía lại sẽ không còn an toàn.
:::

:::

:::quiz Câu 6
Với x=3, !(x<3) đúng hay sai?
:::answer true
x<3 là sai vì hai số bằng nhau. Dấu! đảo nó thành true; cách viết tương đương là x>=3.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Quy tắc | Ý nghĩa |
|---|---|
| !p | Đảo đúng/sai |
| p&&q | Cả hai đúng; bỏ q nếu p sai |
| p OR q | Ít nhất một đúng; bỏ q nếu p đúng |
| !(p&&q) | !p OR !q (biểu thức thuần) |
| !(p OR q) | !p&&!q (biểu thức thuần) |
| a≤x≤b | x>=a && x<=b |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| Boolean expression | biểu thức logic |
| truth table | bảng chân trị |
| short-circuit | đánh giá ngắn mạch |
| guard | điều kiện bảo vệ |
| side effect | tác dụng phụ |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Kiểm an toàn trước rồi mới tính
**Cần thỏa những gì?** Phần kiểm phía trái phải chạy được. Mỗi khi nó đúng, phép tính phía phải phải an toàn và trả kết quả Boolean.

**Khi đó điều gì xảy ra?** Trong P&&Q, nếu P sai thì Q không được tính. Vì vậy bạn có thể đặt “mẫu khác 0”, “chuỗi khác null” hoặc “chỉ số còn trong mảng” ở phía trái để bảo vệ phép tính phía phải.

**Nếu viết khác đi.** Viết `n/d > 2 && d != 0` là kiểm quá muộn: d=0 đã làm phép chia lỗi. Dùng & thay && cũng khiến phép chia vẫn bị thực hiện.
:::

:::proof Giải thích quy tắc
Để biết “cả hai đều đúng” là sai, chỉ cần thấy một phía sai. Java thấy phía trái sai thì dừng ngay. Nếu phía trái đúng, máy còn phải xem phía phải. Đó là lý do thứ tự hai phía có thể quyết định chương trình chạy an toàn hay bị lỗi.
:::
:::

:::recall Dùng lại kiến thức
Nếu chưa nhớ cách so sánh số, xem [[v1-3-2]]. Cách đánh số các ô trong chuỗi được giải thích ở [[v1-3-3]].
:::

## Nguồn đối chiếu

- [JLS 21 §15.23–24](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.23) — Đã mở: biểu thức Boolean và short-circuit.
- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
