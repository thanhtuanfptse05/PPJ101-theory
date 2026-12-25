---
id: v1-6-4
section: "6.4"
vol: 1
chapter: 6
title: Recursion and Call Stack
titleVi: Đệ quy và ngăn xếp lời gọi
sessions: [29]
clo: [CLO3]
exams: [PT2, PE]
tag: core
prereq: [v1-6-3]
next: [v1-6-5]
---

# 6.4 Đệ quy và ngăn xếp lời gọi (Recursion and Call Stack)

## Thử ngay · Nhờ chính mình cộng phần còn lại

Bạn cần tính 1+2+3. Ta viết total(3) bằng “3 cộng tổng từ 1 tới 2”, rồi làm tương tự với phần còn lại. Chương trình có đi tới chỗ dừng không?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        System.out.println("Tong: " + total(n));
    }

    static int total(int n) {
        if (n == 0) {
            return 0;
        }
        return n + total(n - 1);
    }
}
```

```text
Tong: 6
```

1. total(3) chưa có tổng ngay, nó chờ total(2) để cộng thêm 3.
2. total(2) chờ total(1); total(1) chờ total(0). Mỗi lời gọi giữ số n riêng của mình.
3. total(0) gặp n==0 nên trả 0, không gọi tiếp.
4. Trả ngược: total(1)=1+0=1, total(2)=2+1=3, total(3)=3+3=6. Main nhận 6 rồi in.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu không còn số dương nào để cộng, total có gọi tiếp không?

```text
Tong: 0
```

Gọi với 0 thì gặp ngay dòng return 0. Không tạo lời gọi con nào. Một phương thức dùng chính nó cho phần nhỏ hơn gọi là đệ quy (recursion); chỗ trả ngay không gọi tiếp là trường hợp cơ sở (base case).

:::summary Tóm tắt 1 phút
Đệ quy là cách nhờ chính phương thức xử lý một phần việc nhỏ hơn. Bạn cần một trường hợp làm được ngay và một bước tiến rõ về trường hợp đó. Bài này cho bạn đi từng lời gọi xuống, rồi trả kết quả ngược lên, thay vì phải đoán cả chuỗi trong đầu.
:::

:::goals Học xong làm được
- Nhìn ra chỗ dừng và chỗ gọi phần nhỏ hơn.
- Vẽ riêng biến của từng lần gọi.
- Theo kết quả trả ngược và nhận biết nguy cơ gọi quá sâu hoặc không tiến tới chỗ dừng.
:::

:::intuition Bức tranh lớn
Tính 4! cũng có thể nhờ tính 3!,3! nhờ 2!, cho tới 0! có sẵn đáp án 1. Các lời gọi phía ngoài chưa biến mất; chúng đang giữ số của mình và chờ để nhân. Bạn có thể đặt mỗi lần gọi lên một tờ giấy để không lẫn các n.
:::

## 1. Một hàm tự gọi lại chính nó

Bạn đứng cuối hàng và muốn biết mình thứ mấy. Bạn hỏi người trước: “Anh thứ mấy?”. Người đó cũng không biết nên hỏi người trước nữa. Tới người đầu hàng, anh ta trả lời ngay: “Tôi thứ 1”. Câu trả lời truyền ngược lại, mỗi người cộng thêm 1.

Đó là **đệ quy** (recursion): giải bài toán lớn bằng cách nhờ **chính hàm đó** giải bài toán **nhỏ hơn một chút**.

```java run
public class Main {

    static int position(int people) {
        if (people == 1) {
            return 1;
        }
        return position(people - 1) + 1;
    }

    public static void main(String[] args) {
        System.out.println(position(4));
    }
}
```

```text
4
```

Mọi hàm đệ quy đúng đều có hai phần:

1. **Trường hợp cơ sở** (base case): bài đủ nhỏ để trả lời **ngay**, không gọi tiếp. Ở đây là `people == 1`.
2. **Bước đệ quy** (recursive case): gọi lại chính nó với bài **nhỏ hơn**, rồi dùng kết quả để hoàn thành.

:::figure v1-6-4-h1
Có đường trả ngay ở cơ sở; nếu chưa tới đó mới gọi phần nhỏ hơn.
:::

## 2. Theo dõi từng lần gọi

Ví dụ kinh điển là giai thừa: 4! = 4 × 3 × 2 × 1. Nhận xét: 4! = 4 × **3!**, tức bài toán 4 chứa bài toán 3.

```java run
public class Main {

    static int fact(int n) {
        System.out.println("vao fact(" + n + ")");
        if (n <= 1) {
            return 1;
        }
        int smaller = fact(n - 1);
        int result = n * smaller;
        System.out.println(
            "fact(" + n + ") = " + n + " * " + smaller + " = " + result
        );
        return result;
    }

    public static void main(String[] args) {
        System.out.println(fact(4));
    }
}
```

```text
vao fact(4)
vao fact(3)
vao fact(2)
vao fact(1)
fact(2) = 2 * 1 = 2
fact(3) = 3 * 2 = 6
fact(4) = 4 * 6 = 24
24
```

Đọc kỹ thứ tự in. Bốn dòng `vao` xuất hiện trước, rồi kết quả mới đi ngược lên. Có hai giai đoạn:

| Đi xuống: gọi và chờ | Đi lên: nhận và nhân |
|---|---|
| `fact(4)` cần `fact(3)`, chờ | `fact(1)` trả 1 |
| `fact(3)` cần `fact(2)`, chờ | `fact(2)` = 2 × 1 = 2 |
| `fact(2)` cần `fact(1)`, chờ | `fact(3)` = 3 × 2 = 6 |
| `fact(1)` trả lời ngay | `fact(4)` = 4 × 6 = 24 |

:::figure v1-6-4-h3
Khi đi ngược lên, kết quả 1,1,2,6,24 lần lượt hoàn tất các phép nhân còn chờ.
:::

Bấm **Chạy từng dòng** và nhìn các khung chồng lên nhau: lúc sâu nhất có bốn khung `fact`, mỗi khung có biến `n` **riêng** (4, 3, 2, 1). Vì vậy khi quay về, `fact(3)` vẫn nhớ `n` của mình là 3.

:::figure v1-6-4-h2
Khung fact(0) đang chạy ở trên; các khung dưới giữ n riêng và chờ kết quả.
:::

## 3. Quên điểm dừng thì tràn ngăn xếp

```java run
public class Main {

    static int count = 0;

    static void forever() {
        count++;
        forever();
    }

    public static void main(String[] args) {
        try {
            forever();
        } catch (StackOverflowError e) {
            System.out.println(
                "Tran ngan xep, da goi hon 1000 lan: " + (count > 1000)
            );
        }
    }
}
```

```text
Tran ngan xep, da goi hon 1000 lan: true
```

Mỗi lần gọi chiếm một khung. Không có điểm dừng thì chồng khung cao mãi cho tới khi hết chỗ: `StackOverflowError`. Hai nguyên nhân thường gặp:

- **Thiếu trường hợp cơ sở.**
- **Có, nhưng không bao giờ tới.** Ví dụ `if (n == 0) return 0;` mà gọi với số âm, hoặc gọi `f(n)` thay vì `f(n - 1)`.

Vì vậy hãy chặn dữ liệu sai: `if (n < 0) throw new IllegalArgumentException(...)`.

:::figure v1-6-4-h4
Miền không âm làm lý do “giảm tới 0” có nghĩa; số âm cần bị chặn theo hợp đồng.
:::

## 4. Cách nghĩ khi viết hàm đệ quy

Đừng cố hình dung cả chuỗi gọi. Trả lời ba câu:

1. **Bài nhỏ nhất** là gì, đáp án của nó?
2. **Giả sử** hàm đã chạy đúng với bài nhỏ hơn, tôi dùng kết quả đó thế nào?
3. Mỗi lần gọi, bài có **chắc chắn nhỏ đi** không?

Áp dụng: tính tổng các chữ số của 4725.

1. Số có một chữ số (`n < 10`) → chính nó.
2. Giả sử đã có tổng chữ số của 472 → cộng thêm chữ số cuối 5.
3. `n / 10` luôn nhỏ hơn `n` → có.

```java run
public class Main {
    static int digitSum(int n) {
        if (n < 10) {
            return n;
        }
        return digitSum(n / 10) + n % 10;
    }
    public static void main(String[] args) {
        System.out.println(digitSum(4725));
    }
}
```

```text
18
```

Câu “giả sử nó đúng với bài nhỏ hơn” có vẻ gian lận, nhưng hợp lệ: bài nhỏ nhất đúng, nên bài kế tiếp đúng, nên bài kế nữa đúng... Trong toán, cách lập luận này là **quy nạp**.

## 5. Làm trước hay sau lời gọi?

Vị trí của lệnh in so với lời gọi đệ quy quyết định thứ tự:

```java run
public class Main {

    static void down(int n) {
        if (n == 0) return;
        System.out.print(n + " ");
        down(n - 1);
    }

    static void up(int n) {
        if (n == 0) return;
        up(n - 1);
        System.out.print(n + " ");
    }

    public static void main(String[] args) {
        down(3);
        System.out.println();
        up(3);
        System.out.println();
    }
}
```

```text
3 2 1 
1 2 3
```

- `down` in **trước** khi gọi → in lúc đi xuống: 3 2 1.
- `up` in **sau** khi gọi → in lúc quay về: 1 2 3.

Câu này rất hay ra trong bài kiểm tra.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Cứ thấy n −1 là bảo đảm dừng. **Nên viết:** Kiểm cả miền đầu vào và mốc cơ sở mà bước ấy sẽ tới.
- **Dễ viết nhầm:** Cho giai thừa 0 trả 0 vì “không có gì”. **Nên viết:** 0!=1; phần tử khởi đầu của tích khác tổng.
- **Dễ viết nhầm:** Gộp mọi n thành một ô biến. **Nên viết:** Vẽ riêng từng khung để không mất số cần nhân lúc trả ngược.
- **Dễ viết nhầm:** Chỉ bắt StackOverflowError rồi bỏ qua. **Nên viết:** Sửa nguyên nhân hoặc dùng cách khác phù hợp độ sâu.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Winding / unwinding | Tạo lời gọi và chờ / trả kết quả và tiếp tục caller. |
| Base / recursive case | Không gọi tiếp / gọi nhỏ hơn và ghép. |
| Dừng toán học / chạy được | Có tiến tới cơ sở / còn phụ thuộc stack và miền kiểu. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Giai thừa 4 {level=1 dang=D1}
Tính fact(4) với cơ sở fact(0)=1.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long fact(int n) {
        if (n < 0 || n > 20) throw new IllegalArgumentException();
        if (n == 0) return 1;
        return n * fact(n - 1);
    }

    public static void main(String[] args) {
        System.out.print(fact(4));
    }
}
```

:::solution
```text
24
```

**Đọc từng bước.**

1. Các lời gọi xuống là 4,3,2,1,0. Mỗi khung giữ n của riêng nó.
2. Ở 0 trả 1, sau đó 1*1=1,2*1=2,3*2=6,4*6=24.

**Đáp số.** 24.
:::

:::

:::example Ví dụ 2 — Trường hợp cơ sở 0 {level=1 dang=D2}
Gọi thẳng fact(0). Có lời gọi con nào không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long fact(int n) {
        if (n < 0 || n > 20) throw new IllegalArgumentException();
        if (n == 0) return 1;
        return n * fact(n - 1);
    }

    public static void main(String[] args) {
        System.out.print(fact(0));
    }
}
```

:::solution
```text
1
```

**Đọc từng bước.**

1. 0 được guard cho phép và thỏa n==0.
2. Máy return 1 ngay, không vào bước n*fact(n −1). Chỉ có một lần gọi fact.

**Đáp số.** 1, một lời gọi fact.
:::

:::

:::example Ví dụ 3 — Vết trước và sau lời gọi {level=2 dang=D3}
Xem các chữ B in trước và A in sau lời gọi con khi n=2.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void trace(int n) {
        System.out.print("B" + n + " ");
        if (n > 0) trace(n - 1);
        System.out.print("A" + n + " ");
    }

    public static void main(String[] args) {
        trace(2);
    }
}
```

:::solution
```text
B2 B1 B0 A0 A1 A2
```

**Đọc từng bước.**

1. Lúc đi xuống, in B2, B1, B0 theo thứ tự các lời gọi.
2. Tới 0 không gọi tiếp, inA0; quay về 1 inA1; cuối cùng về 2 inA2.

**Đáp số.** B 2 B 1 B 0 A 0 A 1 A 2.
:::

:::

:::example Ví dụ 4 — Đếm lời gọi {level=2 dang=D4}
Vẫn tính fact(4), nhưng mỗi lần vào hàm ta tăng calls.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int calls = 0;

    static long factCount(int n) {
        calls++;
        if (n == 0) return 1;
        return n * factCount(n - 1);
    }

    public static void main(String[] args) {
        long result = factCount(4);
        System.out.print(result + "," + calls);
    }
}
```

:::solution
```text
24,5
```

**Đọc từng bước.**

1. Năm giá trị n được đưa vào là 4,3,2,1,0, nên calls=5.
2. Phần tính tích không thay đổi, vẫn trả 24. Đừng chỉ đếm bốn lần giảm n mà quên lời gọi ban đầu/cơ sở.

**Đáp số.** 24 và 5 lời gọi.
:::

:::

:::example Ví dụ 5 — Tổng 1 đến n {level=2 dang=D5}
Đổi phép ghép từ nhân sang cộng để tính 1+2+3+4.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int sum(int n) {
        if (n < 0) throw new IllegalArgumentException();
        if (n == 0) return 0;
        return n + sum(n - 1);
    }

    public static void main(String[] args) {
        System.out.print(sum(4));
    }
}
```

:::solution
```text
10
```

**Đọc từng bước.**

1. sum(0)=0. Trả ngược lần lượt sum 1=1, sum 2=3, sum 3=6.
2. sum 4 cộng 4 vào 6 thành 10.

**Đáp số.** 10.
:::

:::

:::example Ví dụ 6 — Đếm chữ số {level=2 dang=D6}
Đếm chữ số của 507 bằng cách bỏ chữ số cuối.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int digits(int n) {
        if (n < 0) throw new IllegalArgumentException();
        if (n < 10) return 1;
        return 1 + digits(n / 10);
    }

    public static void main(String[] args) {
        System.out.println(digits(507));
        System.out.print(digits(0));
    }
}
```

:::solution
```text
3
1
```

**Đọc từng bước.**

1. 507/10 thành 50,50/10 thành 5. Tới một số dưới 10, trả 1 vì nó có một chữ số.
2. Hai khung phía ngoài mỗi khung cộng 1, nên 507 có 3 chữ số. Riêng 0 được quy ước có 1 chữ số.

**Đáp số.** 3 rồi 1.
:::

:::

:::example Ví dụ 7 — Từ chối miền âm {level=3 dang=D7}
Gửi −1 vào fact để xem đường dữ liệu sai.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static long fact(int n) {
        if (n < 0 || n > 20) throw new IllegalArgumentException();
        if (n == 0) return 1;
        return n * fact(n - 1);
    }

    public static void main(String[] args) {
        System.out.print(fact(-1));
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException
	at Main.fact(Main.java:4)
	at Main.main(Main.java:10)
```

**Đọc từng bước.**

1. Guard n<0||n>20 đúng ngay.
2. Hàm ném IllegalArgumentException trước khi gọi con; nó không cố giảm mãi một số âm.

**Đáp số.** IllegalArgumentException, không cố đệ quy vô hạn.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Viết dữ liệu hợp lệ và công thức bằng câu dễ hiểu.
2. Tìm một trường hợp có thể trả ngay mà không nhờ lời gọi khác.
3. Chọn cách làm dữ liệu tiến tới trường hợp ấy.
4. Ghi mỗi lần gọi một khung, giữ riêng n và phép tính đang chờ.
5. Trả ngược từng khung; thử 0,1, vài số lớn hơn và dữ liệu bị từ chối.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Tổng 1 đến n {level=1}
Viết `static int sum(int n)` bằng đệ quy. `sum(0)` là 0, `sum(5)` là 15.

:::hint
Tổng tới 5 = tổng tới 4, cộng 5.
:::

:::solution
```java run
public class Main {

    static int sum(int n) {
        if (n == 0) {
            return 0;
        }
        return sum(n - 1) + n;
    }

    public static void main(String[] args) {
        System.out.println(sum(0) + " " + sum(5));
    }
}
```

```text
0 15
```
:::
:::

:::exercise Bài 2. Lũy thừa {level=2}
Viết `power(int base, int exp)` với `exp >= 0`. `power(2, 10)` là 1024. Bao nhiêu lần gọi?

:::solution
```java run
public class Main {

    static int power(int base, int exp) {
        if (exp == 0) {
            return 1;
        }
        return base * power(base, exp - 1);
    }

    public static void main(String[] args) {
        System.out.println(power(2, 10));
        System.out.println(power(5, 0));
    }
}
```

```text
1024
1
```

11 lần gọi: `exp` đi từ 10 về 0. Mọi số mũ 0 đều bằng 1, đó là trường hợp cơ sở.
:::
:::

:::exercise Bài 3. Đảo chuỗi {level=3}
Viết `static String reverse(String s)` bằng đệ quy. Không dùng vòng lặp.

:::hint
Bài nhỏ nhất: chuỗi rỗng. Với `"abc"`: đảo phần `"bc"` (bỏ ký tự đầu) rồi ghép `'a'` vào **cuối**.
:::

:::solution
```java run
public class Main {

    static String reverse(String s) {
        if (s.isEmpty()) {
            return "";
        }
        return reverse(s.substring(1)) + s.charAt(0);
    }

    public static void main(String[] args) {
        System.out.println(reverse("java"));
    }
}
```

```text
avaj
```

Đi xuống: `"java"` → `"ava"` → `"va"` → `"a"` → `""`. Quay về: `"a"`, `"av"`, `"ava"`, `"avaj"`.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Fact(3) với cơ sở 0!=1 trả mấy?
:::answer 6
6. Trả ngược 1 rồi 1,2,6; mỗi khung nhân thêm n của mình.
:::

:::

:::quiz Câu 2
Fact(3) gọi cả cơ sở 0 thì vào fact mấy lần?
:::answer 4
4 lần với n=3,2,1,0. Nói rõ đang đếm lời gọi fact, chưa cộng khung main.
:::

:::

:::quiz Câu 3
Sum(0) của tổng các số dương từ 1 tới 0 được quy ước là gì?
:::answer 0
0, là tổng rỗng. Nó khác cơ sở giai thừa dùng 1.
:::

:::

:::quiz Câu 4
In n trước khi gọi f(n −1), bắt đầu 2: thứ tự số in?
:::answer 2 1 0
2,1,0 vì lệnh in chạy ngay ở lúc đi xuống.
:::

:::

:::quiz Câu 5
Nếu chuyển lệnh in ra sau lời gọi con, bắt đầu 2: thứ tự?
:::answer 0 1 2
0,1,2 vì mỗi khung chờ con xong mới in n của mình.
:::

:::

:::quiz Câu 6
Đếm chữ số 10 bằng chia 10 với cơ sở n<10 trả 1 thì kết quả?
:::answer 2
2. 10 nhờ 1, trường hợp 1 trả 1 chữ số; khung 10 cộng thêm 1.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Quy tắc | Điều kiện |
|---|---|
| 0!=1 | Cơ sở factorial |
| n!=n*(n −1)! | n>0; giới hạn long trong bài n≤20 |
| Calls fact(n) | n+1 với base 0, không gọi thừa |
| sum(0)=0; sum(n)=n+sum(n −1) | n≥0, không tràn |
| digits(n)=1 nếu n<10 | n≥0; quy ước digits 0=1 |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| recursion | đệ quy |
| base case | trường hợp cơ sở |
| recursive case | trường hợp đệ quy |
| winding | giai đoạn gọi xuống |
| unwinding | giai đoạn trả ngược |
| stack overflow | tràn ngăn xếp |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Đọc giai thừa từng bước trong miền an toàn
**Cần thỏa những gì?** n nguyên từ 0 tới 20; máy đủ chỗ cho n+1 khung fact; fact(0) trả 1, còn n>0 trả n*fact(n −1).

**Khi đó điều gì xảy ra?** Hàm trả n! dạng long. Nó vào fact n+1 lần tính cả lời gọi với 0; số khung fact cùng tồn tại nhiều nhất cũng là n+1.

**Nếu viết khác đi.** Đổi fact(0) thành 0 sẽ làm mọi tích phía ngoài thành 0. Bỏ giới hạn 20 có thể làm long tràn từ 21!, nên số máy trả không còn bằng giai thừa toán học.
:::

:::proof Giải thích quy tắc
Ở 0, đáp án 1 là đúng sẵn. Với n>0, ta nhờ phần n −1 nhỏ hơn rồi nhân thêm n. Số n giảm tới 0, mỗi kết quả trả ngược điền đúng phép nhân đang chờ. Điều kiện không tràn và đủ stack giúp các bước ấy thực hiện được trên máy.
:::
:::

:::recall Dùng lại kiến thức
Cách mỗi lời gọi có tham số riêng nằm ở [[v1-6-2]]. Cách giải thích một việc sẽ dừng đã có ở [[v1-5-1]].
:::

## Nguồn đối chiếu

- [Javanotes 9 §9.1](https://math.hws.edu/javanotes/c9/s1.html) — Đã mở: đệ quy, trường hợp cơ sở, xử lý bài toán nhỏ hơn và thuật toán đệ quy.
- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: bản sao giá trị tham số trong lời gọi.
