---
id: v1-10-4
section: "10.4"
vol: 1
chapter: 10
title: Debugging Clinic
titleVi: Giả thuyết, sửa lỗi và hồi quy
sessions: [48]
clo: [CLO9, CLO10]
exams: [PT3]
tag: core
prereq: [v1-10-3]
next: [v1-11-1]
---

# 10.4 Giả thuyết, sửa lỗi và hồi quy (Debugging Clinic)

## Thử ngay · Tìm vì sao số lớn nhất lại không có trong dãy

Hai điểm là -5 và -2. Bạn biết số lớn hơn là -2, nhưng thử xem đoạn mã đang chọn gì. Đừng sửa nhiều dòng một lúc; hãy tìm giá trị khởi đầu đáng nghi.

```java
public class Main {

    public static void main(String[] args) {
        int[] scores = { -5, -2 };
        int max = 0;
        for (int value : scores) {
            if (value > max) max = value;
        }
        System.out.println("Lớn nhất: " + max);
    }
}
```

```text
Lớn nhất: 0
```

Với max bằng 0, cả -5 và -2 đều không lớn hơn max. Vì vậy không lần nào gán lại và kết quả giữ 0, dù dãy không có số 0.

Đây là một giả thuyết cụ thể: chương trình ngầm nghĩ max có thể bắt đầu từ 0. Dữ liệu toàn âm giúp bạn thử và bác bỏ giả thuyết ấy.

**Thử sửa.** Đổi `int max = 0;` thành `int max = scores[0];`. Vì sao dùng số đầu thật trong dãy lại sửa được ví dụ này?

```text
Lớn nhất: -2
```

Bắt đầu từ -5 thì giá trị -2 lớn hơn nó và được chọn. Cách sửa này cần mảng không rỗng vì có đọc scores[0]. Một lần sửa đúng phải nói cả lý do lẫn điều kiện, rồi thử lại các ca cũ.

:::summary Bài này giúp bạn làm gì?
Gỡ lỗi là tìm nguyên nhân từ dữ liệu và từng bước chạy. Bạn sẽ giữ ca làm sai, đặt giả thuyết có thể kiểm, sửa một nguyên nhân rồi chạy lại. Nhật ký ngắn nhưng cụ thể có ích hơn việc đổi mã ngẫu nhiên cho tới khi một input chạy được.
:::

:::goals Học xong, bạn tự làm được
- Ghi rõ expected, actual, giả thuyết và kết quả thử.
- Dùng bảng vết hoặc công cụ để tìm bước đầu đi lệch.
- Giữ ca hồi quy và giải thích được bản sửa, kể cả mã được AI gợi ý.
:::

:::intuition Hình dung trước khi đọc tên gọi
Một thiết bị có nhiều bộ phận. Nếu đổi hết cùng lúc, bạn khó biết cái gì gây lỗi. Với mã cũng vậy: chọn một nguyên nhân có lý do, thử một ca phân biệt rồi mới sửa.
:::

## 1. Đừng sửa mò

Phản xạ của người mới: đổi `<` thành `<=`, chạy thử, vẫn sai, đổi lại, thêm `+1`, chạy thử... Có khi tình cờ đúng, nhưng không biết vì sao, và thường hỏng chỗ khác.

Người có kinh nghiệm làm như bác sĩ: hỏi triệu chứng, đoán bệnh, **xét nghiệm để xác nhận**, rồi mới kê thuốc.

1. **Tái hiện**: tìm dữ liệu làm lỗi xảy ra **mỗi lần** chạy.
2. **Thu nhỏ**: bớt dữ liệu tới mức nhỏ nhất mà vẫn lỗi.
3. **Giả thuyết**: đoán **một** nguyên nhân cụ thể.
4. **Kiểm chứng**: in biến ra xem giả thuyết đúng không.
5. **Sửa** đúng chỗ đó.
6. **Hồi quy**: chạy lại mọi ca.

:::figure v1-10-4-h1
Mỗi bước tạo thông tin giúp quyết định bước sau, không sửa ngẫu nhiên.
:::

## 2. Đi trọn một ca

Hàm tìm số lớn nhất trả về 0 cho dãy `{-8, -3, -15, -6}`.

**Tái hiện và thu nhỏ.** Bỏ bớt phần tử, `{-8}` vẫn ra 0. Dữ liệu nhỏ nhất có một phần tử, nên lỗi không nằm ở việc so nhiều số.

**Giả thuyết.** Số 0 không có trong mảng, vậy nó phải đến từ code. `max` khởi tạo bằng 0 và không số âm nào thắng được 0.

**Kiểm chứng** bằng cách in từng lượt:

```java run
public class Main {

    static int max(int[] a) {
        int max = 0;
        for (int x : a) {
            System.out.println("  x=" + x + " max=" + max + " x>max? " + (x > max));
            if (x > max) {
                max = x;
            }
        }
        return max;
    }

    public static void main(String[] args) {
        System.out.println(max(new int[] { -8, -3 }));
    }
}
```

```text
  x=-8 max=0 x>max? false
  x=-3 max=0 x>max? false
0
```

Đúng như đoán: câu so sánh luôn `false`. **Sửa** và **hồi quy**, kể cả các ca trước đây đã đúng:

```java run
public class Main {

    static int max(int[] a) {
        int max = a[0];
        for (int x : a) {
            if (x > max) {
                max = x;
            }
        }
        return max;
    }

    public static void main(String[] args) {
        System.out.println(max(new int[] { -8, -3, -15, -6 }) + " mong -3");
        System.out.println(max(new int[] { -8 }) + " mong -8");
        System.out.println(max(new int[] { 3, 9, 4 }) + " mong 9");
        System.out.println(max(new int[] { 5, 5 }) + " mong 5");
    }
}
```

```text
-3 mong -3
-8 mong -8
9 mong 9
5 mong 5
```

## 3. Công cụ để nhìn vào bên trong

**In có nhãn.** Đừng in `5` trơn, hãy in `i=5 sum=12`. Đặt ở đầu vòng lặp và ngay trước chỗ nghi ngờ. In ra `System.err` thì không lẫn vào kết quả chính. Xong thì xóa.

**Debugger của IDE.** Bấm lề trái để đặt điểm dừng (breakpoint), chạy bằng nút con bọ:

| Nút | IntelliJ | Việc |
|---|---|---|
| Step Over | F8 | chạy hết dòng này, sang dòng sau |
| Step Into | F7 | đi **vào trong** phương thức được gọi |
| Step Out | Shift+F8 | chạy nốt phương thức, quay ra |
| Resume | F9 | chạy tới điểm dừng kế tiếp |

Nút **Chạy từng dòng** trên trang này tương đương Step Into.

**Chia đôi.** Chương trình dài thì in ở **giữa**. Ở giữa vẫn đúng thì lỗi nằm nửa sau, đã sai thì nằm nửa trước. Lặp lại, sau vài lần là khoanh được.

## 4. Triệu chứng và thủ phạm quen thuộc

| Triệu chứng | Kiểm chỗ này trước |
|---|---|
| Thiếu hoặc thừa một lượt | `<` hay `<=`, bắt đầu 0 hay 1 |
| Tổng quá nhỏ | biến tổng bị đặt lại trong vòng |
| Tổng dư đúng 1 đơn vị sentinel | cộng trước khi kiểm |
| Trung bình mất phần lẻ | chia hai số nguyên |
| So chuỗi luôn sai | dùng `==` thay `equals` |
| Mảng tự thay đổi | hai biến cùng chỉ một mảng |
| Chạy mãi không dừng | quên cập nhật, bước nhảy vượt mốc |
| Số âm vô lý | tràn `int` |

:::figure v1-10-4-h2
Trạng thái đầu tiên sai là cho phép i=n đi vào thân.
:::

Áp dụng: hàm này tính tổng dãy kết thúc bằng −1, dữ liệu `4 6 -1` phải ra 10 nhưng ra 9.

```java run
import java.util.Scanner;

public class Main {

    static int sum(Scanner sc) {
        int sum = 0;
        int x;
        do {
            x = sc.nextInt();
            sum += x;
        } while (x != -1);
        return sum;
    }

    public static void main(String[] args) {
        System.out.println(sum(new Scanner("4 6 -1")) + " mong 10");
    }
}
```

```text
9 mong 10
```

Lệch đúng 1, bằng giá trị −1 của sentinel. Giả thuyết: −1 bị cộng vào. Kiểm chứng bằng dữ liệu chỉ có `-1`: mong 0, nếu ra −1 là chắc chắn. Sửa bằng cách đọc và kiểm trước khi cộng, xem [[v1-5-3]].

:::figure v1-10-4-h3
Đổi expected theo code sai sẽ làm mất khả năng phát hiện bug.
:::

## 5. Ghi nhật ký gỡ lỗi

```text
Dữ liệu:      4 6 -1
Mong / nhận:  10 / 9
Giả thuyết:   sentinel -1 bị cộng vào sum
Kiểm chứng:   chỉ nhập -1 → nhận -1 (đúng như đoán)
Sửa:          đổi do-while thành đọc trước, while (x != -1)
Chạy lại:     "4 6 -1" → 10, "-1" → 0, "5 -1" → 5
```

Sáu dòng này đủ để người khác hiểu và để bạn trả lời lúc vấn đáp. Đừng bao giờ sửa cột “mong đợi” cho khớp với kết quả sai.

Code do AI gợi ý cũng phải đi đúng quy trình này, trong những hoạt động được phép dùng.

:::figure v1-10-4-h4
Ghi rõ điều được giữ, điều bị bác và test chứng minh thay đổi.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Đổi nhiều chỗ rồi chỉ nói hết lỗi. **Hãy sửa thế này:** Thử một giả thuyết bằng chứng cứ rõ và thay đổi nhỏ.
- **Dễ viết nhầm:** Sửa expected cho khớp mã. **Hãy sửa thế này:** Expected theo đề; implementation mới là phần cần xem lại.
- **Dễ viết nhầm:** Để log tạm chen vào stdout lúc nộp. **Hãy sửa thế này:** Chọn stderr khi cần và dọn log trước bàn giao.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Triệu chứng / nguyên nhân | Nơi thấy sai / quy tắc làm state sai. |
| Fix / workaround | Sửa nguyên nhân / né ca mà có thể còn lỗi. |
| Retest / regression | Chạy ca lỗi lại / chạy hành vi cũ liên quan. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Khởi tạo max không theo miền {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { -9, -4 };
        int before = 0;
        for (int x : a) before = Math.max(before, x);
        int after = a[0];
        for (int x : a) after = Math.max(after, x);
        System.out.println(before);
        System.out.print(after);
    }
}
```

:::solution
```text
0
-4
```

Với [-9, -4], max đúng phải là -4. before giữ 0 vì không số âm nào lớn hơn 0. after bắt đầu bằng -9, một phần tử thật, rồi cập nhật -4. Cần nói rõ mảng không rỗng trước khi lấy a[0].

**Kết quả để đối chiếu.** Chương trình in: `0` rồi `-4`.
:::

:::

:::example Ví dụ 2 — Lệch biên vòng lặp {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 2, 5 };
        try {
            int s = 0;
            for (int i = 0; i <= a.length; i++) s += a[i];
            System.out.print(s);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("BAD_BOUND");
        }
        int fixed = 0;
        for (int i = 0; i < a.length; i++) fixed += a[i];
        System.out.print(fixed);
    }
}
```

:::solution
```text
BAD_BOUND
7
```

Vòng cũ vẫn chạy khi i bằng length là 2, nhưng không có ô a[2]. Catch cho bạn thấy BAD_BOUND. Sửa <= thành < chỉ đọc ô 0 và 1, cộng 2 + 5 = 7.

**Kết quả để đối chiếu.** Chương trình in: `BAD_BOUND` rồi `7`.
:::

:::

:::example Ví dụ 3 — Sentinel bị cộng nhầm {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] in = { 3, 1, -1 };
        int before = 0,
            after = 0;
        for (int x : in) {
            before += x;
            if (x == -1) break;
        }
        for (int x : in) {
            if (x == -1) break;
            after += x;
        }
        System.out.println(before);
        System.out.print(after);
    }
}
```

:::solution
```text
3
4
```

Bản đầu cộng x rồi mới kiểm -1, nên tổng thành 3 + 1 - 1 = 3. Bản sau kiểm sentinel trước, chỉ cộng dữ liệu 3 và 1, được 4. Thứ tự kiểm và cập nhật chính là nguyên nhân.

**Kết quả để đối chiếu.** Chương trình in: `3` rồi `4`.
:::

:::

:::example Ví dụ 4 — So chuỗi theo tham chiếu {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        String x = new String("yes");
        System.out.println(x == "yes");
        System.out.print(x.equals("yes"));
    }
}
```

:::solution
```text
false
true
```

new String("yes") tạo đối tượng khác literal dù cùng chữ. == hỏi có cùng tham chiếu nên false; equals hỏi cùng nội dung nên true. Sửa theo câu hỏi của đề, không theo việc một ví dụ literal tình cờ cho == đúng.

**Kết quả để đối chiếu.** Chương trình in: `false` rồi `true`.
:::

:::

:::example Ví dụ 5 — Chia nguyên sai thứ tự ép {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int s = 9,
            n = 2;
        System.out.println((double) (s / n));
        System.out.print((double) s / n);
    }
}
```

:::solution
```text
4.0
4.5
```

s / n thực hiện với hai int trước nên được 4; cast sau đó chỉ cho 4.0. Ép s sang double trước chia thì 9.0 / 2 cho 4.5. Phải sửa vị trí chọn phép chia, không thêm chữ vào dòng in.

**Kết quả để đối chiếu.** Chương trình in: `4.0` rồi `4.5`.
:::

:::

:::example Ví dụ 6 — Clone để ngăn tác dụng phụ {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] original = { 4, 8 };
        int[] alias = original;
        alias[0] = 0;
        System.out.println(Arrays.toString(original));
        int[] source = { 4, 8 };
        int[] copy = source.clone();
        copy[0] = 0;
        System.out.print(Arrays.toString(source));
    }
}
```

:::solution
```text
[0, 8]
[4, 8]
```

alias trỏ cùng mảng original nên sửa alias[0] làm bản gốc thành [0, 8]. copy là clone của source nên sửa ô bản sao không đổi source, vẫn [4, 8]. Dùng ca này khi yêu cầu nói không được làm đổi đầu vào.

**Kết quả để đối chiếu.** Chương trình in: `[0, 8]` rồi `[4, 8]`.
:::

:::

:::example Ví dụ 7 — Bộ hồi quy sau sửa ngưỡng {level=3 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] ages = { 17, 18, 19 };
        String[] expected = { "MINOR", "ADULT", "ADULT" };
        for (int i = 0; i < ages.length; i++) {
            String got = ages[i] >= 18 ? "ADULT" : "MINOR";
            if (!got.equals(expected[i])) throw new AssertionError();
            System.out.println(ages[i] + ":" + got);
        }
    }
}
```

:::solution
```text
17:MINOR
18:ADULT
19:ADULT
```

Giữ expected là MINOR, ADULT, ADULT cho 17, 18, 19 theo quy định. Mỗi lượt so got trước rồi mới in. Ca 18 bắt lỗi ngưỡng; hai ca lân cận giúp tránh một cách sửa quá tay làm hỏng phía khác.

**Kết quả để đối chiếu.** Chương trình in: `17:MINOR` rồi `18:ADULT` rồi `19:ADULT`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Ghi input nhỏ nhất làm sai và kết quả mong/nhận.
2. Dừng hoặc vết ở trạng thái đầu tiên đáng nghi.
3. Nêu một giả thuyết, chọn quan sát hoặc ca có thể phân biệt nó.
4. Sửa nguyên nhân, không sửa expected hay xóa test.
5. Chạy ca lỗi và ca cũ, ghi lý do rồi dọn log tạm.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đoán thủ phạm {level=1}
Mỗi triệu chứng, viết một giả thuyết và một phép thử để kiểm: (a) đếm số chữ `a` trong `"banana"` ra 2; (b) tính `50000 * 50000` ra số âm; (c) `if (cmd == "quit")` không bao giờ đúng khi gõ `quit`.

:::solution
(a) Vòng lặp bỏ ký tự cuối (`i < s.length() - 1`). Thử `"a"`, mong 1, sẽ ra 0. (b) Tràn `int`. Đổi thành `50000L * 50000`, ra 2500000000. (c) So mũi tên thay vì nội dung. In `cmd.equals("quit")` bên cạnh để so.
:::
:::

:::exercise Bài 2. Gỡ lỗi trọn quy trình {level=3}
Hàm trả về vị trí **cuối cùng** của `key` nhưng với `{5, 3, 5, 8}` và 5 lại trả 0. Viết nhật ký sáu dòng rồi sửa.

```java
static int lastIndex(int[] a, int key) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == key) return i;
    }
    return -1;
}
```

:::solution
Mong 2, nhận 0. Giả thuyết: đi từ đầu và `return` ngay nên trả vị trí **đầu tiên**. Kiểm chứng: `{5, 5}` trả 0 thay vì 1. Sửa: đi từ cuối lên.

```java run
public class Main {

    static int lastIndex(int[] a, int key) {
        for (int i = a.length - 1; i >= 0; i--) {
            if (a[i] == key) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(lastIndex(new int[] { 5, 3, 5, 8 }, 5) + " mong 2");
        System.out.println(lastIndex(new int[] { 5, 5 }, 5) + " mong 1");
        System.out.println(lastIndex(new int[] { 5, 1 }, 5) + " mong 0");
        System.out.println(lastIndex(new int[] { 1 }, 5) + " mong -1");
    }
}
```

```text
2 mong 2
1 mong 1
0 mong 0
-1 mong -1
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Thấy output sai có phải luôn sửa println không?

:::answer Không
Không. Dữ liệu có thể sai từ trước; hãy tìm bước đầu nó lệch khỏi dự đoán.
:::
:::
:::quiz Câu 2
Muốn bắt lỗi max = 0 thì chọn dãy nào nhạy nhất?

:::answer Toàn âm không rỗng
Dãy toàn âm và không rỗng: nó làm lộ việc 0 không thuộc dữ liệu mà vẫn bị giữ.
:::
:::
:::quiz Câu 3
Dữ liệu 3, 1 kết thúc bằng sentinel -1 có tổng bao nhiêu?

:::answer 4
Là 4. Sentinel là dấu điều khiển, không phải số đưa vào tổng.
:::
:::
:::quiz Câu 4
(double) (9 / 2) có cho 4.5 không?

:::answer Không,4.0
Không. Chia nguyên đã cho 4 trước, rồi mới thành 4.0.
:::
:::
:::quiz Câu 5
Chạy lại ca lỗi đã qua thì còn cần ca cũ không?

:::answer Có
Có. Một sửa đổi có thể làm hỏng hành vi từng đúng ở nơi khác.
:::
:::
:::quiz Câu 6
Nhật ký chỉ viết đã sửa có đủ không?

:::answer Chưa
Chưa. Người đọc cần input, expected/actual, nguyên nhân, thay đổi và kết quả kiểm để hiểu bản sửa.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Bước | Ghi hoặc làm gì? |
|---|---|
| Tái hiện | Lệnh, input, expected, actual |
| Giả thuyết | Một nguyên nhân có thể kiểm |
| Thử | Quan sát biến, vết hoặc ca phân biệt |
| Sửa | Thay đổi nhỏ và lý do |
| Kiểm lại | Ca lỗi và các ca cũ liên quan |
| Kết luận | Nêu phạm vi đã kiểm và giới hạn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| debugging | gỡ lỗi |
| hypothesis | giả thuyết |
| breakpoint | điểm dừng |
| root cause | nguyên nhân gốc |
| regression | hồi quy |
| debugging log | nhật ký gỡ lỗi |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Có ca tái hiện trước sửa, expected từ đề, thay đổi có lý do và giữ các test cũ.

**Điều bạn có thể tin vào.** Bạn có bằng chứng rằng bản sửa xử lý ca lỗi đã biết và chưa phá các ca hồi quy đã chạy.

**Nếu làm sai điều kiện.** Đổi thuật toán lẫn expected rồi chỉ thử input mới không cho biết bug cũ đã được sửa hay bị che.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Ca cố định giúp so hai phiên bản trên cùng điều kiện. Ca cũ giúp phát hiện một phần tác dụng ngoài ý muốn. Kết luận vẫn theo những gì đã kiểm, không biến một bản sửa thành cam kết không còn bug nào.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-10-3]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part3.1](https://java-programming.mooc.fi/part-3/1-discovering-errors/) — Đã mở: print debugging, đọc mã và tránh chỉ nhìn phần tưởng là lỗi.
- [MOOC.fi Part6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test độc lập, Scanner với chuỗi và giải quyết lỗi từng bước.
- [Javanotes9 §8.1](https://math.hws.edu/javanotes/c8/s1.html) — Đã mở: tính đúng theo đặc tả và tính vững trước dữ liệu sai.
