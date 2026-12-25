---
id: v1-6-6
section: "6.6"
vol: 1
chapter: 6
title: Constructive Participation Two
titleVi: CP2: phương thức và bằng chứng
sessions: [31]
clo: [CLO3, CLO7, CLO10]
exams: [PT2, PE, CP2]
tag: core
prereq: [v1-6-5]
next: [v1-7-1]
---

# 6.6 CP2: phương thức và bằng chứng (Constructive Participation Two)

:::note Phạm vi và lưu ý
Bài luyện này do website tự biên soạn cho CP2 ở buổi 31, không phải bộ câu CQ3.1–CQ3.5 của giảng viên. Syllabus có chỗ gọi worksheet là CP3 và nhắc CP5, trong khi bảng đánh giá ghi CP2(S31). Vì nhãn chưa thống nhất, hãy theo hướng dẫn đúng hoạt động của giảng viên, nhất là quy định dùng AI; đừng tự suy từ tên worksheet.
:::

## Thử ngay · Hai bạn kiểm giúp nhau một đơn hàng

Một bạn viết hàm tính tiền hộp bánh, bạn kia thử cả đơn 3 hộp và trường hợp không mua hộp nào. Mỗi hộp 15 nghìn. Bạn đoán hai dòng kết quả trước khi chạy.

```java
public class Main {

    public static void main(String[] args) {
        int boxes = 3;
        System.out.println("Don hang: " + cost(boxes));
        System.out.println("Thu khong mua: " + cost(0));
    }

    static int cost(int count) {
        if (count < 0) throw new IllegalArgumentException("So hop am");
        return count * 15000;
    }
}
```

```text
Don hang: 45000
Thu khong mua: 0
```

1. Lần đầu, cost(boxes) nhận 3 và trả 3*15000=45000.
2. Lần thứ hai gửi thẳng 0 để kiểm trường hợp không mua; hàm trả 0.
3. Hai bạn nên tự tính hai đáp án này trước, rồi mới nhìn output để biết có khớp không.
4. Mã chỉ có một hàm cost dùng lại cho hai ca, nên nếu sửa công thức phải chạy lại cả hai.

**Thử sửa.** Đổi `int boxes = 3;` thành `int boxes = 0;`. Hai lần gọi bây giờ gửi cùng số nào? Có phải test mới chỉ khác tên dòng in không?

```text
Don hang: 0
Thu khong mua: 0
```

Khi boxes=0, cả hai lần gọi đều gửi 0 nên đều trả 0. Hai dòng này không còn kiểm hai dữ liệu khác nhau. Muốn giữ một bộ test hữu ích, hãy để lại cả ca thường 3 và ca biên 0, thay vì vô tình làm chúng trùng nhau.

:::summary Tóm tắt 1 phút
Làm theo cặp không chỉ là chia nhau gõ mã. Hai bạn cần cùng hiểu cách chia phương thức, đọc các biến qua lời gọi và đưa dữ liệu kiểm có đáp án tự tính. Bài này tập cách bàn giao mã, test và giải thích để một cặp khác có thể chạy lại và góp ý cụ thể.
:::

:::goals Học xong làm được
- Chuẩn bị mã cùng đầu vào/đáp án để người khác kiểm lại.
- Giải thích một lời gọi bằng biến và khung riêng.
- Nhận góp ý có dữ liệu rõ, sửa rồi chạy lại các test cũ.
:::

:::intuition Bức tranh lớn
Hãy đưa bài cho bạn ngồi cạnh rồi tạm không giải thích bằng miệng. Bạn ấy có biết cần chạy gì, nhập gì, đúng ra nhận gì không? Nếu chưa, bài còn thiếu hướng dẫn hoặc test. Nếu có thể tự chạy lại, hai bạn mới trao đổi được về một lỗi cụ thể.
:::

## 1. Buổi CP2 yêu cầu gì

Bạn làm theo cặp: cùng viết một chương trình nhỏ gồm vài phương thức, rồi trao đổi với cặp khác để kiểm chéo. Hai người cần làm được ba việc:

1. **Giải thích** mỗi phương thức nhận gì, trả gì, vì sao tách như vậy.
2. **Theo dõi** các lời gọi bằng tay, kể cả đệ quy.
3. **Chứng minh** code đúng bằng ca thử có kết quả tính trước.

Hồ sơ nên có: mô tả đầu vào và đầu ra, danh sách phương thức, code chạy được, bảng ca thử, một sơ đồ lời gọi, và ghi chú lỗi đã sửa.

:::figure v1-6-6-h1
Mã, thiết kế và test trả lời những câu hỏi khác nhau; đừng chỉ nộp ảnh output.
:::

## 2. Làm mẫu từ đầu tới cuối

Đề luyện: “Cho mảng điểm. Tính trung bình **sau khi bỏ điểm thấp nhất**.”

**Bước 1. Tách việc.** Cần ba con số: tổng, nhỏ nhất, số lượng. Vậy có hàm `sum`, hàm `min`, và hàm ghép `averageDropLowest`.

**Bước 2. Viết hợp đồng.** Mảng có 1 phần tử thì bỏ đi là hết, không tính được trung bình. Quy định: cần ít nhất 2 điểm, nếu không thì ném lỗi.

**Bước 3. Tính tay trước.** `{6, 9, 3, 8}`: bỏ 3, còn 6 + 9 + 8 = 23, chia 3 = 7.666...

**Bước 4. Viết và thử.**

```java run
import java.util.Locale;

public class Main {

    static int sum(int[] a) {
        int s = 0;
        for (int x : a) s += x;
        return s;
    }

    static int min(int[] a) {
        int m = a[0];
        for (int x : a) {
            if (x < m) m = x;
        }
        return m;
    }

    static double averageDropLowest(int[] a) {
        if (a.length < 2) {
            throw new IllegalArgumentException("can it nhat 2 diem");
        }
        return (double) (sum(a) - min(a)) / (a.length - 1);
    }

    public static void main(String[] args) {
        System.out.printf(
            Locale.US,
            "%.2f (mong 7.67)%n",
            averageDropLowest(new int[] { 6, 9, 3, 8 })
        );
        System.out.printf(
            Locale.US,
            "%.2f (mong 5.00)%n",
            averageDropLowest(new int[] { 5, 5 })
        );
        System.out.printf(
            Locale.US,
            "%.2f (mong 10.00)%n",
            averageDropLowest(new int[] { 0, 10 })
        );
    }
}
```

```text
7.67 (mong 7.67)
5.00 (mong 5.00)
10.00 (mong 10.00)
```

**Bước 5. Vẽ sơ đồ gọi.** `main → averageDropLowest → sum`, xong rồi `→ min`. Hai hàm nhỏ chạy **lần lượt**, nên lúc nhiều nhất chỉ có ba khung.

## 3. Kiểm bài người khác: năm câu hỏi

| Hỏi | Cách kiểm nhanh |
|---|---|
| Hàm có làm đúng một việc? | mô tả bằng một câu không có chữ “và” |
| Kiểu trả về có đủ? | trung bình mà trả `int` là mất phần lẻ |
| Có nhầm tham số với biến bên ngoài? | tìm chỗ gọi hàm mà không nhận kết quả |
| Đệ quy có dừng? | thử giá trị nhỏ nhất và số âm |
| Đã thử biên chưa? | mảng rỗng, 1 phần tử, tất cả bằng nhau |

Áp dụng vào đoạn dưới. Tìm lỗi trước khi đọc tiếp:

```java run
public class Main {

    static int addBonus(int score) {
        score = score + 2;
        return score;
    }

    static int fact(int n) {
        if (n == 0) return 0;
        return n * fact(n - 1);
    }

    public static void main(String[] args) {
        int score = 7;
        addBonus(score);
        System.out.println("diem " + score);
        System.out.println("4! = " + fact(4));
    }
}
```

```text
diem 7
4! = 0
```

Có hai lỗi, không lỗi nào làm máy báo:

1. Gọi `addBonus(score)` mà không nhận kết quả → điểm vẫn là 7. Sửa: `score = addBonus(score);`
2. Cơ sở `return 0` làm mọi phép nhân ra 0. Sửa: `return 1`, vì 0! = 1.

:::figure v1-6-6-h3
Chưa có test khác với mã đã cho kết quả sai; góp ý rõ loại giúp sửa đúng việc.
:::

## 4. Viết góp ý để người khác sửa được

| Góp ý mơ hồ | Góp ý dùng được |
|---|---|
| Code sai rồi | `fact(4)` trả 0, mong đợi 24 |
| Hàm này chưa ổn | `average` trả `int` nên {7, 8} ra 7, mong 7.5 |
| Thiếu test | Chưa thử mảng 1 phần tử, chạy thử bị chia cho 0 |

Công thức: **đầu vào + kết quả nhận được + kết quả mong đợi + chỗ nghi ngờ**.

Nhận góp ý xong thì sửa, chạy lại ca bị sai **và mọi ca cũ**, rồi gửi kết quả mới.

:::figure v1-6-6-h2
Cặp rà đưa dữ liệu cụ thể, cặp viết sửa rồi trả lại kết quả chạy lại.
:::

## 5. Câu hỏi hay bị hỏi trực tiếp

Mỗi người phải tự trả lời được, kể cả phần bạn cùng cặp viết:

- “Đổi `<` thành `<=` ở dòng này thì sao?”
- “Hàm này sửa mảng của `main` hay tạo mảng mới?”
- “Lúc máy đang ở dòng này, có mấy khung trên ngăn xếp?”
- “Vì sao em chọn ca thử này?”

Cách luyện: mở **Chạy từng dòng** ở ví dụ mục 2, che phần biến, đoán giá trị rồi mới bấm.

:::note Lịch và quyền dùng AI
Đề cương gọi buổi 31 là CP2 nhưng phiếu ghi nhầm CP3. Hãy theo thông báo của giảng viên về tên bài và việc được dùng AI hay không. Bài luyện ở đây tự soạn, không phải đề chính thức.
:::

:::figure v1-6-6-h4
Giữ lại ca 0 từng làm factorial sai, đồng thời kiểm 1 và 4 sau khi sửa.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Gọi ví dụ tự luyện là đề CQ chính thức. **Nên viết:** Phân biệt bài trên site với hướng dẫn và câu hỏi do giảng viên cung cấp.
- **Dễ viết nhầm:** Chỉ ghi “không đúng” trong nhận xét. **Nên viết:** Đưa input, đáp án đúng, kết quả thật và phiên bản để người viết chạy lại.
- **Dễ viết nhầm:** Đổi expected để hết màu đỏ. **Nên viết:** Quay về yêu cầu và sửa nguyên nhân ở mã hoặc lỗi hiểu yêu cầu.
- **Dễ viết nhầm:** Đọc chữ CP3 trên worksheet rồi tự cho rằng AI được phép. **Nên viết:** Theo quy định đúng buổi vì syllabus đang có nhãn mâu thuẫn.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Peer review / chấm điểm cuối | Góp ý theo checklist / giảng viên kiểm định. |
| Bằng chứng / khẳng định | Input và log tái hiện / lời nói “đã test”. |
| Unit / integration | Từng method / cách ghép dữ liệu. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Phân rã nhiệm vụ tính điểm {level=1 dang=D1}
Tách câu hỏi “điểm có hợp lệ không?” thành một phương thức.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static boolean isValid(int score) {
        return score >= 0 && score <= 10;
    }

    public static void main(String[] args) {
        System.out.println(isValid(0));
        System.out.println(isValid(10));
        System.out.print(isValid(11));
    }
}
```

:::solution
```text
true
true
false
```

**Đọc từng bước.**

1. isValid chỉ cần kiểm 0<=score<=10 bằng hai so sánh.
2. 0 và 10 nằm ở hai đầu nên true; 11 vượt trên nên false. Ba test không trùng vai trò.

**Đáp số.** true, true, false.
:::

:::

:::example Ví dụ 2 — Rà hàm có lỗi tham số {level=2 dang=D2}
Một bạn nghĩ reset(x) sẽ đổi luôn x của main. Dùng ví dụ này để trao đổi.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void reset(int n) {
        n = 0;
    }

    public static void main(String[] args) {
        int x = 9;
        reset(x);
        System.out.print(x);
    }
}
```

:::solution
```text
9
```

**Đọc từng bước.**

1. x=9 được sao chép vào tham số n. reset chỉ gán n=0 trong khung của nó.
2. main không gán lại x nên vẫn in 9. Góp ý cần nói rõ sự khác nhau giữa hai chỗ chứa.

**Đáp số.** x vẫn 9; nhận xét: cần return vàgán ở caller.
:::

:::

:::example Ví dụ 3 — Sửa bằng giá trị trả về {level=2 dang=D3}
Bản sửa cho reset trả kết quả và caller nhận lại.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int reset(int n) {
        return 0;
    }

    public static void main(String[] args) {
        int x = 9;
        x = reset(x);
        System.out.print(x);
    }
}
```

:::solution
```text
0
```

**Đọc từng bước.**

1. reset trả 0 về cho main.
2. Chính lệnh x=reset(x) gán 0 vào x ở main, nên lần này x đổi thật.

**Đáp số.** 0.
:::

:::

:::example Ví dụ 4 — Rà cơ sở factorial sai {level=2 dang=D4}
Giữ cả bản factorial sai và bản sửa để kiểm cơ sở.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long bad(int n) {
        if (n == 0) return 0;
        return n * bad(n - 1);
    }

    static long good(int n) {
        if (n == 0) return 1;
        return n * good(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(bad(0));
        System.out.println(good(0));
        System.out.print(good(4));
    }
}
```

:::solution
```text
0
1
24
```

**Đọc từng bước.**

1. bad(0) trả 0 nhưng expected của 0! là 1, nên đó là ca chỉ ra lỗi.
2. good(0) trả 1. Tiếp tục good(4) trả 24 để kiểm bản sửa không chỉ qua đúng một ca 0.

**Đáp số.** Bản cũ 0; bản sửa 1 và 24.
:::

:::

:::example Ví dụ 5 — Test bảng expected độc lập {level=2 dang=D5}
Viết expected cho max hai số trước khi chạy hàm.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {
    static int max2(int a, int b) {
        return a > b ? a : b;
    }
    public static void main(String[] args) {
        int[][] input = {
            {
                - 5, - 2
            }, {
                4, 4
            }, {
                9, 3
            }
        };
        int[] expected = {
            - 2, 4, 9
        };
        int pass = 0;
        for (int i = 0; i < input.length; i++) if (max2(input[i][0], input[i][1]) == expected[i]) pass++;
        System.out.print(pass);
    }
}
```

:::solution
```text
3
```

**Đọc từng bước.**

1. −5,−2 có max −2; 4,4 có max 4; 9,3 có max 9. Ba đáp án được tự tính từ yêu cầu.
2. So từng kết quả hàm với đáp án ấy được ba ca đạt. Không lấy output lần đầu làm expected.

**Đáp số.** 3/3 đạt.
:::

:::

:::example Ví dụ 6 — Kiểm đường ghép {level=2 dang=D6}
Ghép hàm tổng với hàm trung bình.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long sum(int[] a) {
        long s = 0;
        for (int x : a) s += x;
        return s;
    }

    static double average(long s, int count) {
        if (count <= 0) throw new IllegalArgumentException();
        return (double) s / count;
    }

    public static void main(String[] args) {
        int[] a = { 2, 5, 8 };
        System.out.print(average(sum(a), a.length));
    }
}
```

:::solution
```text
5.0
```

**Đọc từng bước.**

1. sum của 2,5,8 là 15; a.length đếm đúng ba số đã cộng.
2. Gửi 15 và 3 vào average cho 5.0. Đây là kiểm cách hai phần nối dữ liệu, không chỉ kiểm riêng từng hàm.

**Đáp số.** 5.0.
:::

:::

:::example Ví dụ 7 — Regression gồm invalid {level=3 dang=D7}
Đầu vào count=0 cần được thử trong bộ kiểm, không bỏ vì nó báo lỗi.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static double average(long s, int count) {
        if (count <= 0) throw new IllegalArgumentException();
        return (double) s / count;
    }

    public static void main(String[] args) {
        average(0, 0);
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException
	at Main.average(Main.java:4)
	at Main.main(Main.java:9)
```

**Đọc từng bước.**

1. Hợp đồng average không nhận count<=0.
2. Nó phải ném IllegalArgumentException. Nếu đúng yêu cầu này thì ca kiểm đạt; không phải mọi ngoại lệ đều là test trượt.

**Đáp số.** Ca kiểm đạt khi có IllegalArgumentException.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Đọc hướng dẫn đúng CP buổi 31 và quy định hỗ trợ được phép.
2. Phân tích yêu cầu, chia phương thức và viết test trước khi nhờ cặp khác kiểm.
3. Mỗi người thử giải thích một lời gọi, không chỉ đọc to từng dòng.
4. Người rà ghi input, expected, actual và vị trí nghi sai.
5. Sửa theo một nguyên nhân rõ, chạy lại cả bộ rồi nộp mã cùng bằng chứng.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Khoảng cách hai cực {level=1}
Viết `range(int[] a)` trả hiệu giữa lớn nhất và nhỏ nhất, dùng lại hai hàm `max` và `min`. Tự chọn ba ca thử, ghi kết quả mong đợi trước.

:::solution
```java run
public class Main {

    static int max(int[] a) {
        int m = a[0];
        for (int x : a) if (x > m) m = x;
        return m;
    }

    static int min(int[] a) {
        int m = a[0];
        for (int x : a) if (x < m) m = x;
        return m;
    }

    static int range(int[] a) {
        return max(a) - min(a);
    }

    public static void main(String[] args) {
        System.out.println(range(new int[] { 4, 9, 1 }) + " (mong 8)");
        System.out.println(range(new int[] { 5 }) + " (mong 0)");
        System.out.println(range(new int[] { -7, -2 }) + " (mong 5)");
    }
}
```

```text
8 (mong 8)
0 (mong 0)
5 (mong 5)
```
:::
:::

:::exercise Bài 2. Kiểm chéo {level=2}
Bạn khác viết hàm đếm chữ số. Tìm một đầu vào làm nó sai và viết góp ý theo công thức ở mục 4.

```java
static int countDigits(int n) {
    int c = 0;
    while (n > 0) {
        n = n / 10;
        c++;
    }
    return c;
}
```

:::hint
Hàm chạy đúng với 4725. Thử số nhỏ nhất có thể, và số âm.
:::

:::solution
Góp ý: “`countDigits(0)` trả 0, mong đợi 1. `countDigits(-25)` cũng trả 0, mong đợi 2. Vòng `while (n > 0)` không chạy lượt nào với 0 và số âm.”

```java run
public class Main {

    static int countDigits(int n) {
        int c = 0;
        do {
            n = n / 10;
            c++;
        } while (n != 0);
        return c;
    }

    public static void main(String[] args) {
        System.out.println(
            countDigits(4725) + " " + countDigits(0) + " " + countDigits(-25)
        );
    }
}
```

```text
4 1 2
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Miền điểm 0..10 có nhận −1 không?
:::answer false
Không. Đây là dữ liệu ngoài miền; isValid trả false.
:::

:::

:::quiz Câu 2
Reset void chỉ gán tham số, n ở caller đang 4 có đổi không?
:::answer Không, còn 4
Không, caller vẫn 4. Cần return và gán lại nếu mục đích là đổi biến ở caller.
:::

:::

:::quiz Câu 3
Fact(4) cơ sở 0!=1 phải trả gì để dùng làm expected?
:::answer 24
24, tính 4*3*2*1. Đáp án này lấy từ định nghĩa chứ không lấy từ lần chạy đang nghi sai.
:::

:::

:::quiz Câu 4
Hai ca sum{2,3} expected 5 và sum{} expected 0, nếu cả hai khớp thì có mấy ca đạt?
:::answer 2
2 ca. Một ca thường và một ca rỗng theo quy ước tổng rỗng 0.
:::

:::

:::quiz Câu 5
Actual 7 nhưng expected 8 thì ghi gì?
:::answer FAIL
FAIL. Ghi lại dữ liệu và chênh lệch, rồi tìm nguyên nhân thay vì sửa expected theo mã.
:::

:::

:::quiz Câu 6
Average nhận tổng 6 từ 2 mục thì đáp án?
:::answer 3.0
3.0. Count 2 hợp lệ và phép chia được thực hiện ở kiểu số thực.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Hồ sơ | Nội dung cần có |
|---|---|
| Test log | ID, input, expected, actual, status, version |
| Debuglog | Giả thuyết, vịtrí, fix, rerun |
| Frame | Tham số copy, locals, return |
| Review | Nhận xét cụ thể+kết quả kiểm lại |
| CP2 | Buổi 31 theo bảng đánh giá; worksheet có lệch nhãn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| peer review | kiểm tra chéo |
| evidence | bằng chứng |
| reproducibility | khả năng tái hiện |
| test plan | kế hoạch kiểm thử |
| change log | nhật ký thay đổi |
| academic integrity | liêm chính học thuật |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Góp ý phải đủ rõ để chạy lại
**Cần thỏa những gì?** Hai bên có cùng phiên bản mã, yêu cầu, expected tự xác định và hướng dẫn chạy; không đổi đầu vào hay đáp án chỉ để làm test xanh.

**Khi đó điều gì xảy ra?** Người viết có thể tái hiện lỗi, thử nguyên nhân và chứng minh bản sửa bằng việc chạy lại. Đánh dấu hết checklist vẫn chưa bảo đảm mọi lỗi đã hết.

**Nếu viết khác đi.** Một ảnh PASS không có input hay phiên bản không nói rõ đã kiểm mã nào. Expected lấy lại từ actual cũng không giúp biết mã đúng yêu cầu chưa.
:::

:::proof Giải thích quy tắc
Khi giữ nguyên dữ liệu và đáp án mà chỉ đổi mã, bạn mới so được trước/sau sửa. Người khác có thể làm lại cùng thao tác và xác nhận kết quả thay vì chỉ tin lời nói.
:::
:::

:::recall Dùng lại kiến thức
Bạn có thể mở lại cách viết phương thức [[v1-6-1]], truyền giá trị [[v1-6-2]], hợp đồng [[v1-6-3]] và đệ quy [[v1-6-4]] khi làm từng tình huống.
:::

## Nguồn đối chiếu

- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, overload và biến cục bộ.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: bản sao giá trị tham số trong lời gọi.
- [Javanotes 9 §9.1](https://math.hws.edu/javanotes/c9/s1.html) — Đã mở: đệ quy, trường hợp cơ sở, xử lý bài toán nhỏ hơn và thuật toán đệ quy.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: kiểm thử, stack trace và quy trình sửa lỗi.
