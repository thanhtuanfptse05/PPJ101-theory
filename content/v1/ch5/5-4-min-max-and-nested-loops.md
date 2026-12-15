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

:::summary Tóm tắt 1 phút
Cực trị cần khởi tạo từ dữ liệu thật hoặc quy ước rỗng rõ ràng; không mặc định min/max là 0. Vòng lặp lồng diễn tả một công việc thực hiện nhiều lượt con, như bảng và mẫu ký tự. Bạn sẽ đếm tổng số lượt, đặt lại biến vòng trong và sửa lỗi không tiến triển bằng test nhỏ.
:::
:::goals Học xong làm được
- Tính min, max trên dãy có/không có phần tử.
- Đếm công việc của vòng lồng hình chữ nhật và tam giác.
- Sửa reset biến sai, vòng không dừng và định dạng theo hàng.
:::
:::recall Dùng lại kiến thức
Counter/accumulator [[v1-5-3]]; cận for [[v1-5-2]].
:::
:::intuition Bức tranh lớn
Để tìm người cao nhất, hãy so người đầu tiên với người thứ hai, không so với một người tưởng tượng cao 0. Với vòng lồng, mỗi hàng bắt đầu một hành trình cột mới; nếu không đặt lại cột thì những hàng sau có thể không làm gì.
:::
:::figure v1-5-4-h1
Khởi 0 sẽ tạo max giả không nằm trong dãy.
:::

## 1. Min/max và trường hợp rỗng

:::definition Min/max và trường hợp rỗng
Với dãy không rỗng, gán min=max=phần tử đầu, rồi so các phần tử còn lại. Nếu nhận luồng chưa biết có dữ liệu, dùng cờ seen hoặc đọc mục đầu có kiểm tra. Dãy rỗng không có min/max theo hợp đồng này: báo no-data hoặc ném ngoại lệ theo đặc tả, không tự trả 0.
:::
:::figure v1-5-4-h2
Mỗi hàng phải bắt đầu lại cột 1.
:::

## 2. Cập nhật độc lập và bất biến

:::definition Cập nhật độc lập và bất biến
Sau k mục, min≤mọi mục đã đọc≤max và mỗi min/max là một giá trị từng xuất hiện. Hai cập nhật `if(x<min)` và `if(x>max)` có thể độc lập. Khi cùng min/max cũ và dữ liệu thường, else-if có thể dùng nhưng hai if rõ hơn. Giá trị bằng nhau không cần thay extrema; vị trí cực trị đầu/cuối cần quy ước riêng.
:::

## 3. Vòng lồng và số lượt

:::definition Vòng lồng và số lượt
Với r hàng, c cột độc lập không âm, thân trong chạy r*c lần nếu không thoát sớm. Khi số cột phụ thuộc hàng i, tổng là tổng các lượt mỗi hàng; tam giác hàng 1..n có 1+...+n=n(n+1)/2. Công thức số học phải giả thiết không tràn khi cài đặt.
:::

## 4. Reset, thứ tự và lỗi vô hạn

:::definition Reset, thứ tự và lỗi vô hạn
Biến vòng trong khai báo ở đầu for mỗi hàng được khởi tạo lại. Nếu khai báo j ngoài nhưng không gán lại, hàng sau có thể bỏ qua toàn bộ cột. Đặt dòng mới sau vòng trong, không sau từng ô nếu muốn bảng. Debug bằng n=0,1,2; ghi hàng/cột, kiểm biến được cập nhật đúng vòng và đúng chiều.
:::

## Quy tắc và vì sao đúng

:::theorem Tính đúng của min/max duyệt một lượt
**Điều kiện.** Dữ liệu có ít nhất 1 phần tử; min/max lấy phần tử đầu; mỗi mục sau được so và cập nhật; phép so sánh có thứ tự phù hợp (bài dùng int).

**Kết luận.** Sau duyệt, min là giá trị nhỏ nhất và max là lớn nhất của toàn dãy.

**Nếu bỏ điều kiện.** Dữ liệu chỉ âm nhưng max khởi 0 sẽ trả một số không xuất hiện. Dữ liệu rỗng không cho phép đọc phần tử đầu.
:::
:::proof Giải thích quy tắc
Với 1 mục, min=max đúng. Thêm x: min mới là nhỏ hơn giữa min cũ và x, max mới là lớn hơn giữa max cũ và x; mệnh đề được duy trì đến hết.
:::
:::figure v1-5-4-h3
Không lấy 3×3 khi số cột thay đổi theo hàng.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Định nghĩa hành vi dãy rỗng trước tính cực trị.
2. Khởi min/max từ dữ liệu thật; cập nhật mỗi mục 1 lần.
3. Với lặp lồng, viết miền hàng và cột riêng.
4. Tính số lượt mỗi hàng rồi cộng, kiểm reset vòng trong.
5. Chạy số âm, một mục, bằng nhau; bảng 0×c,1×1 và tam giác nhỏ.
:::
:::figure v1-5-4-h4
Dữ liệu nhỏ phơi rõ biến nào bị giữ sai từ hàng trước.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Max của số âm {level=1 dang=D1}
Tìm max không khởi 0.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { -8, -3, -6 };

int max = a[0];

for (int i = 1; i < a.length; i++) if (a[i] > max) max = a[i];

System.out.print(max);
```

:::solution 
**Nhận dạng.** Cực trị dãy không rỗng.

**Giải.**

1. max−8→−3 sau mục−3.
2. −6 không lớn hơn−3 nên giữ.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: −3.

**Đáp số.** −3.
:::

:::
:::example Ví dụ 2 — Min vàmax cùng lượt {level=2 dang=D2}
Tìm biên dãy 7,2,9,2.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Duy trì hai bất biến độc lập.

**Giải.**

1. Gặp 2 làm min 2.
2. Gặp 9 làm max 9; số 2 cuối không đổi.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: min 2, max 9.

**Đáp số.** min 2, max 9.
:::

:::
:::example Ví dụ 3 — Dãy rỗng {level=2 dang=D3}
Dùng cờ thay đọc mục đầu không tồn tại.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Không có phần tử đầu để khởi.

**Giải.**

1. Vòng không chạy, seen false.
2. Giá trị min 0 chỉ là chỗ chứa, không được công bố là cực trị.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: no-data.

**Đáp số.** no-data.
:::

:::
:::example Ví dụ 4 — In hình chữ nhật {level=2 dang=D4}
In 2 hàng, mỗi hàng 3 dấu*.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int row = 0; row < 2; row++) {
    for (int col = 0; col < 3; col++) System.out.print("*");
    System.out.println();
}
```

:::solution 
**Nhận dạng.** Lặp lồng với cận độc lập.

**Giải.**

1. Mỗi row khởi col 0 và in 3 dấu.
2. Xuống dòng sau vòng cột.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: Hai dòng ***.

**Đáp số.** Hai dòng ***.
:::

:::
:::example Ví dụ 5 — Đếm tam giác {level=2 dang=D5}
Đếm lượt bên trong hàng 1..4, cột 1..row.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int count = 0;

for (int row = 1; row <= 4; row++) for (int col = 1; col <= row; col++) count++;

System.out.print(count);
```

:::solution 
**Nhận dạng.** Cận trong phụ thuộc hàng.

**Giải.**

1. Số lượt từng hàng 1,2,3,4.
2. Tổng 10, không phải 4×4.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 10 lượt.

**Đáp số.** 10 lượt.
:::

:::
:::example Ví dụ 6 — Reset vòng trong {level=3 dang=D6}
So bản quên reset với bảnfor đúng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** j cũ đã ở 3 khi sang hàng 2.

**Giải.**

1. Bản sai chỉ chạy hàng đầu 3 lần.
2. Bản đúng khởi col 0 mỗi hàng nên 6 lần.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: Bản sai 3; bản sửa 6.

**Đáp số.** Bản sai 3; bản sửa 6.
:::

:::
:::example Ví dụ 7 — Một phần tử và trùng cực trị {level=2 dang=D7}
Kiểm dãy chỉ có 5 hoặc nhiều 5.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Test mộtmục và bằn nhau.

**Giải.**

1. Khởi từ 5 đã là cảmin/max.
2. Các giá trị 5 không làm thay đổi bất biến.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: Cả hai dãy min 5, max 5.

**Đáp số.** Cả hai dãy min 5, max 5.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Khởi max 0 cho mọi dữ liệu. **Đúng:** Khởi từ mục đầu hoặc cờ seen.
- **Sai:** Bảngr×c luôn có r*c dù break. **Đúng:** Chỉ đúng không thoát sớm và cận độc lập.
- **Sai:** Giữ j ngoài mà quên reset. **Đúng:** Khởi j mỗi vòng ngoài.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Min/max rỗng / sum rỗng | Không có cực trị theo hợp đồng / sum có thể là 0. |
| Lồng chữ nhật / tam giác | r*c / tổng số cột theo hàng. |
| Biến hàng / biến cột | Cập nhật vòng ngoài / reset và cập nhật vòng trong. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-6-1]].
:::

## Bảng quy tắc và công thức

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
Max của−7, −2 là gì?

:::answer −2
0 không phải dữ liệu và không thể làm max thật.
:::

:::
:::quiz Câu 2
Bảng 3×2 không break chạy mấy lượt trong?

:::answer 6
Mỗi 3 hàng có 2 cột.
:::

:::
:::quiz Câu 3
Tam giác 1+2+3+4+5?

:::answer 15
Cận cột tăng theo hàng, không phải 25.
:::

:::
:::quiz Câu 4
Dãy chỉ có 9: min, max?

:::answer 9,9
Một phần tử là cả hai cực trị.
:::

:::
:::quiz Câu 5
0 hàng,5 cột: bao nhiêu lượt?

:::answer 0
Vòng ngoài không chạy nên vòng trong cũng không chạy.
:::

:::
:::quiz Câu 6
Min của 4,4,4?

:::answer 4
Cực trị không nhất thiết chỉ xuất hiện một lần.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.4](https://math.hws.edu/javanotes/c3/s4.html) — Đã mở: for, đếm ước và nested loops.
- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
