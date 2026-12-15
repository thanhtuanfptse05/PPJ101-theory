---
id: v1-5-4
section: "5.4"
vol: 1
chapter: 5
title: Min Max and Nested Loops
titleVi: Min, max và vòng lặp lồng
sessions: [25]
clo: [CLO6, CLO10]
exams: [PT2, PE]
tag: core
prereq: [v1-5-3]
next: [v1-6-1]
---

# 5.4 Min, max và vòng lặp lồng (Min Max and Nested Loops)

## Thử ngay · So hai điểm khi cả hai đều âm

Một trò chơi cho hai lượt điểm −8 và −3. Điểm cao nhất có thể là 0 không nếu bạn chưa lần nào được 0?

```java
public class Main {

    public static void main(String[] args) {
        int first = -8;
        int second = -3;
        int min = first;
        int max = first;
        if (second < min) min = second;
        if (second > max) max = second;
        System.out.println("Thap nhat: " + min);
        System.out.println("Cao nhat: " + max);
    }
}
```

```text
Thap nhat: -8
Cao nhat: -3
```

1. `min` và `max` bắt đầu bằng điểm thật của lượt đầu là −8.
2. second=−3 không nhỏ hơn −8 nên min giữ −8.
3. −3 lớn hơn −8 nên max đổi thành −3.
4. Cả hai kết quả đều là điểm từng xuất hiện. Nếu tự cho max=0, bạn sẽ tạo ra điểm cao nhất không hề có trong dữ liệu.

**Thử sửa.** Đổi `int first = -8;` thành `int first = -2;`. Khi lượt đầu là −2, hai giá trị nhỏ nhất/lớn nhất đổi ra sao?

```text
Thap nhat: -3
Cao nhat: -2
```

Bây giờ min và max khởi đầu −2. Điểm −3 làm min giảm xuống −3 nhưng không làm max tăng. Quy tắc vẫn giống hệt; chỉ dữ liệu thay đổi.

:::summary Tóm tắt 1 phút
Muốn tìm số lớn nhất/nhỏ nhất, hãy bắt đầu bằng dữ liệu thật rồi so từng số tiếp theo. Muốn làm một việc theo từng hàng và từng cột, hãy dùng vòng lặp nằm trong vòng lặp. Bài này tập trung vào cách bắt đầu, đặt lại biến đúng lúc và tự đếm số lần chạy bằng ví dụ nhỏ.
:::

:::goals Học xong làm được
- Tìm được min/max mà không bị sai khi toàn số âm.
- Nói rõ phải làm gì nếu không có dữ liệu.
- Đọc được vòng lặp theo hàng/cột và bắt lỗi quên đặt lại biến.
:::

:::recall Dùng lại kiến thức
Cách đếm và cộng dồn có ở [[v1-5-3]], cách chọn cận for ở [[v1-5-2]]. Các ví dụ dùng mảng để viết gọn dữ liệu; bạn sẽ học kỹ cú pháp mảng ở [[v1-7-1]].
:::

:::intuition Bức tranh lớn
Chọn người cao nhất trong một nhóm thì bạn có thể tạm chọn người đầu, rồi so lần lượt người sau. Đừng chọn một người tưởng tượng cao 0. Với bảng hàng/cột, mỗi hàng mới cần bắt đầu lại từ cột đầu, giống đọc từng dòng trong vở.
:::

:::figure v1-5-4-h1
Max phải lấy từ −8,−3,−6; sau lượt thứ hai nó là −3 và giữ nguyên khi gặp −6.
:::

## 1. Min/max và trường hợp rỗng

:::definition Min/max và trường hợp rỗng
Dãy −8,−3,−6 có max=−3, không phải 0. Cách an toàn cho dãy không rỗng là cho min=max bằng phần tử đầu, rồi so các phần tử còn lại. Nếu chưa biết có dữ liệu không, dùng một cờ “đã có số đầu chưa?” hoặc kiểm trước khi đọc số đầu. Dãy rỗng không có min/max theo hợp đồng bài này; hãy báo no-data hoặc lỗi như đặc tả yêu cầu.
:::

:::figure v1-5-4-h2
Mỗi hàng đều đi lại qua cột 1,2,3; không giữ biến cột ở trạng thái đã hết từ hàng trước.
:::

## 2. Cập nhật độc lập và bất biến

:::definition Cập nhật độc lập và bất biến
Sau mỗi số đã đọc, min là số nhỏ nhất từng gặp và max là số lớn nhất từng gặp. Gặp x nhỏ hơn min thì thay min; gặp x lớn hơn max thì thay max. Các số bằng cực trị không buộc phải đổi giá trị. Nếu bạn còn cần vị trí xuất hiện đầu hay cuối của cực trị, phải quy định riêng cách xử lý trường hợp bằng nhau.
:::

## 3. Vòng lồng và số lượt

:::definition Vòng lồng và số lượt
Một bảng 2 hàng 3 cột cần làm việc ở 3 cột cho mỗi hàng, tổng 6 lượt. Đó là vòng lặp lồng (nested loop): vòng ngoài đổi hàng, vòng trong đi qua các cột. Nếu số cột thay đổi theo hàng, đừng lấy hai cận nhân nhau: hàng 1 làm 1 lượt, hàng 2 làm 2 lượt,... thì phải cộng các số lượt ấy. Tam giác n hàng có n(n+1)/2 lượt khi tính đúng và không tràn số.
:::

## 4. Reset, thứ tự và lỗi vô hạn

:::definition Reset, thứ tự và lỗi vô hạn
Nếu dùng j để đi qua cột, hãy cho j về cột đầu khi bắt đầu mỗi hàng mới. for khai báo j ngay trong vòng trong làm việc đó rõ ràng. Đặt lệnh xuống dòng sau vòng cột để các ô cùng hàng được in cạnh nhau. Khi lỗi, thử bảng 0,1,2 hàng và ghi (hàng, cột); cách này dễ thấy quên reset hoặc tăng nhầm biến hơn thử một bảng rất lớn.
:::

## Điều cần nhớ khi viết mã

:::theorem Giữ số nhỏ nhất và lớn nhất sau mỗi lần so
**Cần thỏa những gì?** Có ít nhất một số; min/max lấy số đầu; mỗi số sau được so và cập nhật; bài dùng số nguyên có thứ tự so sánh rõ ràng.

**Khi đó điều gì xảy ra?** Khi đọc hết, min là số nhỏ nhất và max là số lớn nhất trong dữ liệu, kể cả khi tất cả số đều âm hoặc bằng nhau.

**Nếu viết khác đi.** Cho max=0 với dãy toàn âm sẽ trả 0 dù 0 không xuất hiện. Còn lấy a[0] khi mảng rỗng sẽ lỗi vì không có ô đầu.
:::

:::proof Giải thích quy tắc
Với một số đầu, nó vừa nhỏ nhất vừa lớn nhất. Khi thêm x, chỉ có hai khả năng cho mỗi đầu: cực trị cũ vẫn tốt hơn, hoặc x thay nó. Làm vậy từng số giữ đúng kết quả cho phần đã đọc, cho đến khi hết.
:::

:::figure v1-5-4-h3
Số lượt hàng 1,2,3 là 1,2,3; cộng thành 6 chứ không phải bảng 3×3.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Chốt cách báo trường hợp không có số nào trước khi tìm cực trị.
2. Nếu có số đầu, lấy nó làm min và max.
3. Đọc mỗi số sau và so riêng với min/max.
4. Với bảng, viết riêng các hàng cần đi và các cột của mỗi hàng.
5. Thử toàn số âm, một số, nhiều số bằng nhau; với bảng thử 0,1,2 hàng để kiểm reset.
:::

:::figure v1-5-4-h4
Ghi (i, j) ở bảng nhỏ để nhìn ngay vòng nào quên cập nhật hoặc đặt lại.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Max của số âm {level=1 dang=D1}
Tìm số lớn nhất của ba số âm.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

```java
int[] a = { -8, -3, -6 };

int max = a[0];

for (int i = 1; i < a.length; i++) if (a[i] > max) max = a[i];

System.out.print(max);
```
:::solution
**Đọc từng bước.**

1. Lấy a[0]=−8 làm max ban đầu.
2. −3 lớn hơn −8 nên thay max. −6 không lớn hơn −3 nên giữ.
3. Kết quả −3 có thật trong dãy; không tự thêm 0 vào cuộc so sánh.

**Đáp số.** −3.
:::

:::

:::example Ví dụ 2 — Min vàmax cùng lượt {level=2 dang=D2}
Vừa tìm nhỏ nhất vừa tìm lớn nhất trong 7,2,9,2.

```java
int[] a = { 7, 2, 9, 2 };

int min = a[0],
    max = a[0];

for (int i = 1; i < a.length; i++) {
    if (a[i] < min) min = a[i];
    if (a[i] > max) max = a[i];
}

System.out.print(min + "," + max);
```
:::solution
**Đọc từng bước.**

1. Bắt đầu min=max=7. Gặp 2 thì min thành 2.
2. Gặp 9 thì max thành 9; gặp 2 cuối không thay giá trị nào.

**Đáp số.** min 2, max 9.
:::

:::

:::example Ví dụ 3 — Dãy rỗng {level=2 dang=D3}
Nguồn không có số nào. Biến min=0 ở đầu có được công bố là đáp án không?

```java
Scanner sc = new Scanner("");

boolean seen = false;

int min = 0;

while (sc.hasNextInt()) {
    int x = sc.nextInt();
    if (!seen || x < min) min = x;
    seen = true;
}

System.out.print(seen ? Integer.toString(min) : "no-data");
```
:::solution
**Đọc từng bước.**

1. seen=false và vòng đọc không chạy, nên chưa có một số thật nào để làm min.
2. Lệnh in nhìn seen và chọn no-data. Giá trị 0 chỉ là chỗ chứa ban đầu, không phải min của dữ liệu rỗng.

**Đáp số.** no-data.
:::

:::

:::example Ví dụ 4 — In hình chữ nhật {level=2 dang=D4}
In một bảng hai hàng, mỗi hàng ba dấu*.

```java
for (int row = 0; row < 2; row++) {
    for (int col = 0; col < 3; col++) System.out.print("*");
    System.out.println();
}
```
:::solution
**Đọc từng bước.**

1. Vòng ngoài có row 0 và 1. Mỗi lần vào một hàng, col bắt đầu lại 0.
2. Vòng trong in ba dấu* rồi kết thúc; lúc ấy mới in xuống dòng.
3. Lặp cho hàng tiếp theo tạo đúng hai dòng***.

**Đáp số.** Hai dòng ***.
:::

:::

:::example Ví dụ 5 — Đếm tam giác {level=2 dang=D5}
Mỗi hàng chỉ làm số cột bằng số thứ tự hàng. Tổng số lượt ở 4 hàng?

```java
int count = 0;

for (int row = 1; row <= 4; row++) for (int col = 1; col <= row; col++) count++;

System.out.print(count);
```
:::solution
**Đọc từng bước.**

1. Các hàng làm lần lượt 1,2,3,4 lượt.
2. count tăng mỗi lượt trong cùng, nên tổng 1+2+3+4=10; không phải 16.

**Đáp số.** 10 lượt.
:::

:::

:::example Ví dụ 6 — Reset vòng trong {level=3 dang=D6}
So đoạn giữ j ngoài vòng với đoạn for khởi col lại cho mỗi hàng.

```java
int count = 0,
    j = 0;

for (int i = 0; i < 2; i++) {
    while (j < 3) {
        count++;
        j++;
    }
}

System.out.println(count);

int fixed = 0;

for (int i = 0; i < 2; i++) for (int col = 0; col < 3; col++) fixed++;

System.out.print(fixed);
```
:::solution
**Đọc từng bước.**

1. Bản đầu dùng j tới 3 ngay hàng đầu. Sang hàng 2, j vẫn 3 nên while(j<3) không chạy. Tổng chỉ 3.
2. Bản sửa khai báo col=0 mỗi hàng; hai hàng có 3+3=6 lượt.

**Đáp số.** Bản sai 3; bản sửa 6.
:::

:::

:::example Ví dụ 7 — Một phần tử và trùng cực trị {level=2 dang=D7}
Dãy một số 5 và dãy ba số 5 có làm cực trị khác nhau không?

```java
for (int[] a : new int[][] { { 5 }, { 5, 5, 5 } }) {
    int min = a[0],
        max = a[0];
    for (int x : a) {
        if (x < min) min = x;
        if (x > max) max = x;
    }
    System.out.println(min + "," + max);
}
```
:::solution
**Đọc từng bước.**

1. Số đầu là 5 nên min=max=5.
2. Các số còn lại đều bằng 5, không nhỏ hơn min và không lớn hơn max. Cả hai dữ liệu đều cho 5,5.

**Đáp số.** Cả hai dãy min 5, max 5.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Cho max=0 với mọi dữ liệu. **Nên viết:** Lấy một số thật đầu tiên hoặc dùng cờ đã có dữ liệu.
- **Dễ viết nhầm:** Nhìn hai vòng rồi luôn nhân hai cận để đếm. **Nên viết:** Kiểm số lượt vòng trong có phụ thuộc hàng và có thoát sớm không.
- **Dễ viết nhầm:** Dùng lại j ở hàng sau mà không reset. **Nên viết:** Khởi j ở đầu vòng trong cho mỗi hàng mới.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Min/max rỗng / sum rỗng | Không có cực trị theo hợp đồng / sum có thể là 0. |
| Lồng chữ nhật / tam giác | r*c / tổng số cột theo hàng. |
| Biến hàng / biến cột | Cập nhật vòng ngoài / reset và cập nhật vòng trong. |

:::note Nhìn trước
Khi chương trình bắt đầu dài hơn, bạn có thể đặt tên riêng cho một phần việc bằng phương thức ở [[v1-6-1]].
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Bài toán | Quy tắc |
|---|---|
| Min/max không rỗng | Khởi từ phần tử đầu |
| Dãy rỗng | no-data hoặc lỗi theo hợp đồng |
| r×c, cận độc lập | r*c lượt |
| Tam giác 1..n | n(n+1)/2 lượt, tránh tràn |
| Bảng console | In ô trong vòng cột, xuống dòng sau vòng cột |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| minimum | giá trị nhỏ nhất |
| maximum | giá trị lớn nhất |
| nested loop | vòng lặp lồng |
| outer loop | vòng ngoài |
| inner loop | vòng trong |
| reset | đặt lại trạng thái |

## Tự kiểm tra

:::quiz Câu 1
Max của −7 và −2 là số nào?
:::answer −2
−2 lớn hơn −7. Số 0 không được thêm vào vì nó không nằm trong dữ liệu.
:::

:::

:::quiz Câu 2
Ba hàng, mỗi hàng hai cột, không dừng sớm: vòng trong chạy mấy lượt?
:::answer 6
6 lượt: 2 lượt cho mỗi một trong 3 hàng.
:::

:::

:::quiz Câu 3
Tam giác 5 hàng có số lượt 1+2+3+4+5 bằng mấy?
:::answer 15
15. Mỗi hàng dài khác nhau nên không phải 5×5.
:::

:::

:::quiz Câu 4
Dãy chỉ có 9 thì min và max là gì?
:::answer 9,9
Cả hai đều 9; một số duy nhất vừa nhỏ nhất vừa lớn nhất.
:::

:::

:::quiz Câu 5
Không có hàng nào nhưng dự định mỗi hàng 5 cột: làm mấy ô?
:::answer 0
0 ô. Vòng ngoài không bắt đầu thì vòng trong cũng không được chạy.
:::

:::

:::quiz Câu 6
Min của 4,4,4 là gì?
:::answer 4
4. Có nhiều số cùng đạt cực trị không làm giá trị cực trị thay đổi.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.4](https://math.hws.edu/javanotes/c3/s4.html) — Đã mở: for, đếm ước và nested loops.
- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
