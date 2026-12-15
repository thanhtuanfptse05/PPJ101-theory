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

:::summary Tóm tắt 1 phút
Ca kiểm thử gồm điều kiện đầu, input, kết quả mong đợi và kết quả thực tế. Chia lớp tương đương và thử biên giúp chọn dữ liệu có lý do. Kịch bản lặp lại được biến quan sát một lần thành bằng chứng có thể kiểm lại sau mỗi sửa mã.
:::
:::goals Học xong làm được
- Chọn test valid/invalid/boundary từ đặc tả.
- Viết oracle độc lập và chạy test lặp lại có báo lỗi.
- Phân biệt kiểm đơn vị, tích hợp, bao phủ và chứng minh đúng.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-10-1]].
:::
:::intuition Bức tranh lớn
Thử cửa bằng một người đi qua chưa chứng minh mọi người đều qua được. Hãy thử vừa đủ rộng, sát mép và trường hợp bị cấm. Trong chương trình, các điểm sát dấu<,<=,>= thường lộ lỗi hơn nhiều input trung bình giống nhau.
:::
:::figure v1-10-2-h1
Expected phải có nguồn độc lập với đoạn code đang thử.
:::

## 1. Ca kiểm và oracle

:::definition Ca kiểm và oracle
Một test case ghi ID, tiền trạng thái, input, expected, actual và pass/fail. Oracle là căn cứ xác định expected từ đặc tả hoặc cách tính độc lập; không sao chính công thức đang nghi sai vào expected. Cùng input cần cùng môi trường/locale/seed khi có yếu tố tương ứng; không so thời gian hoặc địa chỉ đối tượng không ổn định như output chuẩn.
:::
:::figure v1-10-2-h2
Ba điểm sát ngưỡng phân biệt > với >=.
:::

## 2. Lớp tương đương và biên

:::definition Lớp tương đương và biên
Chia miền theo hành vi dự kiến: tuổi0..17,18..120 hợp lệ nhưng khác nhánh; ngoài0..120 không hợp lệ. Chọn đại diện mỗi lớp và các điểm sát biên −1,0,1;17,18,19;119,120,121 theo phạm vi. Biên cấu trúc gồm mảng0/1 phần tử, chuỗi rỗng, khóa đầu/cuối/không có; không chỉ biên số.
:::

## 3. Kiểm đơn vị và tích hợp

:::definition Kiểm đơn vị và tích hợp
Unit test kiểm method/lớp nhỏ độc lập với dữ liệu cố định. Integration test kiểm các phần nối nhau như parse→service→format. Console test có thể truyền chuỗi vào Scanner hoặc pipe dữ liệu đầu vào và so stdout, stderr/exit theo hợp đồng. Không bắt buộc thêm JUnit cho bài này; điều kiện if rồi throw AssertionError đủ tạo kiểm tra tự động rõ.
:::

## 4. Bao phủ và hạn chế

:::definition Bao phủ và hạn chế
Statement coverage hỏi dòng đã chạy; branch coverage hỏi mọi kết quả nhánh đã đi; không đồng nghĩa mọi tổ hợp điều kiện hoặc mọi input. Một lỗi có thể còn dù đạt100% branch coverage. Test hữu hạn chứng minh hành vi trên ca đã thử; để lập luận toàn miền cần đặc tả, bất biến và lý do đúng. Không dùng tỷ lệ coverage như cam kết tuyệt đối.
:::

## 5. Hồi quy và báo cáo lặp lại

:::definition Hồi quy và báo cáo lặp lại
Regression test chạy lại test cũ sau thay đổi để phát hiện hành vi từng đúng bị hỏng. Khi tìm bug, giữ input tối thiểu làm sai thành test mới. Script phải thất bại rõ nếu output không khớp; chỉ in “PASS” không điều kiện không phải test. Ghi JDK, lệnh, input, expected, actual và log đủ tái hiện.
:::

## Quy tắc và vì sao đúng

:::theorem Đạt test không suy ra đúng mọi input
**Điều kiện.** T là tập hữu hạn ca test của một chương trình trên miền có thêm các input ngoài T.

**Kết luận.** Đạt mọi ca trong T cho bằng chứng trên T; không tự suy ra đúng toàn miền hoặc đúng đặc tả còn thiếu.

**Nếu bỏ điều kiện.** Hàm hardcode đúng các input mẫu vẫn có thể sai ngay input kế tiếp. Một điều kiện sai >18 vẫn qua test tuổi30.
:::
:::proof Giải thích quy tắc
Các ca ngoài T chưa được quan sát; nhiều chương trình khác nhau có thể cho cùng kết quả trên T nhưng khác ở ngoài T. Chọn biên và lớp giúp tăng sức phát hiện, không biến hữu hạn thành bao phủ toàn miền.
:::
:::figure v1-10-2-h3
Một unit test đúng chưa xác nhận phần parse/format đã nối đúng.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Đọc đặc tả, tách miền và hậu điều kiện trước khi nhìn triển khai.
2. Lập bảng lớp tương đương và biên; đặt ID và expected.
3. Chạy đơn vị trước, rồi kịch bản tích hợp/console.
4. So actual bằng điều kiện kiểm thực sự; lỗi phải làm test fail.
5. Thêm ca từ bug, chạy hồi quy và lưu lệnh/log.
:::
:::figure v1-10-2-h4
Không xóa test gây phiền sau khi nó phát hiện lỗi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Ca thường có oracle {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống ca thường có oracle.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(classify(30));
```

:::solution 
**Nhận dạng.** 30 thuộc lớp hợp lệ trưởng thành.

**Giải.**

1. Đặc tả0≤age≤120 và age≥18.
2. 30 thỏa cả hai nên expectedADULT.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `ADULT`.
:::

:::
:::example Ví dụ 2 — Biên17 và18 {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống biên17 và18.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(classify(17));

System.out.print(classify(18));
```

:::solution 
**Nhận dạng.** Hai phía ngưỡng giúp bắt dấu so sánh sai.

**Giải.**

1. 17 chưa đạt18 nênMINOR.
2. 18 đạt ngưỡng nênADULT, không phảiMINOR.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `MINOR` rồi `ADULT`.
:::

:::
:::example Ví dụ 3 — Dữ liệu không hợp lệ {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống dữ liệu không hợp lệ.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(classify(-1));

System.out.print(classify(121));
```

:::solution 
**Nhận dạng.** Hai phía ngoài miền0..120.

**Giải.**

1. −1 nhỏ hơn0,121 lớn hơn120.
2. Cả hai bị từ chối trước phân loại trưởng thành.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `INVALID` rồi `INVALID`.
:::

:::
:::example Ví dụ 4 — Assertion kiểm thật {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống assertion kiểm thật.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String got = classify(18);

if (!got.equals("ADULT")) throw new AssertionError("age18: " + got);

System.out.print("PASS age18");
```

:::solution 
**Nhận dạng.** PASS chỉ in sau điều kiện đã xác nhận.

**Giải.**

1. Gọi classify18 nhậnADULT.
2. So với oracle từ đặc tả, không bằng thì ném lỗi.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `PASS age18`.
:::

:::
:::example Ví dụ 5 — Chạy bộ ca có bảng kỳ vọng {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống chạy bộ ca có bảng kỳ vọng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Bảng expected viết độc lập trước vòng chạy.

**Giải.**

1. Kiểm sáu điểm: ngoài, đầu miền, trước ngưỡng, ngưỡng, cuối miền, ngoài.
2. Mỗi ca đạt mới tăng passed; có sai thì dừng bằng lỗi.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `6`.
:::

:::
:::example Ví dụ 6 — Kịch bản console lặp lại {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống kịch bản console lặp lại.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner sc = new Scanner("17\n18\n121\n");

while (sc.hasNextLine()) {
    int age = Integer.parseInt(sc.nextLine());
    System.out.println(classify(age));
}
```

:::solution 
**Nhận dạng.** Dữ liệu đầu vào cố định thay thao tác tay.

**Giải.**

1. Đọc từng dòng17,18,121.
2. Mỗi dòng parse rồi gọi cùng logic; so ba dòng output.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `MINOR` rồi `ADULT` rồi `INVALID`.
:::

:::
:::example Ví dụ 7 — Bug cần test hồi quy {level=3 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống bug cần test hồi quy.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static String classify(int age) {
    if (age < 0 || age > 120) return "INVALID";
    return age >= 18 ? "ADULT" : "MINOR";
}

static String bad(int age) {
    return age > 18 ? "ADULT" : "MINOR";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(bad(18));

System.out.print(classify(18));
```

:::solution 
**Nhận dạng.** Test tuổi30 không phát hiện lỗi > thay >=.

**Giải.**

1. bad dùng age>18 nên18 bịMINOR.
2. Bản đúng dùng>=18 nênADULT; giữ ca18 để không lặp lỗi.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `MINOR` rồi `ADULT`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Lấy expected bằng chính hàm đang test. **Đúng:** Tính từ đặc tả hoặc cách độc lập.
- **Sai:** Chỉ thử30,40,50 cho ngưỡng18. **Đúng:** Thêm17,18,19 và miền không hợp lệ.
- **Sai:** Đạt100% nhánh là đúng tuyệt đối. **Đúng:** Coverage chỉ đo phần đã thực hiện, không thay oracle và lập luận.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Valid / invalid | Trong miền hợp đồng / ngoài miền cần phản ứng quy định. |
| Boundary / random typical | Sát nơi đổi hành vi / dữ liệu thường chưa chắc nhạy lỗi. |
| Unit / integration | Một đơn vị nhỏ / kết nối nhiều phần. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thành phần test | Nội dung |
|---|---|
| Case | ID + prestate + input + expected + actual |
| Biên ngưỡngb | b−1,b,b+1 khi phù hợp miền |
| Tự động | So thật; mismatch ⇒ fail |
| Hồi quy | Test bug mới + mọi ca cũ liên quan |
| Coverage | Chỉ số phần chạy, không chứng minh mọi input |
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
Ngưỡng>=18 nên thử ba điểm nào?

:::answer 17,18,19
Phân biệt hai phía và ngay tại ngưỡng.
:::

:::
:::quiz Câu 2
Expected tính bằng gọi hàm đang kiểm có tốt không?

:::answer Không
Hàm sai có thể tạo cả actual lẫn expected giống nhau.
:::

:::
:::quiz Câu 3
Age120 hợp lệ theo miền0..120?

:::answer Có
Dấu≤ bao gồm120.
:::

:::
:::quiz Câu 4
Bộ ca6 kiểm có chứng minh mọi chương trình đúng?

:::answer Không
Chỉ kết luận cho các ca và giả thiết đã kiểm.
:::

:::
:::quiz Câu 5
Sau sửa bug cần giữ test từng làm sai?

:::answer Có
Nó là test hồi quy, ngăn lỗi quay lại.
:::

:::
:::quiz Câu 6
In PASS vô điều kiện có phải test tự động?

:::answer Không
Phải có kiểm actual so expected và cơ chế báo thất bại.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test độc lập, Scanner với chuỗi và giải quyết lỗi từng bước.
- [Javanotes9 §8.1](https://math.hws.edu/javanotes/c8/s1.html) — Đã mở: tính đúng theo đặc tả và tính vững trước dữ liệu sai.
