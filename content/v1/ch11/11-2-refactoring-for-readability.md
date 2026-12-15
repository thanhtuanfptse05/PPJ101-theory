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

:::summary Tóm tắt 1 phút
Cải tiến cấu trúc mã (refactoring) làm mã dễ hiểu hơn trong khi giữ hành vi quan sát được. Đổi tên, tách phương thức và bỏ lặp cần thay đổi nhỏ để khoanh lỗi. Một bộ test chạy trước và sau là bằng chứng hồi quy, nhưng không tự chứng minh đúng trên mọi đầu vào.
:::
:::goals Học xong làm được
- Nhận diện tên mơ hồ, phương thức nhiều trách nhiệm và mã lặp.
- Thực hiện rename, extract method, remove duplication mà giữ hợp đồng.
- Kiểm giá trị trả về, tác dụng phụ và ngoại lệ trước/sau.
- Ghi change log cụ thể và phân biệt refactor với đổi tính năng.
:::
:::recall Dùng lại kiến thức
Hợp đồng phương thức [[v1-6-3]] và ca kiểm thử [[v1-10-2]]. Tên, phạm vi và tham số quyết định ý nghĩa mã.
:::
:::intuition Bức tranh lớn
Một phép đổi tên giống dán nhãn rõ hơn lên đúng ngăn kéo: vật bên trong và cách dùng vẫn giữ. Nếu đồng thời đổi công thức giảm giá, bạn đã đổi tính năng; khi test thất bại sẽ khó biết lỗi ở việc sắp xếp hay ở yêu cầu mới.
:::
:::figure v1-11-2-h1
Nếu thất bại, chỉ một bước thay đổi vừa thực hiện cần điều tra.
:::

## 1. Hành vi quan sát được

:::definition Hành vi quan sát được
**Refactoring** là thay đổi cấu trúc bên trong giữ hành vi mong đợi theo hợp đồng. Hành vi gồm kết quả, stdout, thay đổi đối tượng/mảng và loại ngoại lệ; hiệu năng cũng có thể là ràng buộc nếu đặc tả yêu cầu. Đọc thành lời: thay cách tổ chức, giữ điều người gọi được hứa. Sửa lỗi nghiệp vụ là thay đổi hành vi có chủ ý, nên ghi riêng.
:::
:::figure v1-11-2-h2
Không dùng biến toàn cục để thay cho một hợp đồng đầu vào/đầu ra rõ ràng.
:::

## 2. Rename và quy ước

:::definition Rename và quy ước
Tên lớp UpperCamelCase, biến/phương thức lowerCamelCase, hằng số UPPER_SNAKE_CASE là quy ước phổ biến. Tên nói trách nhiệm và đơn vị, như totalMinutes thay vì x. IDE Rename tìm nơi dùng theo symbol, giúp tránh sửa chuỗi/comment hoặc một biến cùng chữ nhưng khác phạm vi. Sau đổi tên vẫn biên dịch và chạy test; thay public API có thể làm mã khách không biên dịch.
:::

## 3. Extract method

:::definition Extract method
Tách một đoạn tính toán có mục đích rõ thành phương thức; truyền dữ liệu nó cần bằng tham số và trả kết quả. Xác định biến được đọc, biến được ghi, return/break/continue và thứ tự đánh giá trước khi tách. Không biến biến cục bộ thành static field chỉ để đỡ truyền tham số; cách đó tạo trạng thái dùng chung không cần thiết.
:::

## 4. Remove duplication

:::definition Remove duplication
Gom quy tắc thực sự giống nhau vào một nơi, như kiểm miền điểm 0..10. Đừng gom chỉ vì hai đoạn nhìn giống mà có lý do thay đổi khác nhau. Khi thay biểu thức bằng biến trung gian, giữ kiểu dữ liệu, thời điểm tính và số lần gọi hàm có tác dụng phụ.
:::

## 5. Quy trình an toàn và giới hạn test

:::definition Quy trình an toàn và giới hạn test
Chụp baseline: mã biên dịch, test có expected độc lập và ghi lỗi sẵn có. Mỗi lần đổi một ý, chạy lại cùng input và so output, không sửa expected chỉ để test xanh. Test hữu hạn cung cấp bằng chứng trên các ca đã chạy; lập luận về phạm vi, bất biến và hợp đồng bổ sung phần còn lại. Change log ghi trigger, thao tác, lý do, test và kết quả.
:::

## Quy tắc và vì sao đúng

:::theorem Thay biểu thức bằng biến trung gian
**Điều kiện.** Biểu thức xác định, không có tác dụng phụ, được tính ở cùng thời điểm; biến mới có kiểu tương thích và không che khuất tên đang dùng.

**Kết luận.** Có thể tính biểu thức một lần rồi dùng biến đó mà giữ giá trị và trạng thái quan sát được.

**Nếu bỏ điều kiện.** Thay hai lần nextInt() bằng một lần đọc rồi nhân 2 sẽ tiêu thụ input khác; thay int bằng double cũng có thể đổi phép chia.
:::
:::proof Giải thích quy tắc
Biểu thức thuần với cùng đầu vào cho cùng giá trị. Việc đặt tên cho giá trị không sửa trạng thái, nên thay thế bảo toàn kết quả; lập luận không áp dụng cho đọc input hoặc tăng biến.
:::
:::figure v1-11-2-h3
Hai biểu thức cùng kiểu không đồng nghĩa chúng có thể được tính ít lần hơn.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi hợp đồng và chạy bộ test baseline trước thay đổi.
2. Chọn một vấn đề cụ thể: tên mơ hồ, khối nhiều trách nhiệm hay quy tắc lặp.
3. Đổi một ý, giữ thứ tự đánh giá và kiểu dữ liệu.
4. Biên dịch, chạy lại cùng test; xem cả mutation và ngoại lệ.
5. Ghi change log và kiểm khác biệt source trước khi nhận thay đổi.
:::
:::figure v1-11-2-h4
Ba loại bằng chứng trả lời đã đổi gì, vì sao và kiểm ra sao.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đổi tên có đơn vị {level=1 dang=D1}
So hai phiên bản tính phút từ giờ.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int h = 4;

int totalMinutes = h * 60;

System.out.print(totalMinutes);
```

:::solution 
**Nhận dạng.** So hai phiên bản tính phút từ giờ.

**Giải.**

1. Tên totalMinutes nêu đơn vị; biểu thức h*60 giữ nguyên.
2. 4×60=240, không đổi kiểu int trong miền bài.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `240`.
:::

:::
:::example Ví dụ 2 — Đặt tên cho biểu thức lặp {level=2 dang=D2}
Tách base khỏi công thức giá mà giữ phép chia nguyên.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int oldPrice(int n) {
    return n * 1200 + n * 1200 / 10;
}
static int newPrice(int n) {
    int base = n * 1200;
    return base + base / 10;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int n : new int[] { 0, 1, 3 }) System.out.println(oldPrice(n) + ":" + newPrice(n));
```

:::solution 
**Nhận dạng.** Tách base khỏi công thức giá mà giữ phép chia nguyên.

**Giải.**

1. Cả hai tính base=n×1200 và cộng base/10.
2. Các input 0, 1, 3 đối chiếu từng cặp, không tự đổi tỷ lệ.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** Mỗi cặp bằng nhau: 0, 1320, 3960.
:::

:::
:::example Ví dụ 3 — Extract method có kết quả {level=2 dang=D3}
Tách kiểm tra miền điểm khỏi phần đếm.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static boolean validScore(int x) {
    return x >= 0 && x <= 10;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int count = 0;

for (int x : new int[] { -1, 0, 7, 10, 11 }) if (validScore(x)) count++;

System.out.print(count);
```

:::solution 
**Nhận dạng.** Tách kiểm tra miền điểm khỏi phần đếm.

**Giải.**

1. validScore nhận x, trả boolean, không sửa dữ liệu.
2. 0, 7, 10 thuộc miền; -1, 11 bị loại.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `3`.
:::

:::
:::example Ví dụ 4 — Bỏ lặp mà giữ quy tắc biên {level=2 dang=D4}
Dùng một phương thức cho hai vị trí cần cùng điều kiện.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static boolean validScore(int x) {
    return x >= 0 && x <= 10;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(validScore(0));

System.out.print(validScore(10));
```

:::solution 
**Nhận dạng.** Dùng một phương thức cho hai vị trí cần cùng điều kiện.

**Giải.**

1. Hai điểm biên đều phải được chấp nhận.
2. Dùng cùng validScore ngăn một nơi viết<10 còn nơi khác<=10.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** Hai giá trị `true`.
:::

:::
:::example Ví dụ 5 — Không gom lần đọc input {level=3 dang=D5}
So sánh đọc hai số với đọc một số rồi nhân đôi.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner a = new Scanner("2 9");

int original = a.nextInt() + a.nextInt();

Scanner b = new Scanner("2 9");

int first = b.nextInt();

int changed = first + first;

System.out.println(original);

System.out.println(changed);

System.out.print(b.nextInt());
```

:::solution 
**Nhận dạng.** So sánh đọc hai số với đọc một số rồi nhân đôi.

**Giải.**

1. Bản đầu đọc 2 và 9 nên tổng 11, hết dữ liệu.
2. Bản gom đọc 2 một lần nên tổng 4 và vẫn còn 9.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `11`, `4`, `9`; thay đổi này không là refactor hợp lệ.
:::

:::
:::example Ví dụ 6 — Kiểm tác dụng phụ khi tách {level=2 dang=D6}
Một hàm tăng mọi phần tử phải giữ mutation.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void incrementAll(int[] a) {
    for (int i = 0; i < a.length; i++) a[i]++;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 4 };

incrementAll(a);

System.out.print(Arrays.toString(a));
```

:::solution 
**Nhận dạng.** Một hàm tăng mọi phần tử phải giữ mutation.

**Giải.**

1. Truyền bản sao giá trị tham chiếu đến cùng mảng.
2. Vòng lặp thay a [0], a [1]; bản refactor không được chỉ đổi biến local.

**Kiểm tra.** Chạy đúng đoạn Java 21 và so sánh stdout với kết quả đã tính; có thể sửa dữ liệu để kiểm thêm biên.

**Đáp số.** `[3, 5]`.
:::

:::
:::example Ví dụ 7 — Ghi change log có thể kiểm {level=2 dang=D7}
Sửa tên x thành totalMinutes và tách validScore.

```text
R01 Rename x → totalMinutes; lý do: rõ đơn vị.
Test HOURS_4: input4; expected240; actual240; PASS.
R02 Extract validScore; giữ miền đóng [0,10].
Test LOW/HIGH/OUTSIDE: 0,10,-1,11; PASS.
Không đổi giao thức input/output; không bổ sung tính năng.
```

:::solution 
**Nhận dạng.** Sửa tên x thành totalMinutes và tách validScore.

**Giải.**

1. Ghi hai mục thay đổi riêng để mỗi mục có lý do.
2. Gắn tên test, input và kết quả sau thay đổi.
3. Nêu giới hạn: không đổi yêu cầu, không kết luận đúng mọi đầu vào chỉ vì vài test.

**Kiểm tra.** Đối chiếu log với source diff và output trong các ví dụ trên.

**Đáp số.** Một log truy vết được quyết định và ca kiểm.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Đổi công thức và refactor cùng lượt. **Đúng:** Tách sửa hành vi khỏi đổi cấu trúc.
- **Sai:** Test đỏ thì sửa expected ngay. **Đúng:** Tìm nguyên nhân và đối chiếu hợp đồng trước.
- **Sai:** Mọi đoạn giống chữ đều nên gom. **Đúng:** Gom khi cùng ý nghĩa và cùng lý do thay đổi.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Refactor / fix | Giữ hành vi / sửa hành vi sai có chủ ý. |
| Rename / find-replace | Thao tác theo symbol / thay chữ mù có thể đụng phạm vi khác. |
| Test xanh / chứng minh | Đạt tập ca / lập luận cho miền đặc tả. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-11-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Kỹ thuật | Kiểm cần giữ |
|---|---|
| Rename | Mọi nơi dùng đúng symbol, API khách vẫn biên dịch |
| Extract method | Tham số, return, scope, thứ tự tác dụng phụ |
| Remove duplication | Cùng quy tắc, không bớt lần đọc/gọi cần thiết |
| Hồi quy | Cùng input, cùng expected, cùng trạng thái và lỗi |
| Change log | Thay đổi + lý do + test + kết quả |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| refactoring | cải tiến cấu trúc mã |
| rename | đổi tên |
| extract method | tách phương thức |
| duplication | lặp mã |
| regression test | kiểm thử hồi quy |
| side effect | tác dụng phụ |

## Tự kiểm tra

:::quiz Câu 1
Đổi n thành quantity mà sửa mọi nơi dùng đúng có phải refactor?

:::answer Có, nếu giữ hợp đồng
Đổi tên làm rõ vai trò; vẫn cần compile và test.
:::

:::
:::quiz Câu 2
Tách hàm mà chuyển phép chia int sang double có mặc nhiên giữ hành vi không?

:::answer Không
Kiểu thay đổi làm phép chia có phần lẻ; cần xem yêu cầu.
:::

:::
:::quiz Câu 3
Một bộ test đều đạt có chứng minh mọi input đúng không?

:::answer Không
Tập test hữu hạn chỉ cung cấp bằng chứng cho các ca đã chạy.
:::

:::
:::quiz Câu 4
validScore(11) trả gì theo hợp đồng?

:::answer false
Miền hợp lệ đóng 0..10, 11 ở ngoài.
:::

:::
:::quiz Câu 5
Gom hai nextInt() thành một biến đọc một lần có an toàn không?

:::answer Không nói chung
Số giá trị input được tiêu thụ thay đổi; ví dụ 2 và 9 cho kết quả khác.
:::

:::
:::quiz Câu 6
Change log chỉ ghi “clean code” có đủ không?

:::answer Chưa đủ
Cần thao tác cụ thể, lý do và test để người khác kiểm lại.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở phần đặc tả, tiền/hậu điều kiện, bất biến và kiểm đầu vào.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: Scanner nhập thử, unit test, stack trace và kiểm thử lặp lại.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, overload, phạm vi và mảng làm tham số.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở phần trách nhiệm lớp và tách mối quan tâm; trang này là tổng kết ngắn.
