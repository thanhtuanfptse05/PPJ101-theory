---
id: v1-10-2
section: "10.2"
vol: 1
chapter: 10
title: Test Cases and Boundary Testing
titleVi: Ca kiểm thử và kịch bản lặp lại
sessions: [47]
clo: [CLO4, CLO10]
exams: [PT3]
tag: core
prereq: [v1-10-1]
next: [v1-10-3]
---

# 10.2 Ca kiểm thử và kịch bản lặp lại (Test Cases and Boundary Testing)

## Thử ngay · Một ca thử tìm ra dấu so sánh sai

Quy định từ 18 tuổi là người lớn. Bạn đã viết một điều kiện và muốn kiểm đúng ngay mốc 18. Đoán dòng Đạt sẽ là true hay false.

```java
public class Main {

    public static void main(String[] args) {
        int age = 18;
        String actual = age > 18 ? "ADULT" : "MINOR";
        String expected = "ADULT";
        System.out.println("Nhận: " + actual);
        System.out.println("Đạt: " + actual.equals(expected));
    }
}
```

```text
Nhận: MINOR
Đạt: false
```

expected được viết từ quy định: tuổi 18 phải là ADULT. Điều kiện age > 18 lại không nhận chính 18 nên actual thành MINOR.

equals so hai kết quả và trả false. Test có ích vì nó giữ câu trả lời theo đề, thay vì đổi expected cho khớp đoạn mã đang sai.

**Thử sửa.** Đổi `age > 18` thành `age >= 18`. Một dấu = thay đổi điều gì ngay ở tuổi 18?

```text
Nhận: ADULT
Đạt: true
```

Dùng >= nhận cả đúng mốc 18. actual thành ADULT và phép so trả true. Sau khi sửa ca này, bạn còn cần thử các ca khác như 17, 19 và tuổi ngoài miền.

:::summary Bài này giúp bạn làm gì?
Bạn sẽ tự chọn ca kiểm có lý do, nhất là những giá trị sát nơi hành vi đổi. Mỗi test cần kết quả mong đợi độc lập và cách báo thất bại rõ. Chạy lại test cũ sau khi sửa giúp biết bạn có làm hỏng phần từng đúng không.
:::

:::goals Học xong, bạn tự làm được
- Viết input, expected và lý do cho test.
- Chọn ca hợp lệ, không hợp lệ, biên và dữ liệu rỗng.
- Chạy test lặp lại, phân biệt các mức kiểm và giới hạn kết luận.
:::

:::intuition Hình dung trước khi đọc tên gọi
Thử ngưỡng 18 chỉ bằng tuổi 30 thường không bắt được > viết nhầm thành >=. Nhưng tuổi 18 sẽ phân biệt ngay hai cách. Chọn dữ liệu không chỉ để thấy chương trình chạy, mà còn để thử đúng điều bạn nghi ngờ.
:::

## 1. Kiểm thử là cố tìm chỗ sai

Người mới thử chương trình bằng dữ liệu đẹp để thấy nó chạy. Kiểm thử thật sự là **cố làm nó hỏng**. Mỗi ca thử gồm bốn thứ: đầu vào, **kết quả mong đợi**, kết quả thực, đạt hay không.

Kết quả mong đợi phải lấy từ **đề bài** hoặc tính tay. Nguồn cho biết đáp án đúng gọi là **oracle**. Dùng chính chương trình để tạo đáp án thì giống học sinh tự chấm bài mình.

:::figure v1-10-2-h1
Expected phải có nguồn độc lập với đoạn code đang thử.
:::

## 2. Chọn dữ liệu: chia nhóm và đánh vào mốc

Đề: “Tuổi 0–120. Dưới 18 là `tre em`, từ 18 là `nguoi lon`. Ngoài khoảng thì báo lỗi.”

**Bước 1: chia nhóm** mà bạn tin là được xử lý giống nhau (lớp tương đương):

```text
   âm      |   0 .. 17   |   18 .. 120   |   > 120
  báo lỗi  |   tre em    |   nguoi lon   |   báo lỗi
```

**Bước 2: lấy mỗi nhóm một đại diện**: −5, 10, 40, 200.

**Bước 3: đánh vào hai bên mỗi vạch ngăn**: −1 | 0, 17 | 18, 120 | 121.

Tổng cộng 10 ca thay vì hàng trăm, mà bắt được gần hết lỗi thường gặp.

:::figure v1-10-2-h2
Ba điểm sát ngưỡng phân biệt > với >=.
:::

Vạch ngăn không chỉ là con số:

| Dữ liệu | Biên cần thử |
|---|---|
| Mảng, danh sách | rỗng, 1 phần tử, phần tử cần tìm ở đầu, ở cuối, không có |
| Chuỗi | rỗng, 1 ký tự, toàn dấu cách |
| Tìm lớn nhất | toàn số âm, nhiều số bằng nhau |
| Vòng lặp | 0 lượt, 1 lượt |

## 3. Để máy tự so

So bằng mắt thì chỉ chịu được một lần. Viết hàm so rồi chạy lại lúc nào cũng được:

```java run
public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "loi";
        return age > 18 ? "nguoi lon" : "tre em";
    }

    static int failed = 0;

    static void check(int age, String expected) {
        String actual = classify(age);
        if (actual.equals(expected)) {
            System.out.println("DAT   " + age);
        } else {
            failed++;
            System.out.println(
                "TRUOT " + age + ": mong " + expected + ", nhan " + actual
            );
        }
    }

    public static void main(String[] args) {
        check(-1, "loi");
        check(0, "tre em");
        check(17, "tre em");
        check(18, "nguoi lon");
        check(40, "nguoi lon");
        check(120, "nguoi lon");
        check(121, "loi");
        System.out.println("So ca truot: " + failed);
    }
}
```

```text
DAT   -1
DAT   0
DAT   17
TRUOT 18: mong nguoi lon, nhan tre em
DAT   40
DAT   120
DAT   121
So ca truot: 1
```

Chỉ đúng ca 18 trượt. Nhìn ngay ra lỗi `>` thay cho `>=`. Nếu chỉ thử 10 và 40 thì không bao giờ thấy.

:::wrong Ca thử luôn đạt
```java
System.out.println("Test 1: DAT");
```
In chữ `DAT` mà không so gì thì không phải kiểm thử. Cách kiểm bộ kiểm thử: cố tình làm sai code, nếu mọi ca vẫn đạt thì bộ kiểm thử vô dụng.
:::

## 4. Đơn vị và tích hợp

- **Kiểm đơn vị** (unit test): thử riêng một phương thức, như `classify(18)`. Sai là biết ngay chỗ nào.
- **Kiểm tích hợp** (integration test): thử các phần đã nối, ví dụ gõ `"18"` từ bàn phím → đổi sang số → phân loại → in.

Đơn vị đều đúng mà nối vẫn sai được: quên `trim()`, sai đơn vị, sai thứ tự tham số.

Muốn thử phần nhập mà không gõ tay, đưa sẵn chuỗi cho `Scanner`:

```java run
import java.util.Scanner;

public class Main {

    static int sumUntilZero(Scanner sc) {
        int sum = 0;
        int x = sc.nextInt();
        while (x != 0) {
            sum += x;
            x = sc.nextInt();
        }
        return sum;
    }

    public static void main(String[] args) {
        System.out.println(sumUntilZero(new Scanner("5 7 0")) + " mong 12");
        System.out.println(sumUntilZero(new Scanner("0")) + " mong 0");
        System.out.println(sumUntilZero(new Scanner("-3 3 0")) + " mong 0");
    }
}
```

```text
12 mong 12
0 mong 0
0 mong 0
```

:::figure v1-10-2-h3
Một unit test đúng chưa xác nhận phần parse/format đã nối đúng.
:::

## 5. Bao phủ và hồi quy

- **Bao phủ câu lệnh**: mỗi dòng đã chạy ít nhất một lần?
- **Bao phủ nhánh**: mỗi `if` đã đi cả hướng đúng và sai?

Bao phủ thấp chắc chắn là thử chưa đủ. Bao phủ 100% **vẫn chưa chắc đúng**: với hàm `classify` lỗi ở trên, −1, 10 và 40 đã đi qua mọi nhánh mà không phát hiện gì.

**Hồi quy** (regression test): sau mỗi lần sửa, chạy lại **toàn bộ** ca cũ. Mỗi lần tìm ra một lỗi, thêm ca đó vào bộ thử **vĩnh viễn**.

Kiểm thử cho thấy **có** lỗi, không chứng minh được là **không còn** lỗi. Vì vậy vẫn cần đọc lại code và lập luận.

:::figure v1-10-2-h4
Không xóa test gây phiền sau khi nó phát hiện lỗi.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Gọi hàm đang test để tính expected. **Hãy sửa thế này:** Tính expected từ đề hoặc cách độc lập.
- **Dễ viết nhầm:** Chỉ chọn các tuổi lớn hơn ngưỡng rất nhiều. **Hãy sửa thế này:** Thêm ngay trước, đúng mốc và ngay sau ngưỡng.
- **Dễ viết nhầm:** Thấy 100% nhánh là kết luận hết bug. **Hãy sửa thế này:** Coverage chỉ nói phần đã chạy, không thay việc so đúng yêu cầu.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Valid / invalid | Trong miền hợp đồng / ngoài miền cần phản ứng quy định. |
| Boundary / random typical | Sát nơi đổi hành vi / dữ liệu thường chưa chắc nhạy lỗi. |
| Unit / integration | Một đơn vị nhỏ / kết nối nhiều phần. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Ca thường có oracle {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "INVALID";
        return age >= 18 ? "ADULT" : "MINOR";
    }

    public static void main(String[] args) {
        System.out.print(classify(30));
    }
}
```

:::solution
```text
ADULT
```

30 nằm trong miền 0..120 và đã từ 18 trở lên. Theo đặc tả, expected là ADULT. Đây là ca thường, chưa đủ để bắt lỗi ngay mốc 18.

**Kết quả để đối chiếu.** Chương trình in: `ADULT`.
:::

:::

:::example Ví dụ 2 — Biên 17 và 18 {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "INVALID";
        return age >= 18 ? "ADULT" : "MINOR";
    }

    public static void main(String[] args) {
        System.out.println(classify(17));
        System.out.print(classify(18));
    }
}
```

:::solution
```text
MINOR
ADULT
```

17 chưa đạt mốc nên MINOR. 18 đã đạt mốc nên ADULT. Hai ca đứng sát nhau này phân biệt được dùng > hay >=, thay vì chỉ thử các tuổi lớn.

**Kết quả để đối chiếu.** Chương trình in: `MINOR` rồi `ADULT`.
:::

:::

:::example Ví dụ 3 — Dữ liệu không hợp lệ {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "INVALID";
        return age >= 18 ? "ADULT" : "MINOR";
    }

    public static void main(String[] args) {
        System.out.println(classify(-1));
        System.out.print(classify(121));
    }
}
```

:::solution
```text
INVALID
INVALID
```

-1 nhỏ hơn 0 và 121 lớn hơn 120 nên đều ngoài miền. classify phải báo INVALID trước khi xét người lớn hay chưa. Đừng để một tuổi âm chỉ bị gọi là MINOR như dữ liệu hợp lệ.

**Kết quả để đối chiếu.** Chương trình in: `INVALID` rồi `INVALID`.
:::

:::

:::example Ví dụ 4 — Assertion kiểm thật {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "INVALID";
        return age >= 18 ? "ADULT" : "MINOR";
    }

    public static void main(String[] args) {
        String got = classify(18);
        if (!got.equals("ADULT")) throw new AssertionError("age18: " + got);
        System.out.print("PASS age18");
    }
}
```

:::solution
```text
PASS age18
```

got được lấy từ chương trình, còn ADULT được chọn theo quy định tuổi 18. Nếu hai chuỗi khác nhau, test ném AssertionError và không được in PASS. Vì chúng đúng ở đây, dòng PASS mới xuất hiện.

**Kết quả để đối chiếu.** Chương trình in: `PASS age18`.
:::

:::

:::example Ví dụ 5 — Chạy bộ ca có bảng kỳ vọng {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "INVALID";
        return age >= 18 ? "ADULT" : "MINOR";
    }

    public static void main(String[] args) {
        int[] in = { -1, 0, 17, 18, 120, 121 };
        String[] out = { "INVALID", "MINOR", "MINOR", "ADULT", "ADULT", "INVALID" };
        int passed = 0;
        for (int i = 0; i < in.length; i++) {
            if (!classify(in[i]).equals(out[i])) throw new AssertionError(
                "case " + i
            );
            passed++;
        }
        System.out.print(passed);
    }
}
```

:::solution
```text
6
```

Mảng input có sáu ca: ngoài dưới, đầu miền, trước ngưỡng, ngưỡng, cuối miền và ngoài trên. Mỗi ca so với ô expected tương ứng; đạt rồi mới tăng passed. Có một lỗi thì chương trình báo ngay, không đếm là thành công.

**Kết quả để đối chiếu.** Chương trình in: `6`.
:::

:::

:::example Ví dụ 6 — Kịch bản console lặp lại {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Scanner;

public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "INVALID";
        return age >= 18 ? "ADULT" : "MINOR";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner("17\n18\n121\n");
        while (sc.hasNextLine()) {
            int age = Integer.parseInt(sc.nextLine());
            System.out.println(classify(age));
        }
    }
}
```

:::solution
```text
MINOR
ADULT
INVALID
```

Scanner nhận sẵn ba dòng 17, 18, 121 nên mỗi lần chạy có cùng dữ liệu. Mỗi dòng được đổi thành int rồi đưa qua classify, cho ba kết quả theo thứ tự. Đây là cách tự thử luồng đọc mà không ngồi gõ lại.

**Kết quả để đối chiếu.** Chương trình in: `MINOR` rồi `ADULT` rồi `INVALID`.
:::

:::

:::example Ví dụ 7 — Bug cần test hồi quy {level=3 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static String classify(int age) {
        if (age < 0 || age > 120) return "INVALID";
        return age >= 18 ? "ADULT" : "MINOR";
    }

    static String bad(int age) {
        return age > 18 ? "ADULT" : "MINOR";
    }

    public static void main(String[] args) {
        System.out.println(bad(18));
        System.out.print(classify(18));
    }
}
```

:::solution
```text
MINOR
ADULT
```

bad dùng >18 nên trả MINOR cho 18. Bản đúng dùng >=18 nên trả ADULT. Giữ ca 18 trong bộ hồi quy; nếu chỉ thử 30, cả hai bản có thể trông như đúng.

**Kết quả để đối chiếu.** Chương trình in: `MINOR` rồi `ADULT`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Viết yêu cầu và kết quả đúng trước khi nhìn cách cài.
2. Chia nhóm input, chọn biên rồi ghi expected cho từng ca.
3. Thử đơn vị nhỏ trước, sau đó thử đường nối và cả console.
4. Dùng phép so thật; khác expected thì phải báo fail.
5. Thêm ca tìm ra bug và chạy hồi quy sau mỗi sửa đổi.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Lập bộ ca thử {level=1}
Mật khẩu hợp lệ có từ 8 đến 16 ký tự. Liệt kê các độ dài cần thử và kết quả mong đợi.

:::solution
0 (sai), 7 (sai), 8 (đúng), 12 (đúng), 16 (đúng), 17 (sai). Bốn giá trị 7, 8, 16, 17 nằm sát hai mốc là quan trọng nhất.
:::
:::

:::exercise Bài 2. Bắt lỗi bằng ca thử {level=2}
`countPositive` có một lỗi. Tìm mảng làm nó sai, rồi sửa.

```java
static int countPositive(int[] a) {
    int count = 0;
    for (int i = 0; i < a.length - 1; i++) {
        if (a[i] >= 0) count++;
    }
    return count;
}
```

:::hint
Thực ra có **hai** lỗi. Thử mảng 1 phần tử, và mảng có số 0.
:::

:::solution
`{5}` cho 0 (mong 1): vòng lặp bỏ phần tử cuối. `{0, 3, 1}` cho 2 nhưng do tình cờ hai lỗi bù nhau: đếm nhầm số 0 và bỏ sót số 1. Vì vậy cần thử **từng yếu tố riêng**.

```java run
public class Main {

    static int countPositive(int[] a) {
        int count = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] > 0) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countPositive(new int[] { 5 }) + " mong 1");
        System.out.println(countPositive(new int[] { 0 }) + " mong 0");
        System.out.println(countPositive(new int[] { 0, 3, 1 }) + " mong 2");
        System.out.println(countPositive(new int[0]) + " mong 0");
    }
}
```

```text
1 mong 1
0 mong 0
2 mong 2
0 mong 0
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Với điều kiện từ 18 tuổi, ba ca sát ngưỡng nên chọn gì?

:::answer 17,18,19
17, 18, 19 giúp kiểm cả hai phía và đúng mốc.
:::
:::
:::quiz Câu 2
Có nên lấy expected bằng chính hàm đang nghi sai không?

:::answer Không
Không. Lỗi có thể xuất hiện giống nhau ở cả expected và actual.
:::
:::
:::quiz Câu 3
Tuổi 120 có hợp lệ nếu miền là 0..120 không?

:::answer Có
Có. Dấu <= bao gồm 120; nó thuộc nhóm ADULT theo bài.
:::
:::
:::quiz Câu 4
Đạt sáu ca có chứng minh mọi chương trình đều đúng không?

:::answer Không
Không. Bạn chỉ có bằng chứng cho các ca đã chạy và các giả thiết của chúng.
:::
:::
:::quiz Câu 5
Sửa xong có nên giữ ca từng làm sai không?

:::answer Có
Có. Nó trở thành ca hồi quy để phát hiện lỗi quay lại.
:::
:::
:::quiz Câu 6
Chỉ in PASS có được tính là kiểm tự động không?

:::answer Không
Không. Cần có so sánh và đường báo thất bại nếu kết quả khác expected.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Thành phần | Cần có |
|---|---|
| Một ca | Trạng thái đầu, input, expected, actual |
| Ngưỡng b | Xét b - 1, b, b + 1 khi phù hợp miền |
| Test tự động | So thật, lệch thì fail |
| Hồi quy | Ca bug mới và các ca cũ liên quan |
| Kết luận | Nêu rõ các ca và giả thiết đã kiểm |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| test case | ca kiểm thử |
| test oracle | căn cứ kết quả mong đợi |
| equivalence partition | lớp tương đương |
| boundary value | giá trị biên |
| regression test | kiểm thử hồi quy |
| coverage | độ bao phủ |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Bạn thử một tập hữu hạn T, còn miền chương trình có những input khác ngoài T.

**Điều bạn có thể tin vào.** Đạt tất cả ca trong T chỉ xác nhận hành vi đã quan sát ở T, chưa tự chứng minh mọi input đúng.

**Nếu làm sai điều kiện.** Một hàm ghi sẵn đúng các mẫu vẫn có thể sai mẫu kế tiếp. Điều kiện >18 có thể qua tuổi 30 nhưng sai ở 18.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Nhiều đoạn mã cho cùng đáp án trên vài ca mà khác ở các ca chưa thử. Vì vậy hãy chọn biên và các nhóm hành vi để tăng khả năng tìm lỗi, đồng thời giữ kết luận đúng với phần đã kiểm.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-10-1]].
:::

## Nguồn đối chiếu

- [MOOC.fi Part6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test độc lập, Scanner với chuỗi và giải quyết lỗi từng bước.
- [Javanotes9 §8.1](https://math.hws.edu/javanotes/c8/s1.html) — Đã mở: tính đúng theo đặc tả và tính vững trước dữ liệu sai.
