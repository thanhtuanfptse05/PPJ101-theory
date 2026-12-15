---
id: v1-5-1
section: "5.1"
vol: 1
chapter: 5
title: While and Do While
titleVi: While, do-while và tính dừng
sessions: [22]
clo: [CLO5, CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-4-4]
next: [v1-5-2]
---

# 5.1 While, do-while và tính dừng (While and Do While)

## Thử ngay · Pha đủ số cốc đã đặt

Khách đặt 3 cốc. Mỗi lượt bạn pha một cốc và báo số thứ tự. Máy có biết dừng sau cốc thứ 3 không?

```java
public class Main {

    public static void main(String[] args) {
        int cups = 3;
        int done = 0;
        while (done < cups) {
            done++;
            System.out.println("Pha coc " + done);
        }
        System.out.println("Da pha: " + done);
    }
}
```

```text
Pha coc 1
Pha coc 2
Pha coc 3
Da pha: 3
```

`cups` là số cốc khách đặt. `done` là số cốc đã pha. Đọc `while (done < cups)` thành “chừng nào số cốc đã pha còn ít hơn số cốc khách đặt thì pha tiếp”.

| Trước khi pha | Còn cần pha không? | Máy làm gì? |
|---|---|---|
| 0 cốc | `0 < 3` đúng | Tăng `done` lên 1, in cốc 1 |
| 1 cốc | `1 < 3` đúng | Tăng lên 2, in cốc 2 |
| 2 cốc | `2 < 3` đúng | Tăng lên 3, in cốc 3 |
| 3 cốc | `3 < 3` sai | Ra khỏi vòng và in tổng |

Máy hỏi **4 lần** nhưng chỉ pha **3 cốc**. Lần hỏi cuối giúp máy biết đã đủ. Dòng `done++` nằm trước lệnh in, vì thế cốc đầu tiên mang số 1.

**Thử sửa.** Đổi `int cups = 3;` thành `int cups = 0;`. Nếu không có cốc nào được đặt, thân while có chạy không?

```text
Da pha: 0
```

Ngay lần đầu, `0 < 0` đã sai. Máy bỏ qua cả hai dòng trong vòng lặp. Dòng in tổng nằm sau dấu `}` nên vẫn chạy. Đây là lý do một vòng `while` có thể chạy **0 lần**.

:::summary Tóm tắt 1 phút
while giúp bạn làm đi làm lại một việc cho tới khi không cần làm nữa. do-while cũng lặp, nhưng làm một lần rồi mới hỏi có tiếp tục không. Bài này dùng bảng theo dõi từng lượt để bạn nhìn được lúc bắt đầu, lúc cập nhật và lúc dừng.
:::

:::goals Học xong làm được
- Chọn được while hay do-while từ một tình huống.
- Theo dõi biến trước/sau mỗi lượt lặp.
- Giải thích vì sao vòng sẽ dừng hoặc đang có nguy cơ chạy mãi.
:::

:::recall Dùng lại kiến thức
Bạn cần đọc được câu hỏi đúng/sai ở [[v1-4-1]]. Cách ghi trạng thái từng bước nằm ở [[v1-2-4]].
:::

:::intuition Bức tranh lớn
while giống hỏi “còn cốc cần pha không?” trước khi làm. do-while giống thử nhập mật khẩu một lần rồi mới hỏi có phải nhập lại không. Không có nhu cầu ban đầu thì while có thể bỏ qua; còn do-while đã bước vào thì làm thân trước.
:::

:::figure v1-5-1-h1
Theo mũi tên true để vào thân; sau cập nhật quay lại kiểm. False đi ra sau vòng.
:::

## 1. while: kiểm trước

:::definition while: kiểm trước
Trong `while(P){...}`, P là câu hỏi có cần tiếp tục không. Máy kiểm P trước mỗi lượt; đúng thì chạy thân, sai thì đi ra sau vòng. Nếu P sai ngay lần đầu, thân không chạy. Khi biến đổi giữa thân khiến P trở thành sai, máy vẫn làm các dòng còn lại của lượt đó; nó chỉ kiểm P lại khi quay tới chỗ kiểm.
:::

:::figure v1-5-1-h2
do-while bắt đầu ở thân, vì thế không thể bỏ qua lượt đầu giống while.
:::

## 2. do-while: kiểm sau

:::definition do-while: kiểm sau
Cách viết `do{...}while(P);` làm thân trước, rồi mới kiểm P. Vì vậy khi đã đi vào cấu trúc này, thân bắt đầu ít nhất một lượt. Nếu thân gặp ngoại lệ hay lệnh thoát sớm, đường đi có thể kết thúc khác thường. Dùng nó cho việc cần thử trước, như đọc một lựa chọn rồi kiểm có cần hỏi lại. Đừng quên dấu chấm phẩy cuối do-while.
:::

## 3. Làm sao biết mình pha đúng và sẽ dừng?

:::definition Hai câu hỏi để tự kiểm tra
**Đã làm đúng đến đâu?** Mỗi khi quay về dòng `while`, số trong `done` bằng số cốc đã pha. Ban đầu cả hai bằng 0. Mỗi lượt pha một cốc và tăng biến đúng một lần, nên câu này vẫn đúng. Điều được giữ đúng như vậy gọi là **bất biến vòng lặp** (loop invariant).

**Còn bao nhiêu việc?** Lấy `cups - done`, bạn lần lượt được 3, 2, 1, 0. Mỗi lượt hoàn thành làm số nguyên không âm này nhỏ đi. Khi nó bằng 0 thì điều kiện sai. Số dùng để giải thích vì sao vòng lặp dừng gọi là **đại lượng giảm** (loop variant).

Hãy tưởng tượng quên dòng `done++`. Với đơn 3 cốc, máy sẽ hỏi đi hỏi lại `0 < 3` và in mãi cốc số 0. Bạn có thể nhận ra lỗi này trên giấy trước khi chạy.
:::

## 4. Lỗi lặp và điều kiện tiến triển

:::definition Lỗi lặp và điều kiện tiến triển
Quên tăng done thì máy sẽ luôn thấy còn thiếu cốc. Tăng sai chiều cũng có thể chạy mãi. Dùng i!=5 nhưng tăng i mỗi lần 2 có thể đi 0,2,4,6 mà không chạm 5. Cũng phải giới hạn số đủ nhỏ để không tràn int; một phép tăng vượt giới hạn có thể quay thành số âm, làm lý do “cứ tăng thì sẽ đến” không còn đúng.
:::

## Điều cần nhớ khi viết mã

:::theorem Đếm đủ n lượt bằng while
**Cần thỏa những gì?** n là số nguyên không âm; i bắt đầu 0, mỗi lượt khi i<n thì làm đúng một mục rồi tăng i lên 1; thân chạy xong và phép tăng không tràn.

**Khi đó điều gì xảy ra?** Máy làm thân n lần, rồi kết thúc với i=n. Câu hỏi i<n được kiểm thêm một lần cuối để biết đã xong, nên có n+1 lần kiểm.

**Nếu viết khác đi.** Nếu tăng theo 2 trong khi đợi i!=n về sai, máy có thể nhảy qua n. Nếu không tăng, điều kiện đúng có thể không bao giờ đổi.
:::

:::proof Giải thích quy tắc
Sau mỗi lượt, i chính là số mục đã làm. Chưa đủ n thì n−i còn dương. Mỗi lần tăng i lên 1 làm số việc còn lại giảm 1, cho tới 0. Khi đó i=n và i<n sai, nên máy dừng.
:::

:::figure v1-5-1-h3
Giữ câu “i là số mục đã xử lý” để hiểu kết quả; nhìn n−i giảm để hiểu vì sao dừng.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Hỏi xem nhiệm vụ có thể cần 0 lượt hay buộc phải thử ít nhất 1 lượt.
2. Ghi các biến ban đầu và câu hỏi tiếp tục.
3. Tìm dòng làm số việc còn lại giảm đi.
4. Viết thử bảng trước lượt, trong lượt, sau cập nhật và lần kiểm cuối.
5. Chạy với 0 lượt, 1 lượt và nhiều lượt; thử cả trường hợp dễ bỏ qua mốc.
:::

:::figure v1-5-1-h4
Với i<3, thân chạy ở i=0,1,2; còn lần kiểm i=3 chỉ dùng để dừng.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Đếm ba vòng {level=1 dang=D1}
Theo dõi i từ 0 trong lúc máy in các số dưới 3.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

```java
int i = 0;

while (i < 3) {
    System.out.print(i + " ");
    i++;
}

System.out.print("end=" + i);
```
:::solution
**Đọc từng bước.**

1. i=0,1,2 đều làm i<3 đúng, nên từng số được in.
2. Sau khi in 2, i++ thành 3. Lần kiểm 3<3 sai nên thoát.
3. Lệnh cuối nằm sau vòng và in end=3.

**Đáp số.** 0 1 2 end=3.
:::

:::

:::example Ví dụ 2 — Không chạy lần nào {level=1 dang=D2}
Nếu điều kiện sai từ đầu, biến count có tăng không?

```java
int i = 0,
    count = 0;

while (i < 0) {
    count++;
}

System.out.print(count);
```
:::solution
**Đọc từng bước.**

1. i=0 nhưng điều kiện là i<0, nên sai.
2. Máy bỏ qua toàn bộ thân; count vẫn 0 và được in.

**Đáp số.** 0 lần.
:::

:::

:::example Ví dụ 3 — Do chạy một lần {level=2 dang=D3}
So với while, do-while làm gì khi điều kiện cuối không đúng?

```java
int i = 5,
    count = 0;

do {
    count++;
    i++;
} while (i < 3);

System.out.print(count + "," + i);
```
:::solution
**Đọc từng bước.**

1. Thân chạy trước: count tăng từ 0 lên 1, i tăng từ 5 lên 6.
2. Sau đó mới kiểm 6<3 và nhận false, nên dừng.

**Đáp số.** count 1, i 6.
:::

:::

:::example Ví dụ 4 — Tổng bằng while {level=2 dang=D4}
Cộng các số 1,2,3,4 bằng một biến tổng.

```java
int i = 1,
    sum = 0;

while (i <= 4) {
    sum += i;
    i++;
}

System.out.print(sum + "," + i);
```
:::solution
**Đọc từng bước.**

1. sum bắt đầu 0; sau các lượt lần lượt thành 1,3,6,10.
2. i tăng sau mỗi lần cộng. Khi i=5, điều kiện i<=4 sai.
3. Vì vậy in tổng 10 cùng giá trị i=5.

**Đáp số.** sum 10, i 5.
:::

:::

:::example Ví dụ 5 — Kiểm ở đầu vòng {level=2 dang=D5}
x trở thành 2 giữa thân. Máy có bỏ lệnh inA không?

```java
int x = 1;

while (x < 2) {
    x = 2;
    System.out.print("A");
}

System.out.print("B");
```
:::solution
**Đọc từng bước.**

1. Máy chỉ kiểm x<2 ở đầu lượt, lúc x còn 1.
2. Gán x=2 không tự bỏ phần thân còn lại, nên vẫn inA.
3. Đến đầu lượt sau mới thoát và inB ở bên ngoài.

**Đáp số.** AB.
:::

:::

:::example Ví dụ 6 — Chia đôi đến 0 {level=2 dang=D6}
Bắt đầu 20, mỗi lượt chia nguyên cho 2 tới 0.

```java
int n = 20,
    count = 0;

while (n > 0) {
    n /= 2;
    count++;
}

System.out.print(count);
```
:::solution
**Đọc từng bước.**

1. Các giá trị sau chia là 10,5,2,1,0. Chia nguyên bỏ phần lẻ nên 5/2 thành 2.
2. Có 5 lần chia; count tăng 5 lần rồi vòng dừng khi n=0.

**Đáp số.** 5 vòng.
:::

:::

:::example Ví dụ 7 — Sửa bước nhảy bỏ đích {level=3 dang=D7}
Bước tăng 2 không đi qua 5. Ta chỉ muốn in các số nhỏ hơn 5.

```java
int i = 0;

while (i < 5) {
    System.out.print(i + " ");
    i += 2;
}

System.out.print("end=" + i);
```
:::solution
**Đọc từng bước.**

1. Các lượt in 0,2,4. Sau đó i tăng thành 6.
2. 6<5 sai nên dừng đúng ý. Nếu cứ đợi i==5, điều đó sẽ không xảy ra trong các bước này.

**Đáp số.** 0 2 4 end=6.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Cho rằng while phải làm ít nhất một lượt. **Nên viết:** Kiểm câu hỏi đầu tiên; sai thì có thể làm 0 lượt.
- **Dễ viết nhầm:** Biến làm điều kiện sai giữa thân thì các dòng sau bị bỏ. **Nên viết:** Theo hết lượt hiện tại, trừ khi có break, return hoặc ngoại lệ.
- **Dễ viết nhầm:** Chỉ nói “biến có thay đổi” là đủ chắc sẽ dừng. **Nên viết:** Nói rõ nó tiến tới mốc nào, có thể bỏ qua mốc không và có tràn số không.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| while / do-while | Kiểm trước, có thể 0 lần / kiểm sau, ít nhất 1 lần. |
| Invariant / variant | Điều luôn được giữ / đại lượng giảm bảo đảm tiến triển. |
| Điều kiện tiếp tục / điều kiện dừng | P / !P khi thoát bình thường. |

:::note Nhìn trước
Khi đã biết trước cách đếm lượt, for ở [[v1-5-2]] sẽ đặt khởi tạo, kiểm và cập nhật cạnh nhau cho dễ nhìn.
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Mẫu | Quy tắc |
|---|---|
| while(P){B;} | Kiểm P trước mỗi B |
| do{B;}while(P); | Thực hiện B trước kiểm đầu |
| i=0; i<n; i++ | n lần thân, n+1 lần kiểm nếu n≥0 và không thoát sớm |
| Tính dừng | Variant nguyên không âm giảm mỗi vòng, không tràn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| iteration | một lượt lặp |
| pre-test loop | lặp kiểm trước |
| post-test loop | lặp kiểm sau |
| loop invariant | bất biến vòng lặp |
| loop variant | đại lượng giảm |
| termination | tính dừng |

## Tự kiểm tra

:::quiz Câu 1
Nếu điều kiện while sai ngay lần đầu, thân chạy mấy lượt?
:::answer 0
0 lượt. Câu hỏi nằm trước thân nên máy có thể đi thẳng ra sau vòng.
:::

:::

:::quiz Câu 2
Bắt đầu c=0, do tăng c rồi kiểm false: c còn 0 hay thành 1?
:::answer 1
Thành 1. do làm trước rồi mới hỏi có cần lặp lại.
:::

:::

:::quiz Câu 3
i=0, mỗi lượt tăng 1 trong khi i<2. Khi dừng i bằng mấy?
:::answer 2
i=2. Hai lượt dùng i=0 và 1; lần kiểm với 2 là lần làm vòng dừng.
:::

:::

:::quiz Câu 4
8 chia nguyên cho 2 đến 0 có mấy lượt?
:::answer 4
Bốn lượt: 8→4→2→1→0. Đừng bỏ lượt từ 1 về 0.
:::

:::

:::quiz Câu 5
Cộng 1,2,3 bằng sum bắt đầu 0 thì được gì?
:::answer 6
6. Mỗi lượt cộng đúng số hiện tại rồi chuyển sang số tiếp theo.
:::

:::

:::quiz Câu 6
i từ 0 tăng 2 trong khi i<6 có mấy lượt?
:::answer 3
Ba lượt với 0,2,4. Giá trị 6 là mốc dừng, không được xử lý trong thân.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
