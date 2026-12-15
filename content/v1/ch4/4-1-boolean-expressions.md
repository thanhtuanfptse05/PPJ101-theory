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

:::recall Dùng lại kiến thức
Nếu chưa nhớ cách so sánh số, xem [[v1-3-2]]. Cách đánh số các ô trong chuỗi được giải thích ở [[v1-3-3]].
:::

:::intuition Bức tranh lớn
Hãy thử nói điều kiện thành câu trước khi viết. “Có vé **và** đúng giờ” cần cả hai. “Có mã giảm giá **hoặc** có thẻ thành viên” chỉ cần một. Máy cũng làm theo cách này, nhưng nó đọc phía trái trước.
:::

:::figure v1-4-1-h1
Ba ô giúp bạn nhớ: AND cần cả hai, OR cần một, NOT đảo kết quả.
:::

## 1. Giá trị Boolean và phép so sánh

:::definition Giá trị Boolean và phép so sánh
Với `int x = 7`, câu `x >= 7` là đúng còn `x < 7` là sai. Một biểu thức trả `true` hoặc `false` gọi là biểu thức Boolean. Dấu `<`, `<=`, `>`, `>=` so thứ tự các số; `==` hỏi bằng nhau, `!=` hỏi khác nhau. Trong Java, số 1 không tự có nghĩa là true. Với đối tượng như String, `==` hỏi hai biến có cùng trỏ đến một đối tượng không; muốn so chữ, dùng equals như [[v1-4-3]].
:::

:::figure v1-4-1-h2
Đọc phép kiểm d!=0 trước; nếu sai, mũi tên tính phép chia không được đi tiếp.
:::

## 2. Phép logic và bảng chân trị

:::definition Phép logic và bảng chân trị
Bạn có hai câu hỏi p và q. `p && q` chỉ đúng khi cả hai đúng; `p || q` đúng khi ít nhất một câu đúng; `!p` đảo câu trả lời của p. Chẳng hạn “không âm” là `!(x < 0)`, cũng có thể viết `x >= 0`. Bảng dưới liệt kê đủ bốn cách ghép hai câu trả lời. Khi trộn nhiều phép, Java xét so sánh số, rồi bằng/khác, rồi &&, rồi ||; nếu khó đọc, hãy thêm ngoặc.
:::

| p | q | p&&q | p OR q | !p |
|---|---|---|---|---|
| false | false | false | false | true |
| false | true | false | true | true |
| true | false | false | true | false |
| true | true | true | true | false |

## 3. Đánh giá ngắn mạch (short-circuit)

:::definition Đánh giá ngắn mạch (short-circuit)
Với `d != 0 && n / d > 2`, máy kiểm d trước. Nếu d là 0, phần đầu đã sai nên máy không chia nữa. Cách bỏ phần không cần tính gọi là đánh giá ngắn mạch (short-circuit). Tương tự, `a || b` bỏ b khi a đã đúng. Dấu & và | vẫn tính cả hai phía khi dùng với Boolean; đừng thay chúng cho &&/|| trong điều kiện bảo vệ.
:::

## 4. Phủ định, miền và tác dụng phụ

:::definition Phủ định, miền và tác dụng phụ
“x nằm từ 2 đến 8, kể cả hai đầu” viết `x >= 2 && x <= 8`. “x ở ngoài khoảng ấy” viết `x < 2 || x > 8`. Bạn không thể viết `2 <= x <= 8` trong Java. Khi phủ định cả một câu “và”, ta đổi thành “hoặc” rồi phủ định từng phần: `!(p && q)` thành `!p || !q`. Với “hoặc” thì làm ngược lại. Đây là quy tắc De Morgan. Trong các bài đổi cách viết, nên dùng điều kiện không tự tăng biến hay in ra để dễ kiểm kết quả.
:::

## Điều cần nhớ khi viết mã

:::theorem Kiểm an toàn trước rồi mới tính
**Cần thỏa những gì?** Phần kiểm phía trái phải chạy được. Mỗi khi nó đúng, phép tính phía phải phải an toàn và trả kết quả Boolean.

**Khi đó điều gì xảy ra?** Trong P&&Q, nếu P sai thì Q không được tính. Vì vậy bạn có thể đặt “mẫu khác 0”, “chuỗi khác null” hoặc “chỉ số còn trong mảng” ở phía trái để bảo vệ phép tính phía phải.

**Nếu viết khác đi.** Viết `n/d > 2 && d != 0` là kiểm quá muộn: d=0 đã làm phép chia lỗi. Dùng & thay && cũng khiến phép chia vẫn bị thực hiện.
:::

:::proof Giải thích quy tắc
Để biết “cả hai đều đúng” là sai, chỉ cần thấy một phía sai. Java thấy phía trái sai thì dừng ngay. Nếu phía trái đúng, máy còn phải xem phía phải. Đó là lý do thứ tự hai phía có thể quyết định chương trình chạy an toàn hay bị lỗi.
:::

:::figure v1-4-1-h3
Trong khoảng thì cần cả hai giới hạn; ngoài khoảng chỉ cần vượt một phía.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Nói yêu cầu thành một câu đời thường.
2. Chia câu đó thành từng câu hỏi nhỏ, như “tuổi từ 18 trở lên” và “có thẻ”.
3. Dùng && cho “và”, || cho “hoặc”, ! cho “không”; thêm ngoặc nếu câu dài.
4. Đặt phép kiểm an toàn trước phép chia hoặc đọc dữ liệu.
5. Thử cả trường hợp đúng, sai và đúng ngay tại mốc giới hạn.
:::

:::figure v1-4-1-h4
Một biểu thức có thể không gọi phần bên phải. Hãy xem cả số lần gọi, không chỉ true/false cuối.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Đọc so sánh {level=1 dang=D1}
Với x=7, hãy đọc từng câu hỏi trước khi chạy.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

```java
int x = 7;

System.out.println(x >= 7);

System.out.println(x < 7);

System.out.print(x != 4);
```
:::solution
**Đọc từng bước.**

1. 7>=7 đúng vì có cả dấu bằng.
2. 7<7 sai vì 7 không nhỏ hơn chính nó.
3. 7!=4 đúng vì hai số khác nhau; ba lệnh in theo đúng thứ tự ấy.

**Đáp số.** `true`, `false`, `true`.
:::

:::

:::example Ví dụ 2 — Lập bảng AND/OR {level=1 dang=D2}
Ta thử cả bốn cặp đúng/sai của p và q. Đọc từng dòng của bảng in ra.

```java
for (boolean p : new boolean[] { false, true })
    for (boolean q : new boolean[] { false, true })
        System.out.println(p + " " + q + " " + (p && q) + " " + (p || q));
```
:::solution
**Đọc từng bước.**

1. Khi p=false, && luôn cho false; || còn tùy q.
2. Khi p=true, || luôn cho true; && còn tùy q.
3. Vì thế chỉ dòng cả p và q đều true mới có cột AND là true.

**Đáp số.** Bốn dòng đúng bảng chân trị.
:::

:::

:::example Ví dụ 3 — Kiểm miền {level=2 dang=D3}
Bạn muốn nhận x=8 nếu x nằm trong đoạn 2..8.

```java
int x = 8;

System.out.println(x >= 2 && x <= 8);

System.out.print(x < 2 || x > 8);
```
:::solution
**Đọc từng bước.**

1. 8>=2 đúng và 8<=8 cũng đúng, nên && trả true.
2. 8<2 sai,8>8 cũng sai, nên điều kiện “ở ngoài” trả false.

**Đáp số.** Trong miền true; ngoài miền false.
:::

:::

:::example Ví dụ 4 — Bảo vệ phép chia {level=2 dang=D4}
Dữ liệu có d=0. Ta cần kiểm trước để không chia cho 0.

```java
int n = 12,
    d = 0;

System.out.print(d != 0 && n / d > 2);
```
:::solution
**Đọc từng bước.**

1. Máy tính d!=0 và nhận false.
2. Vì đang dùng &&, máy bỏ n/d; kết quả false nhưng chương trình vẫn chạy an toàn.

**Đáp số.** false, không có ngoại lệ.
:::

:::

:::example Ví dụ 5 — Đếm tác dụng phụ {level=2 dang=D5}
Hai lệnh có ++k ở bên phải. Hãy đoán k có tăng không.

```java
int k = 0;

boolean a = false && ++k > 0;

boolean b = true || ++k > 0;

System.out.print(k);
```
:::solution
**Đọc từng bước.**

1. Ở lệnh đầu, false đứng trước && nên ++k không chạy.
2. Ở lệnh sau, true đứng trước || nên ++k cũng không chạy.
3. k bắt đầu 0 và vẫn là 0.

**Đáp số.** k=0.
:::

:::

:::example Ví dụ 6 — Phủ định De Morgan {level=2 dang=D6}
Ta viết cùng điều kiện “x ở ngoài đoạn 2..8” bằng hai cách.

```java
int x = 1;

System.out.println(!(x >= 2 && x <= 8));

System.out.print(x < 2 || x > 8);
```
:::solution
**Đọc từng bước.**

1. x=1 không đạt điều kiện ở trong đoạn; phủ định câu đó cho true.
2. Cách thứ hai hỏi x<2 hoặc x>8. Phía x<2 đã đúng nên kết quả cũng true.

**Đáp số.** Hai kết quả true.
:::

:::

:::example Ví dụ 7 — Guard chuỗi null {level=2 dang=D7}
s chưa trỏ tới chuỗi nào. Ta có được gọi isEmpty không?

```java
String s = null;

System.out.print(s != null && !s.isEmpty());
```
:::solution
**Đọc từng bước.**

1. s!=null là false.
2. && dừng ở đó, không gọi isEmpty trên null; kết quả là false.

**Đáp số.** false; không NullPointerException.
:::

:::

## Những chỗ dễ viết sai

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

:::note Nhìn trước
Khi đã đọc được câu hỏi đúng/sai, bạn có thể dùng nó để chọn việc sẽ làm trong [[v1-4-2]].
:::

## Bảng nhớ nhanh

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

## Nguồn đối chiếu

- [JLS 21 §15.23–24](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.23) — Đã mở: biểu thức Boolean và short-circuit.
- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
