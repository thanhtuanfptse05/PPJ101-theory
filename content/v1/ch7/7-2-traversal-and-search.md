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

:::intuition Hình dung trước khi đọc tên gọi
Tìm một thẻ trong chồng thẻ chưa sắp thì bạn phải xem từng thẻ. Một thẻ không trùng chỉ giúp loại nó, chưa cho phép kết luận các thẻ sau cũng không có. Đó là cách tìm kiếm tuần tự (linear search).
:::

## 1. Hai cách duyệt, hai mục đích

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = { 4, 7, 1 };
        for (int x : a) {
            x = x * 10;
        }
        System.out.println("for-each  : " + Arrays.toString(a));
        for (int i = 0; i < a.length; i++) {
            a[i] = a[i] * 10;
        }
        System.out.println("for chi so: " + Arrays.toString(a));
    }
}
```

```text
for-each  : [4, 7, 1]
for chi so: [40, 70, 10]
```

Trong for-each, `x` là **bản sao** của phần tử. Sửa `x` không đụng tới mảng. Muốn sửa ô thì phải viết `a[i] = ...`.

| Bạn cần | Dùng |
|---|---|
| Chỉ đọc từng giá trị | `for (int x : a)` |
| Biết vị trí, sửa ô, đi ngược, bỏ cách ô | `for (int i = 0; i < a.length; i++)` |

:::figure v1-7-2-h4
Chọn vòng theo thông tin bài toán cần, không theo thói quen.
:::

## 2. Tìm kiếm tuần tự: xem lần lượt từng ô

Tìm tên mình trong danh sách dán ở cổng trường: nhìn từ trên xuống, thấy thì dừng, xem hết mà không thấy thì biết là không có. Máy làm y như vậy.

```java run
public class Main {

    static int indexOf(int[] a, int key) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == key) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] ids = { 105, 220, 317, 220 };
        System.out.println("Tim 220: vi tri " + indexOf(ids, 220));
        System.out.println("Tim 999: vi tri " + indexOf(ids, 999));
    }
}
```

```text
Tim 220: vi tri 1
Tim 999: vi tri -1
```

Ba điểm cần để ý:

- Thấy thì `return i` ngay, nên trả về vị trí **đầu tiên**. Số 220 thứ hai không được xét tới.
- `return -1` nằm **sau** vòng lặp. Chỉ khi xem hết mới kết luận “không có”.
- −1 không thể là vị trí thật, nên dùng làm dấu hiệu “không tìm thấy”. Nơi gọi **phải kiểm** trước khi dùng làm chỉ số.

:::figure v1-7-2-h1
Dừng ở 1 dù vẫn có khóa 9 ở 3 vì hợp đồng yêu cầu vị trí đầu.
:::

:::wrong Vội kết luận không có
```java run
public class Main {

    static int indexOf(int[] a, int key) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == key) {
                return i;
            } else {
                return -1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(indexOf(new int[] { 105, 220, 317 }, 220));
    }
}
```

```text
-1
```
Ô đầu không phải 220 nên trả −1 luôn, chưa hề nhìn ô thứ hai. Giống như đọc tên đầu tiên trong danh sách rồi về. Đây là lỗi số một của bài tìm kiếm.
:::

:::figure v1-7-2-h3
Chú ý kết quả −1 nằm ngoài thân lặp.
:::

## 3. Tìm trong mảng chuỗi

Nhớ dùng `equals`:

```java run
public class Main {

    static int find(String[] names, String key) {
        for (int i = 0; i < names.length; i++) {
            if (names[i].equalsIgnoreCase(key)) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        String[] names = { "An", "Binh", "Chi" };
        int[] scores = { 7, 9, 6 };
        int pos = find(names, "binh");
        if (pos == -1) {
            System.out.println("Khong co ban nay");
        } else {
            System.out.println(names[pos] + " duoc " + scores[pos]);
        }
    }
}
```

```text
Binh duoc 9
```

Hai mảng `names` và `scores` đi song song: cùng một chỉ số là cùng một người. Vì vậy biết **vị trí** thì hữu ích hơn biết “có hay không”.

## 4. Các biến thể của tìm kiếm

```java run
public class Main {

    static boolean contains(int[] a, int key) {
        for (int x : a) {
            if (x == key) return true;
        }
        return false;
    }

    static int lastIndexOf(int[] a, int key) {
        for (int i = a.length - 1; i >= 0; i--) {
            if (a[i] == key) return i;
        }
        return -1;
    }

    static int countOf(int[] a, int key) {
        int count = 0;
        for (int x : a) {
            if (x == key) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        int[] a = { 5, 3, 5, 8, 5 };
        System.out.println(contains(a, 8) + " " + contains(a, 4));
        System.out.println(lastIndexOf(a, 5));
        System.out.println(countOf(a, 5));
    }
}
```

```text
true false
4
3
```

| Đề hỏi | Dừng sớm được không |
|---|---|
| Có hay không? | có, thấy là dừng |
| Vị trí đầu tiên? | có |
| Vị trí cuối cùng? | có, nếu đi từ cuối lên |
| Có mấy lần? | **không**, phải xem hết |

## 5. Mất bao lâu?

Với mảng n ô: may mắn thì thấy ngay ô đầu (1 lần so), xui nhất thì xem hết (n lần so). Mảng dài gấp đôi thì trường hợp xấu nhất lâu gấp đôi. Người ta viết là **O(n)**, đọc “ô lớn n”.

Vì sao chắc chắn hàm trả về vị trí **đầu tiên**? Mỗi khi máy đứng ở ô `i`, ta biết mọi ô từ 0 tới `i − 1` đều đã xem và không phải số cần tìm. Câu luôn đúng đó là bất biến của vòng lặp này.

:::figure v1-7-2-h2
Chỉ vùng bên trái đã bị loại; không suy luận về vùng chưa xét.
:::

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Duyệt xuôi {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 7, 2, 5 };
        for (int i = 0; i < a.length; i++) System.out.print(i + ":" + a[i] + " ");
    }
}
```

:::solution
```text
0:7 1:2 2:5
```

i lần lượt là 0, 1, 2 nên máy in cả nhãn ô và số trong ô. Khi i thành 3, điều kiện sai và không đọc a[3].

**Kết quả để đối chiếu.** Chương trình in: `0:7 1:2 2:5`.
:::

:::

:::example Ví dụ 2 — Duyệt ngược {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 7, 2, 5 };
        for (int i = a.length - 1; i >= 0; i--) System.out.print(a[i] + " ");
    }
}
```

:::solution
```text
5 2 7
```

Mảng dài 3 nên bắt đầu ở chỉ số 2. Máy đọc các ô 2, 1, 0 được 5, 2, 7. Sau đó i thành -1 và dừng.

**Kết quả để đối chiếu.** Chương trình in: `5 2 7`.
:::

:::

:::example Ví dụ 3 — Khóa ở đầu và trùng {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static int first(int[] a, int k) {
        for (int i = 0; i < a.length; i++) if (a[i] == k) return i;
        return -1;
    }

    public static void main(String[] args) {
        System.out.print(first(new int[] { 6, 3, 6 }, 6));
    }
}
```

:::solution
```text
0
```

Ngay ô 0 đã có số 6, nên hàm trả 0. Ô 2 cũng chứa 6 nhưng không cần xét vì đề hỏi lần đầu.

**Kết quả để đối chiếu.** Chương trình in: `0`.
:::

:::

:::example Ví dụ 4 — Không có và mảng rỗng {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static int first(int[] a, int k) {
        for (int i = 0; i < a.length; i++) if (a[i] == k) return i;
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(first(new int[] { 2, 8, 4 }, 9));
        System.out.print(first(new int[] {}, 9));
    }
}
```

:::solution
```text
-1
-1
```

Dãy [2, 8, 4] cần kiểm ba ô; mảng rỗng không kiểm ô nào. Cả hai đều không tìm ra 9 và đi tới return -1 sau vòng.

**Kết quả để đối chiếu.** Chương trình in: `-1` rồi `-1`.
:::

:::

:::example Ví dụ 5 — Đếm mọi lần trùng {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 2, 5, 2, 2 };
        int c = 0;
        for (int x : a) if (x == 2) c++;
        System.out.print(c);
    }
}
```

:::solution
```text
3
```

Ô 0, 2, 3 có giá trị 2 nên mỗi ô tăng c một lần. Ô 1 chứa 5 nên không tăng. Bạn phải đi hết vì đang đếm, không chỉ tìm một lần.

**Kết quả để đối chiếu.** Chương trình in: `3`.
:::

:::

:::example Ví dụ 6 — Phát hiện lỗi return sớm {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 1, 7 };
        int bad = -1;
        for (int i = 0; i < a.length; i++) {
            if (a[i] == 7) bad = i;
            break;
        }
        System.out.print(bad);
    }
}
```

:::solution
```text
-1
```

break nằm ngoài if nên luôn chạy trong lượt đầu. Giá trị 1 không trùng 7, bad chưa đổi khỏi -1 nhưng vòng đã thoát. Đặt break vào nhánh tìm thấy, hoặc return ngay khi trùng.

**Kết quả để đối chiếu.** Chương trình in: `-1`.
:::

:::

:::example Ví dụ 7 — Đếm phép so sánh {level=2 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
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
    }
}
```

:::solution
```text
2
3
```

Máy so 4, rồi 1, rồi 9: ba lần. Khóa nằm ở chỉ số 2 nên p bằng 2. break khiến ô cuối không được so.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `3`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chốt cần vị trí đầu, cuối hay số lần.
2. Quy định không thấy trả -1 và cách xử lý null.
3. Đi từng ô trong miền chỉ số đúng.
4. Chỉ dừng sớm nếu câu hỏi cho phép; đếm thì phải xem hết.
5. Thử khóa ở đầu, cuối, trùng, không có và mảng rỗng.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Có bạn nào trượt không? {level=1}
Viết `static boolean hasFail(int[] scores)` trả `true` nếu có ít nhất một điểm dưới 5.

:::solution
```java run
public class Main {

    static boolean hasFail(int[] scores) {
        for (int s : scores) {
            if (s < 5) {
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        System.out.println(hasFail(new int[] { 7, 4, 9 }));
        System.out.println(hasFail(new int[] { 7, 8 }));
        System.out.println(hasFail(new int[0]));
    }
}
```

```text
true
false
false
```

Mảng rỗng trả `false`: không có ai thì không có ai trượt.
:::
:::

:::exercise Bài 2. Mảng tăng dần? {level=2}
Viết `isSorted(int[] a)` cho biết mảng có không giảm dần từ trái sang phải không.

:::hint
So mỗi ô với ô **ngay sau** nó. Vòng lặp phải dừng ở đâu để `a[i + 1]` không ra ngoài mảng?
:::

:::solution
```java run
public class Main {

    static boolean isSorted(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            if (a[i] > a[i + 1]) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isSorted(new int[] { 1, 3, 3, 9 }));
        System.out.println(isSorted(new int[] { 1, 5, 4 }));
        System.out.println(isSorted(new int[] { 7 }));
    }
}
```

```text
true
false
true
```

Dừng ở `a.length - 1` vì có đọc ô `i + 1`. Đây là chỗ hay bị lỗi ra ngoài mảng.
:::
:::

:::exercise Bài 3. Phần tử trùng đầu tiên {level=3}
Trả về giá trị đầu tiên **xuất hiện lại** khi đọc từ trái sang. `{3, 5, 2, 5, 3}` cho 5. Không có thì trả −1 (dữ liệu toàn số dương).

:::hint
Với mỗi ô `i`, kiểm xem nó đã có trong các ô 0 tới `i − 1` chưa. Cần hai vòng lồng nhau.
:::

:::solution
```java run
public class Main {

    static int firstRepeat(int[] a) {
        for (int i = 1; i < a.length; i++) {
            for (int j = 0; j < i; j++) {
                if (a[j] == a[i]) {
                    return a[i];
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(firstRepeat(new int[] { 3, 5, 2, 5, 3 }));
        System.out.println(firstRepeat(new int[] { 1, 2, 3 }));
    }
}
```

```text
5
-1
```

`return` trong vòng trong thoát luôn cả hai vòng và cả phương thức. `break` thì chỉ thoát vòng trong.
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Mảng khác null; kiểm lần lượt từ 0; trả khi trùng và chỉ báo -1 sau vòng.

**Điều bạn có thể tin vào.** Nếu có kết quả, đó là vị trí trùng đầu. Nếu là -1, mọi ô đã được kiểm mà không trùng.

**Nếu làm sai điều kiện.** Với [1, 7], không được trả -1 chỉ vì ô 0 khác 7. Dùng i <= length cũng có thể đọc vượt biên.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Trước mỗi lượt, chỉ phần bên trái i đã được loại. Mỗi lượt loại thêm đúng một ô không trùng. Gặp khóa thì các ô nhỏ hơn đều đã loại; đi hết thì không còn ô chưa kiểm.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-7-1]].
:::

## Nguồn đối chiếu

- [Javanotes9 §7.2](https://math.hws.edu/javanotes/c7/s2.html) — Đã mở phần xử lý mảng và biên khi truy cập phần tử kề nhau.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
