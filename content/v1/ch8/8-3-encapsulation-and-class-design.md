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

:::summary Tóm tắt 1 phút
Đóng gói (encapsulation) đặt trạng thái sau một tập thao tác có hợp đồng. private ngăn mã bên ngoài tùy tiện ghi fields; public cung cấp hành vi cần thiết. Mục tiêu là giữ bất biến của lớp sau khi tạo và sau mọi thao tác, không phải tạo getter/setter cho tất cả fields.
:::
:::goals Học xong làm được
- Chọn private/public theo trách nhiệm.
- Viết constructor và method bảo vệ bất biến.
- Kiểm dữ liệu không hợp lệ và tránh làm lộ mảng nội bộ.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-8-2]].
:::
:::intuition Bức tranh lớn
Ví điện tử không nên cho người dùng tự sửa balance thành−50. Nó cung cấp deposit/withdraw có quy tắc. Giấu field chỉ là bước đầu: nếu setter chấp nhận mọi số thì số dư vẫn có thể sai.
:::
:::figure v1-8-3-h1
Khách đi qua thao tác kiểm ràng buộc thay vì gán balance trực tiếp.
:::

## 1. Đóng gói và giao diện công khai

:::definition Đóng gói và giao diện công khai
Đóng gói gom dữ liệu với hành vi và giới hạn cách trạng thái được quan sát/thay đổi. `private` cho phép truy cập từ phạm vi lớp bao quanh tương ứng; mã khách thông thường dùng method public. Không ghi modifier trên thành viên là quyền package, không đồng nghĩa private. Bài tập ưu tiên fields private và chỉ mở hành vi cần dùng.
:::
:::figure v1-8-3-h2
Bất biến phải giữ sau mỗi bước công khai, không chỉ lúc tạo.
:::

## 2. Bất biến lớp

:::definition Bất biến lớp
Bất biến (class invariant) là điều kiện phải đúng sau constructor thành công và ở ranh giới thao tác công khai. Wallet có balance≥0. Constructor từ chối số âm; withdraw từ chối khoản không dương và không trừ khi vượt số dư. Dữ liệu sai phải bị phát hiện trước khi trạng thái bị sửa một phần. Kiểm thêm tràn số nếu hợp đồng cho số tiền rất lớn.
:::

## 3. Getter, setter và method miền

:::definition Getter, setter và method miền
Getter có thể chỉ đọc; setter nếu có phải kiểm ràng buộc. Không bắt buộc có setter cho mọi field: số dư nên đổi qua deposit/withdraw thay setBalance. Method miền diễn tả ý nghĩa nghiệp vụ, tránh bắt khách tự phối hợp nhiều gán field dễ sai. public là cam kết phải được tài liệu hóa, không phải lựa chọn mặc định cho tiện.
:::

## 4. Tính nguyên tử logic khi từ chối

:::definition Tính nguyên tử logic khi từ chối
Trong lớp đơn luồng của bài, một thao tác bị từ chối cần giữ state theo hợp đồng. Kiểm x>0 và x≤balance trước phép trừ. Tùy hợp đồng có thể trả boolean khi nghiệp vụ không thực hiện được, còn đối số sai định dạng/miền ném IllegalArgumentException. Không trộn hai cách không có quy tắc rõ.
:::

## 5. Không làm lộ trạng thái biến đổi

:::definition Không làm lộ trạng thái biến đổi
Getter trả trực tiếp mảng nội bộ cho khách khả năng sửa fields gián tiếp. Với int[], sao chép khi nhận và khi trả (`clone`) tạo ranh giới bảo vệ. Với mảng đối tượng, clone chỉ sao tham chiếu, cần phân tích quyền sửa đối tượng con. Tính đóng gói được đánh giá theo các đường làm đổi state, không chỉ theo từ khóa private.
:::

## Quy tắc và vì sao đúng

:::theorem Bảo toàn bất biến qua thao tác
**Điều kiện.** Constructor thành công thiết lập I; mọi method có thể đổi state kiểm tiền điều kiện và từ trạng thái I tạo trạng thái cũng thỏa I; khách không có đường sửa lén dữ liệu biến đổi.

**Kết luận.** Sau một chuỗi thao tác thành công, I vẫn đúng ở ranh giới quan sát.

**Nếu bỏ điều kiện.** Field private nhưng setter balance=-1 hoặc getter trả mảng nội bộ vẫn có thể phá ràng buộc.
:::
:::proof Giải thích quy tắc
Lập luận quy nạp theo số lời gọi: trạng thái đầu thỏa I. Mỗi bước theo hợp đồng giữ I; do đó sau mọi số hữu hạn bước I vẫn đúng. Đường sửa ngoài giao diện làm mất giả thiết.
:::
:::figure v1-8-3-h3
So sánh số dư trước/sau để chứng minh thao tác thất bại không làm hỏng dữ liệu.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết bất biến bằng điều kiện cụ thể trước khi viết method.
2. Đặt fields private; quyết định dữ liệu nào được đọc/đổi.
3. Kiểm đối số trước cập nhật; định nghĩa rõ từ chối trả gì.
4. Chỉ cung cấp public method phục vụ một trách nhiệm rõ.
5. Test constructor sai, biên đúng, thao tác bị từ chối và rò rỉ alias.
:::
:::figure v1-8-3-h4
Có hai chiều cần sao chép: lúc nhận và lúc đưa dữ liệu ra.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tạo hợp lệ {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống tạo hợp lệ.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Wallet w = new Wallet(20);

System.out.print(w.balance());
```

:::solution 
**Nhận dạng.** Constructor thiết lập bất biến.

**Giải.**

1. 20 không âm nên được nhận.
2. Getter trả20, khách không cần biết tên field.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `20`.
:::

:::
:::example Ví dụ 2 — Từ chối số dư đầu âm {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống từ chối số dư đầu âm.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Wallet w = new Wallet(-1);

System.out.print(w.balance());
```

:::solution 
**Nhận dạng.** Đối số vi phạm tiền điều kiện.

**Giải.**

1. Kiểm start<0 đúng.
2. Ném trước khi tạo xong Wallet hợp lệ.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 3 — Nạp rồi rút {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống nạp rồi rút.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Wallet w = new Wallet(20);

w.deposit(7);

System.out.println(w.withdraw(12));

System.out.print(w.balance());
```

:::solution 
**Nhận dạng.** Hai thao tác miền tuần tự.

**Giải.**

1. 20+7=27.
2. 12≤27 nên trừ còn15 và trảtrue.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `true` rồi `15`.
:::

:::
:::example Ví dụ 4 — Không đủ số dư {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống không đủ số dư.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Wallet w = new Wallet(20);

System.out.println(w.withdraw(25));

System.out.print(w.balance());
```

:::solution 
**Nhận dạng.** Thất bại nghiệp vụ giữ state.

**Giải.**

1. 25>20 nên không thực hiện phép trừ.
2. Kết quảfalse, balance vẫn20.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `false` rồi `20`.
:::

:::
:::example Ví dụ 5 — Biên rút hết {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống biên rút hết.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Wallet w = new Wallet(20);

System.out.println(w.withdraw(20));

System.out.print(w.balance());
```

:::solution 
**Nhận dạng.** Điểm biên bằng số dư vẫn hợp lệ.

**Giải.**

1. 20 không lớn hơn balance20.
2. Trừ còn0 vẫn thỏa balance≥0.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `true` rồi `0`.
:::

:::
:::example Ví dụ 6 — Khoản nạp không dương {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống khoản nạp không dương.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Wallet w = new Wallet(20);

w.deposit(0);
```

:::solution 
**Nhận dạng.** Không nhầm số tiền0 với số dư0 hợp lệ.

**Giải.**

1. deposit yêu cầu x>0.
2. 0 bị từ chối trước cộng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 7 — Sao chép bảo vệ dữ liệu {level=3 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống sao chép bảo vệ dữ liệu.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] input = { 4, 7 };

Scores s = new Scores(input);

input[0] = 9;

int[] got = s.values();

got[1] = 0;

System.out.print(Arrays.toString(s.values()));
```

:::solution 
**Nhận dạng.** Chặn alias cả chiều vào và ra.

**Giải.**

1. Constructor clone tách state khỏi input.
2. Getter clone nên sửa got không đổi mảng nội bộ.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[4, 7]`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Private là đã đủ đóng gói. **Đúng:** Còn kiểm các đường sửa qua method và tham chiếu trả về.
- **Sai:** Tạo setter tự do cho mọi field. **Đúng:** Chỉ mở thao tác miền có hợp đồng bảo vệ invariant.
- **Sai:** Trừ tiền rồi mới kiểm âm. **Đúng:** Kiểm đủ điều kiện trước cập nhật.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| private / public | Chi tiết nội bộ / giao diện cho khách. |
| Sai đối số / không thực hiện được | Có thể ném ngoại lệ / có thể trảfalse theo hợp đồng. |
| Getter trực tiếp / bản sao | Có thể rò alias / tách ô biến đổi với int[]. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Bảo vệ | Quy tắc |
|---|---|
| Bất biến Wallet | balance≥0 |
| Nạp | x>0; kiểm tràn nếu miền yêu cầu |
| Rút | x>0 và x≤balance |
| Thiết kế | Constructor lập I; method giữ I |
| Mảng int nội bộ | Clone khi nhận và trả |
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
Số dư0 có vi phạm balance≥0?

:::answer Không
0 là điểm biên hợp lệ.
:::

:::
:::quiz Câu 2
Private mà setter cho nhận số âm thì đủ an toàn?

:::answer Không
Giao diện đã có đường phá invariant.
:::

:::
:::quiz Câu 3
Wallet20 rút20 còn mấy?

:::answer 0
Điều kiện x≤balance cho phép rút hết.
:::

:::
:::quiz Câu 4
Rút25 từ20 trảfalse thì số dư nên là?

:::answer 20
Hợp đồng từ chối giữ trạng thái.
:::

:::
:::quiz Câu 5
Getter trả mảng nội bộ có thể phá đóng gói?

:::answer Có
Khách có thể ghi ô mà không qua kiểm của lớp.
:::

:::
:::quiz Câu 6
Không ghi modifier có nghĩa private?

:::answer Không
Thành viên khi đó có quyền package; public/private cần chọn rõ.
:::

:::

## Nguồn đối chiếu

- [Oracle access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html) — Đã mở bảng quyền public/private/package/protected; nguyên tắc vẫn áp dụng Java21.
- [MOOC.fi Part4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở: xác định lớp, fields, methods, constructors và đối tượng.
- [Javanotes9 §5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở: trạng thái đối tượng, thành viên thể hiện và getter/setter.
