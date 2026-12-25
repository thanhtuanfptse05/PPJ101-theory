---
id: v1-5-1
section: "5.1"
vol: 1
chapter: 5
title: While and Do While
titleVi: While, do-while và tính dừng
sessions: [22]
clo: [CLO5, CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-4-4]
next: [v1-5-2]
---

# 5.1 While, do-while và tính dừng (While and Do While)

## Thử ngay · Pha đủ số cốc đã đặt

Khách đặt 3 cốc. Mỗi lượt bạn pha một cốc và báo số thứ tự. Máy có biết dừng sau cốc thứ 3 không?

```java
public class Main {

    public static void main(String[] args) {
        int cups = 3;
        int done = 0;
        while (done < cups) {
            done++;
            System.out.println("Pha coc " + done);
        }
        System.out.println("Da pha: " + done);
    }
}
```

```text
Pha coc 1
Pha coc 2
Pha coc 3
Da pha: 3
```

`cups` là số cốc khách đặt. `done` là số cốc đã pha. Đọc `while (done < cups)` thành “chừng nào số cốc đã pha còn ít hơn số cốc khách đặt thì pha tiếp”.

| Trước khi pha | Còn cần pha không? | Máy làm gì? |
|---|---|---|
| 0 cốc | `0 < 3` đúng | Tăng `done` lên 1, in cốc 1 |
| 1 cốc | `1 < 3` đúng | Tăng lên 2, in cốc 2 |
| 2 cốc | `2 < 3` đúng | Tăng lên 3, in cốc 3 |
| 3 cốc | `3 < 3` sai | Ra khỏi vòng và in tổng |

Máy hỏi **4 lần** nhưng chỉ pha **3 cốc**. Lần hỏi cuối giúp máy biết đã đủ. Dòng `done++` nằm trước lệnh in, vì thế cốc đầu tiên mang số 1.

**Thử sửa.** Đổi `int cups = 3;` thành `int cups = 0;`. Nếu không có cốc nào được đặt, thân while có chạy không?

```text
Da pha: 0
```

Ngay lần đầu, `0 < 0` đã sai. Máy bỏ qua cả hai dòng trong vòng lặp. Dòng in tổng nằm sau dấu `}` nên vẫn chạy. Đây là lý do một vòng `while` có thể chạy **0 lần**.

:::summary Tóm tắt 1 phút
while giúp bạn làm đi làm lại một việc cho tới khi không cần làm nữa. do-while cũng lặp, nhưng làm một lần rồi mới hỏi có tiếp tục không. Bài này dùng bảng theo dõi từng lượt để bạn nhìn được lúc bắt đầu, lúc cập nhật và lúc dừng.
:::

:::goals Học xong làm được
- Chọn được while hay do-while từ một tình huống.
- Theo dõi biến trước/sau mỗi lượt lặp.
- Giải thích vì sao vòng sẽ dừng hoặc đang có nguy cơ chạy mãi.
:::

:::intuition Bức tranh lớn
while giống hỏi “còn cốc cần pha không?” trước khi làm. do-while giống thử nhập mật khẩu một lần rồi mới hỏi có phải nhập lại không. Không có nhu cầu ban đầu thì while có thể bỏ qua; còn do-while đã bước vào thì làm thân trước.
:::

:::figure v1-5-1-h1
Theo mũi tên true để vào thân; sau cập nhật quay lại kiểm. False đi ra sau vòng.
:::

## 1. while: hỏi trước, làm sau

Bạn cần in lời nhắc 3 lần. Viết 3 lệnh in thì được, nhưng nếu cần 500 lần thì sao? Vòng lặp cho phép viết việc cần làm **một lần** và để máy lặp lại.

```java
while(điều kiện) {
    // thân vòng lặp: việc cần lặp lại
}
// lệnh đầu tiên sau vòng lặp
```

Máy làm đúng 3 việc, lần lượt:

1. Tính điều kiện trong ngoặc tròn.
2. Nếu **đúng**, chạy hết phần thân, rồi quay lại việc 1.
3. Nếu **sai**, bỏ qua phần thân và đi tiếp xuống dưới.

Chương trình sau rút tiền mỗi ngày cho tới khi ví không đủ 30 nghìn.

```java run
public class Main {

    public static void main(String[] args) {
        int money = 100;
        int day = 0;
        while (money >= 30) {
            money = money - 30;
            day = day + 1;
            System.out.println("Ngay " + day + ", con " + money);
        }
        System.out.println("Dung lai voi " + money + " nghin");
    }
}
```

```text
Ngay 1, con 70
Ngay 2, con 40
Ngay 3, con 10
Dung lai voi 10 nghin
```

Theo dõi từng lượt bằng bảng. Mỗi hàng là một lần máy đứng ở dòng `while`:

| Lần hỏi | money lúc hỏi | money >= 30? | Sau khi chạy thân |
|---|---|---|---|
| 1 | 100 | đúng | money = 70, day = 1 |
| 2 | 70 | đúng | money = 40, day = 2 |
| 3 | 40 | đúng | money = 10, day = 3 |
| 4 | 10 | **sai** | không chạy thân, thoát vòng |

Thân chạy 3 lần nhưng điều kiện được hỏi 4 lần. Lần hỏi cuối cùng là lần nhận câu trả lời “sai”. Quy luật này đúng với mọi vòng `while` kết thúc bình thường: **số lần hỏi = số lượt chạy + 1**.

:::remember Ba thứ mọi vòng lặp đều cần
- **Khởi tạo** trước vòng: `int money = 100;`
- **Điều kiện** để làm tiếp: `money >= 30`
- **Cập nhật** trong thân để điều kiện có lúc thành sai: `money = money - 30;`

Vòng lặp chạy sai gần như luôn do một trong ba thứ này. Khi gặp lỗi, hãy tìm đủ ba dòng đó trước.
:::

## 2. Máy chỉ hỏi ở đầu mỗi lượt

Nhiều người nghĩ hễ điều kiện thành sai là vòng lặp dừng ngay. Không phải. Máy **chỉ** xét điều kiện khi quay về dòng `while`. Đang ở giữa thân thì vẫn chạy nốt.

```java run
public class Main {

    public static void main(String[] args) {
        int battery = 25;
        while (battery > 20) {
            battery = battery - 10;
            System.out.println("Pin con " + battery);
            System.out.println("Van dang o trong than vong lap");
        }
        System.out.println("Bat che do tiet kiem");
    }
}
```

```text
Pin con 15
Van dang o trong than vong lap
Bat che do tiet kiem
```

Ngay sau lệnh trừ, `battery` là 15 nên `battery > 20` đã sai. Hai lệnh in phía dưới vẫn chạy. Tới khi máy quay lên hỏi lại, nó mới thoát.

Và nếu điều kiện sai ngay từ lần hỏi đầu tiên thì thân chạy **0 lần**. Đó là chuyện bình thường, không phải lỗi: giỏ hàng rỗng thì không có món nào để tính.

## 3. do-while: làm một lần rồi mới hỏi

Có những việc phải làm ít nhất một lần thì mới có gì để hỏi. Ví dụ hỏi mật khẩu: chưa nhập thì chưa biết đúng hay sai.

```java run in="1111|2222|1234"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int pin;
        int tries = 0;
        do {
            pin = sc.nextInt();
            tries++;
        } while (pin != 1234);
        System.out.println("Mo khoa sau " + tries + " lan nhap");
    }
}
```

```text
Mo khoa sau 3 lan nhap
```

Đọc `do { ... } while (pin != 1234);` thành “làm đi, và làm lại **chừng nào** mã còn sai”. Lưu ý hai chi tiết:

- Có dấu `;` ở cuối dòng `while (...)`. Đây là chỗ duy nhất `while` cần dấu chấm phẩy.
- Biến dùng trong điều kiện (`pin`) phải khai báo **trước** `do`. Khai báo bên trong ngoặc nhọn thì ra tới dòng `while` nó đã hết hiệu lực.

:::figure v1-5-1-h2
do-while bắt đầu ở thân, vì thế không thể bỏ qua lượt đầu giống while.
:::

Đặt cạnh nhau, cùng dữ liệu, hai vòng cho kết quả khác hẳn:

```java run
public class Main {

    public static void main(String[] args) {
        int stock = 0;
        while (stock > 0) {
            System.out.println("while: ban mot mon");
            stock--;
        }
        do {
            System.out.println("do-while: ban mot mon");
            stock--;
        } while (stock > 0);
        System.out.println("stock = " + stock);
    }
}
```

```text
do-while: ban mot mon
stock = -1
```

Kho đang trống mà `do-while` vẫn bán một món, làm số lượng thành −1. Ở bài này `while` mới đúng.

| Tình huống | Chọn |
|---|---|
| Có thể không cần làm lần nào (kho rỗng, danh sách trống) | `while` |
| Chắc chắn phải làm ít nhất một lần (nhập rồi mới kiểm tra, hiện menu) | `do-while` |

## 4. Vì sao vòng lặp chạy mãi không dừng

Vòng lặp vô hạn (infinite loop) xảy ra khi điều kiện **không bao giờ** thành sai. Ba nguyên nhân hay gặp:

:::wrong Quên cập nhật
```java
int i = 1;

while (i <= 5) {
    System.out.println(i);
}
```
`i` mãi mãi bằng 1. Máy in số 1 cho tới khi bạn bấm **Ctrl + C**. Sửa: thêm `i++;` vào cuối thân.
:::

:::wrong Bước nhảy vượt qua điểm dừng
```java
int i = 0;

while (i != 5) {
    i += 2;
}
```
`i` đi 0, 2, 4, 6, 8... và nhảy qua số 5. Sửa: dùng `i < 5` thay cho `i != 5`. So sánh lớn hơn, nhỏ hơn vẫn bắt được khi `i` vượt quá.
:::

:::wrong Dấu chấm phẩy ngay sau while
```java
int i = 1;

while (i <= 5);

{
    i++;
}
```
Dấu `;` làm thân vòng lặp thành **rỗng**. Khối trong ngoặc nhọn phía dưới không còn thuộc về `while`. Máy hỏi `i <= 5` mãi mà không làm gì. Chương trình đứng im, không in gì cả.
:::

Muốn chắc vòng lặp sẽ dừng, hãy chỉ ra **một con số giảm dần về 0**. Ở ví dụ rút tiền, `money` giảm 30 mỗi lượt nên sớm muộn cũng dưới 30. Con số đó gọi là **đại lượng giảm** (loop variant).

## 5. Làm sao biết vòng lặp tính đúng?

Vòng lặp dừng chưa chắc đã đúng kết quả. Cách kiểm là tìm một câu **luôn đúng mỗi khi máy đứng ở dòng while**. Ví dụ tính tổng từ 1 đến 4:

```java run
public class Main {

    public static void main(String[] args) {
        int n = 4;
        int i = 1;
        int sum = 0;
        while (i <= n) {
            sum = sum + i;
            i++;
        }
        System.out.println("Tong = " + sum);
    }
}
```

```text
Tong = 10
```

Câu luôn đúng: “`sum` là tổng các số **đã đi qua**, tức từ 1 đến `i - 1`”.

| Đứng ở while | i | sum | Các số đã cộng |
|---|---|---|---|
| Lần 1 | 1 | 0 | chưa có số nào |
| Lần 2 | 2 | 1 | 1 |
| Lần 3 | 3 | 3 | 1 + 2 |
| Lần 4 | 4 | 6 | 1 + 2 + 3 |
| Lần 5 | 5 | 10 | 1 + 2 + 3 + 4, dừng |

Khi dừng, `i = 5`, nên `sum` là tổng từ 1 đến 4. Đúng yêu cầu. Câu luôn đúng này có tên là **bất biến vòng lặp** (loop invariant). Bạn không cần thuộc tên, chỉ cần tập nói được “sau mỗi lượt, biến này đang chứa cái gì”.

:::figure v1-5-1-h3
Giữ câu “i là số mục đã xử lý” để hiểu kết quả; nhìn n−i giảm để hiểu vì sao dừng.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Cho rằng while phải làm ít nhất một lượt. **Nên viết:** Kiểm câu hỏi đầu tiên; sai thì có thể làm 0 lượt.
- **Dễ viết nhầm:** Biến làm điều kiện sai giữa thân thì các dòng sau bị bỏ. **Nên viết:** Theo hết lượt hiện tại, trừ khi có break, return hoặc ngoại lệ.
- **Dễ viết nhầm:** Chỉ nói “biến có thay đổi” là đủ chắc sẽ dừng. **Nên viết:** Nói rõ nó tiến tới mốc nào, có thể bỏ qua mốc không và có tràn số không.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| while / do-while | Kiểm trước, có thể 0 lần / kiểm sau, ít nhất 1 lần. |
| Invariant / variant | Điều luôn được giữ / đại lượng giảm bảo đảm tiến triển. |
| Điều kiện tiếp tục / điều kiện dừng | P / !P khi thoát bình thường. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Đếm ba vòng {level=1 dang=D1}
Theo dõi i từ 0 trong lúc máy in các số dưới 3.

```java run
public class Main {

    public static void main(String[] args) {
        int i = 0;
        while (i < 3) {
            System.out.print(i + " ");
            i++;
        }
        System.out.print("end=" + i);
    }
}
```

:::solution
```text
0 1 2 end=3
```

**Đọc từng bước.**

1. i=0,1,2 đều làm i<3 đúng, nên từng số được in.
2. Sau khi in 2, i++ thành 3. Lần kiểm 3<3 sai nên thoát.
3. Lệnh cuối nằm sau vòng và in end=3.

**Đáp số.** 0 1 2 end=3.
:::

:::

:::example Ví dụ 2 — Không chạy lần nào {level=1 dang=D2}
Nếu điều kiện sai từ đầu, biến count có tăng không?

```java run
public class Main {

    public static void main(String[] args) {
        int i = 0,
            count = 0;
        while (i < 0) {
            count++;
        }
        System.out.print(count);
    }
}
```

:::solution
```text
0
```

**Đọc từng bước.**

1. i=0 nhưng điều kiện là i<0, nên sai.
2. Máy bỏ qua toàn bộ thân; count vẫn 0 và được in.

**Đáp số.** 0 lần.
:::

:::

:::example Ví dụ 3 — Do chạy một lần {level=2 dang=D3}
So với while, do-while làm gì khi điều kiện cuối không đúng?

```java run
public class Main {

    public static void main(String[] args) {
        int i = 5,
            count = 0;
        do {
            count++;
            i++;
        } while (i < 3);
        System.out.print(count + "," + i);
    }
}
```

:::solution
```text
1,6
```

**Đọc từng bước.**

1. Thân chạy trước: count tăng từ 0 lên 1, i tăng từ 5 lên 6.
2. Sau đó mới kiểm 6<3 và nhận false, nên dừng.

**Đáp số.** count 1, i 6.
:::

:::

:::example Ví dụ 4 — Tổng bằng while {level=2 dang=D4}
Cộng các số 1,2,3,4 bằng một biến tổng.

```java run
public class Main {

    public static void main(String[] args) {
        int i = 1,
            sum = 0;
        while (i <= 4) {
            sum += i;
            i++;
        }
        System.out.print(sum + "," + i);
    }
}
```

:::solution
```text
10,5
```

**Đọc từng bước.**

1. sum bắt đầu 0; sau các lượt lần lượt thành 1,3,6,10.
2. i tăng sau mỗi lần cộng. Khi i=5, điều kiện i<=4 sai.
3. Vì vậy in tổng 10 cùng giá trị i=5.

**Đáp số.** sum 10, i 5.
:::

:::

:::example Ví dụ 5 — Kiểm ở đầu vòng {level=2 dang=D5}
x trở thành 2 giữa thân. Máy có bỏ lệnh inA không?

```java run
public class Main {

    public static void main(String[] args) {
        int x = 1;
        while (x < 2) {
            x = 2;
            System.out.print("A");
        }
        System.out.print("B");
    }
}
```

:::solution
```text
AB
```

**Đọc từng bước.**

1. Máy chỉ kiểm x<2 ở đầu lượt, lúc x còn 1.
2. Gán x=2 không tự bỏ phần thân còn lại, nên vẫn inA.
3. Đến đầu lượt sau mới thoát và inB ở bên ngoài.

**Đáp số.** AB.
:::

:::

:::example Ví dụ 6 — Chia đôi đến 0 {level=2 dang=D6}
Bắt đầu 20, mỗi lượt chia nguyên cho 2 tới 0.

```java run
public class Main {

    public static void main(String[] args) {
        int n = 20,
            count = 0;
        while (n > 0) {
            n /= 2;
            count++;
        }
        System.out.print(count);
    }
}
```

:::solution
```text
5
```

**Đọc từng bước.**

1. Các giá trị sau chia là 10,5,2,1,0. Chia nguyên bỏ phần lẻ nên 5/2 thành 2.
2. Có 5 lần chia; count tăng 5 lần rồi vòng dừng khi n=0.

**Đáp số.** 5 vòng.
:::

:::

:::example Ví dụ 7 — Sửa bước nhảy bỏ đích {level=3 dang=D7}
Bước tăng 2 không đi qua 5. Ta chỉ muốn in các số nhỏ hơn 5.

```java run
public class Main {

    public static void main(String[] args) {
        int i = 0;
        while (i < 5) {
            System.out.print(i + " ");
            i += 2;
        }
        System.out.print("end=" + i);
    }
}
```

:::solution
```text
0 2 4 end=6
```

**Đọc từng bước.**

1. Các lượt in 0,2,4. Sau đó i tăng thành 6.
2. 6<5 sai nên dừng đúng ý. Nếu cứ đợi i==5, điều đó sẽ không xảy ra trong các bước này.

**Đáp số.** 0 2 4 end=6.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Hỏi xem nhiệm vụ có thể cần 0 lượt hay buộc phải thử ít nhất 1 lượt.
2. Ghi các biến ban đầu và câu hỏi tiếp tục.
3. Tìm dòng làm số việc còn lại giảm đi.
4. Viết thử bảng trước lượt, trong lượt, sau cập nhật và lần kiểm cuối.
5. Chạy với 0 lượt, 1 lượt và nhiều lượt; thử cả trường hợp dễ bỏ qua mốc.
:::

:::figure v1-5-1-h4
Với i<3, thân chạy ở i=0,1,2; còn lần kiểm i=3 chỉ dùng để dừng.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đếm ngược pháo hoa {level=1}
Cho `int n = 5;`. In 5, 4, 3, 2, 1 mỗi số một dòng, sau đó in `BUM!`.

:::hint
Khởi tạo là `n = 5`. Bạn muốn làm tiếp chừng nào `n` còn từ 1 trở lên. Mỗi lượt giảm `n` đi 1. Chữ `BUM!` chỉ in một lần nên phải nằm **ngoài** vòng.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int n = 5;
        while (n >= 1) {
            System.out.println(n);
            n--;
        }
        System.out.println("BUM!");
    }
}
```

```text
5
4
3
2
1
BUM!
```

Nếu viết `n--` trước lệnh in, dòng đầu tiên sẽ là 4 và dòng cuối là 0. Thứ tự hai lệnh trong thân quyết định bạn in giá trị trước hay sau khi giảm.
:::
:::

:::exercise Bài 2. Gửi tiết kiệm bao lâu thì đủ? {level=2}
Bạn có 1000 (nghìn đồng). Mỗi năm số tiền tăng 10%, tính bằng số nguyên: `money = money + money / 10`. Sau mấy năm thì được ít nhất 1500? In số năm và số tiền lúc đó.

:::hint
Không biết trước số lượt nên dùng `while`. Điều kiện làm tiếp là **chưa đủ**: `money < 1500`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int money = 1000;
        int year = 0;
        while (money < 1500) {
            money = money + money / 10;
            year++;
        }
        System.out.println(year + " nam, " + money);
    }
}
```

```text
5 nam, 1610
```

Lần lượt: 1100, 1210, 1331, 1464, 1610. Hết năm 4 mới có 1464, chưa đủ, nên phải thêm năm 5.
:::
:::

:::exercise Bài 3. Bắt nhập lại điểm {level=2}
Đọc điểm từ bàn phím. Nếu điểm không nằm trong 0 đến 10 thì in `Nhap lai` và đọc tiếp, cho tới khi hợp lệ. Cuối cùng in `Diem: ...`. Thử với dữ liệu `-3`, `15`, `8`.

:::hint
Đọc số đầu tiên trước vòng lặp. Trong lúc điểm còn **sai** thì báo và đọc lại. Điểm sai khi nhỏ hơn 0 **hoặc** lớn hơn 10.
:::

:::solution
```java run in="-3|15|8"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int score = sc.nextInt();
        while (score < 0 || score > 10) {
            System.out.println("Nhap lai");
            score = sc.nextInt();
        }
        System.out.println("Diem: " + score);
    }
}
```

```text
Nhap lai
Nhap lai
Diem: 8
```

Ra khỏi vòng nghĩa là điều kiện đã sai, tức điểm chắc chắn hợp lệ. Hay nhầm nhất là viết `&&` thay cho `||`: không có số nào vừa nhỏ hơn 0 vừa lớn hơn 10, nên vòng lặp sẽ không bao giờ chạy.
:::
:::

:::exercise Bài 4. Tách từng chữ số {level=3}
Cho `int n = 4725;`. Tính tổng các chữ số (4 + 7 + 2 + 5 = 18) và đếm xem có mấy chữ số.

:::hint
`n % 10` cho chữ số cuối, `n / 10` bỏ chữ số cuối đi. Lặp lại cho tới khi không còn chữ số nào.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int n = 4725;
        int sum = 0;
        int count = 0;
        while (n > 0) {
            int digit = n % 10;
            sum += digit;
            count++;
            n = n / 10;
        }
        System.out.println("Tong " + sum + ", co " + count + " chu so");
    }
}
```

```text
Tong 18, co 4 chu so
```

`n` đi 4725 → 472 → 47 → 4 → 0. Thử `n = 0`: vòng `while` không chạy lần nào và báo 0 chữ số, trong khi số 0 có một chữ số. Đổi sang `do-while` thì đúng cả trường hợp này.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Nếu điều kiện while sai ngay lần đầu, thân chạy mấy lượt?
:::answer 0
0 lượt. Câu hỏi nằm trước thân nên máy có thể đi thẳng ra sau vòng.
:::

:::

:::quiz Câu 2
Bắt đầu c=0, do tăng c rồi kiểm false: c còn 0 hay thành 1?
:::answer 1
Thành 1. do làm trước rồi mới hỏi có cần lặp lại.
:::

:::

:::quiz Câu 3
i=0, mỗi lượt tăng 1 trong khi i<2. Khi dừng i bằng mấy?
:::answer 2
i=2. Hai lượt dùng i=0 và 1; lần kiểm với 2 là lần làm vòng dừng.
:::

:::

:::quiz Câu 4
8 chia nguyên cho 2 đến 0 có mấy lượt?
:::answer 4
Bốn lượt: 8→4→2→1→0. Đừng bỏ lượt từ 1 về 0.
:::

:::

:::quiz Câu 5
Cộng 1,2,3 bằng sum bắt đầu 0 thì được gì?
:::answer 6
6. Mỗi lượt cộng đúng số hiện tại rồi chuyển sang số tiếp theo.
:::

:::

:::quiz Câu 6
i từ 0 tăng 2 trong khi i<6 có mấy lượt?
:::answer 3
Ba lượt với 0,2,4. Giá trị 6 là mốc dừng, không được xử lý trong thân.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Mẫu | Quy tắc |
|---|---|
| while(P){B;} | Kiểm P trước mỗi B |
| do{B;}while(P); | Thực hiện B trước kiểm đầu |
| i=0; i<n; i++ | n lần thân, n+1 lần kiểm nếu n≥0 và không thoát sớm |
| Tính dừng | Variant nguyên không âm giảm mỗi vòng, không tràn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| iteration | một lượt lặp |
| pre-test loop | lặp kiểm trước |
| post-test loop | lặp kiểm sau |
| loop invariant | bất biến vòng lặp |
| loop variant | đại lượng giảm |
| termination | tính dừng |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Đếm đủ n lượt bằng while
**Cần thỏa những gì?** n là số nguyên không âm; i bắt đầu 0, mỗi lượt khi i<n thì làm đúng một mục rồi tăng i lên 1; thân chạy xong và phép tăng không tràn.

**Khi đó điều gì xảy ra?** Máy làm thân n lần, rồi kết thúc với i=n. Câu hỏi i<n được kiểm thêm một lần cuối để biết đã xong, nên có n+1 lần kiểm.

**Nếu viết khác đi.** Nếu tăng theo 2 trong khi đợi i!=n về sai, máy có thể nhảy qua n. Nếu không tăng, điều kiện đúng có thể không bao giờ đổi.
:::

:::proof Giải thích quy tắc
Sau mỗi lượt, i chính là số mục đã làm. Chưa đủ n thì n−i còn dương. Mỗi lần tăng i lên 1 làm số việc còn lại giảm 1, cho tới 0. Khi đó i=n và i<n sai, nên máy dừng.
:::
:::

:::recall Dùng lại kiến thức
Bạn cần đọc được câu hỏi đúng/sai ở [[v1-4-1]]. Cách ghi trạng thái từng bước nằm ở [[v1-2-4]].
:::

## Nguồn đối chiếu

- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
