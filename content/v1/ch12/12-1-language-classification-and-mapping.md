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
:::recall Nhớ lại một chút
Nếu quên kiểu dữ liệu hoặc cách chạy Java, xem [[v1-1-4]] và [[v1-3-4]]. Cách truyền tham số và xử lý mảng ở [[v1-6-2]]/[[v1-7-4]] sẽ giúp bạn hiểu nhiều ví dụ Python.
:::
:::intuition Hiểu bằng một tình huống gần gũi
Hãy coi việc học Python như sang một căn bếp mới. Bạn vẫn cần đo, trộn và nấu, nhưng nút bấm và đồ đựng có thể khác. Biết ý tưởng “lặp qua từng phần tử” sẽ giúp bạn nhận ra nó dù Java và Python viết bằng hai cách khác nhau.
:::
:::figure v1-12-1-h1
Mỗi ô là một câu hỏi riêng: chạy thế nào, kiểm kiểu khi nào, tổ chức chương trình ra sao. Không suy câu này từ câu kia.
:::

## 1. Biết một chút về Python trước khi dùng

:::definition Biết một chút về Python trước khi dùng
Python do Guido van Rossum khởi tạo tại CWI; các bản đầu xuất hiện vào đầu thập niên 1990, với bản 0.9.0 trong năm 1991. Ngôn ngữ này hướng tới mã dễ đọc và việc lập trình đa dụng. Bạn thường gặp nó trong tự động hóa, xử lý dữ liệu, ứng dụng máy chủ và dạy học. Các bản Python được phát hành dưới giấy phép mã nguồn mở trong lịch sử giấy phép của Python.

Cần phân biệt ngôn ngữ với phần mềm dùng để chạy nó. Python là bộ quy tắc; CPython là một bản cài đặt (bản cài đặt) thực hiện những quy tắc ấy. Tương tự, Java là ngôn ngữ, còn OpenJDK hay Oracle JDK là bộ phần mềm cụ thể bạn cài trên máy.
:::
:::figure v1-12-1-h2
Java và CPython đều có các bước trung gian nhưng là hai đường riêng. Bytecode của chúng không chạy thay cho nhau.
:::

## 2. So sánh từng câu hỏi, không dán một nhãn cho tất cả

:::definition So sánh từng câu hỏi, không dán một nhãn cho tất cả
Hãy hỏi riêng: kiểu được kiểm lúc nào, mã đi qua những bước chạy nào, chương trình thường tổ chức ra sao và phần mềm chạy nó có giấy phép gì. Một câu trả lời không tự quyết câu còn lại.

Java kiểm kiểu tĩnh: compiler biết kiểu biến/biểu thức trước khi chạy. Python kiểm nhiều phép tương thích khi thực hiện; tên có thể gắn với đối tượng kiểu khác nhưng đối tượng vẫn có kiểu. Cả hai hỗ trợ viết các bước lệnh; Java tổ chức qua lớp, còn Python còn thuận tiện cho các hàm và nhiều phong cách khác. CPython thường dịch sang bytecode riêng rồi thực thi; Java thường đi từ javac tới bytecode rồi JVM, có thể thông dịch/JIT. Không lấy nhãn “có bytecode” để suy ra “kiểu động”.
:::

## 3. Nhìn một dòng mã và cách chia khối

:::definition Nhìn một dòng mã và cách chia khối
Trong Java, bạn quen với `//`, dấu chấm phẩy và ngoặc nhọn. Python dùng `#` để chú thích và dùng dấu hai chấm cùng thụt lề để chia khối. Viết sai thụt lề có thể làm mã không chạy hoặc làm thay khối lệnh. Tên đều phân biệt hoa/thường.

Java int có miền 32 bit; Python int có thể lớn hơn tùy bộ nhớ, nên không tràn ở đúng mốc int của Java. Java viết true/false, Python viết True/False. Python thường dùng chuỗi dài 1 cho một ký tự chứ không có kiểu char riêng tương ứng Java.
:::

## 4. Cùng dấu chia nhưng có thể khác kết quả

:::definition Cùng dấu chia nhưng có thể khác kết quả
Với số âm, hãy thật sự thử thay vì đoán. Java `-7/3` với int cho -2 vì cắt phần lẻ về 0. Python `-7//3` cho -3 vì lấy phía thấp hơn; `/` của Python là phép chia thực.

So chuỗi cũng cần chú ý: Java dùng equals để so nội dung, còn == so tham chiếu. Python dùng == cho nội dung chuỗi, is cho đồng nhất đối tượng. Mảng Java có độ dài cố định, còn danh sách Python (list) có thể thêm/bớt; append là thêm một mục cuối, không thay ô đang có.
:::

## 5. Lập một bảng để học không bỏ sót

:::definition Lập một bảng để học không bỏ sót
Mỗi hàng trong bảng dưới là một việc bạn cần thử: ghi chú, tạo biến, tính toán, đọc/in, rẽ nhánh, lặp, viết hàm hoặc xử lý tập dữ liệu. Bắt đầu bằng một dữ liệu thật nhỏ, viết mã ở cả hai ngôn ngữ rồi dự đoán trước khi chạy.

Bảng đối chiếu cấu trúc (construct mapping) không chỉ là hai cột từ khóa. Bên cạnh mỗi cặp, hãy ghi kết quả thử và một điều khác cần nhớ, như chia số âm hoặc cách so chuỗi. Nếu nhóm được giao ngôn ngữ khác, thay cột Python bằng tài liệu chính thức của ngôn ngữ ấy.
:::
| Mục | Java 21 | Python 3 |
|---|---|---|
| Lexical/comment/block | //, {}, ; | #, : , indentation |
| Kiểu số/logic/chuỗi | int, double, boolean, String, char | int, float, bool, str; không char riêng |
| Biến/khai báo | int n=6; | n=6; tên gắn đối tượng |
| Toán tử/biểu thức | &&, &#124;&#124;, !, chia int/ | and, or, not; / và // khác |
| dữ liệu vào/ra | Scanner, println, printf | dữ liệu đầu vào, print, f-string |
| Rẽ nhánh | if/else if/else | if/elif/else |
| Lặp | while; for; enhanced for | while; for x in iterable |
| Hàm/phương thức | static int f(int n) | def f(n): |
| Mảng/list | int []; ArrayList<Integer> | list; append; len |
| Tham chiếu | Sao chép giá trị tham chiếu | Name binding tới đối tượng |

## 6. Chọn công cụ theo việc mình cần làm

:::definition Chọn công cụ theo việc mình cần làm
Nếu cần thử nhanh một ý tưởng hoặc làm một đoạn tự động hóa nhỏ, Python thường ít dòng khai báo và có nhiều thư viện. Nhưng một số lỗi kiểu chỉ lộ khi chạy; vòng lặp viết thuần Python cũng có thể chậm hơn cách làm khác cho cùng công việc.

Java có kiểm kiểu sớm và bộ công cụ rộng, thường hợp với ứng dụng máy chủ phát triển lâu dài; đổi lại có thể cần nhiều phần khai báo và môi trường JVM. Không nói một ngôn ngữ luôn nhanh hoặc luôn tốt hơn. Hãy nêu việc cần làm, thuật toán, thư viện, bản cài đặt và điều bạn chưa đo.
:::

## Quy tắc và vì sao đúng

:::theorem Dịch ý tưởng, đừng chỉ thay từ khóa
**Khi nào dùng được?** Bạn đã chốt cùng yêu cầu, đầu vào và cách hiểu về phép chia, kiểu số, chỉ số, thứ tự tính và các thay đổi lên dữ liệu ở hai phía.

**Điều bạn có thể kết luận.** Hai đoạn mã giải cùng việc khi chúng cho kết quả và trạng thái đúng yêu cầu trên dữ liệu đang xét. Chúng không cần giống nhau từng dòng.

**Thử bỏ một điều kiện xem sao.** Thay Java -7/3 bằng Python -7//3 chỉ vì cùng được gọi là “chia nguyên” sẽ cho kết quả khác. Thay Java String== bằng Python str== cũng đổi điều đang được so sánh.
:::
:::proof Vì sao cách này đúng?
Khi đọc đề “cộng các số”, điều quan trọng là những số nào được cộng và kết quả cần có. Từ khóa chỉ là cách viết các bước đó. Nếu ý nghĩa của phép chia hoặc kiểu số thay đổi, cùng ký hiệu cũng có thể làm chương trình giải một việc khác.
:::
:::figure v1-12-1-h3
Hãy so ngay -7 chia 3: đây là lý do bạn phải hiểu quy tắc, không chỉ chép dấu chia.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Chọn rõ ngôn ngữ và bản phần mềm sẽ chạy; mở tài liệu chính thức.
2. Ghi riêng lịch sử/mục đích, cách chạy, kiểu dữ liệu, phong cách lập trình và giấy phép.
3. Lập các hàng đối chiếu; mỗi hàng chọn một dữ liệu nhỏ, có thêm ca ở biên.
4. Viết, dự đoán và chạy đoạn mã ở hai phía; ghi lại chỗ khác.
5. Hoàn thiện nguồn, phân công giải thích và khai báo việc dùng AI nếu có.
:::
:::figure v1-12-1-h4
Mỗi hàng đối chiếu cần một dữ liệu cụ thể, hai đoạn mã đã chạy và lời giải thích về kết quả.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Viết biến và chú thích theo hai cách {level=1 dang=D1}
Bạn có 18 phút học, học thêm 7 phút. Java và Python sẽ viết ra sao?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int studyMinutes = 18; // tên có ý nghĩa

studyMinutes += 7;

System.out.print(studyMinutes);
```

Bản Python 3 tương ứng:

```python
study_minutes = 18  # tên có ý nghĩa
study_minutes += 7
print(study_minutes)
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
double ratio = 9.0 / 4;

boolean ready = ratio > 2;

System.out.println(ratio);

System.out.print(ready);
```

Bản Python 3 tương ứng:

```python
ratio = 9 / 4
ready = ratio > 2
print(ratio)
print(ready)
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner sc = new Scanner("6\n");

int n = sc.nextInt();

System.out.print(n * 2);
```

Bản Python 3 tương ứng:

```python
n = int(input())
print(n * 2)
```

dữ liệu đầu vào thử: `6`.

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 0;

if (n < 0) System.out.print("negative");
else System.out.print("nonnegative");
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int total = 0;

for (int i = 1; i < 5; i++) total += i;

System.out.print(total);
```

Bản Python 3 tương ứng:

```python
total = 0
for i in range(1, 5):
    total += i
print(total)
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 10, 15 };

int s = 0;

for (int x : a) s += x;

ArrayList<Integer> list = new ArrayList<>();

list.add(10);

list.add(15);

list.add(5);

System.out.println(s);

System.out.print(list.size());
```

Bản Python 3 tương ứng:

```python
a = [10, 15]
print(sum(a))
a.append(5)
print(len(a))
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(-7 / 3);
```

Bản Python 3 tương ứng:

```python
print(-7 // 3)
```

:::solution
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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 4, 6 };

int[] b = a;

b[0] = 9;

System.out.println(a[0]);

b = new int[] { 1 };

System.out.print(a[0]);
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
**Cùng đọc mã.** Tách sửa một ô của đối tượng với gán lại tên tới đối tượng khác.

1. Ban đầu a và b cùng tới tập [4,6]. Sửa b[0]=9 làm tập chung thành [9,6].
2. Gán b sang tập [1] mới chỉ đổi nơi b trỏ tới.
3. a vẫn chỉ tập cũ có ô đầu 9, nên hai lần đọc a[0] đều in 9.

**Tự đối chiếu.** Vẽ hai mũi tên trước và sau từng lệnh; ý tưởng này dùng được ở cả hai ngôn ngữ.

**Đáp số.** Cả hai bản in `9` rồi `9`.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-12-2]].
:::

## Bảng quy tắc và công thức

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

## Nguồn đối chiếu

- [Python Tutorial §3](https://docs.python.org/3/tutorial/introduction.html) — Đã mở biến, số, chuỗi và list.
- [Python Tutorial §4](https://docs.python.org/3/tutorial/controlflow.html) — Đã mở if/elif, for/range và hàm.
- [Python Tutorial §5](https://docs.python.org/3/tutorial/datastructures.html) — Đã mở các thao tác list.
- [Python FAQ](https://docs.python.org/3/faq/general.html) — Đã mở mục Python là gì và mục đích sử dụng.
- [Python History and License](https://docs.python.org/3/license.html) — Đã mở lịch sử và giấy phép.
- [Python dis](https://docs.python.org/3/library/dis.html) — Đã mở chú thích bytecode là chi tiết cài đặt CPython.
- [Python Execution Model](https://docs.python.org/3/reference/executionmodel.html) — Đã mở name binding và execution frame.
- [Oracle 21 HotSpot](https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html) — Đã mở giải thích tối ưu môi trường thực thi/tiered compilation.
