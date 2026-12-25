---
id: v1-4-2
section: "4.2"
vol: 1
chapter: 4
title: If and Nested Decisions
titleVi: If và điều kiện lồng nhau
sessions: [19]
clo: [CLO5, CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-4-1]
next: [v1-4-3]
---

# 4.2 If và điều kiện lồng nhau (If and Nested Decisions)

## Thử ngay · Có đủ tiền mua nước không?

Một cốc nước giá 20 nghìn. Bạn có 25 nghìn. Chương trình dưới đây sẽ nói bạn mua được nước hay cần tiết kiệm thêm?

```java
public class Main {

    public static void main(String[] args) {
        int money = 25;
        if (money >= 20) {
            System.out.println("Mua duoc nuoc");
        } else {
            System.out.println("Can tiet kiem them");
        }
    }
}
```

```text
Mua duoc nuoc
```

1. `money` bắt đầu bằng 25.
2. `money >= 20` hỏi “25 có ít nhất 20 không?”, nên nhận true.
3. Máy chạy khối ngay sau if và in lời mua được nước.
4. Khối sau else bị bỏ qua; không phải cả hai thông báo đều được in.

**Thử sửa.** Đổi `int money = 25;` thành `int money = 15;`. Nếu chỉ có 15 nghìn, máy đi vào phần nào?

```text
Can tiet kiem them
```

15 không đủ 20, nên điều kiện sai. Máy bỏ khối if và chạy khối else. Đó là cách chương trình chọn một trong hai việc để làm.

:::summary Tóm tắt 1 phút
if giúp chương trình làm việc này khi điều kiện đúng và làm việc khác khi điều kiện sai. Bạn sẽ dùng nó để tính phí, xếp loại hoặc từ chối dữ liệu chưa hợp lệ. Điều quan trọng là đọc đúng thứ tự các nhánh và kiểm những số nằm ngay ở mốc đổi cách xử lý.
:::

:::goals Học xong làm được
- Viết được if và if-else từ một yêu cầu cụ thể.
- Đọc được chuỗi nhiều lựa chọn và điều kiện nằm trong điều kiện khác.
- Phát hiện ngoặc hoặc dấu chấm phẩy làm chương trình đi nhầm đường.
:::

:::intuition Bức tranh lớn
Hãy tưởng tượng người bán vé hỏi từng câu: “Dữ liệu có hợp lệ không?”, rồi “Đủ điều kiện hạngA chưa?”, rồi mới hỏi hạngB. Khi đã chọn được một hạng, họ không tiếp tục gán thêm các hạng khác. Chuỗi else-if hoạt động như vậy.
:::

## 1. if: chỉ làm khi điều kiện đúng

```java
if(điều kiện) {
    // chỉ chạy khi điều kiện đúng
}
// luôn chạy
```

```java run
public class Main {

    public static void main(String[] args) {
        int temp = 38;
        System.out.println("Nhiet do " + temp);
        if (temp >= 37) {
            System.out.println("Nen do lai sau 15 phut");
        }
        System.out.println("Xong");
    }
}
```

```text
Nhiet do 38
Nen do lai sau 15 phut
Xong
```

Đổi 38 thành 36 thì dòng giữa biến mất, hai dòng kia vẫn in. Phần trong ngoặc nhọn là phần **có thể bị bỏ qua**.

## 2. if-else: luôn chọn đúng một trong hai

```java run
public class Main {

    public static void main(String[] args) {
        int money = 20;
        int price = 35;
        if (money >= price) {
            System.out.println("Mua duoc, con " + (money - price));
        } else {
            System.out.println("Thieu " + (price - money));
        }
    }
}
```

```text
Thieu 15
```

`else` nghĩa là “còn lại”, không có điều kiện đi kèm. Không bao giờ cả hai nhánh cùng chạy, và cũng không bao giờ cả hai cùng bị bỏ.

:::figure v1-4-2-h1
Theo true tới nhánh A, theo false tới nhánh B; cả hai gặp lại ở lệnh sau if.
:::

## 3. else if: chọn một trong nhiều

Xếp loại theo điểm: từ 8 trở lên là Giỏi, từ 6.5 là Khá, từ 5 là Trung bình, còn lại là Yếu.

```java run
public class Main {

    public static void main(String[] args) {
        double score = 7.0;
        if (score >= 8) {
            System.out.println("Gioi");
        } else if (score >= 6.5) {
            System.out.println("Kha");
        } else if (score >= 5) {
            System.out.println("Trung binh");
        } else {
            System.out.println("Yeu");
        }
    }
}
```

```text
Kha
```

Máy hỏi từ trên xuống. Gặp câu trả lời đúng **đầu tiên** thì chạy nhánh đó và **bỏ qua tất cả phần dưới**.

Vì sao nhánh Khá không cần viết `score >= 6.5 && score < 8`? Vì muốn tới được dòng đó thì `score >= 8` đã phải sai rồi. Phần `< 8` có sẵn.

:::wrong Đặt sai thứ tự mốc
```java run
public class Main {

    public static void main(String[] args) {
        double score = 9.0;
        if (score >= 5) {
            System.out.println("Trung binh");
        } else if (score >= 6.5) {
            System.out.println("Kha");
        } else if (score >= 8) {
            System.out.println("Gioi");
        }
    }
}
```

```text
Trung binh
```
9 điểm mà chỉ được Trung bình. `9 >= 5` đúng ngay câu đầu nên máy không xét tiếp. Dùng `>=` thì xếp mốc **từ cao xuống thấp**, dùng `<` thì xếp từ thấp lên cao.
:::

:::figure v1-4-2-h2
Điểm cao được hỏi trước; nếu đạtA thì không tiếp tục gánB.
:::

## 4. Nhiều if rời khác else if

Các `if` viết rời **đều được hỏi**, nên có thể nhiều nhánh cùng chạy. `else if` thì tối đa một nhánh.

```java run
public class Main {

    public static void main(String[] args) {
        int score = 9;
        System.out.println("-- if roi --");
        if (score >= 8) System.out.println("Gioi");
        if (score >= 5) System.out.println("Dat");
        System.out.println("-- else if --");
        if (score >= 8) System.out.println("Gioi");
        else if (score >= 5) System.out.println("Dat");
    }
}
```

```text
-- if roi --
Gioi
Dat
-- else if --
Gioi
```

| Câu hỏi | Dùng |
|---|---|
| Các trường hợp loại trừ nhau, chỉ chọn một | `if / else if / else` |
| Các việc độc lập, có thể cùng xảy ra (thêm phô mai, thêm trứng) | nhiều `if` rời |

## 5. if lồng nhau

Khi câu hỏi thứ hai chỉ có nghĩa sau khi câu thứ nhất đúng, đặt nó vào trong:

```java run
public class Main {

    public static void main(String[] args) {
        int age = 20;
        boolean hasLicense = false;
        if (age >= 18) {
            if (hasLicense) {
                System.out.println("Duoc lai xe");
            } else {
                System.out.println("Du tuoi nhung chua co bang");
            }
        } else {
            System.out.println("Chua du tuoi");
        }
    }
}
```

```text
Du tuoi nhung chua co bang
```

Lồng ở đây có ích vì mỗi trường hợp cần một thông báo riêng. Nếu chỉ cần biết được hay không thì gộp lại cho gọn: `if (age >= 18 && hasLicense)`.

:::figure v1-4-2-h3
Câu hỏi về giấy tờ chỉ xuất hiện sau khi đã đi vào nhánh đủ tuổi.
:::

## 6. Ba lỗi máy không báo

:::wrong Dấu chấm phẩy sau if
```java run
public class Main {

    public static void main(String[] args) {
        int age = 10;
        if (age >= 18);
        {
            System.out.println("Duoc vao");
        }
    }
}
```

```text
Duoc vao
```
Dấu `;` kết thúc câu `if` ngay tại đó với thân rỗng. Khối phía sau trở thành khối bình thường, **luôn chạy**. Trẻ 10 tuổi vẫn được vào.
:::

:::wrong Quên ngoặc nhọn
```java run
public class Main {

    public static void main(String[] args) {
        int stock = 5;
        if (stock == 0) System.out.println("Het hang");
        System.out.println("Dong cua hang");
    }
}
```

```text
Dong cua hang
```
Thụt lề đẹp nhưng Java không quan tâm thụt lề. Không có ngoặc nhọn thì `if` chỉ quản **một** câu lệnh ngay sau nó. Hãy luôn viết `{ }`, kể cả khi thân chỉ có một dòng.
:::

:::wrong Có đường đi mà biến chưa được gán
```java bad
public class Main {

    public static void main(String[] args) {
        int score = 4;
        String result;
        if (score >= 5) {
            result = "Dat";
        }
        System.out.println(result);
    }
}
```

```text
Main.java:9: error: variable result might not have been initialized
        System.out.println(result);
                           ^
1 error
```
Nếu điều kiện sai thì `result` chưa có giá trị nào. Java phát hiện khả năng đó và từ chối biên dịch. Thêm `else { result = "Truot"; }` là xong.
:::

:::figure v1-4-2-h4
Khi output lạ, xem ngoặc và dấu chấm phẩy trước khi đổi công thức.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Dùng nhiều if riêng dù chỉ muốn một hạng. **Nên viết:** Dùng else-if và thử một số đủ cao để xem có bị in nhiều hạng không.
- **Dễ viết nhầm:** Tin rằng thụt lề tự ghép else. **Nên viết:** Dùng ngoặc nhọn để nói rõ else thuộc câu hỏi nào.
- **Dễ viết nhầm:** Viết dấu chấm phẩy ngay sau if(P). **Nên viết:** Bỏ dấu chấm phẩy ấy nếu bạn muốn khối tiếp theo là thân if.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| if độc lập / else-if | Có thể nhiều nhánh chạy / tối đa một nhánh. |
| if đơn / if-else | Có thể bỏ qua hết / chọn một trong hai. |
| Thụt lề / ngoặc | Giúp người đọc / quyết định khối cú pháp. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — if một nhánh {level=1 dang=D1}
x đang âm. Ta chỉ muốn đổi nó thành số dương khi cần.

```java run
public class Main {

    public static void main(String[] args) {
        int x = -4;
        if (x < 0) {
            x = -x;
        }
        System.out.print(x);
    }
}
```

:::solution
```text
4
```

**Đọc từng bước.**

1. x=-4 làm x<0 đúng, nên máy chạy x=-x.
2. Dấu trừ của −4 cho 4; lệnh in sau if thấy x=4.

**Đáp số.** 4.
:::

:::

:::example Ví dụ 2 — Hai lựa chọn {level=1 dang=D2}
Với 9, bạn sẽ in chẵn hay lẻ?

```java run
public class Main {

    public static void main(String[] args) {
        int n = 9;
        if (n % 2 == 0) {
            System.out.print("even");
        } else {
            System.out.print("odd");
        }
    }
}
```

:::solution
```text
odd
```

**Đọc từng bước.**

1. 9 chia 2 dư 1 nên n%2==0 sai.
2. Máy bỏ nhánh even và chạy else để in odd.

**Đáp số.** odd.
:::

:::

:::example Ví dụ 3 — Xếp loại có miền {level=2 dang=D3}
Điểm 8.0 nằm ở ngay mốc hạngA. Hãy xét lần lượt.

```java run
public class Main {

    public static void main(String[] args) {
        double score = 8.0;
        if (score < 0 || score > 10) {
            System.out.print("invalid");
        } else if (score >= 8) {
            System.out.print("A");
        } else if (score >= 5) {
            System.out.print("B");
        } else {
            System.out.print("C");
        }
    }
}
```

:::solution
```text
A
```

**Đọc từng bước.**

1. 8.0 không nhỏ hơn 0 và không lớn hơn 10, nên không phải dữ liệu lỗi.
2. 8.0>=8 đúng, máy inA và bỏ các nhánh B, C còn lại.

**Đáp số.** A.
:::

:::

:::example Ví dụ 4 — if độc lập khác else-if {level=2 dang=D4}
So hai đoạn: một đoạn có hai if riêng, một đoạn dùng else-if.

```java run
public class Main {

    public static void main(String[] args) {
        int x = 9;
        if (x >= 5) System.out.print("B");
        if (x >= 8) System.out.print("A");
        System.out.print("/");
        if (x >= 8) System.out.print("A");
        else if (x >= 5) System.out.print("B");
    }
}
```

:::solution
```text
BA/A
```

**Đọc từng bước.**

1. x=9 làm cả x>=5 và x>=8 đều đúng. Hai if riêng lần lượt inB rồiA.
2. Ở chuỗi sau dấu/, câu x>=8 đúng đầu tiên nên chỉ inA.

**Đáp số.** BA/A.
:::

:::

:::example Ví dụ 5 — Lồng kiểm tra giấy tờ {level=2 dang=D5}
Một người 20 tuổi chưa có giấy tờ. Bạn cần thông báo đúng lý do.

```java run
public class Main {

    public static void main(String[] args) {
        int age = 20;
        boolean hasId = false;
        if (age >= 18) {
            if (hasId) {
                System.out.print("allow");
            } else {
                System.out.print("need-id");
            }
        } else {
            System.out.print("too-young");
        }
    }
}
```

:::solution
```text
need-id
```

**Đọc từng bước.**

1. 20>=18 đúng, nên máy đi vào khối if ngoài.
2. hasId=false nên máy đi vào else bên trong và in need-id. Nhánh too-young không chạy.

**Đáp số.** need-id.
:::

:::

:::example Ví dụ 6 — Dangling else {level=2 dang=D6}
Đoạn không có ngoặc nhọn. Hãy xác định else thuộc if nào.

```java run
public class Main {

    public static void main(String[] args) {
        int x = 1,
            y = -2;
        if (x > 0) if (y > 0) System.out.print("both");
        else System.out.print("inner");
    }
}
```

:::solution
```text
inner
```

**Đọc từng bước.**

1. x>0 đúng nên máy xét if(y>0).
2. y=-2 khiến câu hỏi bên trong sai. else gắn với if(y>0), nên in inner.

**Đáp số.** inner.
:::

:::

:::example Ví dụ 7 — Dấu chấm phẩy thừa {level=3 dang=D7}
Tại sao x âm mà vẫn in runs?

```java run
public class Main {

    public static void main(String[] args) {
        int x = -1;
        if (x > 0);
        {
            System.out.print("runs");
        }
    }
}
```

:::solution
```text
runs
```

**Đọc từng bước.**

1. if(x>0); đã kết thúc bằng một thân rỗng. Điều kiện chỉ quyết định có làm “không việc gì” ấy hay không.
2. Khối sau đứng riêng, vì vậy vẫn in runs. Bỏ dấu chấm phẩy thừa mới gắn khối đó vào if.

**Đáp số.** runs, dù x âm.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Viết bảng đơn giản: điều kiện nào dẫn đến thông báo hay giá trị nào.
2. Chặn dữ liệu ngoài phạm vi trước, chẳng hạn điểm âm hoặc lớn hơn 10.
3. Sắp các câu hỏi để nhánh trước không “hứng hết” dữ liệu của nhánh sau.
4. Thêm ngoặc nhọn, rồi tự đi theo đường chạy với một dữ liệu mẫu.
5. Thử số nhỏ hơn mốc, bằng mốc và lớn hơn mốc.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Số lớn hơn {level=1}
Cho hai số `a = 14`, `b = 9`. In số lớn hơn. Nếu bằng nhau in `Bang nhau`.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int a = 14;
        int b = 9;
        if (a > b) {
            System.out.println(a);
        } else if (b > a) {
            System.out.println(b);
        } else {
            System.out.println("Bang nhau");
        }
    }
}
```

```text
14
```
:::
:::

:::exercise Bài 2. Tiền điện bậc thang {level=2}
50 số đầu giá 2 (nghìn) mỗi số, từ số 51 đến 100 giá 3, từ số 101 trở đi giá 4. Tính tiền cho `kwh = 120`. Tính tay trước: 50×2 + 50×3 + 20×4 = 330.

:::hint
Mỗi nhánh tính **phần vượt** của bậc mình rồi cộng phần cố định của các bậc dưới. Ví dụ trong bậc 2: `50 * 2 + (kwh - 50) * 3`.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        int kwh = 120;
        int cost;
        if (kwh <= 50) {
            cost = kwh * 2;
        } else if (kwh <= 100) {
            cost = 50 * 2 + (kwh - 50) * 3;
        } else {
            cost = 50 * 2 + 50 * 3 + (kwh - 100) * 4;
        }
        System.out.println(cost);
    }
}
```

```text
330
```

Hay sai nhất là viết `kwh * 4` cho bậc 3, tức tính cả 120 số theo giá cao nhất. Nhớ thử 50, 51, 100, 101 vì đó là chỗ đổi giá.
:::
:::

:::exercise Bài 3. Máy tính bỏ túi {level=3}
Đọc hai số nguyên và một phép tính (`+`, `-`, `*`, `/`). In kết quả. Chia cho 0 thì in `Khong chia duoc cho 0`, phép lạ thì in `Phep tinh sai`. Thử `10 0 /`.

:::hint
Đọc phép tính bằng `sc.next()` rồi so với `op.equals("+")`. Kiểm mẫu số bằng 0 **bên trong** nhánh chia.
:::

:::solution
```java run in="10 0 /"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        String op = sc.next();
        if (op.equals("+")) {
            System.out.println(a + b);
        } else if (op.equals("-")) {
            System.out.println(a - b);
        } else if (op.equals("*")) {
            System.out.println(a * b);
        } else if (op.equals("/")) {
            if (b == 0) {
                System.out.println("Khong chia duoc cho 0");
            } else {
                System.out.println((double) a / b);
            }
        } else {
            System.out.println("Phep tinh sai");
        }
    }
}
```

```text
Khong chia duoc cho 0
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Số 0 là chẵn hay lẻ nếu kiểm n%2==0?
:::answer Có
0 chia 2 dư 0 nên được xếp chẵn. Đừng tự bỏ 0 chỉ vì nó không dương.
:::

:::

:::quiz Câu 2
Điểm 7: kiểm>=8 trước, rồi>=5. Nhánh nào được chọn?
:::answer B
Mốc 8 chưa đạt; mốc 5 đã đạt nên chọnB. Chỉ một nhánh của chuỗi được chạy.
:::

:::

:::quiz Câu 3
x=4: hai if riêng kiểm x>0 và x<10. Có mấy điều kiện đúng?
:::answer 2
Cả hai đều đúng, nên hai nhánh có thể chạy. Hai if riêng không tự trở thành một lựa chọn duy nhất.
:::

:::

:::quiz Câu 4
if(false); rồi một khối in 1 đứng sau: có in 1 không?
:::answer Có
Có. Dấu; là thân rỗng của if, còn khối in 1 đứng riêng và vẫn chạy.
:::

:::

:::quiz Câu 5
Nếu thụt else sang trái thì nó tự ghép với if ngoài được không?
:::answer Không
Không. Quy tắc cú pháp ghép else với if gần nhất chưa có else; muốn thay cách ghép phải dùng ngoặc.
:::

:::

:::quiz Câu 6
Điểm −1 nên bị từ chối trước hay để rơi vào hạng thấp nhất?
:::answer Kiểm miền trước
Kiểm phạm vi trước. Điểm âm là dữ liệu sai, khác với điểm thấp nhưng hợp lệ như 0.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Cấu trúc | Hành vi |
|---|---|
| if(P){A;} | ChạyA khi P đúng |
| if(P){A;}else{B;} | Chọn đúng 1 nhánh khi đánh giá bình thường |
| else-if | Nhánh đúng đầu tiên thắng |
| if(P); | Thân if là câu lệnh rỗng |
| Test ngưỡng t nguyên | t −1, t, t+1 |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| selection | lựa chọn |
| branch | nhánh |
| nested decision | quyết định lồng |
| dangling else | else dễ gắn nhầm |
| empty statement | câu lệnh rỗng |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Một chuỗi if–else chọn một nhánh
**Cần thỏa những gì?** Các điều kiện đều được tính bình thường, không có ngoại lệ; chuỗi có else ở cuối.

**Khi đó điều gì xảy ra?** Máy chạy đúng một nhánh: nhánh đúng đầu tiên, hoặc else nếu các điều kiện trước đều sai.

**Nếu viết khác đi.** Nếu bạn tách thành các if riêng, nhiều nhánh có thể cùng chạy. Nếu bỏ else cuối, cũng có trường hợp không nhánh nào chạy.
:::

:::proof Giải thích quy tắc
Khi tìm thấy điều kiện đúng, Java chạy phần của nhánh đó rồi chuyển tới sau toàn bộ chuỗi. Nếu chưa gặp điều kiện đúng nào, nó mới đi tới else cuối. Vì vậy thứ tự câu hỏi quyết định kết quả.
:::
:::

:::recall Dùng lại kiến thức
Các câu hỏi đúng/sai như money>=20 đã có ở [[v1-4-1]]. Nếu chưa rõ, đọc lại trước khi ghép chúng vào if.
:::

## Nguồn đối chiếu

- [Javanotes 9 §3.5](https://math.hws.edu/javanotes/c3/s5.html) — Đã mở: if, đa nhánh, dangling else và câu lệnh rỗng.
- [JLS 21 Ch 14](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html) — Đã mở: if, switch, while, do, for và chuyển điều khiển.
