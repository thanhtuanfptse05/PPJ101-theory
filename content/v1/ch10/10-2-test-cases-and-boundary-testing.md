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
:::recall Dùng lại kiến thức
Ôn [[v1-10-1]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Thử ngưỡng 18 chỉ bằng tuổi 30 thường không bắt được > viết nhầm thành >=. Nhưng tuổi 18 sẽ phân biệt ngay hai cách. Chọn dữ liệu không chỉ để thấy chương trình chạy, mà còn để thử đúng điều bạn nghi ngờ.
:::
:::figure v1-10-2-h1
Expected phải có nguồn độc lập với đoạn code đang thử.
:::

## 1. Ca kiểm và oracle

:::definition Ca kiểm và oracle
Một ca kiểm (test case) ghi dữ liệu ban đầu, input, kết quả mong đợi expected và kết quả thực actual. Nguồn cho expected gọi là oracle: lấy từ đặc tả hoặc một cách tính độc lập. Nếu dùng chính hàm đang kiểm để tạo expected, cùng một lỗi có thể làm cả hai giống nhau. Muốn lặp lại được, giữ ổn định môi trường cần thiết như locale hoặc seed; đừng so địa chỉ đối tượng hay thời gian thay đổi như một kết quả cố định.
:::
:::figure v1-10-2-h2
Ba điểm sát ngưỡng phân biệt > với >=.
:::

## 2. Lớp tương đương và biên

:::definition Lớp tương đương và biên
Với tuổi 0..120 và mốc trưởng thành 18, có các nhóm hành vi khác nhau: 0..17, 18..120 và ngoài miền. Chọn đại diện mỗi nhóm gọi là chia lớp tương đương (equivalence partition). Thử sát mép như -1, 0, 1; 17, 18, 19; 119, 120, 121 là kiểm giá trị biên (boundary testing). Biên cũng có thể là mảng 0/1 ô, chuỗi rỗng hay khóa nằm cuối dãy, không chỉ một ngưỡng số.
:::

## 3. Kiểm đơn vị và tích hợp

:::definition Kiểm đơn vị và tích hợp
Gọi classify(age) để thử riêng là kiểm đơn vị (unit test). Kiểm cả bước đổi chuỗi rồi phân loại là kiểm tích hợp (integration test). Với console, có thể đưa chuỗi cố định vào Scanner hoặc truyền dữ liệu cho chương trình rồi so đầu ra, stderr và mã thoát theo yêu cầu. Bài này chưa cần cài JUnit; if kiểm kết quả rồi throw AssertionError khi sai cũng tạo được test tự động rõ ràng.
:::

## 4. Bao phủ và hạn chế

:::definition Bao phủ và hạn chế
Biết mọi dòng đã chạy là độ bao phủ câu lệnh; biết mỗi nhánh đã đi cả hai phía là độ bao phủ nhánh. Chúng không có nghĩa mọi input hay mọi tổ hợp điều kiện đều đã được thử. Dù đạt 100% nhánh vẫn có thể còn lỗi. Test hữu hạn cho bằng chứng trên các ca ấy; muốn nói về toàn miền còn cần đặc tả và lập luận như bất biến, không chỉ tỷ lệ coverage.
:::

## 5. Hồi quy và báo cáo lặp lại

:::definition Hồi quy và báo cáo lặp lại
Sau khi đổi mã, chạy lại các ca từng đúng gọi là kiểm thử hồi quy (regression test). Khi một input tìm ra bug, giữ nó làm ca mới. Script phải thực sự so actual với expected và báo thất bại nếu khác; in PASS không điều kiện không phải test. Lưu lệnh, JDK, dữ liệu và kết quả để người khác thử lại được.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Bạn thử một tập hữu hạn T, còn miền chương trình có những input khác ngoài T.

**Điều bạn có thể tin vào.** Đạt tất cả ca trong T chỉ xác nhận hành vi đã quan sát ở T, chưa tự chứng minh mọi input đúng.

**Nếu làm sai điều kiện.** Một hàm ghi sẵn đúng các mẫu vẫn có thể sai mẫu kế tiếp. Điều kiện >18 có thể qua tuổi 30 nhưng sai ở 18.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Nhiều đoạn mã cho cùng đáp án trên vài ca mà khác ở các ca chưa thử. Vì vậy hãy chọn biên và các nhóm hành vi để tăng khả năng tìm lỗi, đồng thời giữ kết luận đúng với phần đã kiểm.
:::
:::figure v1-10-2-h3
Một unit test đúng chưa xác nhận phần parse/format đã nối đúng.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Viết yêu cầu và kết quả đúng trước khi nhìn cách cài.
2. Chia nhóm input, chọn biên rồi ghi expected cho từng ca.
3. Thử đơn vị nhỏ trước, sau đó thử đường nối và cả console.
4. Dùng phép so thật; khác expected thì phải báo fail.
5. Thêm ca tìm ra bug và chạy hồi quy sau mỗi sửa đổi.
:::
:::figure v1-10-2-h4
Không xóa test gây phiền sau khi nó phát hiện lỗi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Ca thường có oracle {level=1 dang=D1}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.print(classify(30));
```

:::solution
30 nằm trong miền 0..120 và đã từ 18 trở lên. Theo đặc tả, expected là ADULT. Đây là ca thường, chưa đủ để bắt lỗi ngay mốc 18.

**Kết quả để đối chiếu.** Chương trình in: `ADULT`.
:::

:::
:::example Ví dụ 2 — Biên 17 và 18 {level=2 dang=D2}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.println(classify(17));

System.out.print(classify(18));
```

:::solution
17 chưa đạt mốc nên MINOR. 18 đã đạt mốc nên ADULT. Hai ca đứng sát nhau này phân biệt được dùng > hay >=, thay vì chỉ thử các tuổi lớn.

**Kết quả để đối chiếu.** Chương trình in: `MINOR` rồi `ADULT`.
:::

:::
:::example Ví dụ 3 — Dữ liệu không hợp lệ {level=2 dang=D3}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.println(classify(-1));

System.out.print(classify(121));
```

:::solution
-1 nhỏ hơn 0 và 121 lớn hơn 120 nên đều ngoài miền. classify phải báo INVALID trước khi xét người lớn hay chưa. Đừng để một tuổi âm chỉ bị gọi là MINOR như dữ liệu hợp lệ.

**Kết quả để đối chiếu.** Chương trình in: `INVALID` rồi `INVALID`.
:::

:::
:::example Ví dụ 4 — Assertion kiểm thật {level=2 dang=D4}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
String got = classify(18);

if (!got.equals("ADULT")) throw new AssertionError("age18: " + got);

System.out.print("PASS age18");
```

:::solution
got được lấy từ chương trình, còn ADULT được chọn theo quy định tuổi 18. Nếu hai chuỗi khác nhau, test ném AssertionError và không được in PASS. Vì chúng đúng ở đây, dòng PASS mới xuất hiện.

**Kết quả để đối chiếu.** Chương trình in: `PASS age18`.
:::

:::
:::example Ví dụ 5 — Chạy bộ ca có bảng kỳ vọng {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] in = { -1, 0, 17, 18, 120, 121 };

String[] out = { "INVALID", "MINOR", "MINOR", "ADULT", "ADULT", "INVALID" };

int passed = 0;

for (int i = 0; i < in.length; i++) {
    if (!classify(in[i]).equals(out[i])) throw new AssertionError("case " + i);
    passed++;
}

System.out.print(passed);
```

:::solution
Mảng input có sáu ca: ngoài dưới, đầu miền, trước ngưỡng, ngưỡng, cuối miền và ngoài trên. Mỗi ca so với ô expected tương ứng; đạt rồi mới tăng passed. Có một lỗi thì chương trình báo ngay, không đếm là thành công.

**Kết quả để đối chiếu.** Chương trình in: `6`.
:::

:::
:::example Ví dụ 6 — Kịch bản console lặp lại {level=2 dang=D6}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Scanner sc = new Scanner("17\n18\n121\n");

while (sc.hasNextLine()) {
    int age = Integer.parseInt(sc.nextLine());
    System.out.println(classify(age));
}
```

:::solution
Scanner nhận sẵn ba dòng 17, 18, 121 nên mỗi lần chạy có cùng dữ liệu. Mỗi dòng được đổi thành int rồi đưa qua classify, cho ba kết quả theo thứ tự. Đây là cách tự thử luồng đọc mà không ngồi gõ lại.

**Kết quả để đối chiếu.** Chương trình in: `MINOR` rồi `ADULT` rồi `INVALID`.
:::

:::
:::example Ví dụ 7 — Bug cần test hồi quy {level=3 dang=D7}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}

static String bad(int age) {
    return age > 18 ? "ADULT" : "MINOR";
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.println(bad(18));

System.out.print(classify(18));
```

:::solution
bad dùng >18 nên trả MINOR cho 18. Bản đúng dùng >=18 nên trả ADULT. Giữ ca 18 trong bộ hồi quy; nếu chỉ thử 30, cả hai bản có thể trông như đúng.

**Kết quả để đối chiếu.** Chương trình in: `MINOR` rồi `ADULT`.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-3]].
:::

## Mở lại khi quên cú pháp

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

## Nguồn đối chiếu

- [MOOC.fi Part6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test độc lập, Scanner với chuỗi và giải quyết lỗi từng bước.
- [Javanotes9 §8.1](https://math.hws.edu/javanotes/c8/s1.html) — Đã mở: tính đúng theo đặc tả và tính vững trước dữ liệu sai.
