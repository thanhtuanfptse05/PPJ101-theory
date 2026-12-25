---
id: v1-5-2
section: "5.2"
vol: 1
chapter: 5
title: For Loops and Counters
titleVi: For, bộ đếm và chuyển điều khiển
sessions: [23]
clo: [CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-5-1]
next: [v1-5-3]
---

# 5.2 For, bộ đếm và chuyển điều khiển (For Loops and Counters)

## Thử ngay · Mỗi ngày bỏ ống 10 nghìn

Bạn tiết kiệm 10 nghìn mỗi ngày trong 3 ngày. Chương trình sẽ in số tiền sau từng ngày như thế nào?

```java
public class Main {

    public static void main(String[] args) {
        int days = 3;
        int saved = 0;
        for (int day = 1; day <= days; day++) {
            saved += 10;
            System.out.println("Ngay " + day + ": " + saved);
        }
    }
}
```

```text
Ngay 1: 10
Ngay 2: 20
Ngay 3: 30
```

1. `saved=0` là chưa có tiền trong ống. `day=1` là ngày đầu.
2. 1<=3 đúng nên máy cộng 10 và in Ngay 1: 10.
3. `day++` chuyển sang ngày 2; vòng tiếp cộng thêm 10 thành 20.
4. Ngày 3 làm tổng thành 30. Khi day tăng 4,4<=3 sai nên dừng.

**Thử sửa.** Đổi `int days = 3;` thành `int days = 1;`. Nếu chỉ tiết kiệm một ngày, chương trình còn in ngày 2 không?

```text
Ngay 1: 10
```

days=1 chỉ cho phép lượt day=1. Sau lượt đó, day=2 không còn thỏa 2<=1 nên máy dừng. Việc chọn< hay<= quyết định có tính cả ngày ở mốc cuối không.

:::summary Tóm tắt 1 phút
for rất tiện khi bạn biết phải đi qua những số nào: ngày 1 đến ngày 3, hoặc ô 0 đến ô cuối của chuỗi. Bạn sẽ nhìn ba phần khởi đầu, điều kiện và cập nhật để biết chính xác số lượt. break dừng cả vòng gần nhất; continue chỉ bỏ phần còn lại của một lượt.
:::

:::goals Học xong làm được
- Viết được for có cận đầu và cận cuối rõ ràng.
- Dự đoán giá trị biến đếm và số lượt.
- Dùng break/continue đúng chỗ và phân biệt hai lệnh.
:::

:::intuition Bức tranh lớn
for giống một tờ lịch có ba thông tin trên đầu: bắt đầu ngày nào, còn trong lịch không và chuyển sang ngày tiếp ra sao. Bạn nhìn ba phần ấy trước khi đọc việc làm trong mỗi ngày.
:::

:::figure v1-5-2-h1
Đọc theo thứ tự khởi tạo, kiểm, thân rồi cập nhật; sau đó quay lại kiểm.
:::

## 1. for gom ba việc của vòng lặp vào một dòng

Ở bài trước, mỗi vòng `while` cần khởi tạo, điều kiện và cập nhật nằm ở ba chỗ khác nhau. Quên một chỗ là sai. `for` đặt cả ba lên cùng một dòng:

```java
for (khởi tạo; điều kiện; cập nhật) {
    // thân
}
```

Hai chương trình dưới đây làm y hệt nhau:

```java run
public class Main {

    public static void main(String[] args) {
        int a = 1;
        while (a <= 3) {
            System.out.println("while " + a);
            a++;
        }
        for (int b = 1; b <= 3; b++) {
            System.out.println("for " + b);
        }
    }
}
```

```text
while 1
while 2
while 3
for 1
for 2
for 3
```

Thứ tự máy chạy `for` là điểm hay bị hiểu sai nhất:

1. **Khởi tạo** `int b = 1` chạy đúng **một lần**, lúc bắt đầu.
2. Hỏi **điều kiện** `b <= 3`. Sai thì thoát.
3. Chạy **thân**.
4. Chạy **cập nhật** `b++`.
5. Quay lại bước 2.

`b++` tuy viết ở dòng đầu nhưng chạy **sau** thân. Vì vậy lượt đầu tiên `b` vẫn là 1. Bấm **Chạy từng dòng** ở trên để thấy máy nhảy lên dòng `for` sau mỗi lượt.

:::remember Chọn for hay while?
- Biết trước số lượt, hoặc đếm từ đâu tới đâu: dùng `for`.
- Lặp tới khi có chuyện gì đó xảy ra, không biết bao nhiêu lượt: dùng `while`.
:::

## 2. Bắt đầu từ 0 hay 1, dùng < hay <=

Có hai kiểu đếm cần thuộc:

| Muốn | Viết | i nhận các giá trị | Số lượt |
|---|---|---|---|
| Lặp n lần, đánh số từ 0 | `for (int i = 0; i < n; i++)` | 0, 1, ..., n−1 | n |
| Lặp n lần, đánh số từ 1 | `for (int i = 1; i <= n; i++)` | 1, 2, ..., n | n |

Cặp **0 đi với `<`**, cặp **1 đi với `<=`**. Trộn lẫn sẽ thừa hoặc thiếu một lượt, lỗi này gọi là **off-by-one**.

```java run
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int c1 = 0,
            c2 = 0,
            c3 = 0;
        for (int i = 0; i < n; i++) c1++;
        for (int i = 1; i <= n; i++) c2++;
        for (int i = 0; i <= n; i++) c3++;
        System.out.println("0 voi <  : " + c1 + " luot");
        System.out.println("1 voi <= : " + c2 + " luot");
        System.out.println("0 voi <= : " + c3 + " luot (thua 1)");
    }
}
```

```text
0 voi <  : 3 luot
1 voi <= : 3 luot
0 voi <= : 4 luot (thua 1)
```

Vì sao lập trình viên thích đếm từ 0? Vì ô trong mảng và ký tự trong chuỗi đều đánh số từ 0. Tập quen từ bây giờ thì chương 7 sẽ nhẹ hơn nhiều.

:::figure v1-5-2-h2
Trong[0,4), các số được dùng là 0..3; 4 chỉ để nhận biết đã đi hết.
:::

Phần cập nhật không nhất thiết là `i++`:

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print("Dem lui: ");
        for (int i = 5; i >= 1; i--) {
            System.out.print(i + " ");
        }
        System.out.println();
        System.out.print("So chan: ");
        for (int i = 0; i <= 10; i += 2) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

```text
Dem lui: 5 4 3 2 1 
So chan: 0 2 4 6 8 10
```

Đếm lùi thì điều kiện phải là `>=` hoặc `>`. Viết `for (int i = 5; i <= 1; i--)` sẽ không chạy lượt nào, vì `5 <= 1` sai ngay từ đầu.

## 3. Biến đếm chỉ sống trong vòng lặp

`int i` khai báo trong ngoặc của `for` chỉ dùng được bên trong vòng đó:

```java bad
public class Main {

    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) {
            System.out.println(i);
        }
        System.out.println("Ket thuc voi i = " + i);
    }
}
```

```text
Main.java:7: error: cannot find symbol
        System.out.println("Ket thuc voi i = " + i);
                                                 ^
  symbol:   variable i
  location: class Main
1 error
```

`cannot find symbol` nghĩa là “không tìm thấy tên này”. Nếu cần dùng `i` sau vòng lặp, khai báo nó trước:

```java run
public class Main {

    public static void main(String[] args) {
        int i;
        for (i = 0; i < 3; i++) {
            System.out.println(i);
        }
        System.out.println("Ket thuc voi i = " + i);
    }
}
```

```text
0
1
2
Ket thuc voi i = 3
```

Sau vòng, `i` bằng **3** chứ không phải 2. Con số 3 chính là giá trị làm điều kiện `i < 3` sai.

## 4. break: ra khỏi vòng ngay

`break` kết thúc vòng lặp ngay lập tức, bỏ qua mọi thứ còn lại. Dùng khi đã tìm được thứ cần tìm.

Tìm số nhỏ nhất từ 1 trở lên chia hết cho cả 4 và 6:

```java run
public class Main {

    public static void main(String[] args) {
        int answer = 0;
        for (int i = 1; i <= 100; i++) {
            if (i % 4 == 0 && i % 6 == 0) {
                answer = i;
                break;
            }
        }
        System.out.println("Tim thay " + answer);
    }
}
```

```text
Tim thay 12
```

Vòng chạy tới `i = 12` thì dừng, không cần xét 88 số còn lại. Nếu bỏ `break`, `answer` sẽ bị ghi đè bằng 24, 36... và cuối cùng là 96: số **lớn nhất** thay vì nhỏ nhất.

## 5. continue: bỏ qua lượt này, sang lượt sau

`continue` bỏ phần còn lại của **lượt hiện tại**, rồi đi tiếp. Vòng lặp vẫn chạy.

```java run
public class Main {

    public static void main(String[] args) {
        int total = 0;
        for (int day = 1; day <= 7; day++) {
            if (day == 6 || day == 7) {
                continue;
            }
            total += 8;
            System.out.println("Ngay " + day + " lam 8 gio, tong " + total);
        }
        System.out.println("Ca tuan " + total + " gio");
    }
}
```

```text
Ngay 1 lam 8 gio, tong 8
Ngay 2 lam 8 gio, tong 16
Ngay 3 lam 8 gio, tong 24
Ngay 4 lam 8 gio, tong 32
Ngay 5 lam 8 gio, tong 40
Ca tuan 40 gio
```

| Lệnh | Hiệu quả | Hình dung |
|---|---|---|
| `break` | Thoát hẳn vòng lặp | Bỏ về, không làm nữa |
| `continue` | Bỏ lượt này, làm lượt kế | Bỏ qua khách này, gọi khách sau |

:::wrong continue trong while dễ gây lặp vô hạn
```java
int i = 0;

while (i < 5) {
    if (i == 2) {
        continue; // nhảy lên while, bỏ mất i++
    }
    System.out.println(i);
    i++;
}
```
Khi `i = 2`, máy nhảy lên kiểm tra lại mà chưa kịp tăng `i`. Nó kẹt ở số 2 mãi mãi. Với `for`, `continue` vẫn chạy phần cập nhật nên không bị lỗi này.
:::

:::figure v1-5-2-h3
continue vẫn chạy update của for; break đi ra sau vòng.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Duyệt chỉ số bằng i<=length. **Nên viết:** Dùng i<length vì ô cuối là length −1.
- **Dễ viết nhầm:** Nghĩ continue bỏ phần cập nhật của for. **Nên viết:** Vẫn theo update rồi kiểm; chỉ các dòng thân còn lại bị bỏ.
- **Dễ viết nhầm:** Khai báo for(int i=...) rồi đọc i sau vòng. **Nên viết:** Nếu thực sự cần i sau vòng, khai báo nó trước for.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| break / continue | Rời cấu trúc gần nhất / sang lượt tiếp. |
| for / enhanced for | Duyệt chỉ số/cập nhật tùy ý / duyệt giá trị. |
| <n / <=n | Loại n / gồm n. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — For nửa kín {level=1 dang=D1}
In từ 0 và dừng trước 4.

```java run
public class Main {

    public static void main(String[] args) {
        for (int i = 0; i < 4; i++) System.out.print(i + " ");
    }
}
```

:::solution
```text
0 1 2 3
```

**Đọc từng bước.**

1. for khởi i=0. Mỗi lần i<4 đúng, máy in rồi tăng i.
2. Các số in là 0,1,2,3. Khi i=4, máy dừng mà không in 4.

**Đáp số.** 0 1 2 3.
:::

:::

:::example Ví dụ 2 — Đếm lùi {level=1 dang=D2}
Bắt đầu 5, mỗi lần lùi 2, chỉ in khi còn dương.

```java run
public class Main {

    public static void main(String[] args) {
        for (int i = 5; i > 0; i -= 2) System.out.print(i + " ");
    }
}
```

:::solution
```text
5 3 1
```

**Đọc từng bước.**

1. Các giá trị đầu lượt là 5,3,1 và đều thỏa i>0.
2. Cập nhật tiếp thành −1 làm điều kiện sai; vì vậy chỉ có ba số.

**Đáp số.** 5 3 1.
:::

:::

:::example Ví dụ 3 — Đếm điều kiện {level=2 dang=D3}
Đếm có bao nhiêu số chia hết 3 từ 1 đến 10.

```java run
public class Main {

    public static void main(String[] args) {
        int count = 0;
        for (int i = 1; i <= 10; i++) if (i % 3 == 0) count++;
        System.out.print(count);
    }
}
```

:::solution
```text
3
```

**Đọc từng bước.**

1. Mỗi i được thử bằng i%3==0. Chỉ 3,6,9 thỏa.
2. Mỗi lần thỏa tăng count 1 nên kết quả là 3.

**Đáp số.** 3.
:::

:::

:::example Ví dụ 4 — Continue bỏ số chẵn {level=2 dang=D4}
Bỏ các số chẵn dưới 6 nhưng vẫn đi tiếp để tìm số lẻ.

```java run
public class Main {

    public static void main(String[] args) {
        for (int i = 0; i < 6; i++) {
            if (i % 2 == 0) continue;
            System.out.print(i + " ");
        }
    }
}
```

:::solution
```text
1 3 5
```

**Đọc từng bước.**

1. 0,2,4 làm điều kiện chẵn đúng nên continue bỏ lệnh in.
2. Ở 1,3,5 máy đi tới lệnh in. Sau mọi lượt, kể cả continue, i++ vẫn chạy.

**Đáp số.** 1 3 5.
:::

:::

:::example Ví dụ 5 — Break khi tìm thấy {level=2 dang=D5}
Tìm bội 7 đầu tiên sau 10. Khi đã tìm thấy thì không cần tìm nữa.

```java run
public class Main {

    public static void main(String[] args) {
        for (int i = 11; i <= 30; i++) {
            if (i % 7 == 0) {
                System.out.print(i);
                break;
            }
        }
    }
}
```

:::solution
```text
14
```

**Đọc từng bước.**

1. 11,12,13 chưa chia hết 7 nên chưa in.
2. 14 thỏa; máy in 14 rồi break rời vòng. Các số 21,28 không được xét tiếp.

**Đáp số.** 14.
:::

:::

:::example Ví dụ 6 — Phân biệt < và <= {level=2 dang=D6}
Dùng n=0 để nhìn rõ khác biệt giữa< và<=.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 0,
            b = 0;
        for (int i = 0; i < 0; i++) a++;
        for (int i = 0; i <= 0; i++) b++;
        System.out.print(a + "," + b);
    }
}
```

:::solution
```text
0,1
```

**Đọc từng bước.**

1. Điều kiện i<0 sai từ i=0 nên a không tăng.
2. Điều kiện i<=0 đúng một lần ở 0 nên b tăng 1 rồi dừng.

**Đáp số.** 0,1.
:::

:::

:::example Ví dụ 7 — Vết kiểm và cập nhật {level=3 dang=D7}
Ta tự đếm lần kiểm và lần cập nhật trong một for có thân rỗng.

```java run
public class Main {

    public static void main(String[] args) {
        int i = 0,
            tests = 0,
            updates = 0;
        for (; ++tests > 0 && i < 3; i++, updates++) {}
        System.out.print(tests + "," + updates + "," + i);
    }
}
```

:::solution
```text
4,3,3
```

**Đọc từng bước.**

1. i=0,1,2 cho ba lượt; phần update chạy ba lần.
2. Máy còn kiểm ở i=3 để biết cần dừng. Vì ++tests nằm trong điều kiện nên tests là 4.
3. Kết quả cuối là tests 4, updates 3, i3; không phải cả ba con số đều bằng số lượt.

**Đáp số.** tests 4, updates 3, i 3.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Viết ra vài giá trị thật mà bạn muốn vòng xử lý.
2. Chọn giá trị đầu, dấu< hay<= và bước tăng/giảm.
3. Tự đếm số lượt trên ví dụ nhỏ.
4. Dùng continue nếu chỉ muốn bỏ một mục; dùng break nếu đã xong cả việc.
5. Thử 0 mục,1 mục và mục cuối để tìm lỗi thừa/thiếu một lượt.
:::

:::figure v1-5-2-h4
Cần vị trí thì dùng biến chỉ số; chỉ cần từng giá trị thì có thể dùng kiểu duyệt giá trị.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Bảng cửu chương {level=1}
Cho `int k = 7;`. In bảng nhân của 7 từ `7 x 1 = 7` tới `7 x 10 = 70`.

:::hint
Biến đếm chạy từ 1 đến 10. Mỗi lượt in một dòng gồm `k`, `i` và `k * i`.
:::

:::solution
```java run
public class Main {
    public static void main(String[] args) {
        int k = 7;
        for (int i = 1; i <= 10; i++) {
            System.out.println(k + " x " + i + " = " +(k * i));
        }
    }
}
```

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
```

Ngoặc quanh `k * i` không bắt buộc vì nhân được tính trước nối chuỗi, nhưng có ngoặc thì dễ đọc hơn. Với phép cộng thì ngoặc là bắt buộc.
:::
:::

:::exercise Bài 2. Đếm số chia hết {level=2}
Từ 1 đến 50 có bao nhiêu số chia hết cho 3 nhưng **không** chia hết cho 5? In số lượng và tổng của chúng.

:::hint
Cần hai biến `count` và `sum` khai báo **trước** vòng lặp. Điều kiện: `i % 3 == 0 && i % 5 != 0`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int count = 0;
        int sum = 0;
        for (int i = 1; i <= 50; i++) {
            if (i % 3 == 0 && i % 5 != 0) {
                count++;
                sum += i;
            }
        }
        System.out.println(count + " so, tong " + sum);
    }
}
```

```text
13 so, tong 318
```

Kiểm bằng tay: có 16 bội của 3 (3 tới 48), trừ đi 15, 30, 45 còn 13.
:::
:::

:::exercise Bài 3. Số nguyên tố {level=3}
Số nguyên tố là số lớn hơn 1, chỉ chia hết cho 1 và chính nó. Cho `int n = 29;`. In `la so nguyen to` hoặc `khong phai`. Thử thêm với 27, 2 và 1.

:::hint
Giả sử `n` là số nguyên tố (`boolean prime = n > 1;`). Thử chia cho 2, 3, ..., n−1. Gặp một số chia hết thì đổi thành `false` và `break`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int[] tests = { 29, 27, 2, 1 };
        for (int n : tests) {
            boolean prime = n > 1;
            for (int d = 2; d * d <= n; d++) {
                if (n % d == 0) {
                    prime = false;
                    break;
                }
            }
            System.out.println(n + (prime ? " la so nguyen to" : " khong phai"));
        }
    }
}
```

```text
29 la so nguyen to
27 khong phai
2 la so nguyen to
1 khong phai
```

Chỉ cần thử tới khi `d * d > n`: nếu `n` có ước lớn hơn căn bậc hai thì phải có một ước nhỏ hơn đi kèm. Với `n = 2`, vòng trong không chạy lần nào và `prime` giữ nguyên `true`, đúng. Với `n = 1`, `prime` là `false` ngay từ đầu.

Lỗi hay gặp: đặt `prime = true` trong `else`. Khi đó kết quả chỉ phụ thuộc vào ước cuối cùng được thử.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
i bắt đầu2, tăng1 trong khi i<5. Những số nào được in?
:::answer 2 3 4
2,3,4. Số5 không thỏa< nên không đi vào thân.
:::

:::

:::quiz Câu 2
Đếm lùi từ3 trong khi i>=1 có mấy lượt?
:::answer 3
Ba lượt:3,2,1. Dấu bằng cho phép xử lý luôn1.
:::

:::

:::quiz Câu 3
For in0..2 nhưng gặp1 thì continue. Còn in gì?
:::answer 0 2
0 và2. continue bỏ phần in của lượt1, nhưng i vẫn tăng sang2.
:::

:::

:::quiz Câu 4
For0..4, gặp2 thì break trước lệnh in. Còn in gì?
:::answer 0 1
0 và1. Ở2, máy đã thoát trước khi in;3,4 không còn được xét.
:::

:::

:::quiz Câu 5
Có bao nhiêu số chẵn từ1 đến7?
:::answer 3
Ba số2,4,6. Mỗi số đạt điều kiện tăng bộ đếm một lần.
:::

:::

:::quiz Câu 6
Bắt đầu0, điều kiện i<0: thân chạy0 hay1 lượt?
:::answer 0
0 lượt vì for kiểm điều kiện trước khi làm thân đầu tiên.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Cấu trúc | Thứ tự |
|---|---|
| for(init; P; U) | init→P→body→U→P |
| continue trong for | U rồi P |
| break | Ra sau vòng/switch gần nhất |
| [a, b), bước 1 | b−a lần, nếu a≤b, không tràn/thoát sớm |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| counter | bộ đếm |
| initialization | khởi tạo |
| update | cập nhật |
| off-by-one error | lỗi lệch một đơn vị |
| break | thoát cấu trúc |
| continue | sang lượt tiếp |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Đếm số lượt bằng khoảng cần đi qua
**Cần thỏa những gì?** a, b nguyên với a<=b; bắt đầu i=a, giữ i<b, mỗi lượt tăng 1; không có break/ngoại lệ và không tràn số.

**Khi đó điều gì xảy ra?** Máy xử lý a, a+1,..., b −1, tổng cộng b−a lượt. Sau đó còn một lần kiểm ở i=b để dừng.

**Nếu viết khác đi.** Đổi< thành<= sẽ thêm giá trị b. Khi a=b, bản< có 0 lượt còn bản<= có 1 lượt. Nếu có break, vòng có thể dừng trước cận.
:::

:::proof Giải thích quy tắc
Mỗi lần tăng 1 đi sang đúng số nguyên kế tiếp. Từ a đến trước b có b−a số. Sau khi xử lý b −1 và tăng lên b, câu i<b không còn đúng.
:::
:::

:::recall Dùng lại kiến thức
Cách máy kiểm điều kiện và lặp lại thân đã có ở [[v1-5-1]].
:::

## Nguồn đối chiếu

- [Javanotes 9 §3.4](https://math.hws.edu/javanotes/c3/s4.html) — Đã mở: for, đếm ước và nested loops.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
