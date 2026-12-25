---
id: v1-11-1
section: "11.1"
vol: 1
chapter: 11
title: API Documentation and Javadoc
titleVi: Đọc API và sinh Javadoc
sessions: [49]
clo: [CLO1, CLO2]
exams: [PT3]
tag: core
prereq: [v1-6-3, v1-8-4]
next: [v1-11-2]
---

# 11.1 Đọc API và sinh Javadoc (API Documentation and Javadoc)

## Thử ngay · Chuẩn bị đủ số cốc

Bạn định mời 3 người nhưng đang có kế hoạch dùng ít nhất 2 chiếc cốc. Ta muốn chọn số lớn hơn trong hai số. Trước khi chạy, bạn đoán chương trình sẽ in 2 hay 3?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int minimum = 2;
        int cups = Math.max(n, minimum);
        System.out.println("Can chuan bi: " + cups);
    }
}
```

```text
Can chuan bi: 3
```

- `n` giữ số khách: 3. `minimum` giữ số cốc tối thiểu: 2.
- `Math.max(n, minimum)` nhận hai số và trả số lớn hơn, nên `cups` nhận 3. Ta gọi hàm có sẵn, không phải tự viết phép so sánh.
- `println` ghép câu thông báo với giá trị của `cups`, rồi in ra một dòng. Trong tài liệu Java, bạn có thể tra `Math.max` để biết chính xác hàm nhận và trả kiểu gì.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Lúc này không có khách. Bạn đoán số cốc sẽ là 0 hay vẫn là 2?

```text
Can chuan bi: 2
```

Hàm chọn số lớn hơn giữa 0 và 2, nên vẫn trả 2. Đây là cách học tài liệu qua một câu hỏi cụ thể: “hàm này trả kết quả gì với hai giá trị tôi đưa vào?”.

:::summary Bài này giúp bạn làm được gì?
Khi cần một việc có sẵn như tìm số lớn hơn hoặc lấy phần tử trong danh sách, bạn có thể tra tài liệu Java thay vì đoán. Bài này chỉ bạn cách đọc đúng tên hàm, kiểu dữ liệu và điều kiện sử dụng. Sau đó, bạn viết chú thích để người khác cũng biết dùng hàm do mình tạo.
:::

:::goals Sau bài này, bạn có thể
- Tìm đúng trang tài liệu Java 21 cho việc đang cần.
- Đọc tên hàm, đầu vào, kết quả và trường hợp gây lỗi.
- Viết chú thích có @param, @return, @throws rồi tạo trang HTML bằng Javadoc.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Muốn dùng nồi cơm, bạn cần biết cho bao nhiêu gạo, bao nhiêu nước và bấm nút nào; không cần tháo nồi. Tài liệu lập trình cũng vậy: nó cho biết cách dùng một lớp hoặc hàm, phần mềm sẽ làm gì và khi nào cách dùng của bạn sai.
:::

## 1. Không ai nhớ hết, chỉ cần biết tra

Java có hàng nghìn lớp. Người đi làm lâu năm vẫn tra tài liệu mỗi ngày. Cách tìm nhanh nhất: gõ vào Google `java 21 ArrayList` và chọn trang của `docs.oracle.com`.

Kiểm địa chỉ có `/javase/21/` để đúng phiên bản. Mỗi trang lớp có ba phần:

1. **Mô tả** ở đầu: lớp dùng để làm gì.
2. **Method Summary**: bảng tên các phương thức, mỗi cái một dòng. Dùng Ctrl+F tìm ở đây.
3. **Method Details**: chi tiết từng phương thức. Bấm vào tên trong bảng để nhảy tới.

:::figure v1-11-1-h1
Nhìn từ tên lớp tới chi tiết hàm. Bảng tên hàm chỉ giúp tìm nhanh; điều kiện sử dụng nằm ở phần giải thích.
:::

## 2. Đọc một dòng khai báo

Trang `String` có dòng này:

```text
public String substring(int beginIndex, int endIndex)

Returns a string that is a substring of this string...

Parameters:  beginIndex - the beginning index, inclusive.
             endIndex - the ending index, exclusive.
Returns:     the specified substring.
Throws:      IndexOutOfBoundsException - if the beginIndex is negative, or ...
```

| Phần | Cho biết |
|---|---|
| `String` (trước tên) | kiểu trả về: phải **nhận** kết quả này |
| `substring` | tên |
| `(int beginIndex, int endIndex)` | cần đưa hai số nguyên |
| Không có `static` | gọi qua một chuỗi cụ thể: `s.substring(...)` |
| **inclusive** | có tính cả vị trí này |
| **exclusive** | **không** tính vị trí này |
| **Throws** | khi nào sẽ sập |

Đọc xong thì **viết ba dòng thử** để chắc mình hiểu đúng:

```java run
public class Main {

    public static void main(String[] args) {
        String s = "ABCDE";
        System.out.println(s.substring(1, 3));
        System.out.println("[" + s.substring(2, 2) + "]");
        System.out.println(s.substring(3, 9));
    }
}
```

```text
BC
[]
Exception in thread "main" java.lang.StringIndexOutOfBoundsException: Range [3, 9) out of bounds for length 5
	... (các dòng bên trong thư viện Java)
	at Main.main(Main.java:7)
```

Từ vựng hay gặp trong tài liệu:

| Tiếng Anh | Nghĩa |
|---|---|
| returns `-1` if no match | không thấy thì trả −1 |
| the first occurrence | lần xuất hiện đầu tiên |
| if the list is empty | nếu danh sách rỗng |
| otherwise | ngược lại |
| the specified element | phần tử được đưa vào |
| deprecated | đã lỗi thời, đừng dùng nữa |

## 3. static hay không, và nạp chồng

- Có `static`: gọi qua **tên lớp**. `static int max(int a, int b)` trong `Math` → `Math.max(3, 5)`.
- Không có: gọi qua **đối tượng**. `int size()` trong `ArrayList` → `list.size()`.

Cùng tên có thể xuất hiện nhiều lần với tham số khác nhau. `ArrayList` có hai bản `remove`:

| Khai báo | Làm gì | Trả về |
|---|---|---|
| `E remove(int index)` | xóa theo **vị trí** | phần tử vừa bị xóa |
| `boolean remove(Object o)` | xóa **giá trị** xuất hiện đầu tiên | có xóa được không |

```java run
import java.util.ArrayList;
import java.util.List;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>(List.of(10, 20, 30));
        Integer removed = a.remove(1);
        System.out.println("remove(1) tra ve " + removed + ", con " + a);
        boolean ok = a.remove(Integer.valueOf(30));
        System.out.println("remove(valueOf(30)) tra ve " + ok + ", con " + a);
    }
}
```

```text
remove(1) tra ve 20, con [10, 30]
remove(valueOf(30)) tra ve true, con [10]
```

`E` là chỗ trống cho kiểu phần tử. Với `ArrayList<Integer>` thì đọc `E` thành `Integer`.

:::figure v1-11-1-h2
Hai cách remove nhận kiểu đối số khác nhau. Hãy nhìn int hay Integer trước khi dự đoán phần tử bị xóa.
:::

## 4. Viết Javadoc cho code của mình

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(TimeUtil.toMinutes(1, 30));
        System.out.println(TimeUtil.toMinutes(0, 59));
    }
}

/** Các phép đổi thời gian. */
class TimeUtil {

    /**
     * Đổi giờ và phút ra tổng số phút.
     *
     * @param hours số giờ, từ 0 trở lên
     * @param minutes số phút, từ 0 đến 59
     * @return tổng số phút
     * @throws IllegalArgumentException nếu tham số ngoài khoảng cho phép
     */
    static int toMinutes(int hours, int minutes) {
        if (hours < 0 || minutes < 0 || minutes > 59) {
            throw new IllegalArgumentException(
                "Thoi gian sai: " + hours + ":" + minutes
            );
        }
        return hours * 60 + minutes;
    }
}
```

```text
90
59
```

Javadoc tốt cho người khác dùng được phương thức **mà không cần đọc code**. So sánh:

| Vô ích | Có ích |
|---|---|
| `@param minutes phút` | `@param minutes số phút, từ 0 đến 59` |
| `@return kết quả` | `@return vị trí đầu tiên, hoặc -1 nếu không có` |
| “Hàm này tính tổng” cho `sum` | “Mảng rỗng thì trả về 0” |

Hãy viết: đơn vị, giới hạn, `null` có được không, có **sửa** dữ liệu đưa vào không.

:::figure v1-11-1-h4
Mỗi lời hứa về đầu vào, kết quả hoặc lỗi nên gắn với một lần thử cụ thể.
:::

## 5. Sinh trang tài liệu HTML

```powershell
javadoc -encoding UTF-8 -docencoding UTF-8 -charset UTF-8 -d docs DocMath.java
```

Mở `docs/index.html`, bạn sẽ thấy trang giống hệt tài liệu Java chính thức. Lớp và phương thức phải `public` mới hiện ra. Thẻ ghi thiếu hoặc sai tên tham số thì `javadoc` cảnh báo.

Lưu ý: `javadoc` **không chạy** code. Nó không biết lời hứa trong chú thích có đúng không. Vẫn phải có ca thử cho từng lời hứa.

:::figure v1-11-1-h3
Có hai việc riêng: chạy mã để kiểm hành vi và tạo HTML để kiểm lời hướng dẫn. Cần cả hai.
:::

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Chọn trang mới nhất nhưng không nhìn phiên bản.
  **Cách nên làm:** Dùng tài liệu Java 21 và kiểm lại trên JDK 21 của bài học.
- **Cách dễ sai:** Cho rằng @throws tự chặn đầu vào sai.
  **Cách nên làm:** Đọc câu if/throw trong mã và chạy ca sai để kiểm.
- **Cách dễ sai:** Thấy có HTML là kết luận thuật toán đúng.
  **Cách nên làm:** Mở tài liệu xem, đồng thời giữ riêng các ca chạy để kiểm hành vi.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Signature / description | Kiểu và tên / ý nghĩa, miền và tác dụng phụ. |
| static / instance | Gọi qua lớp / gọi trên đối tượng. |
| @return / return | Tài liệu kết quả / lệnh thực sự trả kết quả. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Đọc số phần tử rồi lấy một ô {level=1 dang=D1}
Danh sách có hai tên. Ta muốn biết nó có bao nhiêu phần tử và tên ở vị trí 1 là gì.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<String> a = new ArrayList<>();
        a.add("Lua");
        a.add("Java");
        System.out.println(a.size());
        System.out.print(a.get(1));
    }
}
```

:::solution
```text
2
Java
```

**Cùng đọc mã.** Hãy đánh số ô từ 0 trước khi đọc lệnh get.

1. Sau hai lần add, danh sách có Lua ở ô 0 và Java ở ô 1.
2. size() trả 2 vì nó đếm số phần tử.
3. get(1) đọc ô thứ hai, nên lấy được Java.

**Tự đối chiếu.** Đếm hai tên bằng mắt rồi đối chiếu hai dòng được in. Đừng nhầm số phần tử với chỉ số ô cuối.

**Đáp số.** Hai dòng `2` và `Java`.
:::

:::

:::example Ví dụ 2 — Thử ngay một chỉ số sai {level=1 dang=D2}
Nếu danh sách có một tên mà bạn gọi get(size()), chuyện gì xảy ra?

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<String> a = new ArrayList<>();
        a.add("Java");
        System.out.print(a.get(a.size()));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IndexOutOfBoundsException: Index 1 out of bounds for length 1
	... (các dòng bên trong thư viện Java)
	at Main.main(Main.java:8)
```

**Cùng đọc mã.** size() trả số phần tử, không phải một ô có thể đọc.

1. Sau add, size() là 1.
2. Danh sách chỉ có ô 0; get(1) đọc ra ngoài.
3. Java ném IndexOutOfBoundsException trước khi có phần tử nào để in.

**Tự đối chiếu.** Sửa thử chỉ số thành 0 sẽ đọc được Java; giữ nguyên mã trong bài để quan sát lỗi.

**Đáp số.** `IndexOutOfBoundsException`.
:::

:::

:::example Ví dụ 3 — Hai cách gọi remove {level=2 dang=D3}
Ta thử xóa theo vị trí, rồi xóa theo giá trị trong danh sách [8,1,9].

```java run
import java.util.ArrayList;
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>(Arrays.asList(8, 1, 9));
        System.out.println(a.remove(1));
        System.out.println(a.remove(Integer.valueOf(8)));
        System.out.print(a);
    }
}
```

:::solution
```text
1
true
[9]
```

**Cùng đọc mã.** Nhìn kiểu đối số để biết đang chọn cách xóa nào.

1. remove(1) có đối số int: xóa ô 1 và trả số 1; danh sách còn [8,9].
2. Integer.valueOf(8) tạo giá trị kiểu Integer để chọn cách xóa theo đối tượng.
3. Số 8 được tìm thấy nên hàm trả true; danh sách còn [9].

**Tự đối chiếu.** Sau mỗi lệnh, tự viết lại danh sách còn lại rồi so với ba dòng in ra.

**Đáp số.** Ba dòng `1`, `true`, `[9]`.
:::

:::

:::example Ví dụ 4 — Gọi một hàm tĩnh {level=2 dang=D4}
Bạn có hai số 7 và 12, muốn lấy số lớn hơn.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 7,
            b = 12;
        int result = Math.max(a, b);
        System.out.print(result);
    }
}
```

:::solution
```text
12
```

**Cùng đọc mã.** Không cần tạo đối tượng Math; hãy gọi hàm qua tên lớp.

1. a và b đều là int nên Java chọn max(int, int).
2. Số lớn hơn là 12; kết quả được gán vào result.
3. Lệnh in chỉ đọc result chứ không thay đổi a hoặc b.

**Tự đối chiếu.** Đổi chỗ hai đối số thì số lớn hơn vẫn là 12.

**Đáp số.** `12`.
:::

:::

:::example Ví dụ 5 — Đọc lời hứa của hàm đổi thời gian {level=2 dang=D5}
Hàm toMinutes nhận giờ nguyên không âm. Hãy thử 0 giờ và 3 giờ.

```java run
public class Main {

    /**
     * Tính số phút của một số giờ nguyên không âm.
     * @param hours số giờ, phải không âm
     * @return số phút tương ứng
     * @throws IllegalArgumentException nếu hours âm
     */
    public static long toMinutes(int hours) {
        if (hours < 0) throw new IllegalArgumentException("hours < 0");
        return 60L * hours;
    }

    public static void main(String[] args) {
        System.out.println(toMinutes(0));
        System.out.print(toMinutes(3));
    }
}
```

:::solution
```text
0
180
```

**Cùng đọc mã.** Nhìn điều kiện đầu vào trước, rồi tính số phút.

1. 0 là đầu vào được phép; 0*60 bằng 0.
2. 3 giờ có 3*60=180 phút.
3. 60L làm phép nhân theo long ngay từ đầu, tránh tràn int trước khi trả kết quả.

**Tự đối chiếu.** Đọc phần @param và @return, rồi kiểm xem hai kết quả chạy có đúng lời mô tả không.

**Đáp số.** `0`, `180`.
:::

:::

:::example Ví dụ 6 — Thử điều kiện @throws {level=2 dang=D6}
Điều gì xảy ra khi đưa -1 giờ vào hàm?

```java run
public class Main {

    /**
     * Tính số phút của một số giờ nguyên không âm.
     * @param hours số giờ, phải không âm
     * @return số phút tương ứng
     * @throws IllegalArgumentException nếu hours âm
     */
    public static long toMinutes(int hours) {
        if (hours < 0) throw new IllegalArgumentException("hours < 0");
        return 60L * hours;
    }

    public static void main(String[] args) {
        System.out.print(toMinutes(-1));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException: hours < 0
	at Main.toMinutes(Main.java:10)
	at Main.main(Main.java:15)
```

**Cùng đọc mã.** Chú thích hứa ngoại lệ, còn câu if trong mã mới là phần thực hiện lời hứa.

1. hours<0 đúng khi hours=-1.
2. throw chạy trước phép nhân.
3. Hàm không trả -60 phút mà kết thúc bằng IllegalArgumentException.

**Tự đối chiếu.** Nếu mã trả một số âm thay vì báo lỗi, chú thích và mã đã mâu thuẫn.

**Đáp số.** `IllegalArgumentException`.
:::

:::

:::example Ví dụ 7 — Tự tạo trang hướng dẫn HTML {level=3 dang=D7}
Bạn muốn người khác đọc được cách dùng toMinutes mà không phải dò từng dòng cài đặt.

```java
/** Công cụ chuyển đổi thời gian nguyên. */
public class DocMath {

    /** Tạo đối tượng tiện ích; không cần dùng trong bài. */
    public DocMath() {}

    /**
     * Tính số phút của một số giờ nguyên không âm.
     * @param hours số giờ, phải không âm
     * @return số phút tương ứng
     * @throws IllegalArgumentException nếu hours âm
     */
    public static long toMinutes(int hours) {
        if (hours < 0) throw new IllegalArgumentException("hours < 0");
        return 60L * hours;
    }
}
```

```powershell
javac -encoding UTF-8 DocMath.java
javadoc -encoding UTF-8 -docencoding UTF-8 -charset UTF-8 -d docs DocMath.java
```

:::solution
**Cùng đọc mã.** Đây là thao tác tạo tài liệu, không phải thao tác chạy hàm.

1. Lưu toàn bộ lớp thành DocMath.java đúng tên lớp public.
2. Biên dịch để biết mã hợp lệ, rồi chạy lệnh javadoc đã ghi.
3. Mở docs/DocMath.html; tìm toMinutes và các mục đầu vào, kết quả, ngoại lệ.
4. Đối chiếu những mục ấy với các lần chạy 0, 3 và -1 ở trên.

**Tự đối chiếu.** Có file HTML chưa đủ: bạn cần mở xem nó và giữ các ca thử cho hành vi của hàm.

**Đáp số.** Có trang `docs/DocMath.html` mô tả phương thức và điều kiện hours<0.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Viết một câu về việc bạn cần, chẳng hạn “xóa ô thứ hai” hay “xóa số 1”.
2. Tìm lớp và phương thức trong tài liệu Java 21; đọc kiểu tham số để phân biệt các cách gọi.
3. Đọc đầu vào, kết quả và ngoại lệ; thử bằng một chương trình ngắn.
4. Với hàm tự viết, ghi mục đích và điều kiện bằng chú thích tài liệu.
5. Tạo HTML, mở xem và chạy các ca thử tương ứng với lời hứa trong chú thích.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Tra và thử {level=1}
Tra trang `String`, trả lời: `indexOf(String str, int fromIndex)` khác gì `indexOf(String str)`? Dùng nó để tìm vị trí chữ `a` **thứ hai** trong `"banana"`.

:::hint
Tìm chữ đầu tiên trước, rồi tìm tiếp bắt đầu từ vị trí ngay sau nó.
:::

:::solution
`fromIndex` là vị trí bắt đầu tìm.

```java run
public class Main {

    public static void main(String[] args) {
        String s = "banana";
        int first = s.indexOf("a");
        int second = s.indexOf("a", first + 1);
        System.out.println(first + " " + second);
    }
}
```

```text
1 3
```
:::
:::

:::exercise Bài 2. Viết Javadoc {level=2}
Viết Javadoc đầy đủ cho phương thức này, chú ý trường hợp không tìm thấy và mảng rỗng. Sau đó viết ca thử cho **từng** câu bạn hứa.

```java
static int indexOfMax(int[] a) {
    if (a.length == 0) return -1;
    int best = 0;
    for (int i = 1; i < a.length; i++) {
        if (a[i] > a[best]) best = i;
    }
    return best;
}
```

:::solution
```java run
public class Main {

    /**
     * Tìm vị trí của số lớn nhất.
     *
     * @param a mảng khác null, không bị thay đổi
     * @return vị trí nhỏ nhất chứa số lớn nhất, hoặc -1 nếu mảng rỗng
     */
    static int indexOfMax(int[] a) {
        if (a.length == 0) return -1;
        int best = 0;
        for (int i = 1; i < a.length; i++) {
            if (a[i] > a[best]) best = i;
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(indexOfMax(new int[] { 4, 9, 2 }) + " mong 1");
        System.out.println(
            indexOfMax(new int[] { 9, 4, 9 }) + " mong 0 (vi tri dau tien)"
        );
        System.out.println(indexOfMax(new int[0]) + " mong -1");
    }
}
```

```text
1 mong 1
0 mong 0 (vi tri dau tien)
-1 mong -1
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Danh sách có 3 phần tử thì get(3) có đọc được không?
:::answer Không
Không. Các ô là 0, 1, 2; số 3 là vị trí sau ô cuối, nên đây là lỗi vượt biên.
:::
:::
:::quiz Câu 2
remove(2) trên ArrayList<Integer> xóa số 2 hay xóa ô 2?
:::answer Ô 2
Đối số 2 có kiểu int nên lệnh xóa ô 2. Muốn tìm rồi xóa giá trị 2, hãy chọn cách gọi nhận Integer như ví dụ đã học.
:::
:::
:::quiz Câu 3
Math.max(4,9) trả số nào?
:::answer 9
Hàm chọn số lớn hơn giữa 4 và 9, nên trả 9; đây là hàm tĩnh, không cần new Math.
:::
:::
:::quiz Câu 4
Trong @param, bạn ghi tên gì?
:::answer Tên tham số trong khai báo
Ghi đúng tên tham số trong khai báo. Tên tự đặt khác đi sẽ không mô tả đúng ô đầu vào mà người đọc đang tra.
:::
:::
:::quiz Câu 5
Phương thức void có cần @return không?
:::answer Không
Không, vì nó không trả giá trị. Nếu nó in ra màn hình hoặc sửa một đối tượng, hãy mô tả tác dụng ấy trong phần lời dẫn.
:::
:::
:::quiz Câu 6
Nếu Javadoc đã tạo HTML nhưng giờ âm lại cho -120 phút, hàm có đúng lời hứa trên không?
:::answer Không
Không. HTML chỉ chép lời hướng dẫn; chương trình vẫn phải kiểm giờ âm và ném ngoại lệ đúng như đã ghi.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Cần biết | Đọc / làm |
|---|---|
| Đúng lớp | package + tên đầy đủ + phiên bản 21 |
| Đúng overload | Kiểu và thứ tự đối số |
| Tránh lỗi | Parameters, Throws, miền chỉ số |
| Hợp đồng | Mục đích, @param, @return, @throws |
| Sinh tài liệu | javadoc -d docs File.java |
| Xác nhận | Đọc HTML và chạy test độc lập |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| API | giao diện lập trình ứng dụng |
| signature | chữ ký |
| overload | nạp chồng |
| documentation comment | chú thích tài liệu |
| precondition | tiền điều kiện |
| return value | giá trị trả về |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Dùng hàm đúng theo điều nó hứa
**Khi nào dùng được?** Bạn đọc đúng phiên bản và đúng cách nhận tham số; đầu vào thỏa các điều kiện đã nêu. Nếu gọi hàm của đối tượng, đối tượng nhận không được null.

**Điều bạn có thể kết luận.** Bạn có thể dự đoán kết quả hoặc ngoại lệ dựa trên tài liệu, dù chưa đọc phần cài đặt bên trong.

**Thử bỏ một điều kiện xem sao.** Danh sách có 3 phần tử chỉ có ô 0, 1, 2: get(size()) vẫn vượt biên. Tương tự, remove(1) không có nghĩa “xóa giá trị 1” khi đối số là int.
:::

:::proof Vì sao cách này đúng?
Tài liệu chia trách nhiệm thành hai phía. Người gọi đưa dữ liệu hợp lệ; hàm thực hiện điều đã cam kết cho dữ liệu ấy. Nếu bạn đưa chỉ số vượt biên, lời hứa “trả phần tử” không còn áp dụng, và mục Throws cho biết lỗi tương ứng. Học đọc cả điều kiện lẫn kết quả giúp bạn tránh đoán từ tên hàm.
:::
:::

:::recall Nhớ lại một chút
Bạn đã gọi phương thức và viết điều kiện sử dụng ở [[v1-6-3]]. Danh sách ArrayList ở [[v1-8-4]] sẽ là ví dụ gần gũi để tập đọc tài liệu.
:::

## Nguồn đối chiếu

- [Java 21 ArrayList API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) — Đã mở trang lớp: chữ ký, trả về, chỉ số và remove overload.
- [Đặc tả doc comment Java 21](https://docs.oracle.com/en/java/javase/21/docs/specs/javadoc/doc-comment-spec.html) — Đã mở quy tắc mô tả, block tag và inline tag.
- [Lệnh javadoc Java 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html) — Đã mở cách sinh HTML từ mã nguồn và lựa chọn encoding/kết quả in ra.
- [Javanotes 9 §4.4](https://math.hws.edu/javanotes/c4/s4.html) — Đã mở return, kiểu trả về và dùng kết quả hàm.
