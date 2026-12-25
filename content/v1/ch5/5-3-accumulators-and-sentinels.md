---
id: v1-5-3
section: "5.3"
vol: 1
chapter: 5
title: Accumulators and Sentinels
titleVi: Tích lũy và giá trị đánh dấu
sessions: [24]
clo: [CLO5, CLO6, CLO10]
exams: [PT2, PE]
tag: core
prereq: [v1-5-2]
next: [v1-5-4]
---

# 5.3 Tích lũy và giá trị đánh dấu (Accumulators and Sentinels)

## Thử ngay · Ghi tiền ủng hộ, số 0 báo hết

Bạn ghi một khoản 4 nghìn, sau đó dùng 0 để báo không còn khoản nào. Máy có lỡ cộng hoặc đếm số 0 như một khoản tiền không?

```java
public class Main {

    public static void main(String[] args) {
        int amount = 4;
        int sum = 0;
        int count = 0;
        while (amount != 0) {
            sum += amount;
            count++;
            amount = 0;
        }
        System.out.println("Tong: " + sum);
        System.out.println("So khoan: " + count);
    }
}
```

```text
Tong: 4
So khoan: 1
```

1. `sum` giữ tổng tiền, `count` giữ số khoản; cả hai bắt đầu 0.
2. amount=4 chưa phải dấu kết thúc 0 nên máy cộng 4 và tăng count lên 1.
3. Dòng amount=0 mô phỏng tín hiệu “đã hết khoản tiếp theo”; chương trình này không yêu cầu bạn nhập tay.
4. Lần kiểm sau thấy 0 nên dừng, không cộng và không đếm số 0.

**Thử sửa.** Đổi `int amount = 4;` thành `int amount = 0;`. Nếu ngay từ đầu đã báo hết, tổng và số khoản là bao nhiêu?

```text
Tong: 0
So khoan: 0
```

amount=0 làm điều kiện sai ngay đầu. Tổng rỗng là 0, số khoản cũng 0. Một giá trị dành riêng để báo kết thúc như vậy gọi là giá trị đánh dấu (sentinel).

:::summary Tóm tắt 1 phút
Khi xử lý nhiều số, bạn thường cần nhớ đã có bao nhiêu số và tổng của chúng là bao nhiêu. Hai biến ấy có nhiệm vụ khác nhau. Bài này giúp bạn đặt đúng giá trị ban đầu, không cộng nhầm số báo kết thúc và chỉ tính trung bình khi thực sự có dữ liệu.
:::

:::goals Học xong làm được
- Dùng biến riêng cho số lượng và tổng.
- Kiểm dấu kết thúc trước khi cộng/đếm.
- Tính trung bình có phần lẻ và xử lý trường hợp chưa có dữ liệu.
:::

:::intuition Bức tranh lớn
Người thu tiền cần một dòng ghi “đã có mấy người” và một dòng ghi “đã thu bao nhiêu”. Một người đóng 0 đồng vẫn là một người nếu 0 được phép là dữ liệu. Còn nếu bạn đã quy định −1 là dấu kết thúc thì −1 không được tính như một khoản.
:::

## 1. Biến đếm và biến cộng dồn

Rất nhiều bài toán là “đi qua từng món, nhớ lại một con số”. Con số đó nằm trong một biến khai báo **ngoài** vòng lặp.

- **Biến đếm** (counter): có bao nhiêu món? Bắt đầu 0, mỗi món tăng 1.
- **Biến cộng dồn** (accumulator): tổng là bao nhiêu? Bắt đầu 0, mỗi món cộng thêm giá trị của nó.

```java run
public class Main {

    public static void main(String[] args) {
        int[] prices = { 30, 45, 25 };
        int count = 0;
        int total = 0;
        for (int price : prices) {
            count++;
            total += price;
            System.out.println("Cong " + price + " -> total = " + total);
        }
        System.out.println(count + " mon, tong " + total);
    }
}
```

```text
Cong 30 -> total = 30
Cong 45 -> total = 75
Cong 25 -> total = 100
3 mon, tong 100
```

`for (int price : prices)` đọc là “với mỗi `price` trong `prices`”. Lượt đầu `price` là 30, rồi 45, rồi 25. Chương 7 sẽ học kỹ hơn.

`total += price` là cách viết gọn của `total = total + price`: lấy tổng cũ, cộng thêm, ghi đè lại.

:::wrong Khai báo biến tổng bên trong vòng lặp
```java
for (int price : prices) {
    int total = 0; // mỗi lượt lại về 0
    total += price;
}
```
Mỗi lượt tạo một `total` mới bằng 0 nên không bao giờ nhớ được lượt trước. Thứ cần **nhớ qua nhiều lượt** phải khai báo trước vòng.
:::

## 2. Giá trị ban đầu phải hợp với phép tính

Cộng dồn bắt đầu từ 0 vì cộng với 0 không làm đổi gì. Nhân dồn thì phải bắt đầu từ **1**:

```java run
public class Main {

    public static void main(String[] args) {
        int wrong = 0;
        int right = 1;
        for (int i = 1; i <= 5; i++) {
            wrong *= i;
            right *= i;
        }
        System.out.println("Bat dau tu 0: " + wrong);
        System.out.println("Bat dau tu 1: " + right);
    }
}
```

```text
Bat dau tu 0: 0
Bat dau tu 1: 120
```

| Muốn tính | Bắt đầu | Mỗi lượt |
|---|---|---|
| Đếm | `0` | `count++` |
| Tổng | `0` | `sum += x` |
| Tích | `1` | `product *= x` |
| Ghép chữ | `""` | `s += x` |
| Có món nào thỏa không? | `false` | gặp thì `found = true` |
| Tất cả đều thỏa? | `true` | gặp món sai thì `ok = false` |

## 3. Sentinel: một giá trị báo hết dữ liệu

Khi người dùng nhập điểm mà không biết trước có bao nhiêu, ta quy ước một số đặc biệt nghĩa là “hết rồi”. Số đó gọi là **sentinel**. Nó phải là số **không thể là dữ liệu thật**: điểm từ 0 đến 10 thì −1 dùng được, còn 0 thì không.

```java run in="7|9|5|-1"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int sum = 0;
        int count = 0;
        int score = sc.nextInt(); // đọc số đầu tiên
        while (score != -1) {
            // kiểm: hết chưa?
            sum += score; // xử lý
            count++;
            score = sc.nextInt(); // đọc số kế tiếp
        }
        System.out.println("Da nhap " + count + " diem, tong " + sum);
    }
}
```

```text
Da nhap 3 diem, tong 21
```

Thứ tự **đọc → kiểm → xử lý → đọc tiếp** là phần quan trọng nhất. Lệnh `sc.nextInt()` xuất hiện hai lần: một lần trước vòng để có số đầu tiên mà kiểm, một lần ở **cuối** thân để lấy số cho lần kiểm sau.

:::figure v1-5-3-h2
Phải nhận ra dấu dừng trước khi cộng hoặc tăng count.
:::

:::wrong Xử lý trước khi kiểm
```java run in="7|9|5|-1"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int sum = 0;
        int score = 0;
        while (score != -1) {
            score = sc.nextInt();
            sum += score;
        }
        System.out.println("Tong " + sum);
    }
}
```

```text
Tong 20
```
Tổng ra 20 thay vì 21, vì số −1 báo hết cũng bị cộng vào. Sai lệch nhỏ như vậy rất khó nhận ra nếu bạn không tính tay trước.
:::

## 4. Tính trung bình: hai cái bẫy

Trung bình = tổng / số lượng. Nghe dễ, nhưng có hai chỗ sai kinh điển.

**Bẫy 1: chia hai số nguyên.** `21 / 2` là 10 chứ không phải 10.5. Phải đổi một bên sang `double` trước khi chia.

**Bẫy 2: không có dữ liệu.** Người dùng gõ −1 ngay từ đầu thì `count` bằng 0, và chia cho 0 làm chương trình sập.

```java run in="8|7|6|-1"
import java.util.Locale;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int sum = 0,
            count = 0;
        int x = sc.nextInt();
        while (x != -1) {
            sum += x;
            count++;
            x = sc.nextInt();
        }
        if (count == 0) {
            System.out.println("Chua co diem nao");
        } else {
            double avg = (double) sum / count;
            System.out.printf(Locale.US, "Trung binh %.2f%n", avg);
        }
    }
}
```

```text
Trung binh 7.00
```

Cùng chương trình, nhưng người dùng gõ −1 ngay:

```java run in="-1"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int sum = 0,
            count = 0;
        int x = sc.nextInt();
        while (x != -1) {
            sum += x;
            count++;
            x = sc.nextInt();
        }
        if (count == 0) {
            System.out.println("Chua co diem nao");
        } else {
            System.out.println((double) sum / count);
        }
    }
}
```

```text
Chua co diem nao
```

Vì sao kiểm `count == 0` mà không kiểm `sum == 0`? Vì ba bạn đều được 0 điểm thì tổng cũng bằng 0, nhưng rõ ràng vẫn có dữ liệu và trung bình là 0.

:::figure v1-5-3-h4
Không có mục và có một mục 0 đều có sum 0, nhưng count khác nhau.
:::

## 5. Chỉ tính những món thỏa điều kiện

Thêm `if` trong vòng để lọc. Điều quan trọng: **đếm và cộng phải cùng nằm trong một `if`**, nếu không mẫu số sẽ sai.

```java run
public class Main {

    public static void main(String[] args) {
        int[] scores = { 4, 8, 3, 9, 7 };
        int passSum = 0;
        int passCount = 0;
        int failCount = 0;
        for (int s : scores) {
            if (s >= 5) {
                passSum += s;
                passCount++;
            } else {
                failCount++;
            }
        }
        System.out.println("Dat " + passCount + ", truot " + failCount);
        System.out.println("Trung binh nhom dat " + (double) passSum / passCount);
    }
}
```

```text
Dat 3, truot 2
Trung binh nhom dat 8.0
```

Trung bình nhóm đạt là (8 + 9 + 7) / 3 = 8.0. Nếu chia cho 5 (tổng số bạn) sẽ ra 4.8, thấp hơn cả điểm đạt, vô lý ngay.

:::figure v1-5-3-h1
Count trả lời “mấy mục?”, sum/product trả lời “tổng hoặc tích bao nhiêu?”, sentinel chỉ trả lời “dừng chưa?”.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Cộng số rồi mới hỏi nó có phải sentinel không. **Nên viết:** Kiểm dấu dừng trước mọi lần cộng và đếm.
- **Dễ viết nhầm:** Thấy sum=0 thì báo không có dữ liệu. **Nên viết:** Dùng count==0 để biết có dữ liệu hay chưa.
- **Dễ viết nhầm:** Viết (double)(sum/count). **Nên viết:** Viết (double)sum/count để không mất phần lẻ trước khi ép.
- **Dễ viết nhầm:** Cho product bắt đầu 0 giống sum. **Nên viết:** Dùng 1 cho tích; quyết định riêng cần báo gì khi chưa có dữ liệu.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Counter / sum | Đếm mục / cộng giá trị mục. |
| Sentinel / dữ liệu invalid | Quy ước kết thúc / vi phạm miền; không tự đồng nhất. |
| EOF / sentinel | Hết nguồn nhập / token kết thúc nghiệp vụ. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Đếm số đạt {level=1 dang=D1}
Đếm các số dương trong 3,−2,0,7.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("3 -2 0 7");
        int count = 0;
        while (sc.hasNextInt()) {
            int x = sc.nextInt();
            if (x > 0) count++;
        }
        System.out.print(count);
    }
}
```

:::solution
```text
2
```

**Đọc từng bước.**

1. 3 và 7 lớn hơn 0 nên mỗi số làm count tăng 1.
2. −2 và 0 không đạt câu hỏi x>0, vì vậy không tăng. Đếm được 2 số.

**Đáp số.** 2.
:::

:::

:::example Ví dụ 2 — Tổng bằng accumulator {level=1 dang=D2}
Cộng 4,6,2 mà không cần lưu lại mọi số.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("4 6 2");
        long sum = 0;
        while (sc.hasNextInt()) sum += sc.nextInt();
        System.out.print(sum);
    }
}
```

:::solution
```text
12
```

**Đọc từng bước.**

1. sum bắt đầu 0, đọc 4 thành 4, đọc 6 thành 10, đọc 2 thành 12.
2. Khi hết số để đọc, vòng dừng và in 12.

**Đáp số.** 12.
:::

:::

:::example Ví dụ 3 — Sentinel không là dữ liệu {level=2 dang=D3}
Dùng −1 báo kết thúc, phía sau nó vẫn còn 99.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("4 6 -1 99");
        long sum = 0;
        int count = 0;
        while (sc.hasNextInt()) {
            int x = sc.nextInt();
            if (x == -1) break;
            sum += x;
            count++;
        }
        System.out.print(sum + "," + count);
    }
}
```

:::solution
```text
10,2
```

**Đọc từng bước.**

1. 4 và 6 được cộng: sum 10, count 2.
2. Đọc −1 thì break trước các cập nhật, nên −1 không được tính và 99 phía sau cũng không được xử lý.

**Đáp số.** sum 10, count 2.
:::

:::

:::example Ví dụ 4 — Sentinel ngay đầu {level=2 dang=D4}
Nếu token đầu đã là −1, có được tính trung bình không?

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("-1");
        int count = 0;
        long sum = 0;
        while (sc.hasNextInt()) {
            int x = sc.nextInt();
            if (x == -1) break;
            sum += x;
            count++;
        }
        System.out.print(
            count == 0 ? "no-data" : Double.toString((double) sum / count)
        );
    }
}
```

:::solution
```text
no-data
```

**Đọc từng bước.**

1. Không số nào đi qua được bước kiểm sentinel nên count vẫn 0.
2. Nhánh count==0 in no-data. Nhờ vậy không làm phép chia với mẫu số 0.

**Đáp số.** no-data.
:::

:::

:::example Ví dụ 5 — Tổng 0 vẫn có dữ liệu {level=2 dang=D5}
Hai số 0 có phải là không có dữ liệu không?

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("0 0 -1");
        int count = 0,
            sum = 0;
        while (sc.hasNextInt()) {
            int x = sc.nextInt();
            if (x == -1) break;
            sum += x;
            count++;
        }
        System.out.print(
            count == 0 ? "no-data" : Double.toString((double) sum / count)
        );
    }
}
```

:::solution
```text
0.0
```

**Đọc từng bước.**

1. Ở bài này sentinel là −1, nên cả hai số 0 đều là dữ liệu được nhận. count thành 2 dù sum vẫn 0.
2. Vì count>0, trung bình là 0/2.0=0.0, không phải no-data.

**Đáp số.** 0.0, không phải no-data.
:::

:::

:::example Ví dụ 6 — Trung bình không bị chia nguyên {level=2 dang=D6}
So cách chia 7 cho 2 khi dùng int và khi đổi sang double.

```java run
public class Main {

    public static void main(String[] args) {
        int sum = 2 + 5,
            count = 2;
        System.out.println(sum / count);
        System.out.print((double) sum / count);
    }
}
```

:::solution
```text
3
3.5
```

**Đọc từng bước.**

1. sum/count đều là int nên 7/2 cho 3.
2. Đổi sum thành 7.0 trước khi chia cho 2 thì được 3.5. Ép sau khi đã chia sẽ quá muộn để lấy lại phần lẻ.

**Đáp số.** Bản chia nguyên 3; bản đúng 3.5.
:::

:::

:::example Ví dụ 7 — Tích và bộ lọc {level=3 dang=D7}
Chỉ nhân số dương, dùng −9 làm dấu dừng.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("2 0 3 -4 -9");
        long product = 1;
        int count = 0;
        while (sc.hasNextInt()) {
            int x = sc.nextInt();
            if (x == -9) break;
            if (x <= 0) continue;
            product *= x;
            count++;
        }
        System.out.print(product + "," + count);
    }
}
```

:::solution
```text
6,2
```

**Đọc từng bước.**

1. Tích bắt đầu 1. Gặp 2 thì thành 2; 0 bị bỏ bằng continue.
2. Gặp 3 thì tích thành 6;−4 bị bỏ. Count chỉ tăng với 2 và 3 nên là 2.
3. −9 kết thúc trước mọi cập nhật; nó không được nhân hoặc đếm.

**Đáp số.** product 6, count 2.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Chốt số nào là dữ liệu hợp lệ và cách nào báo kết thúc.
2. Chọn riêng biến đếm, tổng hoặc tích và kiểu đủ lớn.
3. Mỗi lượt đọc rồi kiểm dừng trước; sau đó mới xử lý dữ liệu.
4. Chỉ tính trung bình nếu đếm được ít nhất một mục, ép sang double trước chia.
5. Thử dấu dừng ngay đầu, một số 0 hợp lệ và nhiều số bình thường.
:::

:::figure v1-5-3-h3
Cộng 4 và 6 cho tổng 10; đếm hai mục làm mẫu số nên trung bình 5.0.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Tổng bình phương {level=1}
Tính 1² + 2² + ... + 10² bằng vòng lặp. Kết quả đúng là 385.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 10; i++) {
            sum += i * i;
        }
        System.out.println(sum);
    }
}
```

```text
385
```

Java không dùng `i^2` để tính bình phương. Dấu `^` là một phép toán khác trên bit, `3 ^ 2` cho ra 1.
:::
:::

:::exercise Bài 2. Hóa đơn siêu thị {level=2}
Đọc lần lượt giá từng món, nhập 0 để kết thúc. In số món, tổng tiền, và nếu tổng từ 200 trở lên thì giảm 10%. Dữ liệu thử: `80`, `120`, `50`, `0`.

:::hint
Sentinel là 0 vì không có món nào giá 0. Tính xong tổng mới xét giảm giá, nên `if` nằm **sau** vòng lặp.
:::

:::solution
```java run in="80|120|50|0"
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int total = 0;
        int items = 0;
        int price = sc.nextInt();
        while (price != 0) {
            total += price;
            items++;
            price = sc.nextInt();
        }
        int pay = total;
        if (total >= 200) {
            pay = total * 90 / 100;
        }
        System.out.println(items + " mon, tong " + total + ", phai tra " + pay);
    }
}
```

```text
3 mon, tong 250, phai tra 225
```

`total * 90 / 100` nhân trước, chia sau nên không mất phần lẻ sớm. Viết `total * (90 / 100)` thì `90 / 100` bằng 0 và khách được mua miễn phí.
:::
:::

:::exercise Bài 3. Bỏ qua dữ liệu sai {level=3}
Đọc điểm tới khi gặp −1. Điểm ngoài 0..10 thì in `Bo qua ...` và không tính. Cuối cùng in trung bình với một chữ số thập phân, hoặc báo chưa có điểm. Thử: `8`, `25`, `6`, `-4`, `-1`.

:::hint
Trong thân, dùng `if` điểm sai thì báo, `else` thì cộng và đếm. Lệnh đọc số kế tiếp phải nằm **ngoài** `if/else` để trường hợp nào cũng đọc tiếp.
:::

:::solution
```java run in="8|25|6|-4|-1"
import java.util.Locale;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int sum = 0,
            count = 0;
        int x = sc.nextInt();
        while (x != -1) {
            if (x < 0 || x > 10) {
                System.out.println("Bo qua " + x);
            } else {
                sum += x;
                count++;
            }
            x = sc.nextInt();
        }
        if (count == 0) {
            System.out.println("Chua co diem hop le");
        } else {
            System.out.printf(Locale.US, "Trung binh %.1f%n", (double) sum / count);
        }
    }
}
```

```text
Bo qua 25
Bo qua -4
Trung binh 7.0
```

Nếu đặt `x = sc.nextInt()` trong `else`, gặp số 25 máy sẽ in `Bo qua 25` mãi mãi vì không ai đọc số mới.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Dữ liệu 3,4,−1 và −1 dùng để dừng: tổng bao nhiêu?
:::answer 7
7. −1 chỉ báo dừng nên không nằm trong phép cộng.
:::

:::

:::quiz Câu 2
sum=0, count=1 có tính trung bình được không?
:::answer Được,0.0
Có, được 0.0. Bạn đã có một mục; tổng 0 không có nghĩa là danh sách rỗng.
:::

:::

:::quiz Câu 3
Nhân 2 rồi 5, product bắt đầu 1: kết quả?
:::answer 10
10. Nhân với 1 ban đầu giữ nguyên giá trị tích cần tính.
:::

:::

:::quiz Câu 4
(double)(7/2) có ra 3.5 không?
:::answer 3.0
Không, ra 3.0. Phép chia int đã cho 3 rồi mới đổi 3 thành double.
:::

:::

:::quiz Câu 5
Trong −2,0,4 có bao nhiêu số không âm?
:::answer 2
2. “Không âm” dùng>=0 nên nhận cả 0 và 4.
:::

:::

:::quiz Câu 6
Count vẫn 0 khi kết thúc thì nên đi nhánh nào?
:::answer no-data
Báo no-data hoặc thông báo chưa có dữ liệu theo yêu cầu, không chia cho count 0.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Mẫu | Khởi tạo / cập nhật |
|---|---|
| Count | 0; count++ sau khi chấp nhận mục |
| Sum | 0; sum+=x |
| Product | 1; product*=x |
| Average | count>0: (double)sum/count |
| Sentinel | Đọc→kiểm dừng→xử lý |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| accumulator | biến tích lũy |
| sentinel | giá trị đánh dấu kết thúc |
| running total | tổng đang có |
| stream | luồng dữ liệu |
| empty input | đầu vào rỗng |
| neutral element | phần tử trung hòa |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Tổng và số lượng phải đi cùng dữ liệu được nhận
**Cần thỏa những gì?** sum và count bắt đầu 0; kiểm sentinel trước khi cập nhật; mỗi dữ liệu hợp lệ được cộng một lần và đếm một lần; phép tính không tràn.

**Khi đó điều gì xảy ra?** Sau k dữ liệu được nhận, count=k và sum bằng tổng đúng k dữ liệu đó. Sentinel không làm thay đổi hai kết quả.

**Nếu viết khác đi.** Tăng count trước khi kiểm dấu dừng sẽ đếm thừa một mục. Còn tích bắt đầu 0 thì nhân bao nhiêu lần vẫn 0.
:::

:::proof Giải thích quy tắc
Trước khi có dữ liệu, tổng 0 và số lượng 0 đều đúng. Nhận thêm x thì tổng cũ cộngx là tổng mới, số lượng cũ cộng 1 là số lượng mới. Dừng trước bước ấy thì không vô tình thêm sentinel vào thống kê.
:::
:::

:::recall Dùng lại kiến thức
Ôn cách vòng lặp hoạt động ở [[v1-5-1]], [[v1-5-2]]. Các ví dụ đọc số dùng Scanner đã có ở [[v1-3-2]].
:::

## Nguồn đối chiếu

- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.2](https://java-programming.mooc.fi/part-2/2-repeating/) — Đã mở: sentinel, đếm, tổng và trung bình.
