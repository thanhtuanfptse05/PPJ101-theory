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

## Thử ngay · Tìm một giá trong danh sách

Bạn có các giá 5, 8 và 12, rồi muốn tìm giá 8. Hãy đọc vòng lặp và đoán pos trước khi xem kết quả.

```java
public class Main {

    public static void main(String[] args) {
        int[] prices = { 5, 8, 12 };
        int wanted = 8;
        int pos = -1;
        for (int i = 0; i < prices.length; i++) {
            if (prices[i] == wanted) {
                pos = i;
                break;
            }
        }
        System.out.println("Vị trí: " + pos);
    }
}
```

```text
Vị trí: 1
```

pos bắt đầu là -1 để báo chưa thấy. Ở i = 0, giá 5 khác 8 nên máy đi tiếp.

Ở i = 1, giá 8 trùng wanted. Máy gán pos = 1 rồi break thoát vòng. Giá thứ hai nằm ở chỉ số 1 vì ta đếm từ 0.

**Thử sửa.** Đổi `int wanted = 8;` thành `int wanted = 4;`. Không có giá 4 thì vì sao chương trình không trả 0?

```text
Vị trí: -1
```

Với wanted bằng 4, cả ba ô đều không trùng. pos không được gán lại nên vẫn là -1. Giá trị 0 có nghĩa tìm thấy ở đầu, khác hoàn toàn với không thấy.

:::summary Bài này giúp bạn làm gì?
Duyệt mảng là lần lượt xem từng ô. Khi tìm một giá trị, bạn có thể so từ đầu rồi dừng ở lần trùng đầu tiên. Bài này giúp bạn biết khi nào được dừng và khi nào phải đi hết.
:::
:::goals Học xong, bạn tự làm được
- Viết vòng duyệt xuôi và ngược.
- Tìm vị trí đầu, xử lý trùng và không thấy.
- Giải thích số lần so và trường hợp mảng rỗng.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-7-1]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Tìm một thẻ trong chồng thẻ chưa sắp thì bạn phải xem từng thẻ. Một thẻ không trùng chỉ giúp loại nó, chưa cho phép kết luận các thẻ sau cũng không có. Đó là cách tìm kiếm tuần tự (linear search).
:::
:::figure v1-7-2-h1
Dừng ở 1 dù vẫn có khóa 9 ở 3 vì hợp đồng yêu cầu vị trí đầu.
:::

## 1. Duyệt theo chỉ số và theo giá trị

:::definition Duyệt theo chỉ số và theo giá trị
Dùng for theo chỉ số khi bạn cần biết vị trí hoặc sửa ô: i bắt đầu 0, tiếp tục khi i < a.length và tăng sau mỗi lượt. Nếu chỉ đọc từng giá trị, for (int x : a) ngắn hơn. Nhưng x nhận bản sao giá trị; gán x không sửa ô int gốc. Muốn đi ngược, bắt đầu length - 1 rồi giảm tới 0. Mảng rỗng bắt đầu ở -1 nên vòng ngược không chạy.
:::
:::figure v1-7-2-h2
Chỉ vùng bên trái đã bị loại; không suy luận về vùng chưa xét.
:::

## 2. Hợp đồng tìm kiếm tuần tự

:::definition Hợp đồng tìm kiếm tuần tự
Trước khi viết hàm, hỏi rõ cần vị trí đầu, vị trí cuối hay mọi lần xuất hiện. firstIndex trong bài nhận int[] khác null, trả chỉ số nhỏ nhất có giá trị bằng key, hoặc -1 nếu không có. Không dùng -1 làm chỉ số truy cập. Mảng không cần sắp. Với chuỗi, dùng equals hoặc Objects.equals để so nội dung.
:::

## 3. Bất biến và dừng sớm

:::definition Bất biến và dừng sớm
Đang ở ô i và chưa tìm thấy nghĩa là bạn đã loại các ô 0 đến i - 1. Điều được giữ đúng ấy gọi là bất biến vòng lặp (loop invariant). Nếu ô i trùng, đây là lần đầu. Nếu khác, tăng i để xét ô sau. Chỉ đặt return -1 sau vòng; trả trong else của lượt đầu sẽ bỏ các ô còn lại.
:::

## 4. Chi phí và biên

:::definition Chi phí và biên
Khóa ở đầu chỉ cần một lần so; không có khóa trong n ô thì cần n lần. Số việc tăng theo chiều dài nên ta gọi trường hợp xấu nhất là O(n). Chỉ dùng vài biến phụ nên bộ nhớ thêm là O(1). Đây không phải số giây chạy chính xác. Với mảng rỗng, không cần so ô nào và trả -1.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Mảng khác null; kiểm lần lượt từ 0; trả khi trùng và chỉ báo -1 sau vòng.

**Điều bạn có thể tin vào.** Nếu có kết quả, đó là vị trí trùng đầu. Nếu là -1, mọi ô đã được kiểm mà không trùng.

**Nếu làm sai điều kiện.** Với [1, 7], không được trả -1 chỉ vì ô 0 khác 7. Dùng i <= length cũng có thể đọc vượt biên.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Trước mỗi lượt, chỉ phần bên trái i đã được loại. Mỗi lượt loại thêm đúng một ô không trùng. Gặp khóa thì các ô nhỏ hơn đều đã loại; đi hết thì không còn ô chưa kiểm.
:::
:::figure v1-7-2-h3
Chú ý kết quả −1 nằm ngoài thân lặp.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chốt cần vị trí đầu, cuối hay số lần.
2. Quy định không thấy trả -1 và cách xử lý null.
3. Đi từng ô trong miền chỉ số đúng.
4. Chỉ dừng sớm nếu câu hỏi cho phép; đếm thì phải xem hết.
5. Thử khóa ở đầu, cuối, trùng, không có và mảng rỗng.
:::
:::figure v1-7-2-h4
Chọn vòng theo thông tin bài toán cần, không theo thói quen.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Duyệt xuôi {level=1 dang=D1}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 7, 2, 5 };

for (int i = 0; i < a.length; i++) System.out.print(i + ":" + a[i] + " ");
```

:::solution
i lần lượt là 0, 1, 2 nên máy in cả nhãn ô và số trong ô. Khi i thành 3, điều kiện sai và không đọc a[3].

**Kết quả để đối chiếu.** Chương trình in: `0:7 1:2 2:5`.
:::

:::
:::example Ví dụ 2 — Duyệt ngược {level=2 dang=D2}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 7, 2, 5 };

for (int i = a.length - 1; i >= 0; i--) System.out.print(a[i] + " ");
```

:::solution
Mảng dài 3 nên bắt đầu ở chỉ số 2. Máy đọc các ô 2, 1, 0 được 5, 2, 7. Sau đó i thành -1 và dừng.

**Kết quả để đối chiếu.** Chương trình in: `5 2 7`.
:::

:::
:::example Ví dụ 3 — Khóa ở đầu và trùng {level=2 dang=D3}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static int first(int[] a, int k) {
    for (int i = 0; i < a.length; i++) if (a[i] == k) return i;
    return -1;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.print(first(new int[] { 6, 3, 6 }, 6));
```

:::solution
Ngay ô 0 đã có số 6, nên hàm trả 0. Ô 2 cũng chứa 6 nhưng không cần xét vì đề hỏi lần đầu.

**Kết quả để đối chiếu.** Chương trình in: `0`.
:::

:::
:::example Ví dụ 4 — Không có và mảng rỗng {level=2 dang=D4}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static int first(int[] a, int k) {
    for (int i = 0; i < a.length; i++) if (a[i] == k) return i;
    return -1;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.println(first(new int[] { 2, 8, 4 }, 9));

System.out.print(first(new int[] {}, 9));
```

:::solution
Dãy [2, 8, 4] cần kiểm ba ô; mảng rỗng không kiểm ô nào. Cả hai đều không tìm ra 9 và đi tới return -1 sau vòng.

**Kết quả để đối chiếu.** Chương trình in: `-1` rồi `-1`.
:::

:::
:::example Ví dụ 5 — Đếm mọi lần trùng {level=2 dang=D5}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 5, 2, 2 };

int c = 0;

for (int x : a) if (x == 2) c++;

System.out.print(c);
```

:::solution
Ô 0, 2, 3 có giá trị 2 nên mỗi ô tăng c một lần. Ô 1 chứa 5 nên không tăng. Bạn phải đi hết vì đang đếm, không chỉ tìm một lần.

**Kết quả để đối chiếu.** Chương trình in: `3`.
:::

:::
:::example Ví dụ 6 — Phát hiện lỗi return sớm {level=2 dang=D6}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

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
break nằm ngoài if nên luôn chạy trong lượt đầu. Giá trị 1 không trùng 7, bad chưa đổi khỏi -1 nhưng vòng đã thoát. Đặt break vào nhánh tìm thấy, hoặc return ngay khi trùng.

**Kết quả để đối chiếu.** Chương trình in: `-1`.
:::

:::
:::example Ví dụ 7 — Đếm phép so sánh {level=2 dang=D7}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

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
Máy so 4, rồi 1, rồi 9: ba lần. Khóa nằm ở chỉ số 2 nên p bằng 2. break khiến ô cuối không được so.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `3`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Trả -1 ngay khi ô đầu không trùng. **Hãy sửa thế này:** Đặt return -1 sau vòng.
- **Dễ viết nhầm:** Gán x trong for-each để sửa mảng int. **Hãy sửa thế này:** Muốn sửa ô, dùng a[i].
- **Dễ viết nhầm:** Đọc a[p] ngay sau khi tìm. **Hãy sửa thế này:** Kiểm p >= 0 trước vì -1 không phải chỉ số.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Vị trí / số lần | firstIndex dừng sớm / đếm phải duyệt hết. |
| for / for-each | Có chỉ số để ghi ô / có bản sao giá trị để đọc. |
| Không thấy / ở đầu | -1 / 0 là hai kết quả khác nhau. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-7-3]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Mục đích | Cách làm |
|---|---|
| Xuôi | i = 0; i < n; i++ |
| Ngược | i = n - 1; i >= 0; i-- |
| Lần đầu | Trả i ngay khi trùng |
| Không thấy | -1 sau vòng |
| Đếm mọi lần | Tăng bộ đếm, không break |
| Xấu nhất | n lần so, O(n) |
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
Tìm 3 trong [8, 3, 3] thì vị trí đầu là gì?

:::answer 1
Hai số 3 ở chỉ số 1 và 2; vị trí nhỏ nhất là 1.
:::
:::
:::quiz Câu 2
Không thấy khóa trong năm ô thì phải so tối đa mấy ô?

:::answer 5
Phải so cả năm để loại cả khả năng khóa ở cuối.
:::
:::
:::quiz Câu 3
Tìm trong mảng rỗng trả gì theo bài này?

:::answer −1 theo hợp đồng
Trả -1. Không có ô nào được tìm thấy; 0 không hợp lệ trong mảng rỗng.
:::
:::
:::quiz Câu 4
Gán x trong for (int x : a) có sửa ô int không?

:::answer Không
Không. x là biến nhận bản sao giá trị từng ô.
:::
:::
:::quiz Câu 5
Duyệt ngược hai ô bắt đầu ở đâu?

:::answer 1
Chỉ số 1, tức length - 1, rồi mới tới 0.
:::
:::
:::quiz Câu 6
Mảng chưa sắp có tìm tuần tự được không?

:::answer Có
Có. Bạn so từng ô, không cần dựa vào thứ tự lớn nhỏ.
:::
:::

## Nguồn đối chiếu

- [Javanotes9 §7.2](https://math.hws.edu/javanotes/c7/s2.html) — Đã mở phần xử lý mảng và biên khi truy cập phần tử kề nhau.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
