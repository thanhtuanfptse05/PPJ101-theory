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

:::intuition Hình dung trước khi đọc tên gọi
Vẽ ba ngăn kéo, ghi nhãn 0, 1, 2. Số 3 cho biết có ba ngăn; nó không phải nhãn của ngăn thứ tư. Một biến mảng giống tờ giấy cho bạn biết đang dùng chiếc tủ nào.
:::

## 1. Một tên cho cả dãy hộp

Lưu điểm của 40 bạn bằng 40 biến `score1`, `score2`... thì không thể dùng vòng lặp. **Mảng** (array) là một dãy hộp **cùng kiểu**, nằm liền nhau, dùng chung một tên và phân biệt bằng số thứ tự.

```java run
public class Main {

    public static void main(String[] args) {
        int[] prices = { 12, 5, 8 };
        System.out.println("Mon dau : " + prices[0]);
        System.out.println("Mon cuoi: " + prices[2]);
        prices[1] = 9;
        System.out.println("Mon giua sau khi doi gia: " + prices[1]);
        System.out.println("So mon: " + prices.length);
    }
}
```

```text
Mon dau : 12
Mon cuoi: 8
Mon giua sau khi doi gia: 9
So mon: 3
```

| Chỉ số | 0 | 1 | 2 |
|---|---|---|---|
| Giá trị | 12 | 5 → 9 | 8 |

- `int[]` đọc là “mảng các số nguyên”.
- Số trong ngoặc vuông là **chỉ số** (index), đếm **từ 0**.
- `prices[1]` dùng được như một biến bình thường: đọc ra, hoặc ghi vào.
- `prices.length` là số ô. **Không** có ngoặc tròn (khác với `s.length()` của chuỗi).

:::figure v1-7-1-h1
Nhìn ô 1 đổi thành 9; biến a vẫn chỉ cùng mảng A.
:::

## 2. Hai cách tạo mảng

**Biết sẵn dữ liệu:** liệt kê trong ngoặc nhọn.

**Chỉ biết số lượng:** dùng `new`, dữ liệu điền sau.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = { 7, 9, 4 };
        int[] b = new int[3];
        System.out.println(Arrays.toString(a));
        System.out.println(Arrays.toString(b));
        b[0] = 10;
        b[2] = b[0] + 5;
        System.out.println(Arrays.toString(b));
    }
}
```

```text
[7, 9, 4]
[0, 0, 0]
[10, 0, 15]
```

`new int[3]` tạo ba ô, và Java tự điền giá trị mặc định:

| Kiểu phần tử | Mặc định |
|---|---|
| `int`, `long`, `double` | `0`, `0`, `0.0` |
| `boolean` | `false` |
| `char` | ký tự mã 0 |
| `String` và các đối tượng | `null` |

Kích thước **cố định** sau khi tạo. Không thêm hay bớt ô được. Cần co giãn thì dùng `ArrayList` ở [[v1-8-4]].

:::wrong In mảng trực tiếp
`System.out.println(a);` không in các số mà ra thứ như `[I@1b6d3586`. Đó là tên kiểu và một mã nhận dạng. Dùng `Arrays.toString(a)` để xem nội dung (nhớ `import java.util.Arrays;`).
:::

## 3. Ô cuối là length − 1

Mảng 3 ô có chỉ số 0, 1, 2. **Không có** ô số 3.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 7, 9, 4 };
        System.out.println(a[a.length - 1]);
        System.out.println(a[a.length]);
    }
}
```

```text
4
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
	at Main.main(Main.java:6)
```

`ArrayIndexOutOfBoundsException` là lỗi bạn sẽ gặp nhiều nhất với mảng. Thông báo cho biết đủ: bạn đòi ô 3, mảng dài 3. Nguyên nhân thường là vòng lặp viết `i <= a.length` thay vì `i < a.length`.

:::figure v1-7-1-h2
Số ô bằng 3 nhưng ô cuối mang nhãn 2.
:::

## 4. Đi qua cả mảng

```java run
public class Main {

    public static void main(String[] args) {
        int[] scores = { 7, 9, 4 };
        for (int i = 0; i < scores.length; i++) {
            System.out.println("O " + i + " chua " + scores[i]);
        }
        for (int s : scores) {
            System.out.print(s + " ");
        }
        System.out.println();
    }
}
```

```text
O 0 chua 7
O 1 chua 9
O 2 chua 4
7 9 4
```

Vòng thứ nhất cho cả **vị trí** lẫn giá trị. Vòng thứ hai (for-each) chỉ cho giá trị, nhưng gọn và không thể ra ngoài mảng. Bài [[v1-7-2]] nói khi nào dùng cái nào.

Nhập dữ liệu vào mảng, mẫu này gặp ở hầu hết bài thực hành:

```java run in="4|7 9 4 10"
import java.util.Arrays;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }
        System.out.println("Da nhap " + Arrays.toString(a));
    }
}
```

```text
Da nhap [7, 9, 4, 10]
```

## 5. Mảng rỗng khác với null

```java run
public class Main {

    public static void main(String[] args) {
        int[] empty = new int[0];
        int[] none = null;
        System.out.println("empty co " + empty.length + " o");
        System.out.println("none co " + none.length + " o");
    }
}
```

```text
empty co 0 o
Exception in thread "main" java.lang.NullPointerException: Cannot read the array length because "none" is null
	at Main.main(Main.java:7)
```

- `new int[0]`: có một cái tủ, tủ không có ngăn nào. Hỏi số ngăn được, là 0.
- `null`: không có tủ nào cả. Hỏi gì cũng sập.

Muốn đọc phần tử đầu tiên cho an toàn, kiểm cả hai, **đúng thứ tự này**: `if (a != null && a.length > 0)`.

:::figure v1-7-1-h4
Hai điều kiện phải cùng đúng; dùng && để không đọc length của null.
:::

:::figure v1-7-1-h3
Mảng rỗng cho phép đọc length; null không cho phép.
:::

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Mảng số mặc định {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = new int[3];
        System.out.println(Arrays.toString(a));
        System.out.println(a.length);
    }
}
```

:::solution
```text
[0, 0, 0]
3
```

new int[3] tạo ba ô int và điền 0 vào từng ô. Arrays.toString(a) vì vậy liệt kê ba số 0. a.length trả 3 vì đếm số ô, không đọc giá trị trong ô.

**Kết quả để đối chiếu.** Chương trình in: `[0, 0, 0]` rồi `3`.
:::

:::

:::example Ví dụ 2 — Danh sách và cập nhật {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = { 8, 3, 6 };
        a[1] = a[0] - 2;
        System.out.print(Arrays.toString(a));
    }
}
```

:::solution
```text
[8, 6, 6]
```

a[0] đang là 8. Máy tính vế phải trước: 8 - 2 = 6, rồi ghi 6 vào a[1], thay số 3 cũ. Hai ô còn lại không đổi.

**Kết quả để đối chiếu.** Chương trình in: `[8, 6, 6]`.
:::

:::

:::example Ví dụ 3 — Phần tử tham chiếu {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        String[] a = new String[2];
        boolean[] b = new boolean[2];
        System.out.println(Arrays.toString(a));
        System.out.print(Arrays.toString(b));
    }
}
```

:::solution
```text
[null, null]
[false, false]
```

Các ô String chỉ giữ tham chiếu và ban đầu là null. Các ô boolean ban đầu là false. Bạn nhìn kiểu phần tử để biết giá trị mặc định, không dùng số 0 cho mọi cách in.

**Kết quả để đối chiếu.** Chương trình in: `[null, null]` rồi `[false, false]`.
:::

:::

:::example Ví dụ 4 — Mảng rỗng {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = {};
        int count = 0;
        for (int x : a) count++;
        System.out.println(a.length);
        System.out.print(count);
    }
}
```

:::solution
```text
0
0
```

Mảng không có ô nên length là 0. Vòng for-each không có giá trị nào để đọc, vì vậy không chạy thân. count vẫn giữ 0 như lúc khởi tạo.

**Kết quả để đối chiếu.** Chương trình in: `0` rồi `0`.
:::

:::

:::example Ví dụ 5 — Lỗi biên phải {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 4, 7 };
        System.out.print(a[2]);
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 2 out of bounds for length 2
	at Main.main(Main.java:5)
```

Hai ô mang nhãn 0 và 1. Chỉ số 2 không có ô tương ứng. Java báo lỗi ngay lúc đọc, trước khi có số nào để in.

**Kết quả để đối chiếu.** Phát sinh `ArrayIndexOutOfBoundsException` trước khi hoàn tất thao tác.
:::

:::

:::example Ví dụ 6 — Không có đối tượng {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = null;
        System.out.print(a.length);
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.NullPointerException: Cannot read the array length because "a" is null
	at Main.main(Main.java:5)
```

Gán null không tạo một mảng. Vì chưa có đối tượng, Java không có trường length để đọc. Lỗi xảy ra trước khi println nhận được một số.

**Kết quả để đối chiếu.** Phát sinh `NullPointerException` trước khi hoàn tất thao tác.
:::

:::

:::example Ví dụ 7 — Cấp phát âm {level=2 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int n = -2;
        int[] a = new int[n];
        System.out.print(a.length);
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.NegativeArraySizeException: -2
	at Main.main(Main.java:5)
```

n bằng -2, nhưng số ô không thể âm. new báo lỗi trước khi gán được mảng cho a. Lệnh in phía sau không được chạy.

**Kết quả để đối chiếu.** Phát sinh `NegativeArraySizeException` trước khi hoàn tất thao tác.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chọn kiểu dữ liệu và số ô cần giữ.
2. Tạo mảng rồi ghi các giá trị ban đầu ra giấy.
3. Kiểm có mảng để đọc và chỉ số nằm trong dãy.
4. Thực hiện từng lệnh, chỉ sửa đúng ô bị tác động.
5. Thử thêm 0 ô, 1 ô và chỉ số bằng length.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Bảy ngày trong tuần {level=1}
Tạo mảng chứa tên 7 ngày. In ngày đầu, ngày cuối, và số ngày. Không viết thẳng số 6.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        String[] days = { "T2", "T3", "T4", "T5", "T6", "T7", "CN" };
        System.out.println(days[0]);
        System.out.println(days[days.length - 1]);
        System.out.println(days.length);
    }
}
```

```text
T2
CN
7
```
:::
:::

:::exercise Bài 2. In ngược {level=2}
Đọc `n` rồi `n` số nguyên, in chúng theo thứ tự ngược lại. Thử `3`, rồi `5 8 2`.

:::hint
Phải đọc hết vào mảng rồi mới in. Vòng in bắt đầu từ `n - 1`, giảm về 0.
:::

:::solution
```java run in="3|5 8 2"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }
        for (int i = n - 1; i >= 0; i--) {
            System.out.print(a[i] + " ");
        }
        System.out.println();
    }
}
```

```text
2 8 5
```

Điều kiện phải là `i >= 0`. Viết `i > 0` thì mất phần tử đầu.
:::
:::

:::exercise Bài 3. Dãy bình phương {level=2}
Tạo mảng 6 ô, ô thứ `i` chứa `i * i`. In bằng `Arrays.toString`. Kết quả `[0, 1, 4, 9, 16, 25]`.

:::solution
```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = new int[6];
        for (int i = 0; i < a.length; i++) {
            a[i] = i * i;
        }
        System.out.println(Arrays.toString(a));
    }
}
```

```text
[0, 1, 4, 9, 16, 25]
```
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** a khác null; i là số nguyên thỏa 0 <= i < a.length.

**Điều bạn có thể tin vào.** a[i] đọc hoặc sửa đúng một ô đã tồn tại. Sửa ô không đổi độ dài.

**Nếu làm sai điều kiện.** Mảng hai ô chỉ có chỉ số 0 và 1; a[2] vượt biên. Chỉ số đúng nhưng a là null thì vẫn chưa đọc được.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Vẽ n ô và đánh số từ 0. Ô cuối mang số n - 1. Chọn số ngoài dãy là chọn một ô không có; thay món đồ trong một ngăn có sẵn thì không làm tủ thêm ngăn.
:::
:::

:::recall Dùng lại kiến thức
Ôn biến, kiểu và tham chiếu ở [[v1-3-1]], [[v1-3-5]]; vòng lặp for ở [[v1-5-2]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
