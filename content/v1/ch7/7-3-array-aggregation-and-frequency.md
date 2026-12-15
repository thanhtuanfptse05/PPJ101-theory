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

## Thử ngay · Cộng thời gian học ba ngày

Bạn học 15, 20 và 10 phút trong ba ngày. Hãy đoán tổng và trung bình trước khi chạy.

```java
public class Main {

    public static void main(String[] args) {
        int[] minutes = { 15, 20, 10 };
        int total = 0;
        for (int value : minutes) {
            total += value;
        }
        System.out.println("Tổng: " + total);
        System.out.println("Trung bình: " + (double) total / minutes.length);
    }
}
```

```text
Tổng: 45
Trung bình: 15.0
```

total đi từ 0 thành 15, 35, rồi 45. Mỗi lượt += cộng đúng số phút mới vào tổng cũ.

Mảng có ba ô nên lấy 45 chia 3. (double) khiến phép chia giữ phần lẻ khi cần, nên kết quả ở đây in là 15.0.

**Thử sửa.** Đổi `int[] minutes = { 15, 20, 10 };` thành `int[] minutes = { 15, 20, 25 };`. Ngày cuối tăng lên 25 phút thì hai dòng thay đổi thế nào?

```text
Tổng: 60
Trung bình: 20.0
```

Ngày cuối tăng 15 phút, tổng thành 60. Chia 60 cho ba ngày được 20.0. Nhưng nếu không có ngày nào, ta phải xử lý trước khi chia; phần dưới sẽ làm rõ.

:::summary Bài này giúp bạn làm gì?
Một vòng lặp có thể đếm, cộng, lấy trung bình và tìm min/max. Chỗ dễ sai là giá trị khởi đầu và dữ liệu biên. Bạn sẽ hiểu lý do chọn từng cách, thay vì nhớ một mẫu cho mọi bài.
:::
:::goals Học xong, bạn tự làm được
- Viết đếm, tổng, trung bình và cực trị.
- Xử lý dữ liệu rỗng, âm và số lớn.
- Lập bảng tần suất khi miền giá trị đã biết.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-7-2]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Đọc thêm một ngày học thì bạn cộng số phút ấy vào tổng cũ. Nhưng chưa đọc ngày nào thì chưa có ngày dài nhất để chọn. Vì vậy tổng và max không nên được khởi tạo theo cùng một thói quen.
:::
:::figure v1-7-3-h1
Mỗi lượt chỉ bổ sung phần tử mới; không đặt sum=0 bên trong vòng.
:::

## 1. Bộ đếm và tổng

:::definition Bộ đếm và tổng
Đếm ngày có học thì tăng count thêm 1 khi số phút dương; cộng thời gian thì tăng sum thêm số phút. count là bộ đếm (counter), sum là biến tích lũy (accumulator). Đặt chúng trước vòng, không đặt lại 0 trong mỗi lượt. Tổng nhiều số int có thể cần long; vẫn phải bảo đảm tổng nằm trong giới hạn kiểu đã chọn.
:::
:::figure v1-7-3-h2
Khởi tạo bằng phần tử đầu bảo đảm ứng viên thuộc dữ liệu.
:::

## 2. Trung bình và mảng rỗng

:::definition Trung bình và mảng rỗng
Trung bình là sum / n khi n > 0. Viết (double) sum / n để giữ phần lẻ; ép kiểu sau phép chia nguyên không lấy lại được phần đã mất. Với mảng rỗng, chọn cách báo không có dữ liệu theo hợp đồng: in EMPTY, trả OptionalDouble hoặc ném ngoại lệ. Không tự gọi 0 là trung bình của dãy chưa có số nào.
:::

## 3. Cực trị và vị trí

:::definition Cực trị và vị trí
Nếu có dữ liệu, lấy a[0] làm min và max, rồi xét từ ô 1. Bạn bắt đầu bằng một phần tử thật. max = 0 có thể trả sai với [-7, -2], vì 0 không có trong dãy. Muốn giữ vị trí đầu của cực trị, chỉ cập nhật khi lớn hơn hoặc nhỏ hơn hẳn; dùng >= hoặc <= sẽ giữ lần cuối khi bằng nhau.
:::

## 4. Tần suất theo miền hữu hạn

:::definition Tần suất theo miền hữu hạn
Nếu giá trị chỉ nằm trong 0..m - 1, bạn tạo m ô freq và dùng freq[x]++ mỗi khi gặp x. Ô v đếm số lần xuất hiện v: đó là bảng tần suất (frequency table). Giá trị âm hoặc x >= m phải được xử lý trước, vì x đang được dùng làm chỉ số. Tổng tần suất phải bằng số phần tử hợp lệ đã xử lý.
:::

## 5. Kiểm đúng bằng bất biến và test

:::definition Kiểm đúng bằng bất biến và test
Sau k lượt, sum phải bằng tổng k ô đầu; count cũng chỉ đếm trong phần đó. Đó là điều tự kiểm được sau mỗi lượt, gọi là bất biến vòng lặp. Hãy thử rỗng, một ô, toàn âm, toàn bằng nhau, trùng cực trị và số lớn. Những test ấy phát hiện giả định sai, nhưng không tự chứng minh mọi input đều đúng.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Mỗi ô được xét một lần; khởi tạo đúng; phép tính không tràn; chỉ lấy min/max khi có phần tử.

**Điều bạn có thể tin vào.** Khi đi hết, biến tổng hợp mô tả toàn bộ dãy đã đọc.

**Nếu làm sai điều kiện.** max = 0 có thể sai với toàn âm; sum / n bằng int có thể mất phần lẻ.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Tổng của vùng chưa đọc gì là 0. Mỗi lượt cộng đúng phần tử mới nên giữ đúng tổng của phần đã đọc. Đi đến cuối là tổng toàn dãy. Min/max cũng giữ ý nghĩa tương tự nếu bắt đầu bằng phần tử thật.
:::
:::figure v1-7-3-h3
Giá trị x được dùng như chỉ số, nên miền dữ liệu là điều kiện thiết yếu.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chốt thống kê cần tính và cách báo khi rỗng.
2. Chọn kiểu đủ rộng, khởi tạo ngoài vòng.
3. Đọc từng ô và cập nhật đúng ý nghĩa của từng biến.
4. Chỉ chia khi có dữ liệu và ép kiểu trước chia nếu cần phần lẻ.
5. Tính tay một dãy nhỏ, rồi thử âm, rỗng, một ô và số lớn.
:::
:::figure v1-7-3-h4
Tách trường hợp không có dữ liệu trước phép chia.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đếm phần tử dương {level=1 dang=D1}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int c = 0;

for (int x : new int[] { -2, 4, 0, 7 }) if (x > 0) c++;

System.out.print(c);
```

:::solution
Chỉ 4 và 7 lớn hơn 0, mỗi số làm c tăng một lần. -2 và 0 không thỏa nên không tăng. Từ 0, c thành 2.

**Kết quả để đối chiếu.** Chương trình in: `2`.
:::

:::
:::example Ví dụ 2 — Tổng và trung bình {level=2 dang=D2}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 4, 7, 2 };

long sum = 0;

for (int x : a) sum += x;

System.out.println(sum);

System.out.printf(Locale.ROOT, "%.2f", (double) sum / a.length);
```

:::solution
Cộng 4 + 7 + 2 được 13. Chia cho ba ô sau khi ép sang double, rồi định dạng hai chữ số thập phân, được 4.33.

**Kết quả để đối chiếu.** Chương trình in: `13` rồi `4.33`.
:::

:::
:::example Ví dụ 3 — Không có trung bình {level=2 dang=D3}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = {};

long sum = 0;

for (int x : a) sum += x;

System.out.print(a.length == 0 ? "EMPTY" : Double.toString((double) sum / a.length));
```

:::solution
Vòng không chạy nên sum vẫn 0, nhưng không được lấy đó chia cho số ô 0. Điều kiện length == 0 chọn EMPTY trước phép chia.

**Kết quả để đối chiếu.** Chương trình in: `EMPTY`.
:::

:::
:::example Ví dụ 4 — Cực trị toàn âm {level=2 dang=D4}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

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
Bắt đầu min = max = -8. Gặp -3 thì max đổi; gặp -5 thì nó nằm giữa hai cực trị nên không đổi. Hai kết quả đều thuộc dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `-8` rồi `-3`.
:::

:::
:::example Ví dụ 5 — Vị trí cực đại đầu {level=2 dang=D5}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 9, 9, 1 };

int p = 0;

for (int i = 1; i < a.length; i++) if (a[i] > a[p]) p = i;

System.out.print(p);
```

:::solution
Ô 1 chứa 9 lớn hơn 2 nên p đổi thành 1. Ô 2 cũng là 9 nhưng điều kiện > không đúng khi bằng, nên p giữ 1: lần đầu có max.

**Kết quả để đối chiếu.** Chương trình in: `1`.
:::

:::
:::example Ví dụ 6 — Tần suất {level=2 dang=D6}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] f = new int[4];

for (int x : new int[] { 3, 1, 3, 0, 1 }) f[x]++;

System.out.print(Arrays.toString(f));
```

:::solution
Tăng ô 0 một lần, ô 1 hai lần, ô 3 hai lần; ô 2 không tăng. Tổng 1 + 2 + 0 + 2 là 5, khớp số dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `[1, 2, 0, 2]`.
:::

:::
:::example Ví dụ 7 — Tránh tràn tổng int {level=2 dang=D7}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2000000000, 2000000000 };

long sum = 0;

for (int x : a) sum += x;

System.out.print(sum);
```

:::solution
Hai số 2 tỉ cộng thành 4 tỉ, vượt giới hạn int dù mỗi số riêng vẫn hợp lệ. sum là long ngay từ đầu nên phép cộng trong ví dụ chứa được kết quả này.

**Kết quả để đối chiếu.** Chương trình in: `4000000000`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Đặt max = 0 cho mọi dãy. **Hãy sửa thế này:** Nếu không rỗng, bắt đầu từ a[0].
- **Dễ viết nhầm:** Ép kiểu sau sum / n. **Hãy sửa thế này:** Ép một toán hạng trước khi chia.
- **Dễ viết nhầm:** Dùng freq[x] mà chưa kiểm x. **Hãy sửa thế này:** Kiểm 0 <= x < số ô trước.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Đếm / tổng | Cộng 1 khi thỏa / cộng giá trị. |
| Tổng rỗng / min rỗng | Tổng bằng 0 / không có min theo quy ước này. |
| > / >= khi cực trị | Giữ lần đầu / đổi sang lần cuối khi bằng. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-7-4]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Cần gì? | Cập nhật thế nào? |
|---|---|
| Đếm theo điều kiện | Thỏa thì count++ |
| Tổng | sum += x; ban đầu sum = 0 |
| Trung bình | (double) sum / n, n > 0 |
| Min/max | Khởi tạo a[0], cần mảng không rỗng |
| Tần suất | freq[x]++, với 0 <= x < m |
| Chi phí | Một lượt O(n); bảng m ô dùng thêm O(m) |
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
Max của [-3, -1] là gì? Có được trả 0 không?

:::answer −1
Là -1; 0 không thuộc dãy nên không được tự đưa vào.
:::
:::
:::quiz Câu 2
Trung bình 2 và 5 cần giữ phần lẻ nào?

:::answer 3,5
Tổng 7 chia 2 bằng 3,5; chia nguyên sẽ mất 0,5.
:::
:::
:::quiz Câu 3
Tổng dãy rỗng theo phép cộng bằng gì?

:::answer 0
Bằng 0 vì chưa cộng thêm gì. Đừng suy ra trung bình dãy rỗng cũng bằng 0.
:::
:::
:::quiz Câu 4
Dữ liệu [1, 1, 0] có bảng tần suất cho 0 và 1 thế nào?

:::answer [1,2]
Ô 0 đếm một số 0; ô 1 đếm hai số 1, nên [1, 2].
:::
:::
:::quiz Câu 5
Vì sao tổng int có thể sai dù mọi phần tử vừa int?

:::answer Tràn kiểu
Nhiều phần tử cộng lại có thể vượt giới hạn kiểu. Chọn kiểu theo kết quả lớn nhất có thể có.
:::
:::
:::quiz Câu 6
Muốn lấy min bằng a[0] trong mảng rỗng thì thiếu bước gì?

:::answer Không
Bạn chưa kiểm có ô đầu hay không. Cần từ chối hoặc báo không có dữ liệu theo hợp đồng.
:::
:::

## Nguồn đối chiếu

- [Javanotes9 §7.2](https://math.hws.edu/javanotes/c7/s2.html) — Đã mở phần xử lý mảng và biên khi truy cập phần tử kề nhau.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
