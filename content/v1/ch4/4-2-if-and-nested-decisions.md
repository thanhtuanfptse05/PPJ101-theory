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

## Thử ngay · Có đủ tiền mua nước không?

Một cốc nước giá 20 nghìn. Bạn có 25 nghìn. Chương trình dưới đây sẽ nói bạn mua được nước hay cần tiết kiệm thêm?

```java
public class Main {

    public static void main(String[] args) {
        int money = 25;
        if (money >= 20) {
            System.out.println("Mua duoc nuoc");
        } else {
            System.out.println("Can tiet kiem them");
        }
    }
}
```

```text
Mua duoc nuoc
```

1. `money` bắt đầu bằng 25.
2. `money >= 20` hỏi “25 có ít nhất 20 không?”, nên nhận true.
3. Máy chạy khối ngay sau if và in lời mua được nước.
4. Khối sau else bị bỏ qua; không phải cả hai thông báo đều được in.

**Thử sửa.** Đổi `int money = 25;` thành `int money = 15;`. Nếu chỉ có 15 nghìn, máy đi vào phần nào?

```text
Can tiet kiem them
```

15 không đủ 20, nên điều kiện sai. Máy bỏ khối if và chạy khối else. Đó là cách chương trình chọn một trong hai việc để làm.

:::summary Tóm tắt 1 phút
if giúp chương trình làm việc này khi điều kiện đúng và làm việc khác khi điều kiện sai. Bạn sẽ dùng nó để tính phí, xếp loại hoặc từ chối dữ liệu chưa hợp lệ. Điều quan trọng là đọc đúng thứ tự các nhánh và kiểm những số nằm ngay ở mốc đổi cách xử lý.
:::

:::goals Học xong làm được
- Viết được if và if-else từ một yêu cầu cụ thể.
- Đọc được chuỗi nhiều lựa chọn và điều kiện nằm trong điều kiện khác.
- Phát hiện ngoặc hoặc dấu chấm phẩy làm chương trình đi nhầm đường.
:::

:::recall Dùng lại kiến thức
Các câu hỏi đúng/sai như money>=20 đã có ở [[v1-4-1]]. Nếu chưa rõ, đọc lại trước khi ghép chúng vào if.
:::

:::intuition Bức tranh lớn
Hãy tưởng tượng người bán vé hỏi từng câu: “Dữ liệu có hợp lệ không?”, rồi “Đủ điều kiện hạngA chưa?”, rồi mới hỏi hạngB. Khi đã chọn được một hạng, họ không tiếp tục gán thêm các hạng khác. Chuỗi else-if hoạt động như vậy.
:::

:::figure v1-4-2-h1
Theo true tới nhánhA, theo false tới nhánhB; cả hai gặp lại ở lệnh sau if.
:::

## 1. if và if-else

:::definition if và if-else
Với `if(P){A;} else {B;}`, P là câu hỏi đúng/sai. Nếu P đúng, máy làm A; nếu P sai, máy làm B. Phần else có thể bỏ nếu bạn không cần hành động khi sai. Hãy đọc thành lời: “nếu... thì..., còn không thì...”. Điều kiện phải có kiểu Boolean; bài học dùng boolean để không gặp chuyện giá trịBoolean có thể null.
:::

:::figure v1-4-2-h2
Điểm cao được hỏi trước; nếu đạtA thì không tiếp tục gánB.
:::

## 2. Chuỗi else-if và phân hoạch

:::definition Chuỗi else-if và phân hoạch
Điểm 9 thỏa cả “từ 5 trở lên” và “từ 8 trở lên”. Nếu cần một hạng duy nhất, dùng else-if: máy chọn nhánh đúng đầu tiên rồi dừng xét các nhánh còn lại. Vì thế phải đặt mốc 8 trước mốc 5. Các if đứng riêng lại đều được xét, nên có thể cùng chạy nhiều nhánh. Bạn cũng cần kiểm điểm ngoài 0..10 trước khi xếp hạng.
:::

## 3. Lồng nhau và dangling else

:::definition Lồng nhau và dangling else
Bạn có thể hỏi “có giấy tờ không?” bên trong câu “đủ 18 tuổi không?”. Đó là if lồng nhau. else luôn ghép với if gần nhất còn chưa có else trong cấu trúc mã; thụt lề không thay quy tắc này. Viết ngoặc nhọn cho cả hai nhánh giúp người đọc và máy cùng hiểu đúng ý bạn.
:::

## 4. Khối, dấu chấm phẩy và gán chắc chắn

:::definition Khối, dấu chấm phẩy và gán chắc chắn
Dấu; ngay sau if làm thân if thành một câu lệnh rỗng. Khi đó khối nằm sau nó có thể chạy dù điều kiện sai. Nếu không có ngoặc nhọn, if chỉ giữ một câu lệnh kế tiếp. Ngoài ra, biến cục bộ phải nhận giá trị trên mọi đường có thể đi đến chỗ đọc nó; một if thiếu else có thể để biến chưa được gán.
:::

## Điều cần nhớ khi viết mã

:::theorem Một chuỗi if–else chọn một nhánh
**Cần thỏa những gì?** Các điều kiện đều được tính bình thường, không có ngoại lệ; chuỗi có else ở cuối.

**Khi đó điều gì xảy ra?** Máy chạy đúng một nhánh: nhánh đúng đầu tiên, hoặc else nếu các điều kiện trước đều sai.

**Nếu viết khác đi.** Nếu bạn tách thành các if riêng, nhiều nhánh có thể cùng chạy. Nếu bỏ else cuối, cũng có trường hợp không nhánh nào chạy.
:::

:::proof Giải thích quy tắc
Khi tìm thấy điều kiện đúng, Java chạy phần của nhánh đó rồi chuyển tới sau toàn bộ chuỗi. Nếu chưa gặp điều kiện đúng nào, nó mới đi tới else cuối. Vì vậy thứ tự câu hỏi quyết định kết quả.
:::

:::figure v1-4-2-h3
Câu hỏi về giấy tờ chỉ xuất hiện sau khi đã đi vào nhánh đủ tuổi.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Viết bảng đơn giản: điều kiện nào dẫn đến thông báo hay giá trị nào.
2. Chặn dữ liệu ngoài phạm vi trước, chẳng hạn điểm âm hoặc lớn hơn 10.
3. Sắp các câu hỏi để nhánh trước không “hứng hết” dữ liệu của nhánh sau.
4. Thêm ngoặc nhọn, rồi tự đi theo đường chạy với một dữ liệu mẫu.
5. Thử số nhỏ hơn mốc, bằng mốc và lớn hơn mốc.
:::

:::figure v1-4-2-h4
Khi output lạ, xem ngoặc và dấu chấm phẩy trước khi đổi công thức.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — if một nhánh {level=1 dang=D1}
x đang âm. Ta chỉ muốn đổi nó thành số dương khi cần.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

```java
int x = -4;

if (x < 0) {
    x = -x;
}

System.out.print(x);
```
:::solution
**Đọc từng bước.**

1. x=-4 làm x<0 đúng, nên máy chạy x=-x.
2. Dấu trừ của −4 cho 4; lệnh in sau if thấy x=4.

**Đáp số.** 4.
:::

:::

:::example Ví dụ 2 — Hai lựa chọn {level=1 dang=D2}
Với 9, bạn sẽ in chẵn hay lẻ?

```java
int n = 9;

if (n % 2 == 0) {
    System.out.print("even");
} else {
    System.out.print("odd");
}
```
:::solution
**Đọc từng bước.**

1. 9 chia 2 dư 1 nên n%2==0 sai.
2. Máy bỏ nhánh even và chạy else để in odd.

**Đáp số.** odd.
:::

:::

:::example Ví dụ 3 — Xếp loại có miền {level=2 dang=D3}
Điểm 8.0 nằm ở ngay mốc hạngA. Hãy xét lần lượt.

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
**Đọc từng bước.**

1. 8.0 không nhỏ hơn 0 và không lớn hơn 10, nên không phải dữ liệu lỗi.
2. 8.0>=8 đúng, máy inA và bỏ các nhánhB, C còn lại.

**Đáp số.** A.
:::

:::

:::example Ví dụ 4 — if độc lập khác else-if {level=2 dang=D4}
So hai đoạn: một đoạn có hai if riêng, một đoạn dùng else-if.

```java
int x = 9;

if (x >= 5) System.out.print("B");

if (x >= 8) System.out.print("A");

System.out.print("/");

if (x >= 8) System.out.print("A");
else if (x >= 5) System.out.print("B");
```
:::solution
**Đọc từng bước.**

1. x=9 làm cả x>=5 và x>=8 đều đúng. Hai if riêng lần lượt inB rồiA.
2. Ở chuỗi sau dấu/, câu x>=8 đúng đầu tiên nên chỉ inA.

**Đáp số.** BA/A.
:::

:::

:::example Ví dụ 5 — Lồng kiểm tra giấy tờ {level=2 dang=D5}
Một người 20 tuổi chưa có giấy tờ. Bạn cần thông báo đúng lý do.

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
**Đọc từng bước.**

1. 20>=18 đúng, nên máy đi vào khối if ngoài.
2. hasId=false nên máy đi vào else bên trong và in need-id. Nhánh too-young không chạy.

**Đáp số.** need-id.
:::

:::

:::example Ví dụ 6 — Dangling else {level=2 dang=D6}
Đoạn không có ngoặc nhọn. Hãy xác định else thuộc if nào.

```java
int x = 1,
    y = -2;

if (x > 0) if (y > 0) System.out.print("both");
else System.out.print("inner");
```
:::solution
**Đọc từng bước.**

1. x>0 đúng nên máy xét if(y>0).
2. y=-2 khiến câu hỏi bên trong sai. else gắn với if(y>0), nên in inner.

**Đáp số.** inner.
:::

:::

:::example Ví dụ 7 — Dấu chấm phẩy thừa {level=3 dang=D7}
Tại sao x âm mà vẫn in runs?

```java
int x = -1;

if (x > 0);

{
    System.out.print("runs");
}
```
:::solution
**Đọc từng bước.**

1. if(x>0); đã kết thúc bằng một thân rỗng. Điều kiện chỉ quyết định có làm “không việc gì” ấy hay không.
2. Khối sau đứng riêng, vì vậy vẫn in runs. Bỏ dấu chấm phẩy thừa mới gắn khối đó vào if.

**Đáp số.** runs, dù x âm.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Dùng nhiều if riêng dù chỉ muốn một hạng. **Nên viết:** Dùng else-if và thử một số đủ cao để xem có bị in nhiều hạng không.
- **Dễ viết nhầm:** Tin rằng thụt lề tự ghép else. **Nên viết:** Dùng ngoặc nhọn để nói rõ else thuộc câu hỏi nào.
- **Dễ viết nhầm:** Viết dấu chấm phẩy ngay sau if(P). **Nên viết:** Bỏ dấu chấm phẩy ấy nếu bạn muốn khối tiếp theo là thân if.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| if độc lập / else-if | Có thể nhiều nhánh chạy / tối đa một nhánh. |
| if đơn / if-else | Có thể bỏ qua hết / chọn một trong hai. |
| Thụt lề / ngoặc | Giúp người đọc / quyết định khối cú pháp. |

:::note Nhìn trước
Khi lựa chọn dựa vào một mã như 1,2,3 thay vì khoảng số, thử đọc cách viết switch ở [[v1-4-3]].
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Cấu trúc | Hành vi |
|---|---|
| if(P){A;} | ChạyA khi P đúng |
| if(P){A;}else{B;} | Chọn đúng 1 nhánh khi đánh giá bình thường |
| else-if | Nhánh đúng đầu tiên thắng |
| if(P); | Thân if là câu lệnh rỗng |
| Test ngưỡng t nguyên | t −1, t, t+1 |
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
Số 0 là chẵn hay lẻ nếu kiểm n%2==0?
:::answer Có
0 chia 2 dư 0 nên được xếp chẵn. Đừng tự bỏ 0 chỉ vì nó không dương.
:::

:::

:::quiz Câu 2
Điểm 7: kiểm>=8 trước, rồi>=5. Nhánh nào được chọn?
:::answer B
Mốc 8 chưa đạt; mốc 5 đã đạt nên chọnB. Chỉ một nhánh của chuỗi được chạy.
:::

:::

:::quiz Câu 3
x=4: hai if riêng kiểm x>0 và x<10. Có mấy điều kiện đúng?
:::answer 2
Cả hai đều đúng, nên hai nhánh có thể chạy. Hai if riêng không tự trở thành một lựa chọn duy nhất.
:::

:::

:::quiz Câu 4
if(false); rồi một khối in 1 đứng sau: có in 1 không?
:::answer Có
Có. Dấu; là thân rỗng của if, còn khối in 1 đứng riêng và vẫn chạy.
:::

:::

:::quiz Câu 5
Nếu thụt else sang trái thì nó tự ghép với if ngoài được không?
:::answer Không
Không. Quy tắc cú pháp ghép else với if gần nhất chưa có else; muốn thay cách ghép phải dùng ngoặc.
:::

:::

:::quiz Câu 6
Điểm −1 nên bị từ chối trước hay để rơi vào hạng thấp nhất?
:::answer Kiểm miền trước
Kiểm phạm vi trước. Điểm âm là dữ liệu sai, khác với điểm thấp nhưng hợp lệ như 0.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.5](https://math.hws.edu/javanotes/c3/s5.html) — Đã mở: if, đa nhánh, dangling else và câu lệnh rỗng.
- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
