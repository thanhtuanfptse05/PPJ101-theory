---
id: v1-7-3
section: "7.3"
vol: 1
chapter: 7
title: Array Aggregation and Frequency
titleVi: Đếm, tổng hợp, cực trị, tần suất
sessions: [34]
clo: [CLO5, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-7-2]
next: [v1-7-4]
---

# 7.3 Đếm, tổng hợp, cực trị, tần suất (Array Aggregation and Frequency)

:::summary Tóm tắt 1 phút
Mẫu tổng hợp (aggregation) biến cả mảng thành một vài thống kê: đếm, tổng, trung bình và cực trị. Mỗi biến tích lũy có ý nghĩa sau phần đầu đã duyệt. Bài này xử lý rõ mảng rỗng, tràn số và miền giá trị khi lập bảng tần suất.
:::
:::goals Học xong làm được
- Viết đếm, tổng/trung bình và min/max bằng một lần duyệt.
- Chọn giá trị khởi tạo theo phép toán và miền dữ liệu.
- Lập tần suất với miền khóa hợp lệ và kiểm dữ liệu biên.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-7-2]].
:::
:::intuition Bức tranh lớn
Khi đọc điểm từng sinh viên, bạn không cần nhớ lại mọi bước để biết tổng hiện tại. Giữ sum và count rồi cập nhật mỗi điểm. Nhưng chưa đọc điểm nào thì chưa có giá trị nhỏ nhất thực tế: min không được tùy tiện bắt đầu bằng0.
:::
:::figure v1-7-3-h1
Mỗi lượt chỉ bổ sung phần tử mới; không đặt sum=0 bên trong vòng.
:::

## 1. Bộ đếm và tổng

:::definition Bộ đếm và tổng
Bộ đếm (counter) tăng1 khi phần tử thỏa điều kiện; tổng (accumulator) cộng giá trị. Khởi tạo count=0, sum=0 trước vòng. Duyệt x: nếu P(x) thì count++; sum+=x theo yêu cầu. Dùng long cho tổng int khi miền tổng có thể vượt int; vẫn phải xét giới hạn long khi đặc tả cho phép dữ liệu rất lớn.
:::
:::figure v1-7-3-h2
Khởi tạo bằng phần tử đầu bảo đảm ứng viên thuộc dữ liệu.
:::

## 2. Trung bình và mảng rỗng

:::definition Trung bình và mảng rỗng
Trung bình là sum/n chỉ khi n>0. Dùng `(double)sum/n` để không chia nguyên. Với mảng rỗng phải định nghĩa rõ: trả OptionalDouble, ném ngoại lệ hoặc thông báo không có dữ liệu; không tự báo0 như một trung bình thực. Trong bài này ví dụ console in EMPTY nếu chưa có phần tử.
:::

## 3. Cực trị và vị trí

:::definition Cực trị và vị trí
Nếu n>0, đặt min=max=a[0], rồi duyệt từ1. Với n=1, không cần lượt cập nhật nào. Nếu mọi giá trị âm mà max=0 thì0 có thể không thuộc dữ liệu và kết quả sai. Khi cần chỉ số đầu của cực trị, chỉ cập nhật khi nhỏ hơn/lớn hơn hẳn; dùng <= sẽ chọn lần cuối khi bằng nhau.
:::

## 4. Tần suất theo miền hữu hạn

:::definition Tần suất theo miền hữu hạn
Nếu mỗi x thuộc0..m−1, tạo `int[] freq=new int[m]`, với mỗi x tăng freq[x]. Invariant: freq[v] bằng số lần v xuất hiện trong phần đã duyệt. Giá trị âm hoặc x≥m phải bị từ chối hoặc xử lý theo hợp đồng trước truy cập. Tổng mọi freq bằng số phần tử hợp lệ đã xử lý.
:::

## 5. Kiểm đúng bằng bất biến và test

:::definition Kiểm đúng bằng bất biến và test
Sau k lượt, sum bằng tổng k phần tử đầu; count bằng số phần tử thỏa trong vùng đó; min/max là cực trị vùng đó nếu k>0. Kiểm mảng rỗng, một phần tử, toàn âm, toàn bằng nhau, trùng cực trị và giá trị lớn. Một test thường không chứng minh đúng toàn miền nhưng phát hiện nhiều giả định sai.
:::

## Quy tắc và vì sao đúng

:::theorem Tổng hợp qua phần đầu mảng
**Điều kiện.** Duyệt mỗi ô đúng một lần, khởi tạo đúng; phép cộng không tràn kiểu được chọn; min/max chỉ dùng khi có dữ liệu.

**Kết luận.** Khi hết vòng, bộ tích lũy bằng thống kê định nghĩa trên toàn mảng.

**Nếu bỏ điều kiện.** Khởi tạo max=0 cho [-7,-2] trả0 thay vì-2. Dùng sum/n với int làm mất phần lẻ.
:::
:::proof Giải thích quy tắc
Ban đầu tổng vùng rỗng bằng0. Bước cập nhật cộng đúng phần tử mới, giữ tổng vùng đã xét. Khi vùng đã xét là toàn bộ mảng, tổng và đếm có ý nghĩa mong muốn; cực trị lập luận tương tự từ phần tử đầu.
:::
:::figure v1-7-3-h3
Giá trị x được dùng như chỉ số, nên miền dữ liệu là điều kiện thiết yếu.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Nêu thống kê, miền dữ liệu và hành vi khi mảng rỗng.
2. Chọn kiểu đủ rộng; đặt biến theo ý nghĩa prefix.
3. Duyệt đúng miền; cập nhật mỗi thống kê với phần tử hiện tại.
4. Chỉ tính trung bình khi count>0, ép kiểu trước chia.
5. Đối chiếu tổng tần suất, vị trí cực trị và test âm/rỗng/lớn.
:::
:::figure v1-7-3-h4
Tách trường hợp không có dữ liệu trước phép chia.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đếm phần tử dương {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống đếm phần tử dương.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int c = 0;

for (int x : new int[] { -2, 4, 0, 7 }) if (x > 0) c++;

System.out.print(c);
```

:::solution 
**Nhận dạng.** Chỉ đếm dữ liệu thỏa x>0.

**Giải.**

1. −2 và0 không thỏa.
2. 4,7 làm c tăng từ0 lên2.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `2`.
:::

:::
:::example Ví dụ 2 — Tổng và trung bình {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống tổng và trung bình.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 4, 7, 2 };

long sum = 0;

for (int x : a) sum += x;

System.out.println(sum);

System.out.printf(Locale.ROOT, "%.2f", (double) sum / a.length);
```

:::solution 
**Nhận dạng.** Tổng nguyên nhưng trung bình có phần lẻ.

**Giải.**

1. Cộng4+7+2=13.
2. Ép sum sang double trước chia3, định dạng hai chữ số lẻ.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `13` rồi `4.33`.
:::

:::
:::example Ví dụ 3 — Không có trung bình {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống không có trung bình.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = {};

long sum = 0;

for (int x : a) sum += x;

System.out.print(a.length == 0 ? "EMPTY" : Double.toString((double) sum / a.length));
```

:::solution 
**Nhận dạng.** Mảng rỗng cần nhánh riêng.

**Giải.**

1. Không phần tử nên sum0.
2. length0 chọn thông báo, không thực hiện phép chia.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `EMPTY`.
:::

:::
:::example Ví dụ 4 — Cực trị toàn âm {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống cực trị toàn âm.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { -8, -3, -5 };

int min = a[0],
    max = a[0];

for (int i = 1; i < a.length; i++) {
    min = Math.min(min, a[i]);
    max = Math.max(max, a[i]);
}

System.out.println(min);

System.out.print(max);
```

:::solution 
**Nhận dạng.** Không dùng0 làm ứng viên ngoài dữ liệu.

**Giải.**

1. Bắt đầu cả hai bằng−8.
2. Đọc−3 cập nhật max;−5 không đổi hai cực trị.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `-8` rồi `-3`.
:::

:::
:::example Ví dụ 5 — Vị trí cực đại đầu {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống vị trí cực đại đầu.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 9, 9, 1 };

int p = 0;

for (int i = 1; i < a.length; i++) if (a[i] > a[p]) p = i;

System.out.print(p);
```

:::solution 
**Nhận dạng.** So > giữ lần đầu khi bằng.

**Giải.**

1. Ô1=9 lớn hơn ô0=2 nên p1.
2. Ô2=9 không lớn hơn9 nên p không đổi.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `1`.
:::

:::
:::example Ví dụ 6 — Tần suất {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống tần suất.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] f = new int[4];

for (int x : new int[] { 3, 1, 3, 0, 1 }) f[x]++;

System.out.print(Arrays.toString(f));
```

:::solution 
**Nhận dạng.** Miền khóa0..3 khớp4 ô tần suất.

**Giải.**

1. Giá trị0 xuất hiện1 lần,1 xuất hiện2.
2. 2 không có,3 xuất hiện2; tổng1+2+0+2=5.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[1, 2, 0, 2]`.
:::

:::
:::example Ví dụ 7 — Tránh tràn tổng int {level=2 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống tránh tràn tổng int.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2000000000, 2000000000 };

long sum = 0;

for (int x : a) sum += x;

System.out.print(sum);
```

:::solution 
**Nhận dạng.** Tổng vượt giới hạn int.

**Giải.**

1. sum là long nên cộng được4 tỉ.
2. Nếu dùng int tổng sẽ tràn, không biểu diễn đáp số toán học.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `4000000000`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** max=0 cho mọi dữ liệu. **Đúng:** Nếu không rỗng khởi tạo max=a[0].
- **Sai:** Ép double sau sum/n. **Đúng:** Ép một toán hạng trước phép chia.
- **Sai:** Tăng freq[x] mà không kiểm miền x. **Đúng:** Kiểm0≤x<m; báo dữ liệu sai nếu vi phạm.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Đếm / tổng | Cộng1 khi thỏa / cộng giá trị. |
| Tổng rỗng / min rỗng | Tổng bằng0 / không có min theo quy ước này. |
| > / >= khi cực trị | Giữ lần đầu / đổi sang lần cuối khi bằng. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-7-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thống kê | Công thức/quy tắc |
|---|---|
| Đếm P | count += P(x)?1:0 |
| Tổng | sum += x, bắt đầu0 |
| Trung bình | (double)sum/n, n>0 |
| Min/max | Khởi tạo a[0], n>0 |
| Tần suất | freq[x]++, 0≤x<m |
| Chi phí | Một lượt O(n); tần suất thêm O(m) ô |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| aggregation | tổng hợp |
| counter | bộ đếm |
| accumulator | biến tích lũy |
| frequency | tần suất |
| overflow | tràn số |
| mean | trung bình |

## Tự kiểm tra

:::quiz Câu 1
[-3,-1] có max mấy?

:::answer −1
0 không có trong mảng và không thể được chọn tùy tiện.
:::

:::
:::quiz Câu 2
Trung bình [2,5] bằng?

:::answer 3,5
7 chia2 theo double, không chia nguyên.
:::

:::
:::quiz Câu 3
Tổng mảng rỗng theo phép cộng?

:::answer 0
0 là phần tử trung hòa, nhưng không suy trung bình bằng0.
:::

:::
:::quiz Câu 4
freq của [1,1,0] trong miền0..1?

:::answer [1,2]
Ô0 đếm số0, ô1 đếm số1.
:::

:::
:::quiz Câu 5
Vì sao sum int có thể sai?

:::answer Tràn kiểu
Kết quả toán học có thể ngoài miền int dù từng phần tử vẫn hợp lệ.
:::

:::
:::quiz Câu 6
Tính min mảng rỗng bằng a[0] có được?

:::answer Không
Không có ô0; phải từ chối hoặc trả biểu diễn không có dữ liệu.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §7.2](https://math.hws.edu/javanotes/c7/s2.html) — Đã mở phần xử lý mảng và biên khi truy cập phần tử kề nhau.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
