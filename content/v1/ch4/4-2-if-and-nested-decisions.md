---
id: v1-4-2
section: "4.2"
vol: 1
chapter: 4
title: If and Nested Decisions
titleVi: If và điều kiện lồng nhau
sessions: [19]
clo: [CLO5, CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-4-1]
next: [v1-4-3]
---

# 4.2 If và điều kiện lồng nhau (If and Nested Decisions)

:::summary Tóm tắt 1 phút
if chọn một hành động theo biểu thức Boolean; chuỗi else-if chọn nhánh đúng đầu tiên. Với điều kiện lồng nhau, cần phân biệt “nhiều kiểm tra độc lập” và “một trong nhiều lựa chọn”. Ta sẽ dùng bảng quyết định, xác nhận biên và khối ngoặc để tránh nhánh gắn sai.
:::
:::goals Học xong làm được
- Viết if, if-else, else-if và if lồng.
- Vết đường đi với các đầu vào ở biên.
- Phát hiện dangling else, câu lệnh rỗng và thứ tự điều kiện sai.
:::
:::recall Dùng lại kiến thức
Biểu thức Boolean và guard ở [[v1-4-1]].
:::
:::intuition Bức tranh lớn
Một bảng xếp loại giống người trực quầy đi theo câu hỏi có thứ tự: ngoài miền thì từ chối; nếu điểm đủ cao thì hạngA; nếu không đủA nhưng đủB thì hạngB. Máy dừng ở nhánh đúng đầu tiên của chuỗi else-if.
:::
:::figure v1-4-2-h1
Theo mũi tên có nhãn: điều kiện true đi nhánh A, false đi nhánh B; hai đường hợp lại trước lệnh tiếp theo.
:::

## 1. if và if-else

:::definition if và if-else
`if(condition){S;}` thực hiện S nếu điều kiện đúng. `if(condition){A;} else {B;}` chọn chính xác một nhánh nếu điều kiện được đánh giá bình thường. Điều kiện phải là boolean/Boolean có thể unbox; bài học dùng boolean để tránh null. Đọc thành lời: “nếu điều kiện đúng thì làmA, ngược lại làmB”.
:::
:::figure v1-4-2-h2
Nếu đảo hai ngưỡng, điểm cao có thể bị gánB trước.
:::

## 2. Chuỗi else-if và phân hoạch

:::definition Chuỗi else-if và phân hoạch
else-if kiểm từ trên xuống; nhánh đúng đầu tiên được chọn, các điều kiện sau không còn được đánh giá. Các if độc lập đều được xét nên có thể chạy nhiều nhánh. Các khoảng nên phủ hết đầu vào hợp lệ và có xử lý ngoài miền. Nếu kiểm điểm>=5 trước điểm>=8 thì nhánh>=8 bị che.
:::

## 3. Lồng nhau và dangling else

:::definition Lồng nhau và dangling else
Một if có thể nằm trong nhánh của if khác. else gắn với if gần nhất chưa có else trong cấu trúc cú pháp, không phụ thuộc thụt lề. Dùng ngoặc nhọn cho cả hai nhánh để diễn tả ý định. Nếu nhánh ngoài không được vào, nhánh trong cũng không được kiểm.
:::

## 4. Khối, dấu chấm phẩy và gán chắc chắn

:::definition Khối, dấu chấm phẩy và gán chắc chắn
Dấu ; ngay sau if tạo câu lệnh rỗng, khối sau đó chạy độc lập. Ngoặc nhọn nhóm nhiều lệnh; không có ngoặc thì chỉ lệnh kế tiếp thuộc if. Biến cục bộ phải được gán trên mọi đường đi trước khi đọc; một if thiếu else có thể không gán được biến.
:::

## Quy tắc và vì sao đúng

:::theorem Tính duy nhất của chuỗi lựa chọn
**Điều kiện.** Các điều kiện trong chuỗi if/else-if được đánh giá không ném lỗi, có nhánh else cuối.

**Kết luận.** Đúng một nhánh được thực hiện: nhánh có điều kiện đúng đầu tiên, hoặc else nếu tất cả sai.

**Nếu bỏ điều kiện.** Thay else-if bằng if độc lập có thể thực hiện nhiều nhánh; bỏ else thì có thể không nhánh nào chạy.
:::
:::proof Giải thích quy tắc
Sau khi chọn một nhánh, điều khiển nhảy qua phần còn lại. Khi mọi điều kiện đều false, else là đường còn lại.
:::
:::figure v1-4-2-h3
Chỉ xét giấy tờ sau khi đã đủ tuổi trong cấu trúc này.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Lập bảng điều kiện→kết quả, ghi miền hợp lệ.
2. Kiểm dữ liệu ngoài miền trước.
3. Xếp khoảng theo thứ tự không che nhánh sau.
4. Viết ngoặc nhọn và vết từng đường đi.
5. Chọn test dưới/tại/trên mỗi ngưỡng.
:::
:::figure v1-4-2-h4
Cú pháp quyết định đường đi, không phải cách thụt lề.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — if một nhánh {level=1 dang=D1}
Đọc trạng thái sau cập nhật có điều kiện.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = -4;

if (x < 0) {
    x = -x;
}

System.out.print(x);
```

:::solution 
**Nhận dạng.** Chuẩn hóa một số âm.

**Giải.**

1. -4<0 đúng nên x=-(-4).
2. Sau if x=4.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: 4.

**Đáp số.** 4.
:::

:::
:::example Ví dụ 2 — Hai lựa chọn {level=1 dang=D2}
Kiểm chẵn lẻ với n=9.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 9;

if (n % 2 == 0) {
    System.out.print("even");
} else {
    System.out.print("odd");
}
```

:::solution 
**Nhận dạng.** Remainder quyết định parity.

**Giải.**

1. 9%2=1 nên điều kiện sai.
2. Chạy else, không chạy nhánh even.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: odd.

**Đáp số.** odd.
:::

:::
:::example Ví dụ 3 — Xếp loại có miền {level=2 dang=D3}
Phân loại điểm 8.0, cho phép điểm 0..10.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
double score = 8.0;

if (score < 0 || score > 10) {
    System.out.print("invalid");
} else if (score >= 8) {
    System.out.print("A");
} else if (score >= 5) {
    System.out.print("B");
} else {
    System.out.print("C");
}
```

:::solution 
**Nhận dạng.** Nhiều khoảng, ưu tiên ngưỡng cao.

**Giải.**

1. 8 nằm trong 0..10.
2. 8>=8 đúng nên chọnA; không xét ngưỡng 5.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: A.

**Đáp số.** A.
:::

:::
:::example Ví dụ 4 — if độc lập khác else-if {level=2 dang=D4}
Dự đoán hai bản kiểm x=9.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 9;

if (x >= 5) System.out.print("B");

if (x >= 8) System.out.print("A");

System.out.print("/");

if (x >= 8) System.out.print("A");
else if (x >= 5) System.out.print("B");
```

:::solution 
**Nhận dạng.** Hai kiểm tra độc lập so với chuỗi lựa chọn.

**Giải.**

1. Hai if đầu đều true nên inBA.
2. Chuỗi sau chọn nhánh>=8, chỉ inA.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: BA/A.

**Đáp số.** BA/A.
:::

:::
:::example Ví dụ 5 — Lồng kiểm tra giấy tờ {level=2 dang=D5}
Xử lý đủ tuổi nhưng thiếu giấy tờ.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int age = 20;

boolean hasId = false;

if (age >= 18) {
    if (hasId) {
        System.out.print("allow");
    } else {
        System.out.print("need-id");
    }
} else {
    System.out.print("too-young");
}
```

:::solution 
**Nhận dạng.** Quyết định thứ hai chỉ trong nhánh đủ tuổi.

**Giải.**

1. 20>=18 đúng.
2. hasId=false nên chọn else bên trong.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: need-id.

**Đáp số.** need-id.
:::

:::
:::example Ví dụ 6 — Dangling else {level=2 dang=D6}
Phân tích else thuộc if nào.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 1,
    y = -2;

if (x > 0) if (y > 0) System.out.print("both");
else System.out.print("inner");
```

:::solution 
**Nhận dạng.** Không có ngoặc thì else gắn if gần nhất.

**Giải.**

1. x>0 đúng nên vào if bên trong.
2. y>0 sai nên else của if(y>0) chạy.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: inner.

**Đáp số.** inner.
:::

:::
:::example Ví dụ 7 — Dấu chấm phẩy thừa {level=3 dang=D7}
Khối sau if rỗng có chạy không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = -1;

if (x > 0);

{
    System.out.print("runs");
}
```

:::solution 
**Nhận dạng.** ; kết thúc thân if bằng câu lệnh rỗng.

**Giải.**

1. Điều kiện x>0 sai nhưng chỉ điều khiển ;.
2. Khối sau độc lập nên vẫn in.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: runs, dù x âm.

**Đáp số.** runs, dù x âm.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng nhiều if để xếp một hạng duy nhất. **Đúng:** Dùng else-if và thứ tự ngưỡng phù hợp.
- **Sai:** Tin rằng thụt lề gắn else. **Đúng:** Dùng ngoặc nhọn để xác định cấu trúc.
- **Sai:** Thêm ; sau if(condition). **Đúng:** Bỏ ; nếu không chủ ý tạo thân rỗng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| if độc lập / else-if | Có thể nhiều nhánh chạy / tối đa một nhánh. |
| if đơn / if-else | Có thể bỏ qua hết / chọn một trong hai. |
| Thụt lề / ngoặc | Giúp người đọc / quyết định khối cú pháp. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-4-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Cấu trúc | Hành vi |
|---|---|
| if(P){A;} | ChạyA khi P đúng |
| if(P){A;}else{B;} | Chọn đúng 1 nhánh khi đánh giá bình thường |
| else-if | Nhánh đúng đầu tiên thắng |
| if(P); | Thân if là câu lệnh rỗng |
| Test ngưỡng t nguyên | t−1, t, t+1 |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| selection | lựa chọn |
| branch | nhánh |
| nested decision | quyết định lồng |
| dangling else | else dễ gắn nhầm |
| empty statement | câu lệnh rỗng |

## Tự kiểm tra

:::quiz Câu 1
n=0 có chẵn không?

:::answer Có
0%2=0; không loại 0 khỏi tập số chẵn.
:::

:::
:::quiz Câu 2
Điểm 7: kiểm>=8 rồi>=5 chọn nhánh nào?

:::answer B
Ngưỡng 8 sai, ngưỡng 5 đúng; chọnB.
:::

:::
:::quiz Câu 3
Hai if(x>0), if(x<10), x=4: bao nhiêu nhánh đúng?

:::answer 2
Độc lập nên cả hai được xét; không tương đương else-if.
:::

:::
:::quiz Câu 4
if(false); {print(1);} có in 1?

:::answer Có
Dấu; là thân if; khối sau là câu lệnh độc lập.
:::

:::
:::quiz Câu 5
else có gắn theo thụt lề không?

:::answer Không
Cú pháp gắn if gần nhất; dùng ngoặc để thay ý nghĩa.
:::

:::
:::quiz Câu 6
Điểm−1 nên xử lý trước hay sau xếp hạng?

:::answer Kiểm miền trước
Dữ liệu không hợp lệ không nên bị gán hạngC như điểm thấp hợp lệ.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.5](https://math.hws.edu/javanotes/c3/s5.html) — Đã mở: if, đa nhánh, dangling else và câu lệnh rỗng.
- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
