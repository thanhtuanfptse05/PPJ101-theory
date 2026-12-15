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
:::recall Nhớ lại một chút
Hàm có đầu vào, kết quả và điều kiện ở [[v1-6-3]]. Cách chọn ca thử ở [[v1-10-2]] sẽ giúp bạn biết lần sắp xếp lại mã có làm hỏng phần cũ không.
:::
:::intuition Hiểu bằng một tình huống gần gũi
Bạn đổi nhãn “x” thành “tổng số phút” trên một hộp đựng, nhưng không đổi vật bên trong. Đổi tên biến cũng giống vậy. Nếu vừa đổi tên vừa thay công thức tính tiền, bạn đã làm hai việc; khi sai sẽ khó biết lỗi từ đâu.
:::
:::figure v1-11-2-h1
Bắt đầu từ một bản đã kiểm, đổi một việc rồi chạy lại cùng các ca. Nếu sai, bạn biết cần xem bước vừa đổi.
:::

## 1. Trước và sau phải giống nhau ở điều gì?

:::definition Trước và sau phải giống nhau ở điều gì?
Giả sử một hàm nhận số lượng và trả tiền. Khi chỉ sắp xếp lại mã, cùng số lượng phải cho cùng tiền. Nếu hàm có in thông báo, sửa mảng hoặc ném ngoại lệ, những điều đó cũng là phần người dùng quan sát được.

Cải tiến cấu trúc mã (refactoring) là thay cách viết bên trong mà giữ hành vi đã cam kết. Sửa một lỗi tính tiền là đổi hành vi có chủ ý, nên ghi thành việc riêng. Nếu yêu cầu có cả giới hạn thời gian chạy, bạn cũng cần kiểm yêu cầu ấy.
:::
:::figure v1-11-2-h2
Khi tách hàm, biến được đọc thành đầu vào; giá trị tạo ra thành kết quả trả về. Đừng dùng biến chung để né việc này.
:::

## 2. Đặt tên để khỏi phải đoán

:::definition Đặt tên để khỏi phải đoán
Tên totalMinutes cho biết cả việc “tổng” lẫn đơn vị “phút”, rõ hơn tên x. Tên biến và hàm thường dùng lowerCamelCase; tên lớp dùng UpperCamelCase; hằng số thường dùng UPPER_SNAKE_CASE. Đây là cách giúp người đọc nhận ra vai trò, không phải mọi lỗi kiểu chữ đều là lỗi biên dịch.

Khi dùng tính năng Rename của IDE, công cụ tìm đúng biến hoặc hàm rồi sửa các nơi dùng nó. Thay chữ hàng loạt có thể sửa nhầm chuỗi hoặc một biến cùng tên ở phạm vi khác. Dù dùng công cụ, bạn vẫn phải biên dịch và chạy lại. Đổi tên hàm public còn có thể khiến mã đang gọi nó không biên dịch.
:::

## 3. Tách một việc thành hàm riêng

:::definition Tách một việc thành hàm riêng
Nếu một đoạn chỉ kiểm điểm có nằm trong 0..10 không, ta có thể đặt nó trong validScore(score). Hàm nhận đúng dữ liệu nó cần và trả true hoặc false; phần còn lại của chương trình dùng câu trả lời ấy.

Trước khi tách phương thức (extract method), xem đoạn mã đọc biến nào, sửa biến nào và có return, break, continue hay không. Giữ thứ tự thực hiện. Đừng chuyển mọi biến thành static field chỉ để đỡ truyền tham số: bạn sẽ tạo thêm trạng thái dùng chung khó theo dõi.
:::

## 4. Gom quy tắc lặp, nhưng đừng gom nhầm

:::definition Gom quy tắc lặp, nhưng đừng gom nhầm
Nếu hai nơi đều kiểm cùng miền điểm 0..10, dùng một hàm chung giúp tránh sửa một nơi mà quên nơi kia. Đó là bỏ lặp (remove duplication). Nhưng hai đoạn nhìn giống nhau chưa chắc cùng ý nghĩa hoặc cùng lý do thay đổi.

Đặc biệt, đọc dữ liệu đầu vào không phải phép tính đứng yên. Hai lần nextInt() đọc hai số khác nhau; thay chúng bằng một lần đọc rồi dùng lại biến sẽ làm chương trình khác đi. Khi gom biểu thức, giữ kiểu, thời điểm tính và các tác động như đọc dữ liệu hoặc tăng biến.
:::

## 5. Đổi từng chút rồi chạy lại

:::definition Đổi từng chút rồi chạy lại
Đầu tiên, lưu bản mã đang có và chạy các ca thử. Mỗi ca cần kết quả đúng được tính từ yêu cầu, không lấy chính kết quả đang chạy làm đáp án. Sau đó chỉ sửa một việc nhỏ, biên dịch và chạy lại cùng đầu vào.

Nếu một ca sai, tìm nguyên nhân trước khi sửa đáp án dự kiến. Nhiều ca đều đạt vẫn chưa chứng minh mọi đầu vào đều đúng; bạn còn cần đọc điều kiện và giải thích cách làm. Nhật ký thay đổi ghi: đổi chỗ nào, vì sao, ai đổi và đã kiểm bằng ca nào.
:::

## Quy tắc và vì sao đúng

:::theorem Đặt tên cho một phép tính không được đổi việc đang làm
**Khi nào dùng được?** Biểu thức không đọc dữ liệu hay sửa trạng thái, được tính cùng thời điểm và biến mới có kiểu phù hợp, không che khuất tên đang dùng.

**Điều bạn có thể kết luận.** Bạn có thể tính biểu thức ấy một lần, đặt vào biến có tên rõ rồi dùng lại mà giữ kết quả và trạng thái quan sát được.

**Thử bỏ một điều kiện xem sao.** Hai nextInt() đọc hai token. Thay bằng một lần đọc rồi nhân đôi sẽ cho kết quả khác, đồng thời để lại một token chưa đọc. Đổi int sang double cũng có thể làm phép chia khác đi.
:::
:::proof Vì sao cách này đúng?
Với một phép tính thuần như n*price, cùng n và price sẽ cho cùng giá trị. Đặt tên base cho giá trị ấy không sửa dữ liệu khác. Nhưng đọc dữ liệu đầu vào hoặc tăng biến có tác động riêng, nên giảm số lần làm việc đó không còn chỉ là đổi cách trình bày mã.
:::
:::figure v1-11-2-h3
n*price không đọc thêm dữ liệu đầu vào; nextInt() có làm vị trí đọc đổi. Hãy nhìn cả giá trị lẫn tác động.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Ghi lại hàm đang hứa điều gì và chạy các ca thử trước khi sửa.
2. Chọn đúng một việc: đổi tên, tách hàm hoặc gom một quy tắc.
3. Sửa nhỏ và giữ kiểu dữ liệu, thứ tự thực hiện, tác động lên dữ liệu.
4. Biên dịch rồi chạy lại cùng đầu vào; xem cả kết quả, mảng bị sửa và ngoại lệ.
5. Ghi thay đổi cùng ca đã chạy, rồi mới chuyển sang việc tiếp theo.
:::
:::figure v1-11-2-h4
Phần mã thay đổi, bảng kết quả thử và nhật ký cần nói về cùng một lần sửa.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đặt tên có đơn vị {level=1 dang=D1}
Ta muốn đổi 4 giờ thành phút và lưu kết quả dưới tên dễ đọc.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int h = 4;

int totalMinutes = h * 60;

System.out.print(totalMinutes);
```

:::solution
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
**Cùng đọc mã.** Cả hai đều nằm trong miền đóng từ 0 đến 10.

1. validScore(0) thỏa điều kiện dưới và trên.
2. validScore(10) cũng thỏa vì dùng <=10, không phải <10.

**Tự đối chiếu.** Nếu một lần gọi trả false, hãy xem lại dấu so sánh ở mốc tương ứng.

**Đáp số.** Hai giá trị `true`.
:::

:::
:::example Ví dụ 5 — Tại sao không được gom hai lần đọc? {level=3 dang=D5}
Hai token đầu vào là 2 và 9. So cách đọc cả hai với cách chỉ đọc token đầu rồi dùng lại.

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

## Bẫy thường gặp và đối chiếu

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

## Nguồn đối chiếu

- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở phần đặc tả, tiền/hậu điều kiện, bất biến và kiểm đầu vào.
- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: Scanner nhập thử, unit test, stack trace và kiểm thử lặp lại.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, overload, phạm vi và mảng làm tham số.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở phần trách nhiệm lớp và tách mối quan tâm; trang này là tổng kết ngắn.
