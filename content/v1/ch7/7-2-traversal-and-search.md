---
id: v1-7-2
section: "7.2"
vol: 1
chapter: 7
title: Traversal and Search
titleVi: Duyệt và tìm kiếm tuần tự
sessions: [33]
clo: [CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-7-1]
next: [v1-7-3]
---

# 7.2 Duyệt và tìm kiếm tuần tự (Traversal and Search)

:::summary Tóm tắt 1 phút
Duyệt (traversal) thăm các ô mảng trong một thứ tự xác định. Tìm kiếm tuần tự (linear search) kiểm từng ô và dừng khi gặp khóa hoặc hết mảng. Bạn sẽ chọn kiểu vòng lặp, trả vị trí đầu hoặc -1 và chứng minh không bỏ sót phần tử.
:::
:::goals Học xong làm được
- Duyệt xuôi, ngược và theo giá trị.
- Viết tìm kiếm vị trí đầu, xử lý khóa trùng và không thấy.
- Giải thích giới hạn vòng lặp, số phép so sánh và dữ liệu rỗng.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-7-1]].
:::
:::intuition Bức tranh lớn
Tìm tên trong danh sách chưa sắp giống kiểm từng thẻ từ đầu. Trước khi đến thẻ i, ta đã loại các thẻ0..i−1. Không thể kết luận không có chỉ vì vài thẻ đầu không trùng.
:::
:::figure v1-7-2-h1
Dừng ở1 dù vẫn có khóa9 ở3 vì hợp đồng yêu cầu vị trí đầu.
:::

## 1. Duyệt theo chỉ số và theo giá trị

:::definition Duyệt theo chỉ số và theo giá trị
`for(int i=0;i<a.length;i++)` cho cả vị trí và giá trị a[i], phù hợp sửa ô hoặc trả chỉ số. `for(int x:a)` đưa lần lượt giá trị ô vào biến x; gán x không thay ô nguyên thủy. Duyệt ngược bắt đầu length−1, tiếp tục khi i≥0; mảng rỗng bắt đầu -1 nên không vào thân.
:::
:::figure v1-7-2-h2
Chỉ vùng bên trái đã bị loại; không suy luận về vùng chưa xét.
:::

## 2. Hợp đồng tìm kiếm tuần tự

:::definition Hợp đồng tìm kiếm tuần tự
Với mảng int a khác null và khóa key, phương thức firstIndex trả chỉ số nhỏ nhất i sao cho a[i]==key; nếu không tồn tại trả -1. Kết quả -1 là giá trị báo (sentinel), không là chỉ số để truy cập. Mảng không cần sắp xếp. Với String cần so nội dung bằng Objects.equals thay vì ==.
:::

## 3. Bất biến và dừng sớm

:::definition Bất biến và dừng sớm
Trước lượt i, mọi ô có chỉ số nhỏ hơn i đều không trùng khóa nếu thuật toán chưa trả về. Nếu a[i] trùng, i là vị trí đầu; nếu không, tăng i giữ đúng bất biến. Hết mảng mà không trả về nghĩa mọi ô đều không trùng. Đặt return -1 sau vòng, không đặt trong else ở lượt đầu.
:::

## 4. Chi phí và biên

:::definition Chi phí và biên
Tìm khóa ở đầu cần1 phép so sánh; không thấy trong n ô cầnn phép. Trường hợp xấu nhất tăng tuyến tính O(n), bộ nhớ phụ O(1). Đếm so sánh không đồng nghĩa đo thời gian thực. Với mảng rỗng dùng0 phép và trả -1; với dữ liệu trùng, hợp đồng vị trí đầu quyết định dừng tại lần đầu.
:::

## Quy tắc và vì sao đúng

:::theorem Bất biến của tìm kiếm vị trí đầu
**Điều kiện.** a khác null; duyệt i tăng từ0, mỗi lượt so a[i] với key; chỉ trả -1 sau khi duyệt hết.

**Kết luận.** Nếu tìm thấy trả chỉ số đầu tiên; nếu trả -1 thì không ô nào bằng key.

**Nếu bỏ điều kiện.** Trả -1 ngay khi a[0] không trùng làm bỏ sót khóa tại a[1]. Dùng i<=length sẽ truy cập vượt biên khi không thấy.
:::
:::proof Giải thích quy tắc
Khởi đầu vùng đã kiểm rỗng. Mỗi lượt thêm đúng một ô đã kiểm; không có bước nhảy. Khi gặp khóa, mọi chỉ số nhỏ hơn đã loại; khi i=n thì đã loại tất cả.
:::
:::figure v1-7-2-h3
Chú ý kết quả −1 nằm ngoài thân lặp.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định cần giá trị, chỉ số đầu, chỉ số cuối hay mọi vị trí.
2. Đặt hợp đồng không thấy trả -1 và null được xử lý thế nào.
3. Duyệt đúng miền, so khóa trước khi tiếp tục.
4. Đặt kết quả thất bại sau vòng; kiểm key đầu/cuối/trùng/không có.
5. Ghi số lần so để đối chiếu vết.
:::
:::figure v1-7-2-h4
Chọn vòng theo thông tin bài toán cần, không theo thói quen.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Duyệt xuôi {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống duyệt xuôi.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 7, 2, 5 };

for (int i = 0; i < a.length; i++) System.out.print(i + ":" + a[i] + " ");
```

:::solution 
**Nhận dạng.** Cần in cả vị trí và giá trị.

**Giải.**

1. Lượt0 in0:7, lượt1 in1:2.
2. Lượt2 in2:5; i=3 dừng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `0:7 1:2 2:5`.
:::

:::
:::example Ví dụ 2 — Duyệt ngược {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống duyệt ngược.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 7, 2, 5 };

for (int i = a.length - 1; i >= 0; i--) System.out.print(a[i] + " ");
```

:::solution 
**Nhận dạng.** Đi từ ô cuối về đầu.

**Giải.**

1. i=2,1,0 lần lượt lấy5,2,7.
2. Sau i-- từ0 thành-1, vòng dừng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `5 2 7`.
:::

:::
:::example Ví dụ 3 — Khóa ở đầu và trùng {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống khóa ở đầu và trùng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int first(int[] a, int k) {
    for (int i = 0; i < a.length; i++) if (a[i] == k) return i;
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(first(new int[] { 6, 3, 6 }, 6));
```

:::solution 
**Nhận dạng.** Hợp đồng trả vị trí nhỏ nhất.

**Giải.**

1. Ô0 đã bằng6 nên trả0.
2. Không cần xem ô2 dù cũng bằng6.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `0`.
:::

:::
:::example Ví dụ 4 — Không có và mảng rỗng {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống không có và mảng rỗng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int first(int[] a, int k) {
    for (int i = 0; i < a.length; i++) if (a[i] == k) return i;
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(first(new int[] { 2, 8, 4 }, 9));

System.out.print(first(new int[] {}, 9));
```

:::solution 
**Nhận dạng.** Chỉ kết luận thất bại sau mọi ô.

**Giải.**

1. Dãy đầu không ô nào bằng9, duyệt3 lượt.
2. Mảng rỗng không vào vòng; trả-1 ngay sau vòng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `-1` rồi `-1`.
:::

:::
:::example Ví dụ 5 — Đếm mọi lần trùng {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống đếm mọi lần trùng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 5, 2, 2 };

int c = 0;

for (int x : a) if (x == 2) c++;

System.out.print(c);
```

:::solution 
**Nhận dạng.** Đếm không được dừng ở lần trùng đầu.

**Giải.**

1. Các ô0,2,3 bằng2 nên tăng c ba lần.
2. Ô1 khác2 không làm đổi c.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `3`.
:::

:::
:::example Ví dụ 6 — Phát hiện lỗi return sớm {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống phát hiện lỗi return sớm.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 1, 7 };

int bad = -1;

for (int i = 0; i < a.length; i++) {
    if (a[i] == 7) bad = i;
    break;
}

System.out.print(bad);
```

:::solution 
**Nhận dạng.** break đặt ngoài if nên thoát dù chưa thấy.

**Giải.**

1. Lượt0:1 khác7 nên bad còn-1.
2. break luôn chạy, ô1 bị bỏ. Sửa bằng đặt break trong nhánh tìm thấy.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `-1`.
:::

:::
:::example Ví dụ 7 — Đếm phép so sánh {level=2 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống đếm phép so sánh.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 4, 1, 9, 2 };

int c = 0,
    p = -1;

for (int i = 0; i < a.length; i++) {
    c++;
    if (a[i] == 9) {
        p = i;
        break;
    }
}

System.out.println(p);

System.out.print(c);
```

:::solution 
**Nhận dạng.** Số phép kiểm bằng số ô đã thăm.

**Giải.**

1. Kiểm4,1,9 tổng3 lượt.
2. Gặp9 ở chỉ số2, không kiểm ô3.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `2` rồi `3`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Trả -1 trong else lượt đầu. **Đúng:** Đặt return -1 sau vòng.
- **Sai:** Dùng for-each rồi gán x=0 để sửa mảng int. **Đúng:** Gán a[i]=0 bằng chỉ số.
- **Sai:** Không kiểm p=-1 trước a[p]. **Đúng:** Chỉ truy cập khi p>=0.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Vị trí / số lần | firstIndex dừng sớm / đếm phải duyệt hết. |
| for / for-each | Có chỉ số để ghi ô / có bản sao giá trị để đọc. |
| Không thấy / ở đầu | -1 / 0 là hai kết quả khác nhau. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-7-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Yêu cầu | Mẫu |
|---|---|
| Duyệt xuôi | i=0; i<n; i++ |
| Duyệt ngược | i=n−1; i>=0; i-- |
| Không thấy | −1 sau vòng |
| Xấu nhất | n phép so khóa, O(n) |
| Vị trí đầu | return ngay khi trùng |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| traversal | duyệt |
| linear search | tìm kiếm tuần tự |
| key | khóa tìm |
| first occurrence | lần xuất hiện đầu |
| loop invariant | bất biến vòng lặp |
| worst case | trường hợp xấu nhất |

## Tự kiểm tra

:::quiz Câu 1
Tìm3 trong [8,3,3] trả vị trí đầu nào?

:::answer 1
Ô đầu mang nhãn0; hai số3 ở1 và2, vị trí nhỏ nhất1.
:::

:::
:::quiz Câu 2
Không thấy trong5 ô cần tối đa mấy phép so?

:::answer 5
Mỗi ô được kiểm một lần.
:::

:::
:::quiz Câu 3
Mảng rỗng tìm khóa trả gì?

:::answer −1 theo hợp đồng
Không có vị trí hợp lệ;0 không thể là vị trí tìm thấy.
:::

:::
:::quiz Câu 4
Gán x trong for(int x:a) có sửa ô int?

:::answer Không
x là biến cục bộ nhận bản sao giá trị.
:::

:::
:::quiz Câu 5
Duyệt ngược hai ô bắt đầu i bằng mấy?

:::answer 1
length−1=1.
:::

:::
:::quiz Câu 6
Có thể tìm tuần tự trên mảng chưa sắp?

:::answer Có
Thuật toán chỉ so lần lượt từng ô, không đòi thứ tự tăng.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §7.2](https://math.hws.edu/javanotes/c7/s2.html) — Đã mở phần xử lý mảng và biên khi truy cập phần tử kề nhau.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
