---
id: v1-3-5
section: "3.5"
vol: 1
chapter: 3
title: Conceptual Machine Model
titleVi: Stack, heap, tham chiếu và thu gom rác
sessions: [16]
clo: [CLO2, CLO3]
exams: [PT1, PE]
tag: core
prereq: [v1-3-4]
next: [v1-4-1]
---

# 3.5 Stack, heap, tham chiếu và thu gom rác (Conceptual Machine Model)

## Thử ngay · Hai người xem một bảng điểm

Một bảng điểm có hai ô. Bạn An mở bảng rồi gửi cho Bình xem. Nếu Bình sửa ô đầu, khi An đọc lại sẽ thấy 7 hay 9?

```java
public class Main {

    public static void main(String[] args) {
        int[] an = { 7, 8 };
        int[] binh = an;
        binh[0] = 9;
        System.out.println(an[0]);
    }
}
```

```text
9
```

1. `int[]` cho biết đây là một dãy số nguyên, gọi là mảng. `an[0]` là ô đầu của dãy, ban đầu giữ 7.
2. `binh = an` cho Bình đường tới đúng bảng An đang dùng. Hiện có hai tên nhưng chỉ một bảng.
3. Bình sửa ô đầu của bảng chung thành 9. An mở cùng ô đó nên cũng thấy 9.

**Thử sửa.** Đổi `int[] binh = an;` thành `int[] binh = an.clone();`. Bạn đoán màn hình sẽ in gì?

```text
7
```

`clone()` tạo một mảng riêng và chép hai số sang đó. Bình sửa bản của mình nên ô đầu bên An vẫn là 7. Với mảng chứa đối tượng, cách chép này vẫn chia sẻ các đối tượng bên trong.

:::summary Tóm tắt 1 phút
Hãy vẽ riêng ô biến và thứ nó dẫn tới. Mỗi lần gọi hàm có các ô biến riêng nhưng nhiều ô có thể cùng dẫn tới một đối tượng. Sơ đồ sẽ giúp bạn đoán thay đổi nào nhìn thấy được sau khi hàm chạy xong.
:::

:::goals Học xong làm được
- Vẽ biến, mảng và mũi tên giữa chúng.
- Phân biệt sửa một ô trong mảng với đổi sang mảng khác.
- Biết khi nào một đối tượng có thể được dọn khỏi bộ nhớ.
:::

:::intuition Bức tranh lớn
Call stack giống chồng phiếu công việc đang làm: phiếu mới nhất ở trên cùng. Heap giống kho các đồ vật mà nhiều phiếu có thể cùng chỉ tới. Bỏ một phiếu không nhất thiết làm đồ vật mất đi; nếu phiếu khác vẫn giữ đường tới đồ vật, chương trình vẫn có thể dùng nó.
:::

## 1. Hai vùng nhớ: stack và heap

Khi chương trình chạy, hãy hình dung hai nơi chứa:

- **Stack** (ngăn xếp): chồng giấy nháp. Mỗi phương thức đang chạy có một tờ (gọi là **khung**, frame) ghi các biến riêng của nó. Phương thức xong thì tờ đó bị bỏ đi.
- **Heap**: kho hàng. Mảng, chuỗi, đối tượng, mọi thứ tạo bằng `new` nằm ở đây.

Biến kiểu nguyên thủy (`int`, `double`, `boolean`...) chứa thẳng **giá trị**. Biến mảng và đối tượng chỉ chứa **mũi tên** chỉ tới món hàng trong kho. Mũi tên đó gọi là **tham chiếu** (reference).

```java run
public class Main {

    public static void main(String[] args) {
        int x = 7;
        int[] a = { 5, 6 };
        System.out.println(x);
        System.out.println(a[0]);
    }
}
```

```text
7
5
```

Bấm **Chạy từng dòng**: `x` hiện là `7`, còn `a` hiện là `#1 {5, 6}`. Ký hiệu `#1` là nhãn của món hàng trong kho. Hai biến cùng nhãn là cùng chỉ vào **một** món.

:::figure v1-3-5-h1
x=7 là giá trị trong frame main; a giữ giá trị tham chiếu tới mảng h1. Các phần tử mảng thuộc trạng thái đối tượng.
:::

## 2. Chép số khác chép mũi tên

```java run
public class Main {

    public static void main(String[] args) {
        int x = 7;
        int y = x;
        y = 100;
        System.out.println("x = " + x);

        int[] a = { 5, 6 };
        int[] b = a;
        b[0] = 100;
        System.out.println("a[0] = " + a[0]);
    }
}
```

```text
x = 7
a[0] = 100
```

Cùng một kiểu viết mà kết quả trái ngược:

- `y = x` chép **số 7**. Có hai số riêng. Sửa `y` không ảnh hưởng `x`.
- `b = a` chép **mũi tên**. Vẫn chỉ có **một** mảng, giờ có hai mũi tên chỉ vào. Sửa qua `b` thì nhìn qua `a` cũng thấy.

Giống như chia sẻ link một tài liệu Google Docs: gửi link cho bạn không tạo ra tài liệu thứ hai. Hai tên cùng chỉ một vật gọi là **bí danh** (alias).

Muốn có bản riêng thật sự thì phải tạo mảng mới, ví dụ `int[] b = a.clone();`.

## 3. Sửa món hàng khác với đổi mũi tên

Hai lệnh sau trông giống nhau nhưng làm hai việc khác hẳn:

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 1, 2 };
        int[] b = a;
        b[0] = 50;
        System.out.println("Sau b[0]=50 : a[0] = " + a[0]);
        b = new int[] { 8, 9 };
        b[0] = 77;
        System.out.println("Sau b=new.. : a[0] = " + a[0] + ", b[0] = " + b[0]);
    }
}
```

```text
Sau b[0]=50 : a[0] = 50
Sau b=new.. : a[0] = 50, b[0] = 77
```

- `b[0] = 50`: đi theo mũi tên tới kho, sửa món hàng. `a` thấy thay đổi.
- `b = new int[]{8, 9}`: xoay mũi tên của `b` sang món khác. Từ đây `a` và `b` không còn liên quan.

:::remember
Có `[...]` hoặc dấu chấm ở bên trái dấu `=` (`b[0] = ...`, `p.name = ...`): sửa **món hàng**. Chỉ có tên biến (`b = ...`): đổi **mũi tên**.
:::

:::figure v1-3-5-h3
Sau b=new int[]{8}, a vẫn tới h1 còn b tới h2. Đây là đổi tham chiếu của b, không sửa nội dung h1.
:::

## 4. Gọi phương thức: Java luôn chép

Khi gọi phương thức, giá trị trong biến được **chép** vào tham số. Với `int` là chép số, với mảng là chép mũi tên.

```java run
public class Main {

    static void change(int n, int[] arr) {
        n = 99;
        arr[0] = 99;
    }

    public static void main(String[] args) {
        int number = 1;
        int[] data = { 1, 2 };
        change(number, data);
        System.out.println("number = " + number);
        System.out.println("data[0] = " + data[0]);
    }
}
```

```text
number = 1
data[0] = 99
```

`n` là hộp riêng trên tờ giấy của `change`, sửa nó không ảnh hưởng `number`. `arr` cũng là hộp riêng, nhưng mũi tên trong đó chỉ tới **cùng** mảng với `data`.

Cơ chế này gọi là **truyền theo giá trị** (pass by value). Câu trắc nghiệm “Java truyền mảng bằng tham chiếu, đúng hay sai?” có đáp án là **sai**: Java truyền *bản sao của tham chiếu*. Bằng chứng là nếu trong hàm viết `arr = new int[]{0}` thì `data` bên ngoài không đổi.

:::figure v1-3-5-h2
p và a là hai ô biến ở hai frame khác nhau nhưng cùng trỏ h1. Lệnh p[0]=9 sửa phần tử của đối tượng dùng chung.
:::

## 5. Các khung xếp chồng lên nhau

```java run
public class Main {

    static int doubleIt(int n) {
        int result = n * 2;
        return result;
    }

    static int addOne(int n) {
        int d = doubleIt(n);
        return d + 1;
    }

    public static void main(String[] args) {
        int n = 5;
        int answer = addOne(n);
        System.out.println(answer);
    }
}
```

```text
11
```

Chạy từng dòng và nhìn phần “Biến trong bộ nhớ”: lúc máy ở trong `doubleIt` có **ba khung** chồng lên nhau, và cả ba đều có biến tên `n` của riêng mình. `doubleIt` xong thì khung trên cùng biến mất, máy quay về `addOne` ở đúng chỗ đang làm dở.

Vào sau thì ra trước, như chồng đĩa. Vì vậy gọi là ngăn xếp lời gọi (call stack). Khi chương trình báo lỗi, phần “stack trace” chính là danh sách các khung này.

## 6. null và bộ dọn rác

`null` là mũi tên không chỉ vào đâu cả. Đi theo nó thì sập:

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = null;
        System.out.println(a == null);
        System.out.println(a.length);
    }
}
```

```text
true
Exception in thread "main" java.lang.NullPointerException: Cannot read the array length because "a" is null
	at Main.main(Main.java:6)
```

`NullPointerException` luôn có nghĩa: bạn dùng dấu chấm hoặc `[ ]` trên một biến đang là `null`.

Còn món hàng trong kho mà **không còn mũi tên nào** đi tới được thì sao? **Bộ dọn rác** (garbage collector, GC) sẽ thu hồi, lúc nào tùy máy ảo quyết định. Bạn không phải tự giải phóng bộ nhớ như trong C.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 1, 2, 3 };
        int[] b = a;
        a = null;
        System.out.println(b[0]);
        b = null;
        System.out.println("Khong con ai giu mang");
    }
}
```

```text
1
Khong con ai giu mang
```

Sau `a = null`, mảng vẫn sống vì còn `b`. Chỉ sau `b = null` nó mới **đủ điều kiện** được dọn. `System.gc()` chỉ là lời đề nghị, không phải lệnh bắt buộc.

:::figure v1-3-5-h4
a=null chưa làm h1 đủ điều kiện GC vì b còn trỏ h1. Chỉ sau b=null, và nếu không có gốc khác giữ h1, nó mới có thể được thu gom.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Mọi giá trị nguyên thủy đều ở trên stack. **Đúng:** Trong hình, số nằm trong một mảng được vẽ cùng mảng ở vùng heap.
- **Sai:** Đổi tham số sang mảng mới thì biến bên ngoài cũng đổi theo. **Đúng:** Hàm nhận bản sao của mũi tên. Gán lại chỉ đổi mũi tên trong hàm.
- **Sai:** Gán `null` là máy dọn đối tượng ngay. **Đúng:** Cần xem còn ai giữ đối tượng không. Ta không biết chính xác lúc máy dọn nó.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Biến tham chiếu / đối tượng | Ô giữ giá trị dẫn tới đối tượng / thực thể có trạng thái. |
| Mutation / reassignment | Đổi trạng thái đối tượng / đổi giá trị trong ô biến. |
| Frame kết thúc / đối tượng không còn reachable | Kết thúc lời gọi / không còn đường từ mọi gốc sống. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Bản sao số nguyên {level=2 dang=D1}
Thực hiện a=4, b=a rồi b=9.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 4,
            b = a;
        b = 9;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
4 9
```

**Nhận dạng.** Ở đây ta chép một số.

**Giải.**

1. `b` nhận bản sao của 4.
2. Đổi `b` sang 9 chỉ ghi vào ô thứ hai.

**Kiểm tra.** Ô `a` không nhận thêm lần gán nào.

**Đáp số.** a bằng `4`, b bằng `9`.
:::

:::

:::example Ví dụ 2 — Hai alias của một mảng {level=2 dang=D2}
Hãy vẽ các mũi tên rồi đoán kết quả in.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 2, 6 };
        int[] b = a;
        b[0] = 7;
        System.out.print(a[0] + " " + b[0]);
    }
}
```

:::solution
```text
7 7
```

**Nhận dạng.** Hai tên đang mở cùng mảng.

**Giải.**

1. Sau `b = a`, vẽ hai mũi tên chụm vào dãy 2, 6.
2. Thay phần tử đầu qua `b` nên dãy chung thành 7, 6.

**Kiểm tra.** Đọc từ bất kỳ tên nào cũng đi tới cùng ô đầu.

**Đáp số.** a[0] và b[0] cùng bằng `7`.
:::

:::

:::example Ví dụ 3 — Gán lại tham chiếu {level=2 dang=D3}
Hãy vẽ các mũi tên rồi đoán kết quả in.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 3 };
        int[] b = a;
        b = new int[] { 8 };
        System.out.print(a[0] + " " + b[0]);
    }
}
```

:::solution
```text
3 8
```

**Nhận dạng.** Nhìn chỗ xuất hiện từ khóa `new`.

**Giải.**

1. Ban đầu cả hai cùng dẫn tới mảng chứa 3.
2. `new` tạo mảng chứa 8. Chỉ `b` nhận mũi tên tới mảng mới.

**Kiểm tra.** Bây giờ phải vẽ hai hình mảng riêng.

**Đáp số.** `3` và `8`.
:::

:::

:::example Ví dụ 4 — Tham số int {level=2 dang=D4}
change nhận một int rồi gán tham số thành 99. Biến của người gọi có đổi không?

```java run
public class Main {

    static void change(int x) {
        x = 99;
    }

    public static void main(String[] args) {
        int n = 5;
        change(n);
        System.out.print(n);
    }
}
```

:::solution
```text
5
```

**Nhận dạng.** Tham số là ô riêng trong hàm.

**Giải.**

1. Khi gọi, số 5 được chép từ `n` sang `x`.
2. Hàm ghi 99 vào `x` rồi kết thúc. Khung chứa `x` được bỏ đi.

**Kiểm tra.** Lệnh in ngoài hàm đọc `n`, không đọc `x`.

**Đáp số.** Biến n của người gọi vẫn bằng `5`.
:::

:::

:::example Ví dụ 5 — Tham số mảng: sửa rồi gán lại {level=2 dang=D5}
change(p) sửa ô 0 thành 9 rồi cho p trỏ mảng mới.

```java run
public class Main {

    static void change(int[] p) {
        p[0] = 9;
        p = new int[] { 4 };
    }

    public static void main(String[] args) {
        int[] a = { 1 };
        change(a);
        System.out.print(a[0]);
    }
}
```

:::solution
```text
9
```

**Nhận dạng.** Trong hàm có hai việc rất khác nhau.

**Giải.**

1. `p[0] = 9` đi theo mũi tên tới mảng chung và thay số đầu.
2. Gán lại `p` chỉ đổi hướng mũi tên trong hàm. Biến `a` bên ngoài vẫn chỉ vào mảng vừa sửa.

**Kiểm tra.** Lần theo `a` sau khi hàm kết thúc, bạn không tới mảng chứa 4.

**Đáp số.** a[0] bằng `9`.
:::

:::

:::example Ví dụ 6 — Đặt một alias thành null {level=2 dang=D6}
Hãy vẽ các mũi tên rồi đoán kết quả in.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 6 };
        int[] b = a;
        a = null;
        System.out.print(b[0]);
    }
}
```

:::solution
```text
6
```

**Nhận dạng.** Một trong hai mũi tên bị xóa.

**Giải.**

1. `a = null` bỏ đường đi từ `a`.
2. `b` vẫn dẫn tới mảng chứa 6 nên lệnh đọc còn hợp lệ.

**Kiểm tra.** Không thể kết luận mảng được dọn khi vẫn còn dùng qua `b`.

**Đáp số.** In 6. Mảng vẫn dùng được.
:::

:::

:::example Ví dụ 7 — Mỗi lời gọi có frame riêng {level=2 dang=D7}
main gọi f(3); f gọi g(3) rồi cộng 1.

```java run
public class Main {

    static int g(int y) {
        return y * 2;
    }

    static int f(int x) {
        return g(x) + 1;
    }

    public static void main(String[] args) {
        System.out.print(f(3));
    }
}
```

:::solution
```text
7
```

**Nhận dạng.** Tính từ lời gọi nằm sâu nhất.

**Giải.**

1. Trong `g`, lấy 3 nhân 2 được 6. Trả 6 cho `f`.
2. Hàm `f` cộng thêm 1 rồi trả 7 cho `main`.

**Kiểm tra.** Tại lúc `g` đang làm việc, cả `main` và `f` đều đang chờ.

**Đáp số.** In 7. Lúc sâu nhất có ba khung của các hàm đang xét.
:::

:::

:::example Ví dụ 8 — Gọi phương thức qua null {level=2 dang=D8}
String s=null; sau đó gọi s.length().

```java run
public class Main {

    public static void main(String[] args) {
        String s = null;
        System.out.print(s.length());
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "s" is null
	at Main.main(Main.java:5)
```

**Nhận dạng.** Biến không dẫn tới chuỗi nào.

**Giải.**

1. `s` đang là `null`, khác với một chuỗi có độ dài 0.
2. Java không tìm được đối tượng để thực hiện `length()`.

**Kiểm tra.** Kiểm tra `s != null` trước khi gọi nếu đầu vào có thể vắng.

**Đáp số.** `NullPointerException`
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Vẽ mỗi lời gọi trên một khung riêng.
2. Vẽ một hình cho mỗi mảng hoặc đối tượng được tạo.
3. Khi gán hoặc truyền tham số, chép số hoặc vẽ thêm mũi tên.
4. Phân biệt thay nội dung tại đầu mũi tên với đổi hướng mũi tên.
5. Khi hàm xong, bỏ khung rồi lần theo những đường còn dùng.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Vẽ mũi tên {level=1}
Không chạy máy, cho biết in ra gì. Vẽ hộp và mũi tên ra giấy.

```java
int[] p = { 1, 2, 3 };

int[] q = p;

int[] r = { 1, 2, 3 };

q[1] = 20;

System.out.println(p[1] + " " + r[1]);

System.out.println((p == q) + " " + (p == r));
```

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int[] p = { 1, 2, 3 };
        int[] q = p;
        int[] r = { 1, 2, 3 };
        q[1] = 20;
        System.out.println(p[1] + " " + r[1]);
        System.out.println((p == q) + " " + (p == r));
    }
}
```

```text
20 2
true false
```

`p` và `q` cùng chỉ một mảng. `r` chỉ một mảng khác, dù lúc đầu nội dung giống nhau. `==` so mũi tên nên `p == r` là `false`.
:::
:::

:::exercise Bài 2. Hàm này có đổi được không? {level=2}
Bạn viết hàm đổi chỗ hai số. Vì sao nó không có tác dụng? Viết bản đổi chỗ hai ô trong mảng cho đúng.

```java
static void swap(int a, int b) {
    int t = a;
    a = b;
    b = t;
}
```

:::hint
`a` và `b` là bản sao trên khung của `swap`. Hàm xong thì khung biến mất. Hàm cần nhận thứ gì để sửa được dữ liệu của nơi gọi?
:::

:::solution
```java run
public class Main {

    static void swap(int[] arr, int i, int j) {
        int t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
    }

    public static void main(String[] args) {
        int[] data = { 3, 8 };
        swap(data, 0, 1);
        System.out.println(data[0] + " " + data[1]);
    }
}
```

```text
8 3
```

Hàm nhận bản sao mũi tên, đi theo nó tới mảng thật rồi sửa trong đó.
:::
:::

:::exercise Bài 3. Bao nhiêu mảng còn dùng được? {level=3}
Sau đoạn này, có mấy mảng đã được tạo và mấy mảng đủ điều kiện dọn?

```java
int[] a = new int[2];

int[] b = new int[3];

a = b;

b = new int[4];

a = null;
```

:::solution
Tạo **ba** mảng (2, 3, 4 ô).

- `a = b`: không còn ai chỉ vào mảng 2 ô → đủ điều kiện dọn.
- `b = new int[4]`: mảng 3 ô vẫn còn `a` giữ.
- `a = null`: mảng 3 ô mất mũi tên cuối cùng → đủ điều kiện dọn.

Vậy **hai** mảng đủ điều kiện dọn, mảng 4 ô vẫn được `b` giữ.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
`b = a` với mảng có tự chép từng phần tử không?

:::answer Không
Nó chép đường tới mảng. Cả hai vẫn dùng chung một mảng.
:::

:::
:::quiz Câu 2
Hai tên cùng trỏ tới mảng có ô đầu là 2. Tăng ô đó qua tên thứ hai, tên đầu đọc được gì?

:::answer 3
Có một ô duy nhất. Sau khi tăng, ô đó giữ 3.
:::

:::
:::quiz Câu 3
Đổi tham số `p` sang mảng mới trong hàm có đổi biến ở nơi gọi không?

:::answer Không
Lệnh chỉ ghi lại mũi tên trong khung của hàm.
:::

:::
:::quiz Câu 4
Khi một biến hết phạm vi, đối tượng có được dọn ngay không?

:::answer Không bảo đảm
Có thể còn đường khác tới nó. Ngay cả khi không còn đường giữ nó sống, thời điểm dọn vẫn chưa biết.
:::

:::
:::quiz Câu 5
Có phải mọi số nguyên đều nằm trong khung lời gọi không?

:::answer Không
Số nguyên có thể là phần tử mảng hoặc thuộc tính của đối tượng trong vùng heap.
:::

:::
:::quiz Câu 6
Hai lần gọi cùng phương thức có khung riêng không?

:::answer Có, trong mô hình máy ảo
Mỗi lần có tham số và biến riêng. Máy có thể tối ưu cách lưu mà vẫn giữ hành vi này.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Quy tắc | Mô hình |
|---|---|
| Gán và truyền tham số | Luôn sao chép giá trị |
| new | Tạo đối tượng mới về mặt ngữ nghĩa |
| Aliasing | Nhiều tham chiếu cùng tới một đối tượng |
| GC | Unreachable → có thể đủ điều kiện thu gom, không bảo đảm ngay |
| Local primitive | Vẽ giá trị trực tiếp trong frame |
| Field/phần tử mảng | Thuộc trạng thái đối tượng |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| call stack | ngăn xếp lời gọi |
| stack frame | khung ngăn xếp |
| heap | vùng nhớ đối tượng |
| reference | tham chiếu |
| aliasing | dùng chung đối tượng qua bí danh |
| reachability | khả năng đi tới từ gốc sống |
| garbage collection | thu gom rác |
| pass by value | truyền theo giá trị |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Khi nào cả hai biến cùng thấy số mới?
**Điều kiện.** Hai biến `a` và `b` đang trỏ tới cùng một đối tượng có thể sửa. Bạn thay một thuộc tính hoặc phần tử bên trong và cả hai vẫn trỏ tới đó.

**Kết luận.** Đọc qua tên nào cũng thấy nội dung đã sửa. Nếu chỉ đổi riêng biến `a` sang đối tượng khác, biến `b` vẫn giữ mũi tên cũ.

**Nếu bỏ điều kiện.** Biến số nguyên giữ bản sao của số. Với chuỗi, hàm đổi chữ hoa cũng không sửa trực tiếp chuỗi ban đầu.
:::

:::proof Giải thích quy tắc
Hãy đếm số bảng trên hình. Một bảng chung chỉ có một ô đầu, dù có nhiều cách đi tới ô đó.
:::
:::

:::recall Dùng lại kiến thức
Biến ở [[v1-3-1]] và String bất biến ở [[v1-3-3]]. Chi tiết tham số và đệ quy sẽ dùng lại mô hình này ở [[v1-6-2]] và [[v1-6-4]].
:::

## Nguồn đối chiếu

- [JVMS21 §2.5–2.6](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Primitive/reference](https://java-programming.mooc.fi/part-5/3-primitive-and-reference-variables/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 5.2](https://math.hws.edu/javanotes/c5/s2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
