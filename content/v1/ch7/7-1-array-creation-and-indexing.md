---
id: v1-7-1
section: "7.1"
vol: 1
chapter: 7
title: Array Creation and Indexing
titleVi: Tạo mảng và chỉ số
sessions: [32]
clo: [CLO1, CLO3, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-6-6]
next: [v1-7-2]
---

# 7.1 Tạo mảng và chỉ số (Array Creation and Indexing)

:::summary Tóm tắt 1 phút
Mảng (array) là đối tượng chứa một số ô cùng kiểu, có độ dài cố định từ lúc tạo. Chỉ số bắt đầu 0 nên độ dài không phải chỉ số cuối. Bạn sẽ tạo mảng, đọc giá trị mặc định và phân biệt mảng rỗng với null để tránh lỗi ngay ở bước lưu dữ liệu.
:::
:::goals Học xong làm được
- Tạo mảng bằng new hoặc danh sách khởi tạo.
- Nêu giá trị mặc định của phần tử nguyên thủy và tham chiếu.
- Kiểm miền chỉ số, độ dài âm, mảng rỗng và null.
:::
:::recall Dùng lại kiến thức
Ôn biến, kiểu và tham chiếu ở [[v1-3-1]], [[v1-3-5]]; vòng lặp for ở [[v1-5-2]].
:::
:::intuition Bức tranh lớn
Một mảng giống dãy ngăn kéo có nhãn0,1,2… Mua tủ ba ngăn không tạo thêm ngăn số3: chỉ có0,1,2. Biến mảng giữ tham chiếu tới tủ; null nghĩa chưa trỏ tới tủ nào.
:::
:::figure v1-7-1-h1
Nhìn ô1 đổi thành9; biến a vẫn chỉ cùng mảng A.
:::

## 1. Kiểu mảng, khai báo và cấp phát

:::definition Kiểu mảng, khai báo và cấp phát
`int[] a;` chỉ khai báo một biến tham chiếu; biến cục bộ này chưa dùng được trước khi gán. `a = new int[3];` tạo đối tượng mảng ba ô int và gán tham chiếu cho a. `int[] b={6,2,8};` đồng thời tạo và khởi tạo. Đọc thành lời: a là biến trỏ tới một mảng các số int; chính a không chứa trực tiếp cả dãy ô trong mô hình máy.
:::
:::figure v1-7-1-h2
Số ô bằng3 nhưng ô cuối mang nhãn2.
:::

## 2. Độ dài và truy cập

:::definition Độ dài và truy cập
`a.length` là trường đọc độ dài, không phải `length()`. Mảng đã tạo giữ nguyên độ dài; có thể sửa giá trị từng ô bằng `a[i]=value`. Điều kiện truy cập là a khác null và `0 <= i && i < a.length`. Kiểm tra biên diễn ra khi chạy: sai chỉ số ném ArrayIndexOutOfBoundsException.
:::

## 3. Giá trị khởi tạo mặc định

:::definition Giá trị khởi tạo mặc định
Mảng mới có ô số bằng0, boolean bằngfalse, char bằng đơn vị mã0, ô tham chiếu bằngnull. Điều này không có nghĩa biến cục bộ chưa gán tự nhận0. `new String[2]` tạo mảng hai tham chiếu null, không tạo hai String rỗng. Truy cập `names[0].length()` vì vậy có thể ném NullPointerException.
:::

## 4. Rỗng, null và độ dài không hợp lệ

:::definition Rỗng, null và độ dài không hợp lệ
`new int[0]` là đối tượng hợp lệ, length=0 và không có chỉ số truy cập hợp lệ. `int[] a=null` không có đối tượng; đọc length cũng lỗi. `new int[-1]` ném NegativeArraySizeException. Độ dài chỉ chọn khi tạo; muốn đổi độ dài cần tạo mảng khác và sao chép dữ liệu.
:::

## 5. Kiểm tra và in mảng

:::definition Kiểm tra và in mảng
`System.out.println(a)` với int[] không liệt kê các số theo ý nghĩa dữ liệu; dùng `Arrays.toString(a)` hoặc duyệt ô. Bảng vết nên ghi cả tham chiếu (a→A) và nội dung A để phân biệt đổi ô với gán biến. Tên biến có ý nghĩa như scores tốt hơn x khi lưu điểm.
:::

## Quy tắc và vì sao đúng

:::theorem Truy cập đúng miền mảng
**Điều kiện.** a khác null, i nguyên và 0≤i<a.length.

**Kết luận.** a[i] đọc hoặc ghi đúng một ô đã tồn tại; cập nhật a[i] không làm đổi độ dài.

**Nếu bỏ điều kiện.** a.length=2 mà dùng a[2] sẽ vượt biên. Mảng null không cho phép đọc length dù chưa dùng chỉ số.
:::
:::proof Giải thích quy tắc
Đối tượng mảng có n ô được đánh số0 đến n−1. Chỉ số phải chọn một ô trong tập này; phép gán phần tử chỉ thay giá trị tại ô, không thay cấu trúc mảng.
:::
:::figure v1-7-1-h3
Mảng rỗng cho phép đọc length; null không cho phép.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chọn kiểu phần tử theo miền dữ liệu, số ô n≥0.
2. Tạo đối tượng và ghi giá trị mặc định hoặc danh sách ban đầu.
3. Vẽ ô0..n−1, kiểm null và i trước khi truy cập.
4. Gán/đọc theo thứ tự, ghi trạng thái sau mỗi thay đổi.
5. Kiểm n=0,n=1 và i=-1,i=n để phát hiện lệch một đơn vị.
:::
:::figure v1-7-1-h4
Hai điều kiện phải cùng đúng; dùng && để không đọc length của null.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Mảng số mặc định {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống mảng số mặc định.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = new int[3];

System.out.println(Arrays.toString(a));

System.out.println(a.length);
```

:::solution 
**Nhận dạng.** Tạo ba ô int đều mặc định0.

**Giải.**

1. new tạo3 ô, đánh số0..2.
2. Arrays.toString duyệt và hiển thị3 số0; length là3.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[0, 0, 0]` rồi `3`.
:::

:::
:::example Ví dụ 2 — Danh sách và cập nhật {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống danh sách và cập nhật.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 8, 3, 6 };

a[1] = a[0] - 2;

System.out.print(Arrays.toString(a));
```

:::solution 
**Nhận dạng.** Phép gán chỉ thay ô được chọn.

**Giải.**

1. Đọc a[0]=8, tính8−2=6.
2. Gán ô1 từ3 thành6; ô0,2 giữ nguyên.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[8, 6, 6]`.
:::

:::
:::example Ví dụ 3 — Phần tử tham chiếu {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống phần tử tham chiếu.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String[] a = new String[2];

boolean[] b = new boolean[2];

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution 
**Nhận dạng.** Kiểu ô quyết định giá trị mặc định.

**Giải.**

1. Hai ô String chỉ giữ tham chiếu, mặc địnhnull.
2. Hai ô boolean mặc địnhfalse.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[null, null]` rồi `[false, false]`.
:::

:::
:::example Ví dụ 4 — Mảng rỗng {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống mảng rỗng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = {};

int count = 0;

for (int x : a) count++;

System.out.println(a.length);

System.out.print(count);
```

:::solution 
**Nhận dạng.** Vòng duyệt rỗng không thực hiện thân.

**Giải.**

1. length=0.
2. Không có phần tử, count vẫn0.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `0` rồi `0`.
:::

:::
:::example Ví dụ 5 — Lỗi biên phải {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống lỗi biên phải.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 4, 7 };

System.out.print(a[2]);
```

:::solution 
**Nhận dạng.** Dùng độ dài2 như chỉ số.

**Giải.**

1. Mảng có chỉ số0 và1.
2. a[2] sai miền, chưa in số nào.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `ArrayIndexOutOfBoundsException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 6 — Không có đối tượng {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống không có đối tượng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = null;

System.out.print(a.length);
```

:::solution 
**Nhận dạng.** a chưa trỏ mảng.

**Giải.**

1. null không có trường length.
2. Truy cập trường phát sinh ngoại lệ.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `NullPointerException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 7 — Cấp phát âm {level=2 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống cấp phát âm.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = -2;

int[] a = new int[n];

System.out.print(a.length);
```

:::solution 
**Nhận dạng.** Độ dài mảng phải không âm.

**Giải.**

1. n=-2 vi phạm miền.
2. new thất bại trước khi gán a.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `NegativeArraySizeException` trước khi hoàn tất thao tác.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng a.length() như String. **Đúng:** Mảng dùng a.length, String dùng s.length().
- **Sai:** Nghĩ new String[2] tạo chuỗi rỗng. **Đúng:** Các ô là null, cần gán đối tượng trước khi gọi phương thức.
- **Sai:** Tăng i đến cả n. **Đúng:** Điều kiện i<n, vì ô cuối n−1.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Khai báo / cấp phát | int[] a; chưa tạo mảng / new int[n] tạo đối tượng. |
| Rỗng / null | Có đối tượng0 ô / không trỏ đối tượng. |
| Độ dài / chỉ số cuối | n / n−1 nếu n>0. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-7-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Nội dung | Quy tắc |
|---|---|
| Tạo | new T[n], n≥0 |
| Truy cập | a!=null và 0≤i<a.length |
| Ô cuối | a.length−1, chỉ khi length>0 |
| Giá trị mặc định | số0, boolean false, tham chiếu null |
| In dữ liệu | Arrays.toString(a) hoặc duyệt |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| array | mảng |
| element | phần tử |
| index | chỉ số |
| length | độ dài |
| default value | giá trị mặc định |
| allocation | cấp phát |

## Tự kiểm tra

:::quiz Câu 1
new int[4] có ô cuối chỉ số mấy?

:::answer 3
Có4 ô đánh số0,1,2,3;4 là độ dài.
:::

:::
:::quiz Câu 2
Giá trị ô đầu new boolean[1]?

:::answer false
Mảng mới khởi tạo boolean false, không phải true.
:::

:::
:::quiz Câu 3
Mảng rỗng có length không?

:::answer Có, bằng0
Rỗng vẫn là đối tượng, khác null.
:::

:::
:::quiz Câu 4
new String[1] tạo sẵn String rỗng?

:::answer Không
Ô đầu chứa null; không có String mới cho từng ô.
:::

:::
:::quiz Câu 5
a={2,5}; a[0]=a[1] đổi length không?

:::answer Không, vẫn2
Gán ô không đổi số ô.
:::

:::
:::quiz Câu 6
a.length=3 thì a[3] hợp lệ?

:::answer Không
Các chỉ số là0,1,2. Truy cập3 vượt biên.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
