---
id: v1-5-2
section: "5.2"
vol: 1
chapter: 5
title: For Loops and Counters
titleVi: For, bộ đếm và chuyển điều khiển
sessions: [23]
clo: [CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-5-1]
next: [v1-5-3]
---

# 5.2 For, bộ đếm và chuyển điều khiển (For Loops and Counters)

## Thử ngay · Mỗi ngày bỏ ống 10 nghìn

Bạn tiết kiệm 10 nghìn mỗi ngày trong 3 ngày. Chương trình sẽ in số tiền sau từng ngày như thế nào?

```java
public class Main {

    public static void main(String[] args) {
        int days = 3;
        int saved = 0;
        for (int day = 1; day <= days; day++) {
            saved += 10;
            System.out.println("Ngay " + day + ": " + saved);
        }
    }
}
```

```text
Ngay 1: 10
Ngay 2: 20
Ngay 3: 30
```

1. `saved=0` là chưa có tiền trong ống. `day=1` là ngày đầu.
2. 1<=3 đúng nên máy cộng 10 và in Ngay 1: 10.
3. `day++` chuyển sang ngày 2; vòng tiếp cộng thêm 10 thành 20.
4. Ngày 3 làm tổng thành 30. Khi day tăng 4,4<=3 sai nên dừng.

**Thử sửa.** Đổi `int days = 3;` thành `int days = 1;`. Nếu chỉ tiết kiệm một ngày, chương trình còn in ngày 2 không?

```text
Ngay 1: 10
```

days=1 chỉ cho phép lượt day=1. Sau lượt đó, day=2 không còn thỏa 2<=1 nên máy dừng. Việc chọn< hay<= quyết định có tính cả ngày ở mốc cuối không.

:::summary Tóm tắt 1 phút
for rất tiện khi bạn biết phải đi qua những số nào: ngày 1 đến ngày 3, hoặc ô 0 đến ô cuối của chuỗi. Bạn sẽ nhìn ba phần khởi đầu, điều kiện và cập nhật để biết chính xác số lượt. break dừng cả vòng gần nhất; continue chỉ bỏ phần còn lại của một lượt.
:::

:::goals Học xong làm được
- Viết được for có cận đầu và cận cuối rõ ràng.
- Dự đoán giá trị biến đếm và số lượt.
- Dùng break/continue đúng chỗ và phân biệt hai lệnh.
:::

:::recall Dùng lại kiến thức
Cách máy kiểm điều kiện và lặp lại thân đã có ở [[v1-5-1]].
:::

:::intuition Bức tranh lớn
for giống một tờ lịch có ba thông tin trên đầu: bắt đầu ngày nào, còn trong lịch không và chuyển sang ngày tiếp ra sao. Bạn nhìn ba phần ấy trước khi đọc việc làm trong mỗi ngày.
:::

:::figure v1-5-2-h1
Đọc theo thứ tự khởi tạo, kiểm, thân rồi cập nhật; sau đó quay lại kiểm.
:::

## 1. For cơ bản

:::definition For cơ bản
Đọc `for(init;P;update){body;}` theo thứ tự: khởi tạo một lần, kiểm P, làm thân nếu đúng, cập nhật, rồi quay lại kiểm. Thân có thể không chạy nếu P sai đầu tiên. Nếu bỏ trống P, Java coi như true. Hai dấu chấm phẩy ở đầu for vẫn phải có. Dấu; thừa ngay sau đầu for lại tạo thân rỗng và thường làm bạn hiểu nhầm.
:::

:::figure v1-5-2-h2
Trong[0,4), các số được dùng là 0..3; 4 chỉ để nhận biết đã đi hết.
:::

## 2. Bộ đếm và miền

:::definition Bộ đếm và miền
Muốn các số 0,1,2,3 thì viết i=0; i<4; i++. Muốn các ngày 1 đến 4 gồm ngày 4 thì viết i=1; i<=4; i++. Bạn cũng có thể giảm hoặc tăng 2, nhưng cận phải đi cùng chiều cập nhật. Khi duyệt chỉ số, dùng [0, n), nghĩa là có 0 và không có n. Giá trị dùng để dừng không phải lúc nào cũng là giá trị được xử lý cuối.
:::

## 3. break và continue

:::definition break và continue
break rời vòng lặp hoặc switch gần nhất nhận nó. continue chỉ bỏ các dòng thân còn lại của lượt hiện tại. Trong for, continue vẫn đi tới phần cập nhật rồi kiểm điều kiện; trong while, nó quay ngay tới điều kiện nên có thể bỏ dòng tăng biến đặt ở cuối thân. Đó là chỗ dễ làm while chạy mãi.
:::

## 4. Phạm vi và lặp duyệt

:::definition Phạm vi và lặp duyệt
Nếu khai báo i ngay trong đầu for, i chỉ dùng trong vòng đó. Cần đọc i sau vòng thì khai báo trước. Sau này với mảng, `for(int value:array)` đọc lần lượt giá trị và không cung cấp chỉ số. Gán lại value không tự sửa ô trong mảng; cách dùng mảng sẽ được học ở [[v1-7-1]].
:::

## Điều cần nhớ khi viết mã

:::theorem Đếm số lượt bằng khoảng cần đi qua
**Cần thỏa những gì?** a, b nguyên với a<=b; bắt đầu i=a, giữ i<b, mỗi lượt tăng 1; không có break/ngoại lệ và không tràn số.

**Khi đó điều gì xảy ra?** Máy xử lý a, a+1,..., b −1, tổng cộng b−a lượt. Sau đó còn một lần kiểm ở i=b để dừng.

**Nếu viết khác đi.** Đổi< thành<= sẽ thêm giá trị b. Khi a=b, bản< có 0 lượt còn bản<= có 1 lượt. Nếu có break, vòng có thể dừng trước cận.
:::

:::proof Giải thích quy tắc
Mỗi lần tăng 1 đi sang đúng số nguyên kế tiếp. Từ a đến trước b có b−a số. Sau khi xử lý b −1 và tăng lên b, câu i<b không còn đúng.
:::

:::figure v1-5-2-h3
continue vẫn chạy update của for; break đi ra sau vòng.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Viết ra vài giá trị thật mà bạn muốn vòng xử lý.
2. Chọn giá trị đầu, dấu< hay<= và bước tăng/giảm.
3. Tự đếm số lượt trên ví dụ nhỏ.
4. Dùng continue nếu chỉ muốn bỏ một mục; dùng break nếu đã xong cả việc.
5. Thử 0 mục,1 mục và mục cuối để tìm lỗi thừa/thiếu một lượt.
:::

:::figure v1-5-2-h4
Cần vị trí thì dùng biến chỉ số; chỉ cần từng giá trị thì có thể dùng kiểu duyệt giá trị.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — For nửa kín {level=1 dang=D1}
In từ 0 và dừng trước 4.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

```java
for (int i = 0; i < 4; i++) System.out.print(i + " ");
```
:::solution
**Đọc từng bước.**

1. for khởi i=0. Mỗi lần i<4 đúng, máy in rồi tăng i.
2. Các số in là 0,1,2,3. Khi i=4, máy dừng mà không in 4.

**Đáp số.** 0 1 2 3.
:::

:::

:::example Ví dụ 2 — Đếm lùi {level=1 dang=D2}
Bắt đầu 5, mỗi lần lùi 2, chỉ in khi còn dương.

```java
for (int i = 5; i > 0; i -= 2) System.out.print(i + " ");
```
:::solution
**Đọc từng bước.**

1. Các giá trị đầu lượt là 5,3,1 và đều thỏa i>0.
2. Cập nhật tiếp thành −1 làm điều kiện sai; vì vậy chỉ có ba số.

**Đáp số.** 5 3 1.
:::

:::

:::example Ví dụ 3 — Đếm điều kiện {level=2 dang=D3}
Đếm có bao nhiêu số chia hết 3 từ 1 đến 10.

```java
int count = 0;

for (int i = 1; i <= 10; i++) if (i % 3 == 0) count++;

System.out.print(count);
```
:::solution
**Đọc từng bước.**

1. Mỗi i được thử bằng i%3==0. Chỉ 3,6,9 thỏa.
2. Mỗi lần thỏa tăng count 1 nên kết quả là 3.

**Đáp số.** 3.
:::

:::

:::example Ví dụ 4 — Continue bỏ số chẵn {level=2 dang=D4}
Bỏ các số chẵn dưới 6 nhưng vẫn đi tiếp để tìm số lẻ.

```java
for (int i = 0; i < 6; i++) {
    if (i % 2 == 0) continue;
    System.out.print(i + " ");
}
```
:::solution
**Đọc từng bước.**

1. 0,2,4 làm điều kiện chẵn đúng nên continue bỏ lệnh in.
2. Ở 1,3,5 máy đi tới lệnh in. Sau mọi lượt, kể cả continue, i++ vẫn chạy.

**Đáp số.** 1 3 5.
:::

:::

:::example Ví dụ 5 — Break khi tìm thấy {level=2 dang=D5}
Tìm bội 7 đầu tiên sau 10. Khi đã tìm thấy thì không cần tìm nữa.

```java
for (int i = 11; i <= 30; i++) {
    if (i % 7 == 0) {
        System.out.print(i);
        break;
    }
}
```
:::solution
**Đọc từng bước.**

1. 11,12,13 chưa chia hết 7 nên chưa in.
2. 14 thỏa; máy in 14 rồi break rời vòng. Các số 21,28 không được xét tiếp.

**Đáp số.** 14.
:::

:::

:::example Ví dụ 6 — Phân biệt < và <= {level=2 dang=D6}
Dùng n=0 để nhìn rõ khác biệt giữa< và<=.

```java
int a = 0,
    b = 0;

for (int i = 0; i < 0; i++) a++;

for (int i = 0; i <= 0; i++) b++;

System.out.print(a + "," + b);
```
:::solution
**Đọc từng bước.**

1. Điều kiện i<0 sai từ i=0 nên a không tăng.
2. Điều kiện i<=0 đúng một lần ở 0 nên b tăng 1 rồi dừng.

**Đáp số.** 0,1.
:::

:::

:::example Ví dụ 7 — Vết kiểm và cập nhật {level=3 dang=D7}
Ta tự đếm lần kiểm và lần cập nhật trong một for có thân rỗng.

```java
int i = 0,
    tests = 0,
    updates = 0;

for (; ++tests > 0 && i < 3; i++, updates++) {}

System.out.print(tests + "," + updates + "," + i);
```
:::solution
**Đọc từng bước.**

1. i=0,1,2 cho ba lượt; phần update chạy ba lần.
2. Máy còn kiểm ở i=3 để biết cần dừng. Vì ++tests nằm trong điều kiện nên tests là 4.
3. Kết quả cuối là tests 4, updates 3, i3; không phải cả ba con số đều bằng số lượt.

**Đáp số.** tests 4, updates 3, i 3.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Duyệt chỉ số bằng i<=length. **Nên viết:** Dùng i<length vì ô cuối là length −1.
- **Dễ viết nhầm:** Nghĩ continue bỏ phần cập nhật của for. **Nên viết:** Vẫn theo update rồi kiểm; chỉ các dòng thân còn lại bị bỏ.
- **Dễ viết nhầm:** Khai báo for(int i=...) rồi đọc i sau vòng. **Nên viết:** Nếu thực sự cần i sau vòng, khai báo nó trước for.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| break / continue | Rời cấu trúc gần nhất / sang lượt tiếp. |
| for / enhanced for | Duyệt chỉ số/cập nhật tùy ý / duyệt giá trị. |
| <n / <=n | Loại n / gồm n. |

:::note Nhìn trước
Bộ đếm ở đây sẽ được ghép với biến tổng trong [[v1-5-3]] để tính số lượng, tổng tiền và trung bình.
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Cấu trúc | Thứ tự |
|---|---|
| for(init; P; U) | init→P→body→U→P |
| continue trong for | U rồi P |
| break | Ra sau vòng/switch gần nhất |
| [a, b), bước 1 | b−a lần, nếu a≤b, không tràn/thoát sớm |
:::


## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| counter | bộ đếm |
| initialization | khởi tạo |
| update | cập nhật |
| off-by-one error | lỗi lệch một đơn vị |
| break | thoát cấu trúc |
| continue | sang lượt tiếp |

## Tự kiểm tra

:::quiz Câu 1
i bắt đầu2, tăng1 trong khi i<5. Những số nào được in?
:::answer 2 3 4
2,3,4. Số5 không thỏa< nên không đi vào thân.
:::

:::

:::quiz Câu 2
Đếm lùi từ3 trong khi i>=1 có mấy lượt?
:::answer 3
Ba lượt:3,2,1. Dấu bằng cho phép xử lý luôn1.
:::

:::

:::quiz Câu 3
For in0..2 nhưng gặp1 thì continue. Còn in gì?
:::answer 0 2
0 và2. continue bỏ phần in của lượt1, nhưng i vẫn tăng sang2.
:::

:::

:::quiz Câu 4
For0..4, gặp2 thì break trước lệnh in. Còn in gì?
:::answer 0 1
0 và1. Ở2, máy đã thoát trước khi in;3,4 không còn được xét.
:::

:::

:::quiz Câu 5
Có bao nhiêu số chẵn từ1 đến7?
:::answer 3
Ba số2,4,6. Mỗi số đạt điều kiện tăng bộ đếm một lần.
:::

:::

:::quiz Câu 6
Bắt đầu0, điều kiện i<0: thân chạy0 hay1 lượt?
:::answer 0
0 lượt vì for kiểm điều kiện trước khi làm thân đầu tiên.
:::

:::


## Nguồn đối chiếu

- [Javanotes 9 §3.4](https://math.hws.edu/javanotes/c3/s4.html) — Đã mở: for, đếm ước và nested loops.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
