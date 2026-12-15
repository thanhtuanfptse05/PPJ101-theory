---
id: v1-4-4
section: "4.4"
vol: 1
chapter: 4
title: Branch Testing and Debugging
titleVi: Kiểm thử biên và sửa lỗi rẽ nhánh
sessions: [21]
clo: [CLO4, CLO10]
exams: [PT2, PE]
tag: core
prereq: [v1-4-3]
next: [v1-5-1]
---

# 4.4 Kiểm thử biên và sửa lỗi rẽ nhánh (Branch Testing and Debugging)

:::summary Tóm tắt 1 phút
Kiểm thử nhánh bắt đầu từ đặc tả, không phải từ việc bấm vài giá trị bất kỳ. Ta chia miền hợp lệ/không hợp lệ, chọn mốc biên, viết oracle độc lập và dùng test thất bại để hình thành giả thuyết sửa lỗi. Đạt branch coverage không chứng minh toàn bộ chương trình đúng.
:::
:::goals Học xong làm được
- Lập test hợp lệ, không hợp lệ và biên.
- Phân biệt test coverage với tính đúng.
- Ghi nhật ký lỗi có đầu vào, expected, actual, giả thuyết, fix và regression.
:::
:::recall Dùng lại kiến thức
Miền Boolean [[v1-4-1]], nhánh [[v1-4-2]], switch [[v1-4-3]].
:::
:::intuition Bức tranh lớn
Một cánh cửa mở từ tuổi 18: chỉ thử tuổi 25 không kiểm tra được bản lề tại 18. Test 17,18,19 cho biết dấu so sánh có đúng. Expected phải xuất phát từ quy định mở cửa, không chép lại kết quả chương trình đang sai.
:::
:::figure v1-4-4-h1
Expected bắt nguồn từ quy định, không phải output hiện tại.
:::

## 1. Ca kiểm thử và oracle

:::definition Ca kiểm thử và oracle
Test case gồm mã định danh, đầu vào, điều kiện trước, kết quả mong đợi (expected), thực tế (actual) và đạt/trượt. Oracle là căn cứ xác định expected: đặc tả, phép tính tay hoặc chương trình đối chứng độc lập. Khi expected được sao chép từ actual, test không phát hiện được lỗi.
:::
:::figure v1-4-4-h2
Phân biệt lỗi dữ liệu với kết quả âm tính hợp lệ.
:::

## 2. Phân hoạch tương đương và biên

:::definition Phân hoạch tương đương và biên
Phân hoạch chia đầu vào thành nhóm dự kiến có cùng hành vi. Ví dụ tuổi nguyên 0..120 và đủ tuổi khi>=18: âm,0..17,18..120, >120. Chọn đại diện cho từng nhóm, rồi chọn sát ranh giới như−1,0,1,17,18,19,119,120,121. Dữ liệu không phải số cần test ở lớp nhập liệu, không chỉ hàm nhận int.
:::

## 3. Phủ nhánh và điều kiện

:::definition Phủ nhánh và điều kiện
Branch coverage yêu cầu mỗi kết quả nhánh quyết định được đi qua ít nhất một lần. Với `a&&b`, đi qua true/false của if chưa chắc đã kiểm từng tổ hợp a, b hoặc mỗi điều kiện. Coverage đo phần đã chạy, không xác nhận kết quả đúng và không thay test biên. Không cần kiểm mọi tổ hợp dữ liệu vô hạn.
:::

## 4. Debug bằng giả thuyết và hồi quy

:::definition Debug bằng giả thuyết và hồi quy
Tái hiện test nhỏ nhất, đọc đường đi và biến, nêu giả thuyết có thể bác bỏ, sửa một nguyên nhân, chạy lại test lỗi rồi toàn bộ test cũ. Debugging log nên ghi phiên bản, input, expected/actual, vị trí lỗi, giả thuyết, bằng chứng và kết quả sau sửa. Hồi quy (regression) kiểm rằng sửa lỗi không làm hỏng hành vi đã đúng.
:::

## Quy tắc và vì sao đúng

:::theorem Phản ví dụ bác bỏ lời khẳng định đúng
**Điều kiện.** Expected được xác định đúng từ đặc tả; test nằm trong miền mà chương trình cam kết xử lý.

**Kết luận.** Chỉ một test có actual khác expected đã đủ chứng minh bản cài đặt chưa đáp ứng đặc tả. Nhiều test đạt chỉ tăng bằng chứng, không chứng minh đúng trên mọi đầu vào.

**Nếu bỏ điều kiện.** Một expected sai hoặc test ngoài tiền điều kiện không thể dùng để kết luận lỗi hợp đồng mà chưa xem lại đặc tả.
:::
:::proof Giải thích quy tắc
Khẳng định “mọi đầu vào hợp lệ đều đúng” bị bác bỏ bởi một phần tử hợp lệ không đúng. Một tập test hữu hạn thường không bao phủ toàn bộ miền.
:::
:::figure v1-4-4-h3
Bằng chứng kết nối lỗi biên với thay đổi một toán tử.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết đặc tả và expected trước chạy.
2. Chia nhóm valid/invalid và các mốc biên.
3. Chạy lặp lại được, ghi actual và pass/fail.
4. Với test trượt, vết điều kiện, đặt giả thuyết cụ thể.
5. Sửa tối thiểu, chạy test lỗi và regression; ghi bằng chứng.
:::
:::figure v1-4-4-h4
Đừng đồng nhất “đã chạy” với “đã đúng”.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Test biên đủ tuổi {level=1 dang=D1}
Hàm đúng theo đặc tả tuổi>=18.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int age : new int[] { 17, 18, 19 }) System.out.println(age + ":" + (age >= 18));
```

:::solution 
**Nhận dạng.** Chọn dưới/tại/trên ngưỡng nguyên.

**Giải.**

1. 17 chưa đủ;18 đủ theo dấu>=.
2. 19 là đại diện phía trên.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: 17:false,18:true,19:true.

**Đáp số.** 17:false,18:true,19:true.
:::

:::
:::example Ví dụ 2 — Tái hiện lỗi > thay >= {level=2 dang=D2}
Đối chiếu bản sai và expected tại 18.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int age = 18;

boolean actual = age > 18,
    expected = true;

System.out.print(actual == expected ? "PASS" : "FAIL");
```

:::solution 
**Nhận dạng.** Một phản ví dụ hợp lệ tại biên.

**Giải.**

1. 18>18 là false.
2. Expected true từ quy định nên không bằng nhau.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: FAIL.

**Đáp số.** FAIL.
:::

:::
:::example Ví dụ 3 — Sửa và hồi quy {level=2 dang=D3}
Kiểm toàn bộ 17,18,19 với expected độc lập.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] input = { 17, 18, 19 };

boolean[] expected = { false, true, true };

int passed = 0;

for (int i = 0; i < input.length; i++) {
    boolean actual = input[i] >= 18;
    if (actual == expected[i]) passed++;
}

System.out.print(passed);
```

:::solution 
**Nhận dạng.** Regression có oracle riêng.

**Giải.**

1. Chạy ba giá trị, không chỉ test từng trượt.
2. Cả ba khớp expected nên passed=3.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: 3/3 đạt.

**Đáp số.** 3/3 đạt.
:::

:::
:::example Ví dụ 4 — Dữ liệu ngoài miền {level=2 dang=D4}
Tuổi âm và quá 120 phải báo invalid.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int age : new int[] { -1, 0, 120, 121 })
    System.out.println(age + ":" + (age < 0 || age > 120 ? "invalid" : "valid"));
```

:::solution 
**Nhận dạng.** Kiểm biên miền đầu vào khác biên nghiệp vụ 18.

**Giải.**

1. −1 và 121 ở ngoài 0..120.
2. 0 và 120 vẫn hợp lệ.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: Hai invalid ngoài miền;0,120 valid.

**Đáp số.** Hai invalid ngoài miền;0,120 valid.
:::

:::
:::example Ví dụ 5 — Phủ nhánh vẫn bỏ sót biên {level=2 dang=D5}
Bản sai >18 chạy cả hai nhánh với 17 và 19 nhưng sai ở 18.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] input = { 17, 19 };

for (int age : input) System.out.println(age > 18 ? "adult" : "minor");

System.out.print(18 > 18);
```

:::solution 
**Nhận dạng.** Coverage có thể cao nhưng oracle chưa kiểm ngưỡng.

**Giải.**

1. 17 đi else,19 đi if nên cả hai nhánh chạy.
2. 18 vẫn bị bản sai phân thành minor.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: Cả hai nhánh được chạy nhưng tại 18 trả false.

**Đáp số.** Cả hai nhánh được chạy nhưng tại 18 trả false.
:::

:::
:::example Ví dụ 6 — Kiểm lỗi chuỗi ở nhánh {level=2 dang=D6}
Chuỗi cùng chữ tạo bằng new phải được nhận.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String action = new String("save");

System.out.println(action == "save");

System.out.print(action.equals("save"));
```

:::solution 
**Nhận dạng.** Test phá giả định intern.

**Giải.**

1. Tham chiếu new không bằng literal.
2. Nội dung save khớp, equals trả true.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: Bản==false; bản equals true.

**Đáp số.** Bản==false; bản equals true.
:::

:::
:::example Ví dụ 7 — Tách lỗi nhập liệu {level=3 dang=D7}
Input không phải số phải được báo thay vì gây lỗi ngoài ý muốn.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner sc = new Scanner("abc");

if (sc.hasNextInt()) {
    System.out.print(sc.nextInt());
} else {
    System.out.print("invalid-number");
}
```

:::solution 
**Nhận dạng.** Invalid lexeme nằm ở lớp nhập.

**Giải.**

1. hasNextInt xác nhận token không đọc thành int được.
2. Nhánh lỗi in thông báo, không gọi nextInt.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu kết quả dự kiến: invalid-number.

**Đáp số.** invalid-number.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Chọn test ngẫu nhiên rồi gọi đủ. **Đúng:** Liệt kê phân hoạch và biên có lý do.
- **Sai:** Sửa expected theo actual để test xanh. **Đúng:** Giữ oracle theo đặc tả, sửa cài đặt khi sai.
- **Sai:** Chạy lại duy nhất test lỗi. **Đúng:** Chạy cả regression để phát hiện hỏng hành vi cũ.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Valid / invalid | Trong miền cam kết / cần từ chối hoặc xử lý theo hợp đồng. |
| Testing / debugging | Tìm chênh lệch / xác định nguyên nhân và sửa. |
| Coverage / correctness | Phần đã thực thi / đáp ứng đặc tả. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-5-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Trường test | Nội dung |
|---|---|
| ID, input | Mã và dữ liệu tái hiện |
| Expected | Tính từ đặc tả trước chạy |
| Actual, status | Output thực và PASS/FAIL |
| Ngưỡng nguyên t | t−1, t, t+1 |
| Debug log | Giả thuyết→bằng chứng→fix→regression |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| test case | ca kiểm thử |
| test oracle | căn cứ đáp án |
| equivalence partition | phân hoạch tương đương |
| boundary value | giá trị biên |
| branch coverage | độ phủ nhánh |
| regression test | kiểm thử hồi quy |

## Tự kiểm tra

:::quiz Câu 1
Ngưỡng nguyên 10: ba giá trị sát biên?

:::answer 9,10,11
Chọn dưới/tại/trên ngưỡng để phân biệt > với>=.
:::

:::
:::quiz Câu 2
Tại n=5, điều kiện n>5 cho gì?

:::answer false
Nếu đặc tả gồm 5 thì đây là lỗi biên; kết quả Java vẫn false.
:::

:::
:::quiz Câu 3
Chạy hai nhánh có bảo đảm đúng mọi giá trị?

:::answer Không
Coverage không kiểm đủ biên hoặc mọi kết quả; ví dụ >18 vẫn sai tại 18.
:::

:::
:::quiz Câu 4
0 thuộc miền 0..100 không?

:::answer Có
Dấu≤ bao gồm 0; không gộp 0 với số âm invalid.
:::

:::
:::quiz Câu 5
Expected 25 actual 24: test đạt không?

:::answer FAIL
Không đổi expected chỉ vì cài đặt cho 24.
:::

:::
:::quiz Câu 6
Token"12 x" có phải int hợp lệ của Scanner không?

:::answer Không
Token không phải số nguyên thuần; phải xử lý nhánh lỗi nhập.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test, stack trace và quy trình xử lý lỗi.
- [MOOC.fi Part 3.1](https://java-programming.mooc.fi/part-3/1-discovering-errors/) — Đã mở: print-debugging, đặt tên và phát hiện lỗi.
- [Javanotes 9 §3.5](https://math.hws.edu/javanotes/c3/s5.html) — Đã mở: if, đa nhánh, dangling else và câu lệnh rỗng.
