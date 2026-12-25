---
id: v1-11-2
section: "11.2"
vol: 1
chapter: 11
title: Refactoring for Readability
titleVi: Cải tiến mã để dễ đọc
sessions: [50]
clo: [CLO1, CLO10]
exams: [PT3]
tag: core
prereq: [v1-6-3, v1-10-2]
next: [v1-11-3]
---

# 11.2 Cải tiến mã để dễ đọc (Refactoring for Readability)

## Thử ngay · Tính tiền bánh mà không viết lặp công thức

Bạn mua 3 chiếc bánh, mỗi chiếc 5000 đồng, rồi cộng thêm 10% của tiền bánh. Ta đặt tên cho số tiền ban đầu để không phải viết lại phép nhân. Bạn đoán tổng tiền là bao nhiêu?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int unitPrice = 5000;
        int base = n * unitPrice;
        int total = base + base / 10;
        System.out.println("Tong tien: " + total);
    }
}
```

```text
Tong tien: 16500
```

1. `n=3` và `unitPrice=5000`, nên `base` nhận 15000. Tên base giúp ta biết đây là tiền trước phần cộng thêm.
2. `base/10` là 1500. Vì 15000 chia hết cho 10 nên phép chia int không bỏ mất phần lẻ trong ví dụ này.
3. `total` nhận 15000+1500=16500 rồi được in ra. Nếu viết `n*unitPrice` hai lần vẫn có thể tính đúng, nhưng đọc khó hơn và dễ sửa sót một chỗ.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Không mua chiếc bánh nào thì tiền trước và sau phần cộng thêm có khác 0 không?

```text
Tong tien: 0
```

base bằng 0, phần cộng thêm cũng bằng 0, nên tổng bằng 0. Bài này học cách làm mã rõ hơn mà giữ kết quả cũ, gọi là cải tiến cấu trúc mã (refactoring).

:::summary Bài này giúp bạn làm được gì?
Mã đã chạy đúng vẫn có thể khó đọc. Bạn có thể đổi tên biến, tách một việc thành hàm riêng hoặc gom một quy tắc đang bị lặp. Mục tiêu là người khác đọc dễ hơn nhưng chương trình vẫn cho kết quả và tác dụng như trước.
:::

:::goals Sau bài này, bạn có thể
- Đổi tên biến để người đọc biết nó giữ gì.
- Tách một việc rõ ràng thành phương thức và bỏ lặp đúng chỗ.
- Chạy lại cùng các ca thử trước và sau khi sửa; ghi rõ mình đã đổi gì.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Bạn đổi nhãn “x” thành “tổng số phút” trên một hộp đựng, nhưng không đổi vật bên trong. Đổi tên biến cũng giống vậy. Nếu vừa đổi tên vừa thay công thức tính tiền, bạn đã làm hai việc; khi sai sẽ khó biết lỗi từ đâu.
:::

## 1. Refactor: đổi cách viết, giữ nguyên kết quả

Code chạy đúng mà không ai đọc nổi thì lần sửa sau rất dễ hỏng. **Refactor** là sắp xếp lại code cho dễ đọc trong khi **mọi kết quả vẫn y như cũ**.

Hai đoạn này cho cùng kết quả. Bạn muốn nhận đoạn nào để sửa tiếp?

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 4, 8, 11, 6 };
        int x = 0;
        int y = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] >= 0 && a[i] <= 10) {
                x = x + a[i];
                y = y + 1;
            }
        }
        System.out.println((double) x / y);
    }
}
```

```text
6.0
```

```java run
public class Main {

    static boolean isValidScore(int score) {
        return score >= 0 && score <= 10;
    }

    static double averageOfValid(int[] scores) {
        int sum = 0;
        int count = 0;
        for (int score : scores) {
            if (isValidScore(score)) {
                sum += score;
                count++;
            }
        }
        return (double) sum / count;
    }

    public static void main(String[] args) {
        int[] scores = { 4, 8, 11, 6 };
        System.out.println(averageOfValid(scores));
    }
}
```

```text
6.0
```

Bản sau dài hơn nhưng không cần đoán: nó nói rõ đang tính trung bình của những điểm hợp lệ.

:::remember
Sửa lỗi và refactor là **hai việc khác nhau**. Làm riêng từng việc. Gộp chung thì khi kết quả thay đổi, bạn không biết do sửa đúng hay do làm hỏng.
:::

:::figure v1-11-2-h1
Bắt đầu từ một bản đã kiểm, đổi một việc rồi chạy lại cùng các ca. Nếu sai, bạn biết cần xem bước vừa đổi.
:::

## 2. Bốn kỹ thuật dùng hằng ngày

**Đặt lại tên.** Tên phải trả lời “đây là cái gì, đơn vị gì”.

| Trước | Sau |
|---|---|
| `t` | `totalMinutes` |
| `flag` | `isPaid` |
| `calc()` | `calculateShippingFee()` |
| `list2` | `passedStudents` |

Dùng chức năng **Rename** của IDE (Shift+F6 trong IntelliJ) để đổi mọi chỗ cùng lúc. Tìm và thay thế bằng tay dễ sửa nhầm.

**Thay số trần bằng hằng có tên.** Đọc `if (x > 48)` không ai hiểu 48 là gì:

```java run
public class Main {

    static final int SESSIONS = 60;

    static final int MIN_ATTEND_PERCENT = 80;

    static boolean canTakeExam(int attended) {
        return attended * 100 >= SESSIONS * MIN_ATTEND_PERCENT;
    }

    public static void main(String[] args) {
        System.out.println(canTakeExam(47) + " " + canTakeExam(48));
    }
}
```

```text
false true
```

**Tách phương thức.** Hễ định viết ghi chú `// tính phí giao` cho một đoạn, hãy tách đoạn đó thành phương thức `shippingFee(...)`. Tên thay cho ghi chú.

**Giảm lồng nhau** bằng cách thoát sớm:

```java run
public class Main {

    static String rankNested(int score) {
        String r;
        if (score >= 0 && score <= 10) {
            if (score >= 8) {
                r = "Gioi";
            } else {
                if (score >= 5) {
                    r = "Dat";
                } else {
                    r = "Truot";
                }
            }
        } else {
            r = "Sai";
        }
        return r;
    }

    static String rank(int score) {
        if (score < 0 || score > 10) return "Sai";
        if (score >= 8) return "Gioi";
        if (score >= 5) return "Dat";
        return "Truot";
    }

    public static void main(String[] args) {
        int[] tests = { -1, 0, 4, 5, 7, 8, 10, 11 };
        for (int s : tests) {
            String a = rankNested(s);
            String b = rank(s);
            System.out.println(
                s + " " + b + (a.equals(b) ? "" : "  KHAC NHAU: " + a)
            );
        }
    }
}
```

```text
-1 Sai
0 Truot
4 Truot
5 Dat
7 Dat
8 Gioi
10 Gioi
11 Sai
```

`main` ở trên chạy **cả hai bản trên cùng dữ liệu** rồi so. Đây là cách chắc nhất để biết refactor không làm hỏng gì.

:::figure v1-11-2-h2
Khi tách hàm, biến được đọc thành đầu vào; giá trị tạo ra thành kết quả trả về. Đừng dùng biến chung để né việc này.
:::

## 3. Bỏ code lặp, nhưng đừng gộp nhầm

Cùng một quy tắc viết ở hai nơi, sửa một nơi quên nơi kia là lỗi. Gom lại một chỗ:

```java run
public class Main {
    static int applyDiscount(int amount) {
        return amount >= 200 ? amount * 90 / 100 : amount;
    }
    public static void main(String[] args) {
        int online = applyDiscount(250);
        int atStore = applyDiscount(180);
        System.out.println(online + " " + atStore);
    }
}
```

```text
225 180
```

Nhưng **giống nhau về chữ** chưa chắc giống nhau về **ý nghĩa**. Điểm từ 0–10 và số sao đánh giá từ 0–10 tình cờ cùng khoảng, mai mốt đổi số sao thành 0–5 thì điểm không đổi theo. Những thứ thay đổi vì lý do khác nhau thì để riêng.

:::wrong Gộp hai lần đọc
```java run in="3 5"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int area = x * x;
        System.out.println(area);
    }
}
```

```text
9
```
Đoạn gốc là `sc.nextInt() * sc.nextInt()`, đọc **hai số khác nhau** (3 × 5 = 15). “Bỏ lặp” thành một lần đọc thì ra 9. Lời gọi có tác dụng phụ (đọc, in, sửa dữ liệu) không được gộp tùy tiện.
:::

:::figure v1-11-2-h3
n*price không đọc thêm dữ liệu đầu vào; nextInt() có làm vị trí đọc đổi. Hãy nhìn cả giá trị lẫn tác động.
:::

## 4. Quy trình an toàn

1. Có sẵn **bộ ca thử đang đạt**. Chưa có thì viết trước.
2. Đổi **một thứ nhỏ**: chỉ đổi tên, hoặc chỉ tách một phương thức.
3. Biên dịch, chạy lại mọi ca.
4. Đạt thì làm bước tiếp. Trượt thì **hoàn tác** bước vừa rồi, đừng cố vá.

Ba thứ phải giữ nguyên: giá trị trả về, nội dung in ra, và những gì bị sửa bên ngoài (kể cả loại ngoại lệ được ném).

:::figure v1-11-2-h4
Phần mã thay đổi, bảng kết quả thử và nhật ký cần nói về cùng một lần sửa.
:::

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Vừa sắp xếp lại mã vừa đổi công thức.
  **Cách nên làm:** Làm thành hai việc riêng để biết lỗi từ đâu.
- **Cách dễ sai:** Ca thử sai thì đổi luôn đáp án cho khớp.
  **Cách nên làm:** Đọc lại yêu cầu và tìm nguyên nhân trước.
- **Cách dễ sai:** Hai đoạn giống chữ nên gom ngay.
  **Cách nên làm:** Chỉ gom khi chúng thực sự cùng quy tắc và cần thay đổi cùng nhau.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Refactor / fix | Giữ hành vi / sửa hành vi sai có chủ ý. |
| Rename / find-replace | Thao tác theo symbol / thay chữ mù có thể đụng phạm vi khác. |
| Test xanh / chứng minh | Đạt tập ca / lập luận cho miền đặc tả. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Đặt tên có đơn vị {level=1 dang=D1}
Ta muốn đổi 4 giờ thành phút và lưu kết quả dưới tên dễ đọc.

```java run
public class Main {

    public static void main(String[] args) {
        int h = 4;
        int totalMinutes = h * 60;
        System.out.print(totalMinutes);
    }
}
```

:::solution
```text
240
```

**Cùng đọc mã.** Tên biến mới phải nói rõ con số là phút, không phải giờ.

1. h giữ số 4.
2. Phép nhân h*60 cho 240, được lưu vào totalMinutes.
3. Đổi tên không làm thay phép nhân nên kết quả vẫn là 240.

**Tự đối chiếu.** So với phép tính 4*60 bằng tay; kiểm tên mới có nói rõ đơn vị không.

**Đáp số.** `240`.
:::

:::

:::example Ví dụ 2 — Đặt tên cho phép tính bị lặp {level=2 dang=D2}
Hai phiên bản đều tính tiền gốc rồi cộng 10%; ta kiểm chúng có cho cùng kết quả không.

```java run
public class Main {
    static int oldPrice(int n) {
        return n * 1200 + n * 1200 / 10;
    }
    static int newPrice(int n) {
        int base = n * 1200;
        return base + base / 10;
    }
    public static void main(String[] args) {
        for (int n : new int[] {
            0, 1, 3
        }) System.out.println(oldPrice(n) + ":" + newPrice(n));
    }
}
```

:::solution
```text
0:0
1320:1320
3960:3960
```

**Cùng đọc mã.** Giữ nguyên công thức và phép chia int, chỉ làm rõ bước tính tiền gốc.

1. Với n=0, hai phiên bản đều cho 0.
2. Với n=1, tiền gốc 1200 và phần cộng 120, tổng 1320.
3. Với n=3, tiền gốc 3600 và phần cộng 360, tổng 3960.

**Tự đối chiếu.** Mỗi dòng in hai kết quả cạnh nhau. Ba cặp đều bằng nhau; đó là bằng chứng cho ba ca đã thử.

**Đáp số.** Mỗi cặp bằng nhau: 0, 1320, 3960.
:::

:::

:::example Ví dụ 3 — Tách việc kiểm điểm {level=2 dang=D3}
Đếm những số hợp lệ trong -1,0,7,10,11 bằng hàm validScore.

```java run
public class Main {

    static boolean validScore(int x) {
        return x >= 0 && x <= 10;
    }

    public static void main(String[] args) {
        int count = 0;
        for (int x : new int[] { -1, 0, 7, 10, 11 }) if (validScore(x)) count++;
        System.out.print(count);
    }
}
```

:::solution
```text
3
```

**Cùng đọc mã.** Một hàm nhỏ có thể trả lời câu hỏi “điểm này được chấp nhận không?”.

1. validScore trả true khi x>=0 và x<=10.
2. -1 và 11 bị loại; 0,7,10 được nhận.
3. Mỗi lần nhận thì count tăng 1, tổng cộng 3 lần.

**Tự đối chiếu.** Xem lại cả hai mốc 0 và 10; chúng đều phải được tính.

**Đáp số.** `3`.
:::

:::

:::example Ví dụ 4 — Dùng chung một quy tắc ở biên {level=2 dang=D4}
Ta gọi cùng hàm để kiểm điểm 0 và điểm 10.

```java run
public class Main {

    static boolean validScore(int x) {
        return x >= 0 && x <= 10;
    }

    public static void main(String[] args) {
        System.out.println(validScore(0));
        System.out.print(validScore(10));
    }
}
```

:::solution
```text
true
true
```

**Cùng đọc mã.** Cả hai đều nằm trong miền đóng từ 0 đến 10.

1. validScore(0) thỏa điều kiện dưới và trên.
2. validScore(10) cũng thỏa vì dùng <=10, không phải <10.

**Tự đối chiếu.** Nếu một lần gọi trả false, hãy xem lại dấu so sánh ở mốc tương ứng.

**Đáp số.** Hai giá trị `true`.
:::

:::

:::example Ví dụ 5 — Tại sao không được gom hai lần đọc? {level=3 dang=D5}
Hai token đầu vào là 2 và 9. So cách đọc cả hai với cách chỉ đọc token đầu rồi dùng lại.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner a = new Scanner("2 9");
        int original = a.nextInt() + a.nextInt();
        Scanner b = new Scanner("2 9");
        int first = b.nextInt();
        int changed = first + first;
        System.out.println(original);
        System.out.println(changed);
        System.out.print(b.nextInt());
    }
}
```

:::solution
```text
11
4
9
```

**Cùng đọc mã.** Đọc số làm con trỏ dữ liệu đầu vào di chuyển, không phải một phép tính có thể lặp lại tùy ý.

1. Bản đầu đọc 2 rồi 9, nên cộng thành 11.
2. Bản thay đổi chỉ đọc 2 rồi cộng 2+2, nên được 4.
3. Token 9 vẫn còn; lệnh đọc tiếp in ra 9.

**Tự đối chiếu.** Cả tổng lẫn lượng dữ liệu đã đọc đều khác nhau. Thay đổi này không giữ hành vi cũ.

**Đáp số.** `11`, `4`, `9`; thay đổi này không là refactor hợp lệ.
:::

:::

:::example Ví dụ 6 — Tách hàm vẫn phải giữ việc sửa mảng {level=2 dang=D6}
Hàm tăng từng phần tử của mảng [2,4]. Người gọi sẽ thấy mảng nào?

```java run
import java.util.Arrays;

public class Main {

    static void incrementAll(int[] a) {
        for (int i = 0; i < a.length; i++) a[i]++;
    }

    public static void main(String[] args) {
        int[] a = { 2, 4 };
        incrementAll(a);
        System.out.print(Arrays.toString(a));
    }
}
```

:::solution
```text
[3, 5]
```

**Cùng đọc mã.** Tham số chứa bản sao tham chiếu, nhưng vẫn đi tới cùng một mảng.

1. Vòng lặp tới ô 0 và tăng 2 thành 3.
2. Nó tới ô 1 và tăng 4 thành 5.
3. Người gọi đọc lại chính mảng ấy nên nhìn thấy [3,5].

**Tự đối chiếu.** Nếu bản tách hàm chỉ thay một biến local mà không sửa ô mảng, kết quả sẽ không còn đúng.

**Đáp số.** `[3, 5]`.
:::

:::

:::example Ví dụ 7 — Ghi một nhật ký người khác kiểm lại được {level=2 dang=D7}
Bạn đã đổi tên biến và tách hàm kiểm điểm; cần ghi thế nào?

```text
R01 Rename x → totalMinutes; lý do: rõ đơn vị.
Test HOURS_4: input4; expected240; actual240; PASS.
R02 Extract validScore; giữ miền đóng [0,10].
Test LOW/HIGH/OUTSIDE: 0,10,-1,11; PASS.
Không đổi giao thức input/output; không bổ sung tính năng.
```

:::solution
**Cùng đọc mã.** Ghi thao tác cụ thể và ca kiểm, thay vì chỉ ghi “làm mã sạch”.

1. Tách hai mục: đổi tên cho rõ đơn vị và tách validScore.
2. Với mục đổi tên, nêu 4 giờ phải cho 240 phút.
3. Với mục kiểm điểm, nêu 0,10 được nhận và -1,11 bị loại.
4. Nói rõ mình không đổi yêu cầu hay thêm tính năng mới.

**Tự đối chiếu.** Người đọc cần tìm được phần mã đã đổi và chạy lại các ca trong nhật ký.

**Đáp số.** Một log truy vết được quyết định và ca kiểm.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Ghi lại hàm đang hứa điều gì và chạy các ca thử trước khi sửa.
2. Chọn đúng một việc: đổi tên, tách hàm hoặc gom một quy tắc.
3. Sửa nhỏ và giữ kiểu dữ liệu, thứ tự thực hiện, tác động lên dữ liệu.
4. Biên dịch rồi chạy lại cùng đầu vào; xem cả kết quả, mảng bị sửa và ngoại lệ.
5. Ghi thay đổi cùng ca đã chạy, rồi mới chuyển sang việc tiếp theo.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đặt lại tên {level=1}
Đoạn này làm gì? Đặt lại tên mọi thứ cho rõ.

```java
static int f(int[] a, int b) {
    int c = 0;
    for (int d : a) {
        if (d >= b) c++;
    }
    return c;
}
```

:::solution
```java run
public class Main {

    static int countAtLeast(int[] scores, int minScore) {
        int count = 0;
        for (int score : scores) {
            if (score >= minScore) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countAtLeast(new int[] { 4, 7, 5, 9 }, 5));
    }
}
```

```text
3
```
:::
:::

:::exercise Bài 2. Refactor có kiểm chứng {level=3}
Viết lại hàm này bằng thoát sớm và hằng có tên. Sau đó chạy cả hai bản với `km` từ −1 đến 12 để chứng minh kết quả giống nhau.

```java
static int p(int k) {
    int r = 0;
    if (k > 0) {
        if (k <= 2) {
            r = 12;
        } else {
            if (k <= 10) {
                r = 12 + (k - 2) * 4;
            } else {
                r = 12 + 8 * 4 + (k - 10) * 3;
            }
        }
    }
    return r;
}
```

:::solution
```java run
public class Main {

    static final int BASE_FEE = 12;

    static final int BASE_KM = 2;

    static final int NEAR_KM = 10;

    static final int NEAR_RATE = 4;

    static final int FAR_RATE = 3;

    static int p(int k) {
        int r = 0;
        if (k > 0) {
            if (k <= 2) {
                r = 12;
            } else {
                if (k <= 10) {
                    r = 12 + (k - 2) * 4;
                } else {
                    r = 12 + 8 * 4 + (k - 10) * 3;
                }
            }
        }
        return r;
    }

    static int taxiFee(int km) {
        if (km <= 0) return 0;
        if (km <= BASE_KM) return BASE_FEE;
        if (km <= NEAR_KM) return BASE_FEE + (km - BASE_KM) * NEAR_RATE;
        int nearFee = (NEAR_KM - BASE_KM) * NEAR_RATE;
        return BASE_FEE + nearFee + (km - NEAR_KM) * FAR_RATE;
    }

    public static void main(String[] args) {
        int different = 0;
        for (int km = -1; km <= 12; km++) {
            if (p(km) != taxiFee(km)) {
                different++;
                System.out.println("Khac tai " + km);
            }
        }
        System.out.println("So cho khac: " + different);
        System.out.println("12 km: " + taxiFee(12));
    }
}
```

```text
So cho khac: 0
12 km: 50
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Đổi n thành quantity, sửa đúng mọi nơi dùng, có thể là refactoring không?
:::answer Có, nếu giữ hợp đồng
Có, nếu việc đổi tên không làm thay kết quả hay cách mã khác gọi hàm. Vẫn cần biên dịch và chạy lại.
:::
:::
:::quiz Câu 2
Tách hàm rồi đổi phép chia int sang double có chắc giữ kết quả không?
:::answer Không
Không. Ví dụ 7/2 cho 3 còn 7/2.0 cho 3.5; đây có thể là thay đổi hành vi.
:::
:::
:::quiz Câu 3
Mọi ca thử đều đạt có chứng minh tất cả đầu vào đều đúng không?
:::answer Không
Không. Bạn mới có bằng chứng cho các ca đã chạy; còn phải đọc điều kiện và lý giải cách làm.
:::
:::
:::quiz Câu 4
validScore(11) trả gì nếu điểm hợp lệ là 0..10?
:::answer false
11 lớn hơn 10 nên trả false. Đây là ca ngay phía ngoài miền, cần giữ để kiểm dấu so sánh.
:::
:::
:::quiz Câu 5
Có thể thay hai nextInt() bằng một lần đọc rồi dùng biến ấy hai lần không?
:::answer Không nói chung
Không nói chung. Hai token có thể khác nhau, như 2 và 9; số token đã tiêu thụ cũng thay đổi.
:::
:::
:::quiz Câu 6
Nhật ký chỉ ghi “clean code” có đủ không?
:::answer Chưa đủ
Chưa đủ. Người khác chưa biết bạn đổi gì, vì sao và đã kiểm những ca nào.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Kỹ thuật | Kiểm cần giữ |
|---|---|
| Rename | Mọi nơi dùng đúng symbol, API khách vẫn biên dịch |
| Extract method | Tham số, return, scope, thứ tự tác dụng phụ |
| Remove duplication | Cùng quy tắc, không bớt lần đọc/gọi cần thiết |
| Hồi quy | Cùng dữ liệu đầu vào, cùng kết quả dự kiến, cùng trạng thái và lỗi |
| nhật ký thay đổi | Thay đổi + lý do + test + kết quả |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| refactoring | cải tiến cấu trúc mã |
| rename | đổi tên |
| extract method | tách phương thức |
| duplication | lặp mã |
| kiểm thử lại phần cũ test | kiểm thử hồi quy |
| side effect | tác dụng phụ |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Đặt tên cho một phép tính không được đổi việc đang làm
**Khi nào dùng được?** Biểu thức không đọc dữ liệu hay sửa trạng thái, được tính cùng thời điểm và biến mới có kiểu phù hợp, không che khuất tên đang dùng.

**Điều bạn có thể kết luận.** Bạn có thể tính biểu thức ấy một lần, đặt vào biến có tên rõ rồi dùng lại mà giữ kết quả và trạng thái quan sát được.

**Thử bỏ một điều kiện xem sao.** Hai nextInt() đọc hai token. Thay bằng một lần đọc rồi nhân đôi sẽ cho kết quả khác, đồng thời để lại một token chưa đọc. Đổi int sang double cũng có thể làm phép chia khác đi.
:::

:::proof Vì sao cách này đúng?
Với một phép tính thuần như n*price, cùng n và price sẽ cho cùng giá trị. Đặt tên base cho giá trị ấy không sửa dữ liệu khác. Nhưng đọc dữ liệu đầu vào hoặc tăng biến có tác động riêng, nên giảm số lần làm việc đó không còn chỉ là đổi cách trình bày mã.
:::
:::

:::recall Nhớ lại một chút
Hàm có đầu vào, kết quả và điều kiện ở [[v1-6-3]]. Cách chọn ca thử ở [[v1-10-2]] sẽ giúp bạn biết lần sắp xếp lại mã có làm hỏng phần cũ không.
:::

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở phần đặc tả, tiền/hậu điều kiện, bất biến và kiểm đầu vào.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: Scanner nhập thử, unit test, stack trace và kiểm thử lặp lại.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, overload, phạm vi và mảng làm tham số.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở phần trách nhiệm lớp và tách mối quan tâm; trang này là tổng kết ngắn.
