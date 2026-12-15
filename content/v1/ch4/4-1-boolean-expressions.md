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

:::summary Tóm tắt 1 phút
Biểu thức Boolean trả đúng hoặc sai để quyết định đường đi của chương trình. Bạn sẽ dịch điều kiện từ lời nói sang toán tử, lập bảng chân trị và tránh truy cập không an toàn nhờ short-circuit. Thứ tự đánh giá quan trọng khi biểu thức có phép chia hoặc lời gọi gây tác dụng phụ.
:::
:::goals Học xong làm được
- Lập bảng chân trị cho !, &&, ||.
- Viết điều kiện miền và phủ định chính xác.
- Dự đoán toán hạng nào được đánh giá và tránh chia cho 0.
:::
:::recall Dùng lại kiến thức
Toán tử, kiểu và biểu thức ở [[v1-3-2]]; chỉ số chuỗi ở [[v1-3-3]].
:::
:::intuition Bức tranh lớn
Một điều kiện là câu hỏi có hai kết quả. “Có vé và đúng giờ” cần cả hai câu trả lời đúng; “có mã giảm giá hoặc là thành viên” chỉ cần một. Trong Java, máy đánh giá câu hỏi bên trái trước để quyết định có cần hỏi bên phải hay không.
:::
:::figure v1-4-1-h1
Đừng dùng OR cho điều kiện phải đồng thời thỏa cả hai giới hạn.
:::

## 1. Giá trị Boolean và phép so sánh

:::definition Giá trị Boolean và phép so sánh
Kiểu boolean có true/false. Toán tử <, <=, >, >= so sánh số; == và != so sánh giá trị nguyên thủy hoặc giá trị tham chiếu theo kiểu toán hạng. Một điều kiện trong if phải là boolean, không thể dùng số 1 thay true. Đọc `x>=0` là “x không âm”.
:::
:::figure v1-4-1-h2
Điều kiện chia phải đứng trước phép chia.
:::

## 2. Phép logic và bảng chân trị

:::definition Phép logic và bảng chân trị
! đảo true/false. && chỉ đúng khi cả hai vế đúng; || đúng khi ít nhất một vế đúng. Dấu ngoặc làm rõ nhóm; mức ưu tiên thường dùng: so sánh số → ==/!= → && → ||. Tránh dựa vào trí nhớ ưu tiên khi biểu thức dài.
:::
| p | q | p&&q | p OR q | !p |
|---|---|---|---|---|
| false | false | false | false | true |
| false | true | false | true | true |
| true | false | false | true | false |
| true | true | true | true | false |

## 3. Đánh giá ngắn mạch (short-circuit)

:::definition Đánh giá ngắn mạch (short-circuit)
Với a&&b, nếu a sai thì không đánh giá b. Với a||b, nếu a đúng thì không đánh giá b. Vì thế `d!=0 && n/d>2` đặt điều kiện an toàn trước phép chia. & và | khi áp dụng Boolean vẫn đánh giá cả hai phía; chúng không thay thế &&/|| trong guard an toàn.
:::

## 4. Phủ định, miền và tác dụng phụ

:::definition Phủ định, miền và tác dụng phụ
De Morgan: !(p&&q) tương đương !p||!q; !(p||q) tương đương !p&&!q về giá trị logic. Để tránh khác biệt về tác dụng phụ, các phép đổi bài học dùng biểu thức thuần, không x++ hoặc I/O. Miền [a, b] viết x>=a && x<=b; ngoài miền là x<a || x>b. Java không cho viết a<=x<=b.
:::

## Quy tắc và vì sao đúng

:::theorem Guard an toàn với &&
**Điều kiện.** P được đánh giá không lỗi; khi P đúng thì biểu thức Q hợp lệ và có kiểu boolean.

**Kết luận.** P&&Q không đánh giá Q khi P sai; nếu P đúng, kết quả là Q. Vì vậy guard được đặt trước có thể ngăn phép toán không hợp lệ.

**Nếu bỏ điều kiện.** `n/d>2 && d!=0` vẫn chia trước kiểm d; với d=0 sẽ ném ArithmeticException. Dùng & cũng không bỏ vế phải.
:::
:::proof Giải thích quy tắc
Quy tắc đánh giá && kiểm vế trái trước. false đã quyết định kết quả phép AND nên không cần tính vế phải; true còn phụ thuộc vế phải.
:::
:::figure v1-4-1-h3
Dấu bằng ở biên biến mất khi chuyển sang phần bù.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Tách từng mệnh đề nguyên tử và xác định kiểu.
2. Dịch “và/hoặc/không” thành &&/||/!, đặt ngoặc.
3. Đưa kiểm null, chia 0 và chỉ số lên trước thao tác cần bảo vệ.
4. Lập đủ tổ hợp Boolean hoặc chọn mốc miền.
5. Chạy và đối chiếu cả kết quả lẫn tác dụng phụ.
:::
:::figure v1-4-1-h4
Chỉ nhìn giá trị cuối chưa đủ để dự đoán số lần gọi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đọc so sánh {level=1 dang=D1}
Dự đoán các so sánh với x=7.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 7;

System.out.println(x >= 7);

System.out.println(x < 7);

System.out.print(x != 4);
```

:::solution 
**Nhận dạng.** So sánh tại đúng biên.

**Giải.**

1. 7>=7 đúng vì có dấu bằng.
2. 7<7 sai;7 khác 4 đúng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: `true`, `false`, `true`.

**Đáp số.** `true`, `false`, `true`.
:::

:::
:::example Ví dụ 2 — Lập bảng AND/OR {level=1 dang=D2}
In đầy đủ bốn tổ hợp.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (boolean p : new boolean[] { false, true })
    for (boolean q : new boolean[] { false, true })
        System.out.println(p + " " + q + " " + (p && q) + " " + (p || q));
```

:::solution 
**Nhận dạng.** Cần bao phủ mọi tổ hợp hai biến.

**Giải.**

1. Giữ p=false, lần lượt q=false/true.
2. Đổi p=true và lặp hai q; AND chỉ đúng ở dòng cuối.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: Bốn dòng đúng bảng chân trị.

**Đáp số.** Bốn dòng đúng bảng chân trị.
:::

:::
:::example Ví dụ 3 — Kiểm miền {level=2 dang=D3}
Số 8 có nằm trong đoạn[2,8] không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 8;

System.out.println(x >= 2 && x <= 8);

System.out.print(x < 2 || x > 8);
```

:::solution 
**Nhận dạng.** Dùng AND trong miền và OR ngoài miền.

**Giải.**

1. 8>=2 đúng và 8<=8 đúng.
2. Hai nhánh ngoài miền đều sai.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: Trong miền true; ngoài miền false.

**Đáp số.** Trong miền true; ngoài miền false.
:::

:::
:::example Ví dụ 4 — Bảo vệ phép chia {level=2 dang=D4}
Kiểm d=0 trước chia.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 12,
    d = 0;

System.out.print(d != 0 && n / d > 2);
```

:::solution 
**Nhận dạng.** Vế trái là guard.

**Giải.**

1. d!=0 sai.
2. && bỏ qua n/d nên không ném lỗi.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: false, không có ngoại lệ.

**Đáp số.** false, không có ngoại lệ.
:::

:::
:::example Ví dụ 5 — Đếm tác dụng phụ {level=2 dang=D5}
Đánh giá ngắn mạch có tăng k không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int k = 0;

boolean a = false && ++k > 0;

boolean b = true || ++k > 0;

System.out.print(k);
```

:::solution 
**Nhận dạng.** ++k nằm ở vế phải bị bỏ.

**Giải.**

1. AND bên trái false nên không tăng.
2. OR bên trái true nên không tăng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: k=0.

**Đáp số.** k=0.
:::

:::
:::example Ví dụ 6 — Phủ định De Morgan {level=2 dang=D6}
Đối chiếu phủ định với điều kiện tương đương.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 1;

System.out.println(!(x >= 2 && x <= 8));

System.out.print(x < 2 || x > 8);
```

:::solution 
**Nhận dạng.** Phủ định điều kiện miền.

**Giải.**

1. x>=2 sai nên cả AND sai, phủ định đúng.
2. x<2 đúng nên OR đúng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: Hai kết quả true.

**Đáp số.** Hai kết quả true.
:::

:::
:::example Ví dụ 7 — Guard chuỗi null {level=2 dang=D7}
Chỉ đọc chuỗi khi có đối tượng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = null;

System.out.print(s != null && !s.isEmpty());
```

:::solution 
**Nhận dạng.** Guard null đứng đầu.

**Giải.**

1. s!=null sai.
2. Không gọi isEmpty nên an toàn.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: false; không NullPointerException.

**Đáp số.** false; không NullPointerException.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Viết 0<=x<=10. **Đúng:** Viết x>=0 && x<=10; Java không có phép so sánh dây chuyền số.
- **Sai:** Đổi && thành & trong guard. **Đúng:** && ngắn mạch; & đánh giá cả hai phía.
- **Sai:** Phủ định x<5 thành x>5. **Đúng:** Phủ định là x>=5, gồm biên 5.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| && / & | Cùng bảng AND Boolean, khác đánh giá ngắn mạch. |
| Trong / ngoài miền | AND hai giới hạn / OR hai phần ngoài. |
| = / == | Gán / so sánh; tránh gán boolean trong điều kiện vì khó đọc. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-4-2]].
:::

## Bảng quy tắc và công thức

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
!true là gì?

:::answer false
NOT đảo true thành false; không biến thành số 0.
:::

:::
:::quiz Câu 2
false || true && false cho gì?

:::answer false
&& có ưu tiên cao hơn ||; true&&false=false.
:::

:::
:::quiz Câu 3
x=5: x<5 || x>5 đúng không?

:::answer false
Bỏ sót đúng biên 5; đó là điều kiện x!=5.
:::

:::
:::quiz Câu 4
true||f() có bắt buộc gọi f?

:::answer Không
Vế trái đã quyết định OR; không thể giả định tác dụng phụ bên phải sẽ xảy ra.
:::

:::
:::quiz Câu 5
d=0: d!=0 && 10/d>1?

:::answer false, an toàn
Guard sai làm phép chia bị bỏ. Đảo thứ tự sẽ lỗi.
:::

:::
:::quiz Câu 6
!(x<3) với x=3 cho gì?

:::answer true
Phủ định tương đương x>=3 và bao gồm biên.
:::

:::

## Nguồn đối chiếu

- [JLS 21 §15.23–24](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.23) — Đã mở: biểu thức Boolean và short-circuit.
- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
