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

## Thử ngay · Ghi giá ba món ăn vặt

Ba món ăn có giá 12, 5 và 8 nghìn đồng. Ta cất ba giá vào một dãy thay vì đặt ba biến riêng. Bạn đoán hai lệnh in sẽ cho biết điều gì?

```java
public class Main {

    public static void main(String[] args) {
        int[] prices = { 12, 5, 8 };
        System.out.println(prices.length);
        System.out.println(prices[0]);
    }
}
```

```text
3
12
```

Dòng đầu tạo mảng prices với ba ô chứa 12, 5 và 8. Dấu [] trong int[] cho biết đây là một dãy số int.

prices.length đếm số ô nên cho 3. prices[0] đọc ô đầu tiên nên cho 12. Java đánh số ô từ 0: ba ô có nhãn 0, 1 và 2.

**Thử sửa.** Đổi `int[] prices = { 12, 5, 8 };` thành `int[] prices = { 20, 5, 8 };`. Số món có đổi không? Giá món đầu đổi thành bao nhiêu?

```text
3
20
```

Bạn chỉ đổi giá ở ô đầu, không thêm ô. Vì vậy length vẫn bằng 3, còn prices[0] đổi thành 20. Đó là khác biệt giữa số ô và giá trị nằm trong ô.

:::summary Bài này giúp bạn làm gì?
Mảng giúp bạn giữ nhiều giá trị cùng kiểu dưới một tên. Bài này chỉ cho bạn cách tạo mảng, đọc hoặc sửa từng ô và biết khi nào chỉ số không dùng được. Nhớ trước một điều: ô đầu mang số 0.
:::
:::goals Học xong, bạn tự làm được
- Tạo mảng, đọc đúng ô đầu và ô cuối.
- Biết các ô mảng mới đang chứa gì.
- Phân biệt mảng rỗng với biến chưa trỏ tới mảng.
:::
:::recall Dùng lại kiến thức
Ôn biến, kiểu và tham chiếu ở [[v1-3-1]], [[v1-3-5]]; vòng lặp for ở [[v1-5-2]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Vẽ ba ngăn kéo, ghi nhãn 0, 1, 2. Số 3 cho biết có ba ngăn; nó không phải nhãn của ngăn thứ tư. Một biến mảng giống tờ giấy cho bạn biết đang dùng chiếc tủ nào.
:::
:::figure v1-7-1-h1
Nhìn ô 1 đổi thành 9; biến a vẫn chỉ cùng mảng A.
:::

## 1. Kiểu mảng, khai báo và cấp phát

:::definition Kiểu mảng, khai báo và cấp phát
Bạn có thể viết int[] prices = {12, 5, 8}; để tạo một mảng (array): dãy ô có cùng kiểu phần tử. Mỗi ô là một phần tử (element). Khi chưa có dữ liệu, new int[3] tạo trước ba ô int. Riêng int[] prices; mới khai báo tên biến, chưa tạo mảng; nếu là biến cục bộ, bạn phải gán trước khi dùng. Trong sơ đồ bộ nhớ, biến giữ tham chiếu đến đối tượng mảng, còn các ô thuộc đối tượng đó.
:::
:::figure v1-7-1-h2
Số ô bằng 3 nhưng ô cuối mang nhãn 2.
:::

## 2. Độ dài và truy cập

:::definition Độ dài và truy cập
Muốn đọc giá thứ hai, viết prices[1]. Số trong ngoặc vuông gọi là chỉ số (index). Với n ô, chỉ số hợp lệ là các số nguyên từ 0 đến n - 1. a.length đọc số ô, không có (). Bạn sửa ô bằng a[i] = value;. Số ô không đổi sau khi sửa. Nếu chỉ số âm hoặc bằng length, Java báo ArrayIndexOutOfBoundsException khi chạy.
:::

## 3. Giá trị khởi tạo mặc định

:::definition Giá trị khởi tạo mặc định
Một mảng int vừa tạo đã có số 0 trong từng ô. Ô boolean nhận false, ô char nhận đơn vị mã 0, ô tham chiếu nhận null. Do đó new String[2] chưa tạo hai chuỗi rỗng: nó tạo hai ô đang chứa null. Gọi phương thức trên một ô null gây NullPointerException. Quy tắc điền sẵn này dành cho phần tử mảng; đừng coi biến cục bộ chưa gán cũng tự nhận 0.
:::

## 4. Rỗng, null và độ dài không hợp lệ

:::definition Rỗng, null và độ dài không hợp lệ
new int[0] tạo được một mảng có 0 ô. Bạn đọc length được nhưng không được đọc a[0]. Còn int[] a = null; nghĩa là a chưa trỏ đến mảng nào, nên ngay cả a.length cũng gây lỗi. Độ dài âm như new int[-1] gây NegativeArraySizeException. Độ dài đã tạo không đổi; muốn số ô khác, bạn tạo mảng mới rồi chép dữ liệu.
:::

## 5. Kiểm tra và in mảng

:::definition Kiểm tra và in mảng
In trực tiếp biến a thường không liệt kê các số như bạn muốn. Dùng Arrays.toString(a), hoặc tự duyệt và in từng ô. Khi vẽ bảng theo dõi, ghi riêng biến a và mảng A mà nó trỏ tới: a[1] = 9 chỉ sửa ô 1 trong A. Tên như prices hoặc scores giúp người đọc biết các số dùng làm gì.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** a khác null; i là số nguyên thỏa 0 <= i < a.length.

**Điều bạn có thể tin vào.** a[i] đọc hoặc sửa đúng một ô đã tồn tại. Sửa ô không đổi độ dài.

**Nếu làm sai điều kiện.** Mảng hai ô chỉ có chỉ số 0 và 1; a[2] vượt biên. Chỉ số đúng nhưng a là null thì vẫn chưa đọc được.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Vẽ n ô và đánh số từ 0. Ô cuối mang số n - 1. Chọn số ngoài dãy là chọn một ô không có; thay món đồ trong một ngăn có sẵn thì không làm tủ thêm ngăn.
:::
:::figure v1-7-1-h3
Mảng rỗng cho phép đọc length; null không cho phép.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chọn kiểu dữ liệu và số ô cần giữ.
2. Tạo mảng rồi ghi các giá trị ban đầu ra giấy.
3. Kiểm có mảng để đọc và chỉ số nằm trong dãy.
4. Thực hiện từng lệnh, chỉ sửa đúng ô bị tác động.
5. Thử thêm 0 ô, 1 ô và chỉ số bằng length.
:::
:::figure v1-7-1-h4
Hai điều kiện phải cùng đúng; dùng && để không đọc length của null.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Mảng số mặc định {level=1 dang=D1}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = new int[3];

System.out.println(Arrays.toString(a));

System.out.println(a.length);
```

:::solution
new int[3] tạo ba ô int và điền 0 vào từng ô. Arrays.toString(a) vì vậy liệt kê ba số 0. a.length trả 3 vì đếm số ô, không đọc giá trị trong ô.

**Kết quả để đối chiếu.** Chương trình in: `[0, 0, 0]` rồi `3`.
:::

:::
:::example Ví dụ 2 — Danh sách và cập nhật {level=2 dang=D2}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 8, 3, 6 };

a[1] = a[0] - 2;

System.out.print(Arrays.toString(a));
```

:::solution
a[0] đang là 8. Máy tính vế phải trước: 8 - 2 = 6, rồi ghi 6 vào a[1], thay số 3 cũ. Hai ô còn lại không đổi.

**Kết quả để đối chiếu.** Chương trình in: `[8, 6, 6]`.
:::

:::
:::example Ví dụ 3 — Phần tử tham chiếu {level=2 dang=D3}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
String[] a = new String[2];

boolean[] b = new boolean[2];

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution
Các ô String chỉ giữ tham chiếu và ban đầu là null. Các ô boolean ban đầu là false. Bạn nhìn kiểu phần tử để biết giá trị mặc định, không dùng số 0 cho mọi cách in.

**Kết quả để đối chiếu.** Chương trình in: `[null, null]` rồi `[false, false]`.
:::

:::
:::example Ví dụ 4 — Mảng rỗng {level=2 dang=D4}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = {};

int count = 0;

for (int x : a) count++;

System.out.println(a.length);

System.out.print(count);
```

:::solution
Mảng không có ô nên length là 0. Vòng for-each không có giá trị nào để đọc, vì vậy không chạy thân. count vẫn giữ 0 như lúc khởi tạo.

**Kết quả để đối chiếu.** Chương trình in: `0` rồi `0`.
:::

:::
:::example Ví dụ 5 — Lỗi biên phải {level=2 dang=D5}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 4, 7 };

System.out.print(a[2]);
```

:::solution
Hai ô mang nhãn 0 và 1. Chỉ số 2 không có ô tương ứng. Java báo lỗi ngay lúc đọc, trước khi có số nào để in.

**Kết quả để đối chiếu.** Phát sinh `ArrayIndexOutOfBoundsException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 6 — Không có đối tượng {level=2 dang=D6}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = null;

System.out.print(a.length);
```

:::solution
Gán null không tạo một mảng. Vì chưa có đối tượng, Java không có trường length để đọc. Lỗi xảy ra trước khi println nhận được một số.

**Kết quả để đối chiếu.** Phát sinh `NullPointerException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 7 — Cấp phát âm {level=2 dang=D7}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int n = -2;

int[] a = new int[n];

System.out.print(a.length);
```

:::solution
n bằng -2, nhưng số ô không thể âm. new báo lỗi trước khi gán được mảng cho a. Lệnh in phía sau không được chạy.

**Kết quả để đối chiếu.** Phát sinh `NegativeArraySizeException` trước khi hoàn tất thao tác.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Viết a.length() như với chuỗi. **Hãy sửa thế này:** Mảng dùng a.length; String mới dùng s.length().
- **Dễ viết nhầm:** Nghĩ new String[2] có sẵn hai chuỗi rỗng. **Hãy sửa thế này:** Ô còn là null; hãy gán chuỗi trước khi gọi phương thức.
- **Dễ viết nhầm:** Dùng i <= a.length. **Hãy sửa thế này:** Dùng i < a.length vì ô cuối là length - 1.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Khai báo / cấp phát | int[] a; chưa tạo mảng / new int[n] tạo đối tượng. |
| Rỗng / null | Có đối tượng 0 ô / không trỏ đối tượng. |
| Độ dài / chỉ số cuối | n / n −1 nếu n>0. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-7-2]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Muốn làm gì? | Viết thế nào? |
|---|---|
| Tạo n ô kiểu T | new T[n], n không âm |
| Đếm số ô | a.length |
| Đọc/sửa ô i | a khác null, 0 <= i < a.length |
| Ô cuối | a[a.length - 1], chỉ khi có ít nhất một ô |
| Xem dữ liệu | Arrays.toString(a) hoặc duyệt từng ô |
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
Mảng bốn ô có chỉ số cuối bằng mấy?

:::answer 3
Bốn nhãn là 0, 1, 2, 3. Số 4 là độ dài, không phải chỉ số cuối.
:::
:::
:::quiz Câu 2
new boolean[1] có giá trị gì ở ô đầu?

:::answer false
Java điền false vào ô boolean mới; chưa cần bạn gán bằng tay.
:::
:::
:::quiz Câu 3
Mảng có 0 ô có length không?

:::answer Có, bằng 0
Có. Nó vẫn là đối tượng mảng và có length bằng 0, chỉ không có phần tử để đọc.
:::
:::
:::quiz Câu 4
new String[1] có tạo một chuỗi rỗng không?

:::answer Không
Không. Ô đầu chứa null, chưa trỏ đến chuỗi nào.
:::
:::
:::quiz Câu 5
Gán a[0] = a[1] trong mảng hai ô có đổi số ô không?

:::answer Không, vẫn 2
Không. Bạn chỉ chép một giá trị vào ô đã có; mảng vẫn dài 2.
:::
:::
:::quiz Câu 6
a.length bằng 3 thì a[3] có dùng được không?

:::answer Không
Không. Các ô có chỉ số 0, 1, 2; đọc chỉ số 3 là vượt biên.
:::
:::

## Nguồn đối chiếu

- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
