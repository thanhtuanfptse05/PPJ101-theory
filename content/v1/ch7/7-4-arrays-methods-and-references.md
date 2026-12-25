---
id: v1-7-4
section: "7.4"
vol: 1
chapter: 7
title: Arrays Methods and References
titleVi: Mảng, phương thức và bí danh
sessions: [35]
clo: [CLO3, CLO7, CLO10]
exams: [PT2, PE]
tag: core
prereq: [v1-7-3]
next: [v1-8-1]
---

# 7.4 Mảng, phương thức và bí danh (Arrays Methods and References)

## Thử ngay · Bạn mình có đang sửa cùng túi hàng?

Túi hàng ghi số lượng [2, 3]. Bạn đưa nó cho bạn mình, rồi người đó sửa số đầu thành 5. Túi bạn đang giữ có đổi theo không?

```java
public class Main {

    public static void main(String[] args) {
        int[] bag = { 2, 3 };
        int[] friendBag = bag;
        friendBag[0] = 5;
        System.out.println(bag[0]);
        System.out.println(friendBag[0]);
    }
}
```

```text
5
5
```

friendBag = bag chỉ chép tham chiếu, không tạo mảng mới. Hai biến cùng dẫn tới một mảng.

friendBag[0] = 5 sửa đúng ô mà bag[0] cũng đọc. Hai dòng cùng in 5 vì có một mảng chung, không phải hai bản sao tự đồng bộ.

**Thử sửa.** Đổi `int[] friendBag = bag;` thành `int[] friendBag = bag.clone();`. Nếu đưa bản sao, bag của bạn còn đổi theo không?

```text
2
5
```

clone() tạo mảng int mới và chép các số sang. Sửa friendBag chỉ sửa bản sao; bag giữ 2. Đây là khác biệt giữa chép tham chiếu với chép các ô dữ liệu.

:::summary Bài này giúp bạn làm gì?
Bạn sẽ biết vì sao sửa một ô qua tham số có thể đổi mảng bên gọi, nhưng gán tham số sang mảng mới thì không. Java luôn truyền giá trị; với mảng, giá trị được chép là tham chiếu. Vẽ riêng biến và đối tượng sẽ giúp bạn nhìn rõ.
:::

:::goals Học xong, bạn tự làm được
- Vẽ hai biến cùng trỏ đến một mảng.
- Phân biệt sửa ô, gán lại tham số và trả mảng mới.
- Đảo mảng và kiểm tác dụng phụ, mảng rỗng, một ô.
:::

:::intuition Hình dung trước khi đọc tên gọi
Bạn và bạn mình có hai tờ giấy ghi cùng địa chỉ nhà. Sửa đồ trong nhà thì cả hai thấy; người kia đổi địa chỉ trên tờ giấy của họ thì tờ của bạn không đổi. Hãy dùng hình dung đó để theo dõi tham chiếu.
:::

## 1. Gán mảng không tạo mảng mới

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = { 1, 2, 3 };
        int[] b = a;
        b[0] = 99;
        System.out.println("a: " + Arrays.toString(a));
        System.out.println("cung mot mang? " + (a == b));
    }
}
```

```text
a: [99, 2, 3]
cung mot mang? true
```

Biến mảng chỉ giữ **mũi tên** (xem [[v1-3-5]]). `b = a` chép mũi tên, nên có hai tên cho **một** mảng. Trong trình chạy từng dòng, cả hai cùng mang nhãn `#1`.

:::figure v1-7-4-h1
Sửa b[0] cập nhật ô của A; a vẫn nhìn cùng ô đó.
:::

So sánh hai mảng:

| Viết | Hỏi gì |
|---|---|
| `a == b` | có phải cùng một mảng? |
| `Arrays.equals(a, b)` | nội dung có giống nhau? |

`a.equals(b)` với mảng thì giống hệt `==`, không so nội dung.

## 2. Đưa mảng vào phương thức

```java run
import java.util.Arrays;

public class Main {

    static void clearFirst(int[] arr) {
        arr[0] = 0;
    }

    static void makeNew(int[] arr) {
        arr = new int[] { 7, 7, 7 };
        System.out.println("  trong ham: " + Arrays.toString(arr));
    }

    public static void main(String[] args) {
        int[] data = { 5, 6, 7 };
        clearFirst(data);
        System.out.println("sau clearFirst: " + Arrays.toString(data));
        makeNew(data);
        System.out.println("sau makeNew   : " + Arrays.toString(data));
    }
}
```

```text
sau clearFirst: [0, 6, 7]
  trong ham: [7, 7, 7]
sau makeNew   : [0, 6, 7]
```

- `clearFirst` đi theo mũi tên tới mảng thật và sửa ô 0. Bên ngoài thấy ngay.
- `makeNew` xoay mũi tên của riêng nó sang mảng mới. `data` vẫn chỉ mảng cũ.

:::figure v1-7-4-h2
Hai frame có hai biến riêng nhưng đối tượng heap chung.
:::

:::figure v1-7-4-h3
Theo mũi tên a ở hộp đầu; phép gán p không đụng biến a.
:::

## 3. Ba cách tạo bản sao thật

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = { 1, 2, 3 };
        int[] byLoop = new int[a.length];
        for (int i = 0; i < a.length; i++) {
            byLoop[i] = a[i];
        }
        int[] byClone = a.clone();
        int[] bigger = Arrays.copyOf(a, 5);
        a[0] = 99;
        System.out.println("goc    " + Arrays.toString(a));
        System.out.println("vong   " + Arrays.toString(byLoop));
        System.out.println("clone  " + Arrays.toString(byClone));
        System.out.println("copyOf " + Arrays.toString(bigger));
    }
}
```

```text
goc    [99, 2, 3]
vong   [1, 2, 3]
clone  [1, 2, 3]
copyOf [1, 2, 3, 0, 0]
```

`Arrays.copyOf(a, 5)` tạo mảng dài 5, chép 3 số đầu, phần còn lại là 0. Đây cũng là cách “nới rộng” mảng: tạo mảng lớn hơn rồi chép sang.

Với mảng **đối tượng**, các cách trên chỉ chép mũi tên tới từng đối tượng (shallow copy). Hai mảng riêng, nhưng cùng trỏ tới những đối tượng cũ.

## 4. Trả mảng về từ phương thức

Kết quả là nhiều giá trị thì trả cả một mảng. Ví dụ lọc các số chẵn. Vì mảng không co giãn nên phải biết trước cần mấy ô: **đếm trước, chép sau**.

```java run
import java.util.Arrays;

public class Main {

    static int[] evens(int[] a) {
        int count = 0;
        for (int x : a) {
            if (x % 2 == 0) count++;
        }
        int[] result = new int[count];
        int pos = 0;
        for (int x : a) {
            if (x % 2 == 0) {
                result[pos] = x;
                pos++;
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[] data = { 3, 8, 5, 2, 6 };
        System.out.println(Arrays.toString(evens(data)));
        System.out.println("goc giu nguyen: " + Arrays.toString(data));
    }
}
```

```text
[8, 2, 6]
goc giu nguyen: [3, 8, 5, 2, 6]
```

`pos` là vị trí ghi tiếp theo trong `result`. Nó chỉ tăng khi có số được ghi, nên khác với chỉ số đang đọc.

:::remember Nói rõ trong hợp đồng
Người gọi cần biết phương thức **sửa mảng đưa vào** hay **trả mảng mới**. Đặt tên giúp ích: `sort(a)` gợi ý sửa tại chỗ, `sorted(a)` gợi ý trả bản mới.
:::

## 5. Đảo mảng tại chỗ

Đổi ô đầu với ô cuối, rồi tiến dần vào giữa. Dừng khi hai tay gặp nhau.

```java run
import java.util.Arrays;

public class Main {

    static void reverse(int[] a) {
        int left = 0;
        int right = a.length - 1;
        while (left < right) {
            int temp = a[left];
            a[left] = a[right];
            a[right] = temp;
            left++;
            right--;
        }
    }

    public static void main(String[] args) {
        int[] a = { 1, 2, 3, 4, 5 };
        reverse(a);
        System.out.println(Arrays.toString(a));
    }
}
```

```text
[5, 4, 3, 2, 1]
```

| Lượt | left | right | Mảng sau lượt |
|---|---|---|---|
| 1 | 0 | 4 | 5 2 3 4 1 |
| 2 | 1 | 3 | 5 4 3 2 1 |
| dừng | 2 | 2 | ô giữa giữ nguyên |

:::figure v1-7-4-h4
Sau mỗi lượt, hai ô ngoài vùng còn lại đã ở vị trí đích.
:::

:::wrong Đổi chỗ mà chạy hết mảng
Nếu viết `for (int i = 0; i < a.length; i++)` rồi đổi `a[i]` với `a[a.length - 1 - i]`, nửa đầu đảo đúng, nửa sau lại **đảo ngược trở về** như cũ. Chỉ chạy tới `a.length / 2`.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Gọi tham số mảng là truyền tham chiếu. **Hãy sửa thế này:** Nói truyền giá trị; giá trị ở đây là một tham chiếu được chép.
- **Dễ viết nhầm:** Nghĩ b = a tạo dữ liệu độc lập. **Hãy sửa thế này:** Dùng clone hoặc copyOf khi cần các ô int độc lập.
- **Dễ viết nhầm:** Ghi hai ô đổi chỗ mà không giữ số cũ. **Hãy sửa thế này:** Lưu một ô vào biến tạm trước.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| b=a / b=a.clone() | Cùng mảng / mảng mới với cùng dữ liệu int. |
| p[i]=x / p=new T[n] | Sửa đối tượng / đổi biến p. |
| In-place / new result | Sửa dữ liệu đầu vào / trả đối tượng mới theo hợp đồng. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Bí danh sửa cùng ô {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 3, 7 };
        int[] b = a;
        b[0] = 8;
        System.out.println(a[0]);
        System.out.print(a == b);
    }
}
```

:::solution
```text
8
true
```

a và b cùng trỏ [3, 7]. Ghi b[0] = 8 đổi ô 0 chung nên a[0] là 8. == trả true vì hai biến vẫn dẫn tới cùng một mảng.

**Kết quả để đối chiếu.** Chương trình in: `8` rồi `true`.
:::

:::

:::example Ví dụ 2 — Sửa qua tham số {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static void change(int[] p) {
        p[0] = 12;
    }

    public static void main(String[] args) {
        int[] a = { 3 };
        change(a);
        System.out.print(a[0]);
    }
}
```

:::solution
```text
12
```

p là biến mới nhưng trỏ đúng mảng a đang giữ. p[0] = 12 sửa ô chung; khi phương thức kết thúc, a đọc được 12.

**Kết quả để đối chiếu.** Chương trình in: `12`.
:::

:::

:::example Ví dụ 3 — Gán lại tham số {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static void reset(int[] p) {
        p = new int[] { 12 };
    }

    public static void main(String[] args) {
        int[] a = { 3 };
        reset(a);
        System.out.print(a[0]);
    }
}
```

:::solution
```text
3
```

p ban đầu dẫn tới A chứa 3. new tạo B chứa 12 và gán riêng p trỏ B. Không lệnh nào gán a nên a vẫn đọc 3 trong A.

**Kết quả để đối chiếu.** Chương trình in: `3`.
:::

:::

:::example Ví dụ 4 — Sao chép int[] {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = { 2, 5 };
        int[] b = a.clone();
        b[0] = 9;
        System.out.println(Arrays.toString(a));
        System.out.print(Arrays.toString(b));
    }
}
```

:::solution
```text
[2, 5]
[9, 5]
```

clone tạo mảng B khác A. Chúng có các số bằng nhau lúc đầu, nhưng không phải cùng ô. Ghi b[0] chỉ đổi B, nên a còn [2, 5] và b thành [9, 5].

**Kết quả để đối chiếu.** Chương trình in: `[2, 5]` rồi `[9, 5]`.
:::

:::

:::example Ví dụ 5 — Trả mảng mới {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    static int[] doubled(int[] a) {
        int[] r = new int[a.length];
        for (int i = 0; i < a.length; i++) r[i] = 2 * a[i];
        return r;
    }

    public static void main(String[] args) {
        int[] a = { 2, 5 };
        int[] b = doubled(a);
        System.out.println(Arrays.toString(a));
        System.out.print(Arrays.toString(b));
    }
}
```

:::solution
```text
[2, 5]
[4, 10]
```

r là mảng mới. Mỗi ô r[i] nhận 2 * a[i]; không lệnh nào ghi a[i]. b giữ kết quả trả về nên b có [4, 10], còn a giữ [2, 5].

**Kết quả để đối chiếu.** Chương trình in: `[2, 5]` rồi `[4, 10]`.
:::

:::

:::example Ví dụ 6 — Đảo tại chỗ {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    static void reverse(int[] a) {
        for (int l = 0, r = a.length - 1; l < r; l++, r--) {
            int t = a[l];
            a[l] = a[r];
            a[r] = t;
        }
    }

    public static void main(String[] args) {
        int[] a = { 2, 6, 8, 9 };
        reverse(a);
        System.out.print(Arrays.toString(a));
    }
}
```

:::solution
```text
[9, 8, 6, 2]
```

Lượt đầu đổi ô 0 và 3: được [9, 6, 8, 2]. Lượt sau đổi ô 1 và 2: được [9, 8, 6, 2]. Biến tạm giữ số cũ để không bị mất khi ghi đè.

**Kết quả để đối chiếu.** Chương trình in: `[9, 8, 6, 2]`.
:::

:::

:::example Ví dụ 7 — Mảng rỗng và một ô {level=2 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    static void reverse(int[] a) {
        for (int l = 0, r = a.length - 1; l < r; l++, r--) {
            int t = a[l];
            a[l] = a[r];
            a[r] = t;
        }
    }

    public static void main(String[] args) {
        int[] a = {},
            b = { 7 };
        reverse(a);
        reverse(b);
        System.out.println(Arrays.toString(a));
        System.out.print(Arrays.toString(b));
    }
}
```

:::solution
```text
[]
[7]
```

Mảng rỗng có left = 0, right = -1 nên không vào vòng. Mảng một ô có cả hai bằng 0 cũng không vào. Hai mảng giữ nguyên mà không cần đọc chỉ số ngoài miền.

**Kết quả để đối chiếu.** Chương trình in: `[]` rồi `[7]`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Đặt tên A, B cho đối tượng, tách khỏi tên biến a, p.
2. Sau phép gán biến, vẽ mũi tên; chưa có thao tác tạo thì đừng vẽ thêm mảng.
3. Khi gọi phương thức, tạo khung mới và chép giá trị tham số.
4. Mỗi lệnh hỏi: sửa ô, đổi mũi tên hay tạo đối tượng?
5. Kiểm qua mọi biến cùng trỏ đối tượng và thử rỗng, một ô.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đoán kết quả {level=1}
```java
static void f(int[] x) {
    x[1] = 50;
    x = new int[] { 9, 9 };
    x[0] = 70;
}

// main
int[] a = { 1, 2 };

f(a);

System.out.println(a[0] + " " + a[1]);
```

:::solution
```java run
public class Main {

    static void f(int[] x) {
        x[1] = 50;
        x = new int[] { 9, 9 };
        x[0] = 70;
    }

    public static void main(String[] args) {
        int[] a = { 1, 2 };
        f(a);
        System.out.println(a[0] + " " + a[1]);
    }
}
```

```text
1 50
```

`x[1] = 50` sửa mảng thật. Sau đó `x` chỉ sang mảng khác nên `x[0] = 70` không ảnh hưởng `a`.
:::
:::

:::exercise Bài 2. Nối hai mảng {level=2}
Viết `static int[] concat(int[] a, int[] b)`. `{1, 2}` và `{3, 4, 5}` cho `{1, 2, 3, 4, 5}`.

:::hint
Ô thứ `i` của `b` rơi vào vị trí nào trong mảng kết quả?
:::

:::solution
```java run
import java.util.Arrays;

public class Main {

    static int[] concat(int[] a, int[] b) {
        int[] r = new int[a.length + b.length];
        for (int i = 0; i < a.length; i++) {
            r[i] = a[i];
        }
        for (int i = 0; i < b.length; i++) {
            r[a.length + i] = b[i];
        }
        return r;
    }

    public static void main(String[] args) {
        System.out.println(
            Arrays.toString(concat(new int[] { 1, 2 }, new int[] { 3, 4, 5 }))
        );
        System.out.println(Arrays.toString(concat(new int[0], new int[] { 7 })));
    }
}
```

```text
[1, 2, 3, 4, 5]
[7]
```
:::
:::

:::exercise Bài 3. Xoay mảng {level=3}
Viết `rotateRight(int[] a)` đẩy mọi phần tử sang phải một ô, phần tử cuối quay về đầu, sửa tại chỗ. `{1, 2, 3, 4}` thành `{4, 1, 2, 3}`.

:::hint
Cất phần tử cuối vào biến tạm. Rồi dời từng ô, nhưng nên đi từ trái hay từ **phải** để không ghi đè số chưa kịp chép?
:::

:::solution
```java run
import java.util.Arrays;

public class Main {

    static void rotateRight(int[] a) {
        if (a.length < 2) return;
        int last = a[a.length - 1];
        for (int i = a.length - 1; i > 0; i--) {
            a[i] = a[i - 1];
        }
        a[0] = last;
    }

    public static void main(String[] args) {
        int[] a = { 1, 2, 3, 4 };
        rotateRight(a);
        System.out.println(Arrays.toString(a));
    }
}
```

```text
[4, 1, 2, 3]
```

Đi từ trái sang thì `a[1] = a[0]` xóa mất số 2 trước khi nó được dời, và cả mảng thành số 1.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
a có [1], b = a rồi b[0] = 6. a[0] là gì?

:::answer 6
Là 6 vì chỉ có một mảng; b sửa đúng ô a cũng đọc.
:::
:::
:::quiz Câu 2
Gán p = new int[2] trong phương thức có đổi a bên gọi không?

:::answer Không
Không. p là biến riêng, không phải tên khác của biến a.
:::
:::
:::quiz Câu 3
a.clone() == a có đúng với mảng int khác null không?

:::answer false
Không. clone tạo đối tượng khác; == không so các số trong ô.
:::
:::
:::quiz Câu 4
Đảo [1, 2, 3] có cần đổi ô giữa không?

:::answer [3,2,1]
Không. Đổi hai đầu là được [3, 2, 1]; số 2 đã nằm đúng chỗ.
:::
:::
:::quiz Câu 5
Clone mảng Book có tự tạo các Book mới không?

:::answer Không
Không. Các ô mới vẫn chứa tham chiếu tới Book cũ; muốn đối tượng độc lập phải có cách sao riêng.
:::
:::
:::quiz Câu 6
Hai mảng riêng cùng có [1, 2]. Vì sao Arrays.equals có thể true mà == false?

:::answer Không
Một phép so nội dung các ô; phép kia hỏi cùng đối tượng. Hai câu hỏi khác nhau.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Lệnh | Điều xảy ra |
|---|---|
| b = a | Chép giá trị tham chiếu |
| change(a) | Tham số mới nhận bản sao giá trị |
| p[i] = x | Sửa đối tượng p đang trỏ |
| p = new int[n] | Chỉ gán riêng biến p |
| a.clone() | Tạo mảng mới, sao giá trị từng ô |
| Đảo tại chỗ | Đổi hai đầu khi left < right rồi tiến vào trong |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| alias | bí danh |
| pass by value | truyền theo giá trị |
| in-place | tại chỗ |
| shallow copy | sao chép nông |
| side effect | tác dụng phụ |
| stack frame | khung lời gọi |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** a trỏ mảng A khác null; p là tham số và ở thao tác đang xét vẫn trỏ A.

**Điều bạn có thể tin vào.** Ghi p[i] sửa ô trong A. Gán p sang B không đổi biến a bên gọi.

**Nếu làm sai điều kiện.** Không được nghĩ p = new int[3] trong reset(a) sẽ khiến a nhận mảng mới.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Vẽ a trong khung main và p trong khung của phương thức. Hai biến riêng có thể cùng dẫn tới A. Ghi p[i] đi theo mũi tên tới đối tượng; gán p chỉ đổi mũi tên của p. Khi phương thức kết thúc, a vẫn giữ giá trị riêng của nó.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-7-3]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part5.3](https://java-programming.mooc.fi/part-5/3-primitive-and-reference-variables/) — Đã mở: biến nguyên thủy, tham chiếu, phép gán và tham số.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
