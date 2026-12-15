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
        Jar jar = new Jar();
        int wanted = 4;
        System.out.println(jar.take(wanted));
        System.out.println(jar.left());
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
:::recall Dùng lại kiến thức
Ôn [[v1-8-2]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Không nên cho người dùng ví gõ thẳng số dư thành -50. Ví cung cấp nạp và rút, mỗi việc có điều kiện riêng. Dù trường đã private, một setter nhận mọi số vẫn có thể phá quy tắc đó.
:::
:::figure v1-8-3-h1
Khách đi qua thao tác kiểm ràng buộc thay vì gán balance trực tiếp.
:::

## 1. Đóng gói và giao diện công khai

:::definition Đóng gói và giao diện công khai
Với Wallet, người dùng cần nạp, rút và hỏi số dư, không cần biết biến balance được giữ thế nào. Cách đặt dữ liệu sau các thao tác ấy là đóng gói (encapsulation). private giới hạn truy cập theo phạm vi lớp bao quanh tương ứng; mã khách thông thường dùng các phương thức public. Không ghi modifier trên thành viên là quyền cùng package, không có nghĩa private.
:::
:::figure v1-8-3-h2
Bất biến phải giữ sau mỗi bước công khai, không chỉ lúc tạo.
:::

## 2. Bất biến lớp

:::definition Bất biến lớp
Ví dụ bạn cam kết số dư không âm. Điều phải được giữ sau khi tạo thành công và ở ranh giới thao tác công khai đó gọi là bất biến lớp (class invariant). Hàm tạo từ chối số dư âm; rút không làm số dư xuống dưới 0. Hãy kiểm trước khi sửa để một thao tác bị từ chối không để lại dữ liệu dở dang. Cũng phải xét tràn kiểu nếu miền số tiền có thể lớn.
:::

## 3. Getter, setter và method miền

:::definition Getter, setter và method miền
Một getter dùng để đọc; setter nếu có vẫn phải kiểm đầu vào. Không có quy tắc bắt bạn viết setter cho mọi trường. Số dư nên đổi qua deposit/withdraw có ý nghĩa, thay vì setBalance cho gán tùy ý. Phương thức theo việc của bài toán giúp người dùng không phải tự phối hợp nhiều phép gán dễ sai. Chỉ mở public những gì bạn muốn cam kết cho mã khách dùng.
:::

## 4. Tính nguyên tử logic khi từ chối

:::definition Tính nguyên tử logic khi từ chối
Nếu rút nhiều hơn số dư, bài này chọn trả false và giữ tiền như cũ. Nếu truyền khoản tiền không dương, nó chọn IllegalArgumentException vì đối số không đúng hợp đồng. Hai cách từ chối đều có thể dùng, nhưng phải nói rõ khi nào dùng cách nào. Đây là tính nguyên tử về mặt logic trong lớp đơn luồng của bài: thất bại không sửa dở một phần dữ liệu.
:::

## 5. Không làm lộ trạng thái biến đổi

:::definition Không làm lộ trạng thái biến đổi
Một trường mảng đã private vẫn có thể bị sửa nếu getter trả nguyên mảng ấy. Với int[], clone lúc nhận đầu vào và lúc trả ra tạo các ô riêng, chặn hai đường sửa ngoài ý muốn. Với mảng đối tượng, clone mới chỉ sao tham chiếu; bạn còn phải xét người dùng có sửa được đối tượng con không. Vì vậy đánh giá đóng gói bằng các đường làm đổi dữ liệu, không chỉ đếm từ khóa private.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Hàm tạo thiết lập điều kiện I; mọi phương thức thay đổi dữ liệu giữ I khi bắt đầu từ trạng thái hợp lệ; khách không có đường sửa ngoài các thao tác ấy.

**Điều bạn có thể tin vào.** Sau một chuỗi thao tác thành công, điều kiện I vẫn đúng ở các thời điểm lớp cho người dùng quan sát.

**Nếu làm sai điều kiện.** private chưa đủ nếu setter nhận số âm, hoặc getter đưa mảng nội bộ ra cho khách ghi trực tiếp.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Ban đầu hàm tạo đã làm I đúng. Mỗi thao tác kế tiếp nhận dữ liệu hợp lệ và giữ I, nên làm thêm một bước vẫn đúng. Lặp cách nghĩ ấy cho cả chuỗi thao tác. Một đường sửa không được kiểm sẽ làm mất điều bạn dựa vào.
:::
:::figure v1-8-3-h3
So sánh số dư trước/sau để chứng minh thao tác thất bại không làm hỏng dữ liệu.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Viết một câu cụ thể về điều luôn phải đúng, chẳng hạn balance >= 0.
2. Đặt dữ liệu cần bảo vệ thành private và chọn những việc được gọi công khai.
3. Kiểm các điều kiện trước khi cập nhật; chốt cách từ chối.
4. Không mở getter/setter nếu nó làm lộ hoặc phá dữ liệu.
5. Thử tạo sai, biên đúng, thao tác bị từ chối và sửa qua bản sao mảng.
:::
:::figure v1-8-3-h4
Có hai chiều cần sao chép: lúc nhận và lúc đưa dữ liệu ra.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tạo hợp lệ {level=1 dang=D1}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Wallet {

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Wallet w = new Wallet(20);

System.out.print(w.balance());
```

:::solution
20 không âm nên hàm tạo chấp nhận và lưu làm số dư. balance() chỉ đọc lại giá trị ấy. Bạn không cần biết tên trường nội bộ để dùng thao tác này.

**Kết quả để đối chiếu.** Chương trình in: `20`.
:::

:::
:::example Ví dụ 2 — Từ chối số dư đầu âm {level=2 dang=D2}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Wallet {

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Wallet w = new Wallet(-1);

System.out.print(w.balance());
```

:::solution
-1 vi phạm điều kiện số dư ban đầu không âm. Hàm tạo ném IllegalArgumentException trước khi tạo xong Wallet hợp lệ. Lệnh in sau đó không chạy.

**Kết quả để đối chiếu.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 3 — Nạp rồi rút {level=2 dang=D3}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Wallet {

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Wallet w = new Wallet(20);

w.deposit(7);

System.out.println(w.withdraw(12));

System.out.print(w.balance());
```

:::solution
Nạp 7 làm số dư từ 20 thành 27. Rút 12 được vì không vượt 27; phương thức trừ còn 15 và trả true. Bạn kiểm cả thông báo thành công lẫn số dư sau thao tác.

**Kết quả để đối chiếu.** Chương trình in: `true` rồi `15`.
:::

:::
:::example Ví dụ 4 — Không đủ số dư {level=2 dang=D4}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Wallet {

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Wallet w = new Wallet(20);

System.out.println(w.withdraw(25));

System.out.print(w.balance());
```

:::solution
25 lớn hơn số dư 20 nên phương thức trả false trước phép trừ. Hỏi lại số dư vẫn thấy 20. Đó là bằng chứng thao tác bị từ chối không làm hỏng dữ liệu.

**Kết quả để đối chiếu.** Chương trình in: `false` rồi `20`.
:::

:::
:::example Ví dụ 5 — Biên rút hết {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Wallet {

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Wallet w = new Wallet(20);

System.out.println(w.withdraw(20));

System.out.print(w.balance());
```

:::solution
Khoản rút 20 bằng đúng số đang có, nên vẫn hợp lệ. Trừ xong còn 0; điều kiện số dư không âm vẫn đúng. Dấu so sánh ở biên này rất dễ bị viết nhầm.

**Kết quả để đối chiếu.** Chương trình in: `true` rồi `0`.
:::

:::
:::example Ví dụ 6 — Khoản nạp không dương {level=2 dang=D6}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Wallet {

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

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Wallet w = new Wallet(20);

w.deposit(0);
```

:::solution
Số dư 0 có thể hợp lệ, nhưng khoản nạp 0 lại bị hợp đồng deposit từ chối. x <= 0 đúng nên phương thức báo lỗi trước khi cộng. Hai vai trò của con số 0 không giống nhau.

**Kết quả để đối chiếu.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 7 — Sao chép bảo vệ dữ liệu {level=3 dang=D7}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Scores {

    private int[] a;

    Scores(int[] a) {
        this.a = a.clone();
    }

    int[] values() {
        return a.clone();
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] input = { 4, 7 };

Scores s = new Scores(input);

input[0] = 9;

int[] got = s.values();

got[1] = 0;

System.out.print(Arrays.toString(s.values()));
```

:::solution
Hàm tạo clone input nên sau đó đổi input[0] không đi tới mảng bên trong Scores. values() lại trả clone, nên sửa got[1] cũng chỉ đổi bản đưa ra ngoài. Hai lần đọc cuối vẫn cho dữ liệu gốc [4, 7].

**Kết quả để đối chiếu.** Chương trình in: `[4, 7]`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Cho rằng private tự làm lớp an toàn. **Hãy sửa thế này:** Kiểm cả setter, phương thức và tham chiếu mà getter trả ra.
- **Dễ viết nhầm:** Tạo setter cho mọi trường mà không nghĩ mục đích. **Hãy sửa thế này:** Ưu tiên thao tác có ý nghĩa như nạp/rút và có kiểm điều kiện.
- **Dễ viết nhầm:** Trừ trước rồi mới xem số dư có âm không. **Hãy sửa thế này:** Kiểm đủ điều kiện trước khi sửa.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| private / public | Chi tiết nội bộ / giao diện cho khách. |
| Sai đối số / không thực hiện được | Có thể ném ngoại lệ / có thể trảfalse theo hợp đồng. |
| Getter trực tiếp / bản sao | Có thể rò alias / tách ô biến đổi với int[]. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-4]].
:::

## Mở lại khi quên cú pháp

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

## Nguồn đối chiếu

- [Oracle access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html) — Đã mở bảng quyền public/private/package/protected; nguyên tắc vẫn áp dụng Java 21.
- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
