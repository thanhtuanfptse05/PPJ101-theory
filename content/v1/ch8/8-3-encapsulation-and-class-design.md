---
id: v1-8-3
section: "8.3"
vol: 1
chapter: 8
title: Encapsulation and Class Design
titleVi: Đóng gói và bất biến lớp
sessions: [41]
clo: [CLO3, CLO8]
exams: [PT3]
tag: core
prereq: [v1-8-2]
next: [v1-8-4]
---

# 8.3 Đóng gói và bất biến lớp (Encapsulation and Class Design)

## Thử ngay · Rút tiền trong hộp mà không để số dư âm

Hộp có 10 đồng. Bạn muốn lấy 4 đồng và chỉ cho lấy nếu hộp còn đủ. Hãy đoán cả kết quả lấy tiền lẫn số còn lại.

```java
public class Main {

    public static void main(String[] args) {
        Jar jar = new Jar();
        int wanted = 4;
        System.out.println(jar.take(wanted));
        System.out.println(jar.left());
    }
}

class Jar {

    private int coins = 10;

    boolean take(int n) {
        if (n < 0 || n > coins) return false;
        coins -= n;
        return true;
    }

    int left() {
        return coins;
    }
}
```

```text
true
6
```

jar giữ coins bằng 10 ở bên trong. take(4) kiểm 4 không âm và không lớn hơn 10, rồi mới trừ. Nó trả true và hộp còn 6.

Bạn đọc số dư qua left(), thay vì dựa vào việc tùy tiện gán lại trường. Mọi đường đổi số tiền nên đi qua quy tắc được lớp cung cấp.

**Thử sửa.** Đổi `int wanted = 4;` thành `int wanted = 14;`. Lấy quá số đang có thì hộp có bị trừ trước rồi mới báo sai không?

```text
false
10
```

14 lớn hơn 10 nên return false xảy ra trước phép trừ. Hộp vẫn còn 10. Ý quan trọng của đóng gói không chỉ là giấu trường, mà còn là không để thao tác công khai làm hỏng dữ liệu.

:::summary Bài này giúp bạn làm gì?
Đóng gói giúp dữ liệu chỉ thay đổi theo các thao tác có quy tắc. Bạn sẽ chọn private/public, kiểm đầu vào trước khi sửa và tránh đưa mảng nội bộ ra cho người khác sửa lén. Một lớp tốt phải giữ được điều đã cam kết sau từng thao tác.
:::

:::goals Học xong, bạn tự làm được
- Nói rõ dữ liệu nào cần giấu và hành vi nào cho người dùng gọi.
- Giữ số dư hoặc ràng buộc khác đúng sau khi tạo và sau mỗi thao tác.
- Xử lý dữ liệu sai và kiểm việc sao chép mảng.
:::

:::intuition Hình dung trước khi đọc tên gọi
Không nên cho người dùng ví gõ thẳng số dư thành -50. Ví cung cấp nạp và rút, mỗi việc có điều kiện riêng. Dù trường đã private, một setter nhận mọi số vẫn có thể phá quy tắc đó.
:::

## 1. Vì sao không cho ai cũng sửa trường?

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet();
        w.balance = -5000;
        System.out.println("So du: " + w.balance);
    }
}

class Wallet {

    int balance = 100;
}
```

```text
So du: -5000
```

Ví có âm 5000 mà không ai phàn nàn. Khi trường để mở, mọi dòng code ở mọi nơi đều có thể làm hỏng dữ liệu. Tìm thủ phạm trong 50 lớp là ác mộng.

**Đóng gói** (encapsulation): giấu dữ liệu đi, chỉ cho thay đổi qua các phương thức **có kiểm tra**. Giống cây ATM: bạn không thò tay vào két, bạn yêu cầu rút và máy quyết định có cho hay không.

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet(100);
        System.out.println("Rut 30: " + w.withdraw(30) + ", con " + w.getBalance());
        System.out.println(
            "Rut 500: " + w.withdraw(500) + ", con " + w.getBalance()
        );
    }
}

class Wallet {

    private int balance;

    Wallet(int initial) {
        if (initial < 0) {
            throw new IllegalArgumentException("So du dau khong duoc am");
        }
        balance = initial;
    }

    int getBalance() {
        return balance;
    }

    boolean withdraw(int amount) {
        if (amount <= 0 || amount > balance) {
            return false;
        }
        balance -= amount;
        return true;
    }
}
```

```text
Rut 30: true, con 70
Rut 500: false, con 70
```

`private` nghĩa là chỉ code **bên trong lớp** được đụng vào. Ở ngoài thử thì máy chặn ngay lúc biên dịch:

```java bad
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet();
        w.balance = -5000;
        System.out.println(w.balance);
    }
}

class Wallet {

    private int balance = 100;
}
```

```text
Main.java:5: error: balance has private access in Wallet
        w.balance = -5000;
         ^
Main.java:6: error: balance has private access in Wallet
        System.out.println(w.balance);
                            ^
2 errors
```

:::figure v1-8-3-h1
Khách đi qua thao tác kiểm ràng buộc thay vì gán balance trực tiếp.
:::

## 2. Các mức truy cập

| Từ khóa | Ai dùng được |
|---|---|
| `private` | chỉ trong lớp đó |
| (không ghi gì) | các lớp cùng gói (package) |
| `public` | mọi nơi |

Quy tắc khởi đầu: **trường thì `private`, phương thức cho người khác dùng thì `public`**, phương thức phụ nội bộ thì `private`.

## 3. Bất biến lớp: lời hứa luôn đúng

“Số dư không bao giờ âm” là lời hứa của lớp `Wallet`. Lời hứa luôn đúng như vậy gọi là **bất biến lớp** (class invariant). Để giữ được, phải canh **mọi cửa** làm thay đổi dữ liệu:

- **Hàm tạo**: từ chối số dư đầu âm.
- **Mỗi phương thức sửa dữ liệu**: kiểm trước, sửa sau.

Thứ tự “**kiểm trước, sửa sau**” rất quan trọng. Xem điều gì xảy ra khi làm ngược:

```java run
public class Main {

    public static void main(String[] args) {
        Account a = new Account(50);
        Account b = new Account(0);
        System.out.println(
            "ban loi: " +
                a.transferBad(b, 900) +
                ", a=" +
                a.getBalance() +
                " b=" +
                b.getBalance()
        );
        Account c = new Account(50);
        Account d = new Account(0);
        System.out.println(
            "ban dung: " +
                c.transfer(d, 900) +
                ", c=" +
                c.getBalance() +
                " d=" +
                d.getBalance()
        );
    }
}

class Account {

    private int balance;

    Account(int b) {
        balance = b;
    }

    int getBalance() {
        return balance;
    }

    boolean transferBad(Account to, int amount) {
        to.balance += amount;
        if (amount > balance) {
            return false;
        }
        balance -= amount;
        return true;
    }

    boolean transfer(Account to, int amount) {
        if (amount <= 0 || amount > balance) {
            return false;
        }
        balance -= amount;
        to.balance += amount;
        return true;
    }
}
```

```text
ban loi: false, a=50 b=900
ban dung: false, c=50 d=0
```

Bản lỗi báo thất bại nhưng `b` đã nhận 900 từ hư không. Thao tác thất bại thì phải **để nguyên mọi thứ như cũ**.

(Vì sao `to.balance` dùng được dù `private`? Vì `private` tính theo **lớp**: code trong `Account` xem được trường của mọi `Account`.)

:::figure v1-8-3-h2
Bất biến phải giữ sau mỗi bước công khai, không chỉ lúc tạo.
:::

## 4. Getter và setter: đừng viết theo thói quen

- **Getter** (`getBalance`) cho xem.
- **Setter** (`setName`) cho sửa, và phải kiểm tra.

IDE có thể sinh setter cho mọi trường chỉ bằng một cú nhấp. Đừng làm vậy. Có `setBalance(int b)` không kiểm tra thì `private` coi như vô nghĩa. Hãy tự hỏi: **ngoài đời, người ta có “đặt lại số dư” không?** Không, người ta **nạp** và **rút**. Vậy lớp chỉ nên có `deposit` và `withdraw`.

```java run
public class Main {

    public static void main(String[] args) {
        Student s = new Student("SE1", "  An ");
        s.setGpa(8.5);
        System.out.println(s.getId() + " " + s.getName() + " " + s.getGpa());
        s.setGpa(85);
    }
}

class Student {

    private final String id;
    private String name;
    private double gpa;

    Student(String id, String name) {
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("Thieu ma so");
        }
        this.id = id;
        setName(name);
    }

    String getId() {
        return id;
    }

    String getName() {
        return name;
    }

    void setName(String name) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Ten khong duoc trong");
        }
        this.name = name.trim();
    }

    double getGpa() {
        return gpa;
    }

    void setGpa(double gpa) {
        if (gpa < 0 || gpa > 10) {
            throw new IllegalArgumentException("GPA phai tu 0 den 10, nhan " + gpa);
        }
        this.gpa = gpa;
    }
}
```

```text
SE1 An 8.5
Exception in thread "main" java.lang.IllegalArgumentException: GPA phai tu 0 den 10, nhan 85.0
	at Student.setGpa(Main.java:46)
	at Main.main(Main.java:7)
```

Mã số là `final` và không có setter: đặt một lần rồi thôi. Hàm tạo gọi lại `setName` để không phải viết phần kiểm tra hai lần.

## 5. Từ chối bằng cách nào?

| Tình huống | Cách |
|---|---|
| Chuyện bình thường có thể xảy ra (không đủ tiền) | trả `false`, nơi gọi xử lý |
| Dữ liệu vô lý, do lập trình viên gọi sai (tuổi âm, tên null) | ném `IllegalArgumentException` |

Cách nào cũng được, miễn **nói rõ** trong Javadoc và **không im lặng bỏ qua**. Một `setGpa` lặng lẽ không làm gì khi nhận 85 khiến người dùng tưởng đã lưu.

:::figure v1-8-3-h3
So sánh số dư trước/sau để chứng minh thao tác thất bại không làm hỏng dữ liệu.
:::

## 6. private vẫn có thể bị rò rỉ

Trả thẳng mảng nội bộ ra ngoài là đưa luôn chìa khóa:

```java run
public class Main {

    public static void main(String[] args) {
        Gradebook g = new Gradebook();
        g.getScores()[0] = -1;
        System.out.println("qua ban sao : " + g.first());
        g.getScoresBad()[0] = -1;
        System.out.println("qua ban goc : " + g.first());
    }
}

class Gradebook {

    private int[] scores = { 7, 8, 9 };

    int[] getScoresBad() {
        return scores;
    }

    int[] getScores() {
        return scores.clone();
    }

    int first() {
        return scores[0];
    }
}
```

```text
qua ban sao : 7
qua ban goc : -1
```

Mảng là mũi tên, nên `private` chỉ khóa **biến**, không khóa **mảng**. Trả về bản sao thì người ngoài sửa thoải mái mà không ảnh hưởng. Nhận mảng từ ngoài vào hàm tạo cũng nên `clone()` vì lý do tương tự.

:::figure v1-8-3-h4
Có hai chiều cần sao chép: lúc nhận và lúc đưa dữ liệu ra.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Cho rằng private tự làm lớp an toàn. **Hãy sửa thế này:** Kiểm cả setter, phương thức và tham chiếu mà getter trả ra.
- **Dễ viết nhầm:** Tạo setter cho mọi trường mà không nghĩ mục đích. **Hãy sửa thế này:** Ưu tiên thao tác có ý nghĩa như nạp/rút và có kiểm điều kiện.
- **Dễ viết nhầm:** Trừ trước rồi mới xem số dư có âm không. **Hãy sửa thế này:** Kiểm đủ điều kiện trước khi sửa.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| private / public | Chi tiết nội bộ / giao diện cho khách. |
| Sai đối số / không thực hiện được | Có thể ném ngoại lệ / có thể trả false theo hợp đồng. |
| Getter trực tiếp / bản sao | Có thể rò alias / tách ô biến đổi với int[]. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tạo hợp lệ {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet(20);
        System.out.print(w.balance());
    }
}

class Wallet {

    private int balance;

    Wallet(int start) {
        if (start < 0) throw new IllegalArgumentException("negative");
        balance = start;
    }

    int balance() {
        return balance;
    }

    void deposit(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        balance = Math.addExact(balance, x);
    }

    boolean withdraw(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        if (x > balance) return false;
        balance -= x;
        return true;
    }
}
```

:::solution
```text
20
```

20 không âm nên hàm tạo chấp nhận và lưu làm số dư. balance() chỉ đọc lại giá trị ấy. Bạn không cần biết tên trường nội bộ để dùng thao tác này.

**Kết quả để đối chiếu.** Chương trình in: `20`.
:::

:::

:::example Ví dụ 2 — Từ chối số dư đầu âm {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet(-1);
        System.out.print(w.balance());
    }
}

class Wallet {

    private int balance;

    Wallet(int start) {
        if (start < 0) throw new IllegalArgumentException("negative");
        balance = start;
    }

    int balance() {
        return balance;
    }

    void deposit(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        balance = Math.addExact(balance, x);
    }

    boolean withdraw(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        if (x > balance) return false;
        balance -= x;
        return true;
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException: negative
	at Wallet.<init>(Main.java:14)
	at Main.main(Main.java:4)
```

-1 vi phạm điều kiện số dư ban đầu không âm. Hàm tạo ném IllegalArgumentException trước khi tạo xong Wallet hợp lệ. Lệnh in sau đó không chạy.

**Kết quả để đối chiếu.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::

:::example Ví dụ 3 — Nạp rồi rút {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet(20);
        w.deposit(7);
        System.out.println(w.withdraw(12));
        System.out.print(w.balance());
    }
}

class Wallet {

    private int balance;

    Wallet(int start) {
        if (start < 0) throw new IllegalArgumentException("negative");
        balance = start;
    }

    int balance() {
        return balance;
    }

    void deposit(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        balance = Math.addExact(balance, x);
    }

    boolean withdraw(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        if (x > balance) return false;
        balance -= x;
        return true;
    }
}
```

:::solution
```text
true
15
```

Nạp 7 làm số dư từ 20 thành 27. Rút 12 được vì không vượt 27; phương thức trừ còn 15 và trả true. Bạn kiểm cả thông báo thành công lẫn số dư sau thao tác.

**Kết quả để đối chiếu.** Chương trình in: `true` rồi `15`.
:::

:::

:::example Ví dụ 4 — Không đủ số dư {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet(20);
        System.out.println(w.withdraw(25));
        System.out.print(w.balance());
    }
}

class Wallet {

    private int balance;

    Wallet(int start) {
        if (start < 0) throw new IllegalArgumentException("negative");
        balance = start;
    }

    int balance() {
        return balance;
    }

    void deposit(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        balance = Math.addExact(balance, x);
    }

    boolean withdraw(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        if (x > balance) return false;
        balance -= x;
        return true;
    }
}
```

:::solution
```text
false
20
```

25 lớn hơn số dư 20 nên phương thức trả false trước phép trừ. Hỏi lại số dư vẫn thấy 20. Đó là bằng chứng thao tác bị từ chối không làm hỏng dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `false` rồi `20`.
:::

:::

:::example Ví dụ 5 — Biên rút hết {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet(20);
        System.out.println(w.withdraw(20));
        System.out.print(w.balance());
    }
}

class Wallet {

    private int balance;

    Wallet(int start) {
        if (start < 0) throw new IllegalArgumentException("negative");
        balance = start;
    }

    int balance() {
        return balance;
    }

    void deposit(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        balance = Math.addExact(balance, x);
    }

    boolean withdraw(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        if (x > balance) return false;
        balance -= x;
        return true;
    }
}
```

:::solution
```text
true
0
```

Khoản rút 20 bằng đúng số đang có, nên vẫn hợp lệ. Trừ xong còn 0; điều kiện số dư không âm vẫn đúng. Dấu so sánh ở biên này rất dễ bị viết nhầm.

**Kết quả để đối chiếu.** Chương trình in: `true` rồi `0`.
:::

:::

:::example Ví dụ 6 — Khoản nạp không dương {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Wallet w = new Wallet(20);
        w.deposit(0);
    }
}

class Wallet {

    private int balance;

    Wallet(int start) {
        if (start < 0) throw new IllegalArgumentException("negative");
        balance = start;
    }

    int balance() {
        return balance;
    }

    void deposit(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        balance = Math.addExact(balance, x);
    }

    boolean withdraw(int x) {
        if (x <= 0) throw new IllegalArgumentException("amount");
        if (x > balance) return false;
        balance -= x;
        return true;
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.IllegalArgumentException: amount
	at Wallet.deposit(Main.java:23)
	at Main.main(Main.java:5)
```

Số dư 0 có thể hợp lệ, nhưng khoản nạp 0 lại bị hợp đồng deposit từ chối. x <= 0 đúng nên phương thức báo lỗi trước khi cộng. Hai vai trò của con số 0 không giống nhau.

**Kết quả để đối chiếu.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::

:::example Ví dụ 7 — Sao chép bảo vệ dữ liệu {level=3 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] input = { 4, 7 };
        Scores s = new Scores(input);
        input[0] = 9;
        int[] got = s.values();
        got[1] = 0;
        System.out.print(Arrays.toString(s.values()));
    }
}

class Scores {

    private int[] a;

    Scores(int[] a) {
        this.a = a.clone();
    }

    int[] values() {
        return a.clone();
    }
}
```

:::solution
```text
[4, 7]
```

Hàm tạo clone input nên sau đó đổi input[0] không đi tới mảng bên trong Scores. values() lại trả clone, nên sửa got[1] cũng chỉ đổi bản đưa ra ngoài. Hai lần đọc cuối vẫn cho dữ liệu gốc [4, 7].

**Kết quả để đối chiếu.** Chương trình in: `[4, 7]`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Viết một câu cụ thể về điều luôn phải đúng, chẳng hạn balance >= 0.
2. Đặt dữ liệu cần bảo vệ thành private và chọn những việc được gọi công khai.
3. Kiểm các điều kiện trước khi cập nhật; chốt cách từ chối.
4. Không mở getter/setter nếu nó làm lộ hoặc phá dữ liệu.
5. Thử tạo sai, biên đúng, thao tác bị từ chối và sửa qua bản sao mảng.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Tìm lỗ hổng {level=1}
Lớp này hứa “nhiệt độ từ 16 đến 30”. Có mấy cách phá vỡ lời hứa?

```java
class AirCon {

    int temp = 25;

    void up() {
        temp++;
    }

    void setTemp(int t) {
        if (t >= 16 && t <= 30) temp = t;
    }
}
```

:::solution
Hai cách: gán thẳng `ac.temp = 100` vì trường không `private`; gọi `up()` nhiều lần vì nó không kiểm tra giới hạn. Sửa: thêm `private`, và cho `up()` gọi `setTemp(temp + 1)`.

```java run
public class Main {

    public static void main(String[] args) {
        AirCon ac = new AirCon();
        for (int i = 0; i < 10; i++) {
            ac.up();
        }
        System.out.println(ac.getTemp());
    }
}

class AirCon {

    private int temp = 25;

    int getTemp() {
        return temp;
    }

    void up() {
        setTemp(temp + 1);
    }

    boolean setTemp(int t) {
        if (t < 16 || t > 30) return false;
        temp = t;
        return true;
    }
}
```

```text
30
```
:::
:::

:::exercise Bài 2. Kho hàng {level=2}
Lớp `Product` có mã (không đổi), tên, số lượng (không âm). Phương thức `importStock(int n)` và `sell(int n)`. Bán quá số còn lại thì trả `false` và giữ nguyên. Nhập số không dương thì ném lỗi.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        Product p = new Product("B1", "But bi");
        p.importStock(10);
        System.out.println(p.sell(4) + " | " + p.info());
        System.out.println(p.sell(7) + " | " + p.info());
        System.out.println(p.sell(6) + " | " + p.info());
    }
}

class Product {

    private final String code;
    private String name;
    private int quantity;

    Product(String code, String name) {
        this.code = code;
        this.name = name;
    }

    int getQuantity() {
        return quantity;
    }

    void importStock(int n) {
        if (n <= 0) {
            throw new IllegalArgumentException("So nhap phai > 0");
        }
        quantity += n;
    }

    boolean sell(int n) {
        if (n <= 0 || n > quantity) {
            return false;
        }
        quantity -= n;
        return true;
    }

    String info() {
        return code + " " + name + " con " + quantity;
    }
}
```

```text
true | B1 But bi con 6
false | B1 But bi con 6
true | B1 But bi con 0
```

Ca thứ ba bán đúng bằng số còn lại. Đây là ca biên: viết `n >= quantity` thì sẽ từ chối nhầm.
:::
:::

:::exercise Bài 3. Thời gian luôn hợp lệ {level=3}
Lớp `Clock` lưu giờ (0–23) và phút (0–59). `addMinutes(int m)` với `m >= 0` phải tự tràn sang giờ và quay vòng sau 23:59. Phương thức `show()` trả về dạng `07:05`.

:::hint
Đổi cả giờ và phút ra tổng số phút, cộng thêm, lấy dư cho 1440 (24 × 60), rồi đổi ngược lại. `String.format("%02d:%02d", h, m)` thêm số 0 phía trước.
:::

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        Clock c = new Clock(23, 50);
        c.addMinutes(15);
        System.out.println(c.show());
        c.addMinutes(420);
        System.out.println(c.show());
    }
}

class Clock {

    private int hour;
    private int minute;

    Clock(int hour, int minute) {
        if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
            throw new IllegalArgumentException("Gio sai");
        }
        this.hour = hour;
        this.minute = minute;
    }

    void addMinutes(int m) {
        if (m < 0) {
            throw new IllegalArgumentException("m phai >= 0");
        }
        int total = (hour * 60 + minute + m) % 1440;
        hour = total / 60;
        minute = total % 60;
    }

    String show() {
        return String.format("%02d:%02d", hour, minute);
    }
}
```

```text
00:05
07:05
```

Nhờ đóng gói, bạn có thể đổi cách lưu bên trong thành một biến `totalMinutes` duy nhất mà code bên ngoài không phải sửa dòng nào.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Số dư 0 có phá điều kiện balance >= 0 không?

:::answer Không
Không. 0 nằm ngay biên hợp lệ.
:::
:::
:::quiz Câu 2
Trường private nhưng setter cho gán số âm thì có giữ được quy tắc không?

:::answer Không
Không. Chính phương thức công khai đã tạo đường phá điều kiện.
:::
:::
:::quiz Câu 3
Có 20, rút đúng 20 thì còn bao nhiêu?

:::answer 0
Còn 0; điều kiện cho rút không vượt số dư nên bằng nhau vẫn được.
:::
:::
:::quiz Câu 4
Rút 25 từ ví 20 bị từ chối thì số dư nên là gì?

:::answer 20
Vẫn là 20 theo hợp đồng bài này; không trừ trước rồi mới báo false.
:::
:::
:::quiz Câu 5
Trả thẳng mảng nội bộ có thể làm lộ đường sửa không?

:::answer Có
Có. Người gọi có thể ghi phần tử mà không đi qua kiểm tra của lớp.
:::
:::
:::quiz Câu 6
Không ghi public/private có tự là private không?

:::answer Không
Không. Thành viên đó có quyền package; cần chọn quyền đúng ý mình.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Muốn bảo vệ | Cách làm |
|---|---|
| Số dư | balance >= 0 sau thao tác hợp lệ |
| Khoản nạp | x > 0 và không làm tràn kiểu |
| Khoản rút | x > 0, x <= balance |
| Dữ liệu khi từ chối | Giữ trạng thái theo hợp đồng |
| Mảng int nội bộ | Sao khi nhận và khi trả |
| Quyền truy cập | private cho chi tiết, public cho việc được cam kết |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| encapsulation | đóng gói |
| access control | kiểm soát truy cập |
| class invariant | bất biến lớp |
| public interface | giao diện công khai |
| validation | kiểm tra hợp lệ |
| defensive copy | sao chép bảo vệ |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Hàm tạo thiết lập điều kiện I; mọi phương thức thay đổi dữ liệu giữ I khi bắt đầu từ trạng thái hợp lệ; khách không có đường sửa ngoài các thao tác ấy.

**Điều bạn có thể tin vào.** Sau một chuỗi thao tác thành công, điều kiện I vẫn đúng ở các thời điểm lớp cho người dùng quan sát.

**Nếu làm sai điều kiện.** private chưa đủ nếu setter nhận số âm, hoặc getter đưa mảng nội bộ ra cho khách ghi trực tiếp.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Ban đầu hàm tạo đã làm I đúng. Mỗi thao tác kế tiếp nhận dữ liệu hợp lệ và giữ I, nên làm thêm một bước vẫn đúng. Lặp cách nghĩ ấy cho cả chuỗi thao tác. Một đường sửa không được kiểm sẽ làm mất điều bạn dựa vào.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-8-2]].
:::

## Nguồn đối chiếu

- [Oracle access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html) — Đã mở bảng quyền public/private/package/protected; nguyên tắc vẫn áp dụng Java 21.
- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
