---
id: v1-2-4
section: "2.4"
vol: 1
chapter: 2
title: Trace Tables
titleVi: Bảng vết và trạng thái
sessions: [8]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-2-3]
next: [v1-2-5]
---

# 2.4 Bảng vết và trạng thái (Trace Tables)

## Thử ngay · Ví còn bao nhiêu sau khi mua đồ?

Bạn có 80 nghìn, mua đồ hết 25 nghìn rồi được hoàn lại 5 nghìn. Dòng in đầu có tự đổi theo số tiền cuối không?

```java
public class Main {

    public static void main(String[] args) {
        int wallet = 80;
        wallet = wallet - 25;
        System.out.println(wallet);
        wallet = wallet + 5;
        System.out.println(wallet);
    }
}
```

```text
55
60
```

| Sau việc nào? | `wallet` | Dòng vừa in |
|---|---:|---|
| Mở ví | 80 | Chưa in |
| Mua đồ | 55 | Chưa in |
| In lần đầu | 55 | 55 |
| Hoàn tiền | 60 | Chưa in thêm |
| In lần hai | 60 | 60 |

**Thử sửa.** Đổi `wallet + 5` thành `wallet + 10`. Bạn đoán màn hình sẽ in gì?

```text
55
65
```

Lần hoàn tiền đến sau lần in đầu. Vì vậy chỉ dòng thứ hai thay đổi. Bảng trên giữ lại các thời điểm mà khi chạy xong bạn không thể nhìn thấy chỉ bằng cách đọc giá trị cuối.

:::summary Tóm tắt 1 phút
Mỗi lần máy đi qua một lệnh, hãy ghi số mới vào đúng cột. Giữ nguyên các cột chưa thay đổi. Bạn vừa lập bảng theo dõi quá trình chạy, còn gọi là bảng vết.
:::

:::goals Học xong làm được
- Tính vế phải trước khi thay số cũ.
- Theo dõi cả dòng đã in lẫn số còn trong biến.
- Đếm số lần kiểm tra kể cả lần dừng vòng.
:::

:::intuition Bức tranh lớn
Bảng vết giống ảnh chụp sau mỗi nước cờ. Ghi đúng thời điểm giúp bạn thấy biến nào đã đổi và biến nào vẫn giữ giá trị cũ; trộn ảnh trước và sau một lệnh sẽ dẫn đến dự đoán sai.
:::

## 1. Đóng vai máy tính

**Bảng vết** (trace table) là bảng ghi giá trị của mọi biến sau **từng dòng** code. Đây là kỹ năng quan trọng nhất chương này: đề trắc nghiệm hỏi “in ra gì?” và lúc code chạy sai đều cần tới nó.

Cách lập: mỗi biến một cột, mỗi dòng code chạy qua là một hàng.

```java run
public class Main {

    public static void main(String[] args) {
        int wallet = 80;
        int price = 25;
        wallet = wallet - price;
        price = 10;
        System.out.println(wallet);
    }
}
```

```text
55
```

| Vừa chạy xong | wallet | price | In ra |
|---|---|---|---|
| `int wallet = 80;` | 80 | | |
| `int price = 25;` | 80 | 25 | |
| `wallet = wallet - price;` | **55** | 25 | |
| `price = 10;` | 55 | **10** | |
| `println(wallet)` | 55 | 10 | 55 |

Đổi giá thành 10 sau khi đã trả tiền thì ví **không** tự tính lại. Mỗi lệnh chỉ chạy một lần, vào đúng lúc của nó.

Lập bảng ra giấy trước, rồi bấm **Chạy từng dòng** để đối chiếu. Phần “Biến trong bộ nhớ” chính là một hàng của bảng vết.

:::figure v1-2-4-h1
Chỉ x đổi; y không bị tính lại từ quan hệ nào khác.
:::

## 2. Dấu bằng: tính bên phải trước

`wallet = wallet - price` trong toán là vô lý. Trong Java nó gồm hai bước: tính **vế phải** với giá trị hiện tại (80 − 25), rồi mới ghi kết quả vào **vế trái**.

:::figure v1-2-4-h2
Không ghi kết quả vế trái trước khi đánh giá xong vế phải.
:::

Thứ tự dòng tạo ra khác biệt. So hai đoạn định đổi chỗ `a` và `b`:

```java run
public class Main {

    public static void main(String[] args) {
        int a = 1,
            b = 2;
        a = b;
        b = a;
        System.out.println("Thieu bien tam: " + a + " " + b);
        a = 1;
        b = 2;
        int temp = a;
        a = b;
        b = temp;
        System.out.println("Co bien tam   : " + a + " " + b);
    }
}
```

```text
Thieu bien tam: 2 2
Co bien tam   : 2 1
```

| Đoạn 1 | a | b |
|---|---|---|
| đầu | 1 | 2 |
| `a = b;` | 2 | 2 |
| `b = a;` | 2 | 2 |

Số 1 bị ghi đè ngay ở bước đầu và mất vĩnh viễn.

## 3. Vết qua if

Ghi thêm cột cho **câu trả lời** của điều kiện:

```java run
public class Main {

    public static void main(String[] args) {
        int score = 6;
        String result = "?";
        if (score >= 8) {
            result = "Gioi";
        } else if (score >= 5) {
            result = "Dat";
        } else {
            result = "Truot";
        }
        System.out.println(result);
    }
}
```

```text
Dat
```

| Bước | score | Điều kiện | result |
|---|---|---|---|
| khởi tạo | 6 | | ? |
| `score >= 8` | 6 | sai | ? |
| `score >= 5` | 6 | **đúng** | ? |
| gán | 6 | | Dat |

Nhánh cuối không có hàng nào, vì máy không đi qua.

## 4. Vết qua vòng lặp

Mỗi lượt là một nhóm hàng. Viết gọn: mỗi hàng là một lần máy đứng ở câu hỏi của vòng lặp.

```java run
public class Main {

    public static void main(String[] args) {
        int i = 1;
        int sum = 0;
        while (i <= 3) {
            sum = sum + i;
            i = i + 1;
        }
        System.out.println("sum " + sum + ", i " + i);
    }
}
```

```text
sum 6, i 4
```

| Lần hỏi | i | sum | i <= 3? | Làm trong thân |
|---|---|---|---|---|
| 1 | 1 | 0 | đúng | sum = 1, i = 2 |
| 2 | 2 | 1 | đúng | sum = 3, i = 3 |
| 3 | 3 | 3 | đúng | sum = 6, i = 4 |
| 4 | 4 | 6 | **sai** | thoát |

Hai điều người mới hay ghi sai: quên hàng cuối cùng (lần hỏi nhận câu trả lời sai), và tưởng `i` kết thúc bằng 3 trong khi nó là **4**.

:::figure v1-2-4-h3
Có 3 lượt thân nhưng 4 lần kiểm, nếu thân kết thúc bình thường.
:::

## 5. Dùng bảng vết để tìm lỗi

Đoạn này định tính 1 + 2 + 3 + 4 = 10 nhưng ra 6:

```java run
public class Main {

    public static void main(String[] args) {
        int sum = 0;
        int i = 1;
        while (i < 4) {
            sum = sum + i;
            i++;
        }
        System.out.println(sum);
    }
}
```

```text
6
```

| i | sum | i < 4? |
|---|---|---|
| 1 | 0 | đúng |
| 2 | 1 | đúng |
| 3 | 3 | đúng |
| 4 | 6 | sai, **số 4 chưa được cộng** |

Hàng **đầu tiên** khác với điều bạn mong đợi chỉ ra chỗ sai: đáng lẽ `i = 4` vẫn phải vào vòng. Sửa `<` thành `<=`.

Chữ đã in ra màn hình thì không thu lại được. In `x` lúc nó bằng 5 rồi đổi `x` thành 9, màn hình vẫn là 5.

:::figure v1-2-4-h4
Sửa ở nguồn gây sai, không chỉ thay output cuối cho giống ca mẫu.
:::

## 6. Cẩn thận với i++ nằm trong lệnh khác

```java run
public class Main {

    public static void main(String[] args) {
        int i = 5;
        int a = i++;
        int b = ++i;
        System.out.println(i + " " + a + " " + b);
    }
}
```

```text
7 5 7
```

| Bước | i | a | b |
|---|---|---|---|
| `int i = 5;` | 5 | | |
| `int a = i++;` | 6 | 5 | |
| `int b = ++i;` | 7 | 5 | 7 |

`i++` đưa giá trị **cũ** ra rồi mới tăng. `++i` tăng rồi mới đưa ra.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Biến chưa gán mặc định 0. **Đúng:** Biến cục bộ cần gán trước khi đọc trong Java.
- **Sai:** Một hàng ghi lẫn trước/sau. **Đúng:** Ghi rõ thời điểm và giữ nhất quán.
- **Sai:** Chỉ ghi những lần điều kiện đúng. **Đúng:** Ghi thêm lần điều kiện sai khiến máy thoát vòng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Biến / output | Giá trị hiện tại / lịch sử đãin. |
| Số lượt / số lần kiểm | Có thể khác 1 với while hoàn tất bình thường. |
| Vết / chứng minh | Một đầu vào cụ thể / lập luận toàn miền. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Gán và cập nhật {level=2 dang=D1}
Theo dõi hai biến qua ba lần gán sau.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 4;
        int b = a + 3;
        a = b - 2;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
5 7
```

**Nhận dạng.** Cập nhật lần lượt theo hàng.

**Giải.**

1. `a` nhận 4, nên `b` nhận 4 + 3 = 7.
2. Lấy số 7 đang có ở `b` trừ 2 để ghi lại vào `a`.

**Kiểm tra.** Lệnh cuối chỉ đổi `a`, còn `b` vẫn là 7.

**Đáp số.** `5 7`
:::

:::

:::example Ví dụ 2 — Sai khi đổi chỗ {level=2 dang=D2}
Hai lệnh gán có đổi được chỗ của 2 và 9 không?

```java run
public class Main {

    public static void main(String[] args) {
        int a = 2,
            b = 9;
        a = b;
        b = a;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
9 9
```

**Nhận dạng.** Có một lần ghi đè quá sớm.

**Giải.**

1. `a = b` chép 9 vào `a`, làm mất số 2.
2. `b = a` đọc chính số 9 vừa ghi rồi chép ngược lại.

**Kiểm tra.** Không còn biến nào lưu số 2.

**Đáp số.** `9 9`, chưa đổi chỗ thành công.
:::

:::

:::example Ví dụ 3 — Swap có biến tạm {level=2 dang=D3}
Dùng temp để đổi 2 và 9.

```java run
public class Main {

    public static void main(String[] args) {
        int a = 2,
            b = 9;
        int temp = a;
        a = b;
        b = temp;
        System.out.print(a + " " + b);
    }
}
```

:::solution
```text
9 2
```

**Nhận dạng.** Cần chỗ cất số sắp bị ghi đè.

**Giải.**

1. `temp` giữ 2 trước khi `a` nhận 9.
2. `b` nhận lại 2 từ `temp`.

**Kiểm tra.** So với ban đầu, mỗi số đã sang đúng ô bên kia.

**Đáp số.** `9 2`
:::

:::

:::example Ví dụ 4 — Vết nhánh ở biên {level=2 dang=D4}
Điểm đúng bằng 5. Chương trình sẽ chọn 1 hay 0?

```java run
public class Main {

    public static void main(String[] args) {
        int x = 5;
        int y = x >= 5 ? 1 : 0;
        System.out.print(y);
    }
}
```

:::solution
```text
1
```

**Nhận dạng.** Số cần xét bằng đúng ngưỡng.

**Giải.**

1. Dấu `>=` chấp nhận cả trường hợp bằng 5.
2. Điều kiện đúng nên dùng số ngay sau dấu hỏi.

**Kiểm tra.** Nếu bỏ dấu bằng thì cùng dữ liệu lại chọn 0.

**Đáp số.** `y = 1`
:::

:::

:::example Ví dụ 5 — Vết tổng lặp {level=2 dang=D5}
Tính tổng từ 1 đến 3. Điều kiện được kiểm tra mấy lần?

```java run
public class Main {

    public static void main(String[] args) {
        int sum = 0,
            i = 1,
            checks = 0;
        while (true) {
            checks++;
            if (!(i <= 3)) break;
            sum += i;
            i++;
        }
        System.out.print(sum + " " + checks);
    }
}
```

| Sau bước | i | sum |
|---|---:|---:|
| Khởi tạo |1|0|
| Lượt 1 |2|1|
| Lượt 2 |3|3|
| Lượt 3 |4|6|
| Kiểm cuối |4|6|

:::solution
```text
6 4
```

**Nhận dạng.** Mỗi lần vào kiểm tra, `checks` tăng trước khi biết có cộng tiếp hay không.

**Giải.**

1. Với `i` bằng 1, 2, 3, tổng lần lượt là 1, 3, 6.
2. Với `i` bằng 4, máy đã tăng `checks` lên 4 rồi mới thoát bằng `break`.

**Kiểm tra.** Bảng có ba hàng làm phép cộng và thêm một hàng kiểm cuối.

**Đáp số.** In `6 4`. Có 3 lượt cộng và 4 lần kiểm.
:::

:::

:::example Ví dụ 6 — Output không đổi theo biến {level=2 dang=D6}
Dự đoán hai dòng được in.

```java run
public class Main {

    public static void main(String[] args) {
        int x = 3;
        System.out.println(x);
        x = 8;
        System.out.print(x);
    }
}
```

:::solution
```text
3
8
```

**Nhận dạng.** Hai lệnh in ở hai thời điểm khác nhau.

**Giải.**

1. Lần đầu `x` là 3 nên máy in 3 rồi xuống hàng.
2. Đổi `x` thành 8. Lần in sau đọc số mới.

**Kiểm tra.** Dòng đầu không bị ghi đè.

**Đáp số.** Hai dòng 3 và 8.
:::

:::

:::example Ví dụ 7 — Hiệu ứng hậu tố {level=3 dang=D7}
Dấu tăng đứng sau tên biến. Hai số in ra có bằng nhau không?

```java run
public class Main {

    public static void main(String[] args) {
        int i = 2;
        int x = i++;
        System.out.print(x + " " + i);
    }
}
```

:::solution
```text
2 3
```

**Nhận dạng.** Dấu tăng nằm sau tên biến.

**Giải.**

1. `i++` cho giá trị cũ là 2 để gán vào `x`.
2. Kết thúc lệnh, `i` đã tăng lên 3.

**Kiểm tra.** Đừng chép số mới của `i` vào cả hai cột.

**Đáp số.** `2 3`
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Viết tên biến ở đầu từng cột.
2. Ghi các giá trị ban đầu.
3. Làm đúng một lệnh rồi ghi hàng mới.
4. Thêm hàng khi kiểm tra điều kiện và ghi riêng phần đã in.
5. So với màn hình, tìm hàng đầu tiên bị lệch.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Lập bảng {level=1}
Lập bảng vết rồi cho biết kết quả:

```java
int x = 4;

int y = x * 2;

x = y - x;

y = y + x;

System.out.println(x + " " + y);
```

:::solution
| Sau dòng | x | y |
|---|---|---|
| `int x = 4;` | 4 | |
| `int y = x * 2;` | 4 | 8 |
| `x = y - x;` | 4 | 8 |
| `y = y + x;` | 4 | 12 |

```java run
public class Main {

    public static void main(String[] args) {
        int x = 4;
        int y = x * 2;
        x = y - x;
        y = y + x;
        System.out.println(x + " " + y);
    }
}
```

```text
4 12
```
:::
:::

:::exercise Bài 2. Vết vòng lặp {level=2}
In ra gì? Vòng chạy mấy lượt?

```java
int n = 13;

int count = 0;

while (n > 1) {
    if (n % 2 == 0) {
        n = n / 2;
    } else {
        n = n - 1;
    }
    count++;
}

System.out.println(count);
```

:::solution
| Lượt | n trước | chẵn? | n sau | count |
|---|---|---|---|---|
| 1 | 13 | không | 12 | 1 |
| 2 | 12 | có | 6 | 2 |
| 3 | 6 | có | 3 | 3 |
| 4 | 3 | không | 2 | 4 |
| 5 | 2 | có | 1 | 5 |

```java run
public class Main {

    public static void main(String[] args) {
        int n = 13;
        int count = 0;
        while (n > 1) {
            if (n % 2 == 0) {
                n = n / 2;
            } else {
                n = n - 1;
            }
            count++;
        }
        System.out.println(count);
    }
}
```

```text
5
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Ban đầu `a` là 3. Sau `a = a + 4`, giá trị mới là gì?

:::answer 7
Lấy số 3 ở hàng trước cộng 4.
:::

:::
:::quiz Câu 2
Chép số 3 từ `a` sang `b`, rồi đổi `a` thành 9. `b` bằng mấy?

:::answer 3
`b` đã giữ bản sao của số 3.
:::

:::
:::quiz Câu 3
Vòng `while` chạy ba lượt rồi dừng vì điều kiện sai. Có mấy lần kiểm?

:::answer 4
Ba lần đúng và một lần sai. Nếu thoát sớm bằng `break` thì cách đếm có thể khác.
:::

:::
:::quiz Câu 4
Đổi biến có sửa được dòng đã in không?

:::answer Không
Dòng đã in ghi lại số ở thời điểm cũ.
:::

:::
:::quiz Câu 5
`i` đang bằng 4. Sau `x = ++i`, hai biến bằng mấy?

:::answer Cả hai bằng 5
Dấu tăng đứng trước nên máy tăng lên 5 rồi dùng số đó để gán.
:::

:::
:::quiz Câu 6
Một bảng vết đủ chứng minh đúng cho mọi dữ liệu không?

:::answer Không
Bạn mới lần theo một lần chạy cụ thể.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Thao tác | Cách vết |
|---|---|
| x←E | Tính E cũ rồi cập nhập x |
| IF | GhiBoolean, chỉ theo nhánh được chọn |
| WHILE | Ghi cả kiểm cuối false |
| OUTPUT | Nối kết quả in tại thời điểm lệnh |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| state | trạng thái |
| trace table | bảng vết |
| assignment | phép gán |
| dry run | chạy tay |
| side effect | hiệu ứng phụ |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Khi nào chỉ cần đổi một ô?
**Điều kiện.** Trong lệnh gán `x = E`, phần E chỉ đọc dữ liệu, không làm thay đổi biến nào và tính xong bình thường.

**Kết luận.** Ô x nhận kết quả tính bằng số liệu ở hàng trước. Các ô biến khác giữ nguyên.

**Nếu bỏ điều kiện.** Với `x = i++`, chính biểu thức bên phải còn làm tăng i. Bạn phải cập nhật cả hai cột.
:::

:::proof Giải thích quy tắc
Máy cần có kết quả trước khi lưu. Trong lúc tính, nếu các biến không bị thay đổi thì mọi giá trị cần dùng đều có sẵn ở hàng trước.
:::
:::

:::recall Dùng lại kiến thức
Mã giả và luồng ở [[v1-2-3]].
:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
