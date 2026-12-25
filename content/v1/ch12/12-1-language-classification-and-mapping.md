---
id: v1-12-1
section: "12.1"
vol: 1
chapter: 12
title: Language Classification and Mapping
titleVi: Phân loại và ánh xạ Java–Python
sessions: [52]
clo: [CLO1, CLO2]
exams: [WORKSHOP]
tag: core
prereq: [v1-1-4, v1-3-4, v1-6-2, v1-7-4]
next: [v1-12-2]
---

# 12.1 Phân loại và ánh xạ Java–Python (Language Classification and Mapping)

:::note Phạm vi và lưu ý
Buổi 52: bài nghiên cứu mẫu chọn Python 3 để minh họa đầy đủ bảng ánh xạ. Nhóm được phân ngôn ngữ khác phải thay bằng tài liệu chính thức của ngôn ngữ đó. Workshop cho phép AI có khai báo nhưng không có trọng số tách riêng trong bảng đánh giá syllabus.
:::

## Thử ngay · Cộng số trang đã đọc trong ba ngày

Ngày đầu bạn đọc 1 trang, ngày thứ hai đọc 2 trang, ngày thứ ba đọc 3 trang. Thay vì cộng tay, hãy để Java cộng từ 1 đến n. Bạn đoán ba ngày đọc được bao nhiêu trang?

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int total = 0;
        for (int day = 1; day <= n; day++) {
            total = total + day;
        }
        System.out.println("Tong so trang: " + total);
    }
}
```

```text
Tong so trang: 6
```

1. n=3 nói rằng ta có ba ngày. total=0 nghĩa là chưa cộng ngày nào.
2. Khi day=1, total thành 0+1=1. Khi day=2, total thành 1+2=3. Khi day=3, total thành 3+3=6.
3. day tăng thành 4 thì day<=n sai, nên vòng lặp dừng và in 6.
4. Python cũng làm được đúng ý tưởng này: bắt đầu tổng bằng 0 rồi đi qua `range(1, n+1)`. Cách viết khác Java, nhưng các bước cộng vẫn giống nhau. Ta so ý nghĩa, không chỉ so các từ khóa.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu chưa có ngày nào thì vòng lặp có chạy một lượt không?

```text
Tong so trang: 0
```

day bắt đầu là 1 nhưng n=0, nên điều kiện sai ngay. Không có số nào được cộng, total vẫn 0. Bài này dùng cách đối chiếu một việc đơn giản như vậy để học ngôn ngữ mới.

:::summary Bài này giúp bạn làm được gì?
Bạn đã biết cách cộng, rẽ nhánh, lặp và viết hàm trong Java. Khi gặp Python, hãy hỏi từng việc ấy được viết ra sao thay vì học thuộc một loạt từ mới. Ta thử mã ở cả hai phía và đặc biệt để ý những chỗ trông giống nhau nhưng tính khác nhau.
:::

:::goals Sau bài này, bạn có thể
- Nói ngắn gọn Python được tạo ra để làm gì và thường dùng vào việc nào.
- Đối chiếu biến, phép tính, nhập/xuất, nhánh, lặp, hàm và danh sách giữa Java với Python.
- Giải thích khác biệt về kiểu dữ liệu và cách chạy, kèm một ví dụ tự kiểm.
- Ghi nguồn và việc dùng AI đúng quy định của workshop.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Hãy coi việc học Python như sang một căn bếp mới. Bạn vẫn cần đo, trộn và nấu, nhưng nút bấm và đồ đựng có thể khác. Biết ý tưởng “lặp qua từng phần tử” sẽ giúp bạn nhận ra nó dù Java và Python viết bằng hai cách khác nhau.
:::

## 1. Học ngôn ngữ thứ hai nhanh hơn nhiều

Bạn đã biết biến, `if`, vòng lặp, hàm. Những **ý tưởng** đó có ở gần như mọi ngôn ngữ, chỉ khác cách viết. Học Python lúc này giống học lái một chiếc xe khác: vẫn vô lăng, phanh, ga, chỉ khác vị trí nút.

Cùng bài “tổng các số chẵn từ 1 đến 10”. Java:

```java run
public class Main {

    public static void main(String[] args) {
        int total = 0;
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) {
                total += i;
            }
        }
        System.out.println("Tong " + total);
    }
}
```

```text
Tong 30
```

Python:

```python run
total = 0
for i in range(1, 11):
    if i % 2 == 0:
        total += i
print("Tong", total)
```

```text
Tong 30
```

Nhìn từng dòng một: cùng số dòng việc, cùng thứ tự. Khác biệt:

- Không khai báo kiểu, không `;`, không cần lớp hay `main`.
- **Thụt lề thay cho ngoặc nhọn.** Trong Python, thụt sai là sai chương trình.
- `range(1, 11)` cho 1 tới **10**: đầu có, cuối không, giống `substring`.

Python do Guido van Rossum tạo ra, bản đầu công bố năm 1991, hướng tới code dễ đọc. Thường dùng cho dữ liệu, tự động hóa, AI và dạy học.

## 2. Bảng ánh xạ Java – Python

| Việc | Java 21 | Python 3 |
|---|---|---|
| Ghi chú | `// ...` | `# ...` |
| Khai báo | `int n = 5;` | `n = 5` |
| In | `System.out.println(n);` | `print(n)` |
| Nhập số nguyên | `sc.nextInt()` | `int(input())` |
| Và, hoặc, không | `&&`, `!`, hai dấu gạch đứng | `and`, `not`, `or` |
| Đúng, sai, rỗng | `true`, `false`, `null` | `True`, `False`, `None` |
| Rẽ nhánh | `else if (...) {` | `elif ...:` |
| Lặp n lần | `for (int i = 0; i < n; i++)` | `for i in range(n):` |
| Duyệt tập | `for (int x : a)` | `for x in a:` |
| Hàm | `static int f(int x) { ... }` | `def f(x):` |
| Danh sách | `ArrayList<Integer>` | `[1, 2, 3]` |
| Thêm | `list.add(4)` | `list.append(4)` |
| Độ dài | `list.size()` | `len(list)` |
| So nội dung chuỗi | `a.equals(b)` | `a == b` |

:::figure v1-12-1-h4
Mỗi hàng đối chiếu cần một dữ liệu cụ thể, hai đoạn mã đã chạy và lời giải thích về kết quả.
:::

## 3. Bốn chỗ trông giống mà khác

Đây là phần đáng giá nhất của bài nghiên cứu: không phải từ khóa khác, mà là **ý nghĩa** khác.

**Phép chia.** Java:

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(7 / 2);
        System.out.println(-7 / 2);
        System.out.println(-7 % 2);
    }
}
```

```text
3
-3
-1
```

Python có hai phép chia:

```python run
print(7 / 2)
print(7 // 2)
print(-7 // 2)
print(-7 % 2)
```

```text
3.5
3
-4
1
```

`/` của Python luôn giữ phần lẻ. `//` làm tròn **xuống** (−3.5 thành −4), còn Java cắt **về 0** (−3.5 thành −3). Phần dư cũng khác dấu.

:::figure v1-12-1-h3
Hãy so ngay -7 chia 3: đây là lý do bạn phải hiểu quy tắc, không chỉ chép dấu chia.
:::

**Số lớn.** `int` của Java tràn, `int` của Python lớn bao nhiêu cũng được:

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(2147483647 + 1);
    }
}
```

```text
-2147483648
```

```python run
print(2147483647 + 1)
```

```text
2147483648
```

**Kiểm kiểu.** Java bắt lỗi trước khi chạy. Python chạy tới dòng đó mới biết:

```java bad
public class Main {

    public static void main(String[] args) {
        int n = 5;
        n = "nam";
        System.out.println(n);
    }
}
```

```text
Main.java:5: error: incompatible types: String cannot be converted to int
        n = "nam";
            ^
1 error
```

```python run
n = 5
n = "nam"
print(n)
print(n + 1)
```

```text
nam
TypeError: can only concatenate str (not "int") to str
```

Ba dòng đầu của Python hoàn toàn hợp lệ, dòng cuối mới lỗi. Java là **kiểu tĩnh**, Python là **kiểu động**. Cả hai đều có kiểu, và Python cũng không cho cộng chữ với số.

**So sánh chuỗi.** `==` trong Python so **nội dung**. Người từ Python sang Java hay dính lỗi dùng `==` cho chuỗi.

## 4. Giống nhau: danh sách vẫn là mũi tên

```python run
a = [1, 2, 3]
b = a
b.append(4)
print(a)
c = a.copy()
c.append(5)
print(a, c)
```

```text
[1, 2, 3, 4]
[1, 2, 3, 4] [1, 2, 3, 4, 5]
```

`b = a` không tạo danh sách mới, y như mảng và `ArrayList` trong Java. Hiểu bài [[v1-3-5]] rồi thì chỗ này không cần học lại.

## 5. Phân loại ngôn ngữ: hỏi từng câu riêng

| Câu hỏi | Java | Python |
|---|---|---|
| Kiểm kiểu lúc nào? | biên dịch (tĩnh) | khi chạy (động) |
| Chạy thế nào? | `javac` → bytecode → JVM, có JIT | CPython tự dịch ra bytecode rồi chạy |
| Phong cách chính | hướng đối tượng, có hàm | nhiều phong cách |
| Quản lý bộ nhớ | bộ dọn rác | đếm tham chiếu và bộ dọn rác |

:::figure v1-12-1-h1
Mỗi ô là một câu hỏi riêng: chạy thế nào, kiểm kiểu khi nào, tổ chức chương trình ra sao. Không suy câu này từ câu kia.
:::

Đừng suy câu này từ câu kia. “Python thông dịch nên kiểu động” là **sai**: hai chuyện không liên quan. Và cần phân biệt **ngôn ngữ** (bộ quy tắc) với **bản cài đặt** (phần mềm chạy nó): CPython chỉ là một trong nhiều bản cài đặt của Python.

:::figure v1-12-1-h2
Java và CPython đều có các bước trung gian nhưng là hai đường riêng. Bytecode của chúng không chạy thay cho nhau.
:::

## 6. Chọn ngôn ngữ theo việc

- Script vài chục dòng xử lý file: Python thường nhanh viết hơn.
- Hệ thống lớn, nhiều người, chạy nhiều năm: kiểm kiểu sớm của Java giúp sửa an tâm hơn.

Tránh câu “Java nhanh hơn Python”. Viết: “với vòng lặp tính toán thuần, bản Java của nhóm chạy mất X giây, bản Python Y giây, trên máy Z”. Chưa đo thì đừng kết luận.

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Nói kiểu động là không có kiểu.
  **Cách nên làm:** Đối tượng vẫn có kiểu; thời điểm kiểm nhiều phép toán là lúc thực hiện.
- **Cách dễ sai:** Gọi list Python là mảng Java đổi tên.
  **Cách nên làm:** Xem riêng độ dài, kiểu phần tử và các thao tác được phép.
- **Cách dễ sai:** Hai ví dụ dương cùng kết quả nên kết luận mọi dữ liệu đều như nhau.
  **Cách nên làm:** Thử thêm số âm, 0, rỗng và lỗi kiểu.
- **Cách dễ sai:** Lấy giấy phép của một phần mềm để mô tả cú pháp ngôn ngữ.
  **Cách nên làm:** Tách bộ quy tắc ngôn ngữ khỏi bản phần mềm và giấy phép của nó.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Tĩnh / động | Thời điểm ràng buộc và kiểm kiểu, không phải compiled/interpreted. |
| Java / CPython bytecode | Hai định dạng và môi trường thực thi khác; không chạy chéo. |
| Array / list | Độ dài cố định / thường có thao tác tăng giảm. |
| == / is ở Python | Bằng giá trị / đồng nhất đối tượng. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Viết biến và chú thích theo hai cách {level=1 dang=D1}
Bạn có 18 phút học, học thêm 7 phút. Java và Python sẽ viết ra sao?

```java run
public class Main {

    public static void main(String[] args) {
        int studyMinutes = 18; // tên có ý nghĩa
        studyMinutes += 7;
        System.out.print(studyMinutes);
    }
}
```

Bản Python 3 tương ứng:

```python
study_minutes = 18  # tên có ý nghĩa
study_minutes += 7
print(study_minutes)
```

:::solution
```text
25
```

**Cùng đọc mã.** Cả hai cùng giữ một số rồi cộng thêm, dù cách khai báo khác nhau.

1. Java khai báo int studyMinutes=18; Python gắn tên study_minutes với số 18.
2. Hai bên đều cộng thêm 7, nên giá trị thành 25.
3. Java dùng // cho chú thích; Python dùng #. Chú thích không tham gia phép cộng.

**Tự đối chiếu.** Chạy riêng hai đoạn và so số in ra, đừng đòi mã phải giống chữ nhau.

**Đáp số.** Hai bản đều in `25`.
:::

:::

:::example Ví dụ 2 — Kiểu số và câu trả lời đúng/sai {level=1 dang=D2}
Tính 9 chia 4 rồi hỏi kết quả có lớn hơn 2 không.

```java run
public class Main {

    public static void main(String[] args) {
        double ratio = 9.0 / 4;
        boolean ready = ratio > 2;
        System.out.println(ratio);
        System.out.print(ready);
    }
}
```

Bản Python 3 tương ứng:

```python
ratio = 9 / 4
ready = ratio > 2
print(ratio)
print(ready)
```

:::solution
```text
2.25
true
```

**Cùng đọc mã.** Đầu tiên tính số thực, sau đó mới so sánh.

1. Java có 9.0 nên tính chia thực; Python dùng / cũng cho 2.25.
2. 2.25 lớn hơn 2 nên câu trả lời là đúng.
3. Java in true, Python in True; khác chữ hoa không có nghĩa khác kết quả logic.

**Tự đối chiếu.** Đọc được cả hai dòng: một dòng số và một dòng trả lời điều kiện.

**Đáp số.** Java in 2.25 và true; Python in 2.25 và True.
:::

:::

:::example Ví dụ 3 — Nhập số rồi nhân đôi {level=2 dang=D3}
Đầu vào là số 6. Ta cần in gấp đôi chứ không lặp chữ "6" hai lần.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("6\n");
        int n = sc.nextInt();
        System.out.print(n * 2);
    }
}
```

Bản Python 3 tương ứng:

```python
n = int(input())
print(n * 2)
```

dữ liệu đầu vào thử: `6`.

:::solution
```text
12
```

**Cùng đọc mã.** Dữ liệu bàn phím là văn bản, nên phải đọc thành số trước khi nhân.

1. Java dùng Scanner và nextInt để nhận số 6.
2. Python dữ liệu đầu vào trả chuỗi; int(...) đổi chuỗi đó thành số.
3. Cả hai nhân 6*2 và in 12.

**Tự đối chiếu.** Dùng cùng dữ liệu 6 ở hai lần chạy để so sánh đúng cùng tác vụ.

**Đáp số.** Hai bản đều in `12`.
:::

:::

:::example Ví dụ 4 — Rẽ nhánh tại số 0 {level=2 dang=D4}
Chương trình phân biệt số âm với số không âm. Số 0 đi vào đâu?

```java run
public class Main {

    public static void main(String[] args) {
        int n = 0;
        if (n < 0) System.out.print("negative");
        else System.out.print("nonnegative");
    }
}
```

Bản Python 3 tương ứng:

```python
n = 0
if n < 0:
    print("negative")
else:
    print("nonnegative")
```

:::solution
```text
nonnegative
```

**Cùng đọc mã.** Kiểm điều kiện n<0 trước, rồi chọn đúng một nhánh.

1. Với n=0, câu hỏi 0<0 có câu trả lời sai.
2. Cả Java và Python đều đi vào else và in nonnegative.
3. Python dùng thụt lề để chỉ phần lệnh thuộc từng nhánh.

**Tự đối chiếu.** Không xếp 0 vào nhóm âm; dùng nó để kiểm dấu so sánh ở biên.

**Đáp số.** `nonnegative`.
:::

:::

:::example Ví dụ 5 — Lặp qua cùng các số {level=2 dang=D5}
Cộng từ 1 tới 4 bằng một vòng lặp Java và một vòng lặp Python.

```java run
public class Main {

    public static void main(String[] args) {
        int total = 0;
        for (int i = 1; i < 5; i++) total += i;
        System.out.print(total);
    }
}
```

Bản Python 3 tương ứng:

```python
total = 0
for i in range(1, 5):
    total += i
print(total)
```

:::solution
```text
10
```

**Cùng đọc mã.** Hãy viết ra những số thực sự được duyệt.

1. Java bắt đầu 1 và dừng khi i không còn nhỏ hơn 5, nên đi qua 1,2,3,4.
2. Python range(1,5) cũng không gồm mốc cuối 5.
3. Các lần cộng cho 1,3,6,10.

**Tự đối chiếu.** Hai cách đều cho 10 vì duyệt cùng bốn số, không phải vì cùng có chữ for.

**Đáp số.** `10`.
:::

:::

:::example Ví dụ 6 — Viết hàm nhận một giá trị {level=2 dang=D6}
Ta muốn đổi 7 phút thành giây bằng một hàm để dùng lại.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int seconds(int minutes) {
    return minutes * 60;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(seconds(7));
```

Bản Python 3 tương ứng:

```python
def seconds(minutes):
    return minutes * 60

print(seconds(7))
```

:::solution
**Cùng đọc mã.** Một hàm nhận số phút, tính rồi trả kết quả cho nơi gọi.

1. Đưa 7 vào tham số minutes.
2. Hàm nhân 60, được 420.
3. return đưa số ấy về; lệnh print/println mới là chỗ hiện nó ra màn hình.

**Tự đối chiếu.** Phân biệt “hàm trả 420” với “lệnh in 420”; bỏ lệnh in thì hàm vẫn tính được nhưng bạn không nhìn thấy.

**Đáp số.** `420`.
:::

:::

:::example Ví dụ 7 — Tập dữ liệu có thêm được không? {level=2 dang=D7}
Ta có 10 và 15 phút, rồi muốn thêm một mục 5 phút.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        int[] a = { 10, 15 };
        int s = 0;
        for (int x : a) s += x;
        ArrayList<Integer> list = new ArrayList<>();
        list.add(10);
        list.add(15);
        list.add(5);
        System.out.println(s);
        System.out.print(list.size());
    }
}
```

Bản Python 3 tương ứng:

```python
a = [10, 15]
print(sum(a))
a.append(5)
print(len(a))
```

:::solution
```text
25
3
```

**Cùng đọc mã.** Mảng Java và các danh sách không giống nhau về khả năng đổi độ dài.

1. Mảng ban đầu có hai số, tổng là 25.
2. ArrayList Java và list Python đều có thao tác thêm 5 vào cuối.
3. Sau thêm, danh sách có ba mục; phép tính tổng ban đầu đã được thực hiện trước đó.

**Tự đối chiếu.** Nhìn đúng thời điểm: tổng 25 thuộc dữ liệu trước thêm; số mục 3 thuộc dữ liệu sau thêm.

**Đáp số.** Tổng ban đầu `25`, số mục sau thêm `3`.
:::

:::

:::example Ví dụ 8 — Thử số âm để phát hiện khác biệt {level=3 dang=D8}
Java -7/3 và Python -7//3 có luôn thay cho nhau được không?

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print(-7 / 3);
    }
}
```

Bản Python 3 tương ứng:

```python
print(-7 // 3)
```

:::solution
```text
-2
```

**Cùng đọc mã.** Đây là ca mà quy tắc làm tròn thương không giống nhau.

1. Java bỏ phần lẻ về 0, nên thương là -2.
2. Python // lấy phía thấp hơn, nên thương là -3.
3. Vì kết quả khác, không được dịch một cách máy móc.

**Tự đối chiếu.** Nếu chỉ thử số dương, bạn dễ bỏ sót khác biệt này.

**Đáp số.** Java `-2`, Python `-3`.
:::

:::

:::example Ví dụ 9 — Hai tên đang chỉ cùng một tập {level=3 dang=D9}
Gán b=a rồi sửa b[0]; sau đó cho b chỉ tới tập mới. a thay đổi ở bước nào?

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 4, 6 };
        int[] b = a;
        b[0] = 9;
        System.out.println(a[0]);
        b = new int[] { 1 };
        System.out.print(a[0]);
    }
}
```

Bản Python 3 tương ứng:

```python
a = [4, 6]
b = a
b[0] = 9
print(a[0])
b = [1]
print(a[0])
```

:::solution
```text
9
9
```

**Cùng đọc mã.** Tách sửa một ô của đối tượng với gán lại tên tới đối tượng khác.

1. Ban đầu a và b cùng tới tập [4,6]. Sửa b[0]=9 làm tập chung thành [9,6].
2. Gán b sang tập [1] mới chỉ đổi nơi b trỏ tới.
3. a vẫn chỉ tập cũ có ô đầu 9, nên hai lần đọc a[0] đều in 9.

**Tự đối chiếu.** Vẽ hai mũi tên trước và sau từng lệnh; ý tưởng này dùng được ở cả hai ngôn ngữ.

**Đáp số.** Cả hai bản in `9` rồi `9`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Chọn rõ ngôn ngữ và bản phần mềm sẽ chạy; mở tài liệu chính thức.
2. Ghi riêng lịch sử/mục đích, cách chạy, kiểu dữ liệu, phong cách lập trình và giấy phép.
3. Lập các hàng đối chiếu; mỗi hàng chọn một dữ liệu nhỏ, có thêm ca ở biên.
4. Viết, dự đoán và chạy đoạn mã ở hai phía; ghi lại chỗ khác.
5. Hoàn thiện nguồn, phân công giải thích và khai báo việc dùng AI nếu có.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Dịch sang Python {level=1}
Dịch đoạn Java sau sang Python:

```java
int n = 5;

int f = 1;

while (n > 1) {
    f = f * n;
    n--;
}

System.out.println(f);
```

:::hint
Python không có `n--`. Dùng `n -= 1`.
:::

:::solution
```python run
n = 5
f = 1
while n > 1:
    f = f * n
    n -= 1
print(f)
```

```text
120
```
:::
:::

:::exercise Bài 2. Dịch sang Java {level=2}
Dịch hàm Python này sang Java. Để ý kiểu tham số và kiểu trả về:

```python
def count_long(words, n):
    count = 0
    for w in words:
        if len(w) > n:
            count += 1
    return count

print(count_long(["an", "binh", "chi"], 2))
```

:::solution
```java run
public class Main {

    static int countLong(String[] words, int n) {
        int count = 0;
        for (String w : words) {
            if (w.length() > n) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countLong(new String[] { "an", "binh", "chi" }, 2));
    }
}
```

```text
2
```

`len(w)` thành `w.length()` có ngoặc vì là chuỗi. Tên kiểu `count_long` đổi thành `countLong` theo quy ước Java.
:::
:::

:::exercise Bài 3. Đoán khác biệt {level=2}
Cùng viết `17 / 5` và `-17 % 5`, Java và Python in gì?

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        System.out.println(17 / 5);
        System.out.println(-17 % 5);
    }
}
```

```text
3
-2
```

```python run
print(17 / 5)
print(-17 % 5)
```

```text
3.4
3
```

Trong Python, phần dư luôn cùng dấu với số chia.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Python có kiểu động nghĩa là 2+"x" luôn tính được phải không?
:::answer Không
Không. Đối tượng vẫn có kiểu và phép cộng số với chuỗi như vậy không hợp lệ.
:::
:::
:::quiz Câu 2
Nếu Java bắt đầu i=0 rồi lặp khi i<4, range(4) của Python đi qua những số nào?
:::answer 0, 1, 2, 3 nếu bắt đầu 0
Cùng các số 0,1,2,3. Mốc 4 là điểm dừng, không nằm trong dãy.
:::
:::
:::quiz Câu 3
Mọi phần mềm chạy Python có phải đều là CPython không?
:::answer Không
Không. CPython là một bản cài đặt; chi tiết bytecode và JIT có thể khác ở bản khác.
:::
:::
:::quiz Câu 4
Java -7/3 có bằng Python -7//3 không?
:::answer Không
Không. Java cho -2, Python cho -3; số âm làm lộ quy tắc khác nhau.
:::
:::
:::quiz Câu 5
Python b=a rồi b[0]=9 có thể làm a đổi theo không?
:::answer Có
Có nếu hai tên cùng gắn với một list. Đó là sửa list chung; gán b sang list mới là việc khác.
:::
:::
:::quiz Câu 6
Có được tự thêm một phần trăm điểm riêng cho workshop không?
:::answer Không
Không. Syllabus có hoạt động workshop nhưng bảng đánh giá không tách trọng số cho nó.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Java | Python 3 | Chú ý |
|---|---|---|
| true, false | True, False | Hoa/thường khác |
| &&, &#124;&#124;, ! | and, or, not | Đừng chỉ thay ký tự trong mọi biểu thức |
| int a/b | a//b | Khác khi số âm |
| array.length | len(items) | Cùng nghĩa số phần tử, khác cơ chế |
| list.add(x) | items.append(x) | Thêm cuối |
| if/else if | if/elif | Python dùng : và indent |
| for i=0; i<n; i++ | for i in range(n) | Miền [0, n) |
| static int f(int n) | def f(n): | Python không kiểm kiểu chú giải như Java |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| bản cài đặt | bản cài đặt ngôn ngữ |
| dynamic typing | định kiểu động |
| static typing | định kiểu tĩnh |
| multi-cách tổ chức chương trình | đa mô hình lập trình |
| name binding | gắn tên với đối tượng |
| construct mapping | ánh xạ cấu trúc |
| open mã nguồn | mã nguồn mở |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Dịch ý tưởng, đừng chỉ thay từ khóa
**Khi nào dùng được?** Bạn đã chốt cùng yêu cầu, đầu vào và cách hiểu về phép chia, kiểu số, chỉ số, thứ tự tính và các thay đổi lên dữ liệu ở hai phía.

**Điều bạn có thể kết luận.** Hai đoạn mã giải cùng việc khi chúng cho kết quả và trạng thái đúng yêu cầu trên dữ liệu đang xét. Chúng không cần giống nhau từng dòng.

**Thử bỏ một điều kiện xem sao.** Thay Java -7/3 bằng Python -7//3 chỉ vì cùng được gọi là “chia nguyên” sẽ cho kết quả khác. Thay Java String== bằng Python str== cũng đổi điều đang được so sánh.
:::

:::proof Vì sao cách này đúng?
Khi đọc đề “cộng các số”, điều quan trọng là những số nào được cộng và kết quả cần có. Từ khóa chỉ là cách viết các bước đó. Nếu ý nghĩa của phép chia hoặc kiểu số thay đổi, cùng ký hiệu cũng có thể làm chương trình giải một việc khác.
:::
:::

:::recall Nhớ lại một chút
Nếu quên kiểu dữ liệu hoặc cách chạy Java, xem [[v1-1-4]] và [[v1-3-4]]. Cách truyền tham số và xử lý mảng ở [[v1-6-2]]/[[v1-7-4]] sẽ giúp bạn hiểu nhiều ví dụ Python.
:::

## Nguồn đối chiếu

- [Python Tutorial §3](https://docs.python.org/3/tutorial/introduction.html) — Đã mở biến, số, chuỗi và list.
- [Python Tutorial §4](https://docs.python.org/3/tutorial/controlflow.html) — Đã mở if/elif, for/range và hàm.
- [Python Tutorial §5](https://docs.python.org/3/tutorial/datastructures.html) — Đã mở các thao tác list.
- [Python FAQ](https://docs.python.org/3/faq/general.html) — Đã mở mục Python là gì và mục đích sử dụng.
- [Python History and License](https://docs.python.org/3/license.html) — Đã mở lịch sử và giấy phép.
- [Python dis](https://docs.python.org/3/library/dis.html) — Đã mở chú thích bytecode là chi tiết cài đặt CPython.
- [Python Execution Model](https://docs.python.org/3/reference/executionmodel.html) — Đã mở name binding và execution frame.
- [Oracle 21 HotSpot](https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html) — Đã mở giải thích tối ưu môi trường thực thi/tiered compilation.
