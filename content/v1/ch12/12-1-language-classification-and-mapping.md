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
:::summary Tóm tắt 1 phút
Khám phá một ngôn ngữ mới bằng cách ánh xạ các khái niệm đã biết: giá trị, biến, biểu thức, nhánh, lặp, hàm và tập dữ liệu. Bài này đối chiếu Java 21 với Python 3 bằng snippet chạy thật. Phân loại kiểu và mô hình dịch là các trục riêng; không gắn một nhãn “biên dịch” hay “thông dịch” tuyệt đối cho mọi cài đặt.
:::
:::goals Học xong làm được
- Nghiên cứu lịch sử, mục đích, phân loại, điểm mạnh/yếu và ứng dụng của Python.
- Lập bảng Java↔Python đủ lexical, kiểu, biến, toán tử, I/O, nhánh, lặp, hàm, mảng/list.
- Chạy từng snippet và giải thích các chỗ cùng ký hiệu nhưng khác nghĩa.
- Ghi nguồn, phiên bản thử và khai báo AI đúng phạm vi.
:::
:::recall Dùng lại kiến thức
Dịch chương trình [[v1-1-4]], hệ kiểu [[v1-3-4]], truyền giá trị và tham chiếu [[v1-6-2]], mảng [[v1-7-4]].
:::
:::intuition Bức tranh lớn
Đừng bắt đầu bằng học thuộc toàn bộ cú pháp mới. Hỏi “khái niệm tôi dùng trong Java được biểu diễn bằng cách nào ở đây?”. Cùng ý tưởng lặp qua dữ liệu có thể dùng for với chỉ số hoặc for qua từng phần tử, nhưng kiểu số và quy tắc chia cần kiểm riêng.
:::
:::figure v1-12-1-h1
Java có bytecode không có nghĩa kiểu động; Python kiểu động không có nghĩa không tồn tại bước biên dịch.
:::

## 1. Lịch sử, mục đích và nguồn mở

:::definition Lịch sử, mục đích và nguồn mở
Python do Guido van Rossum khởi tạo tại CWI, công bố các bản đầu từ đầu thập niên 1990; bản 0.9.0 thuộc năm 1991 trong lịch sử giấy phép. Python hướng tới mã dễ đọc và lập trình đa dụng; ngày nay dùng cho script tự động hóa, xử lý dữ liệu, backend và giáo dục. Các bản Python phát hành là mã nguồn mở theo lịch sử giấy phép PSF. **Ngôn ngữ** là quy tắc; **implementation** như CPython là phần mềm hiện thực quy tắc đó. Java cũng cần tách đặc tả ngôn ngữ khỏi OpenJDK/Oracle JDK.
:::
:::figure v1-12-1-h2
Hai đường có trung gian nhưng định dạng và bảo đảm khác nhau; không gọi bytecode CPython là bytecode JVM.
:::

## 2. Phân loại trên nhiều trục

:::definition Phân loại trên nhiều trục
Java có kiểm tra kiểu tĩnh, hỗ trợ cấu trúc mệnh lệnh và hướng đối tượng; Java không được mô tả tốt chỉ bằng “thuần OO” vì có kiểu primitive. Python có kiểu động: tên được gắn với đối tượng lúc chạy; đối tượng vẫn có kiểu và phép toán sai kiểu vẫn báo lỗi. Python hỗ trợ thủ tục, OO và nhiều phong cách khác. CPython thường dịch source thành bytecode nội bộ rồi thực thi; Java thường javac→bytecode→JVM với thông dịch/JIT tùy runtime. Các nhãn dịch mô tả quy trình/cài đặt, không quyết định hệ kiểu.
:::

## 3. Từ vựng, cú pháp và dữ liệu

:::definition Từ vựng, cú pháp và dữ liệu
Java dùng `//`, `/*...*/`, dấu chấm phẩy và cặp ngoặc nhọn cho block; Python dùng `#`, dấu hai chấm và thụt lề có ý nghĩa. Tên phân biệt hoa/thường ở cả hai. Java int hữu hạn 32 bit; Python int hỗ trợ số nguyên độ lớn tùy bộ nhớ, không tràn 32 bit như int. Java boolean dùng true/false, Python bool dùng True/False. Python không có char riêng như Java: một ký tự thường biểu diễn bằng str độ dài 1.
:::

## 4. Các điểm khác phải kiểm chứng

:::definition Các điểm khác phải kiểm chứng
Java int `/` cắt về 0; Python `/` trả phép chia thực và `//` làm tròn xuống âm vô cùng. Vì thế -7/3 trong Java là -2 còn -7//3 trong Python là -3. Java String== so tham chiếu, equals so nội dung; Python str== so nội dung, is so đồng nhất. Java array có độ dài cố định; Python list thay đổi độ dài và chứa tham chiếu đối tượng. Python list.append là thêm cuối, không phải phép gán theo chỉ số.
:::

## 5. Bảng ánh xạ bắt buộc

:::definition Bảng ánh xạ bắt buộc
Bảng dưới đây dùng như checklist để nhóm điền thêm snippet và evidence. Mỗi hàng phải có ví dụ chạy ở cả hai phía, không chỉ ghi từ khóa.
:::
| Mục | Java 21 | Python 3 |
|---|---|---|
| Lexical/comment/block | //, {}, ; | #, : , indentation |
| Kiểu số/logic/chuỗi | int, double, boolean, String, char | int, float, bool, str; không char riêng |
| Biến/khai báo | int n=6; | n=6; tên gắn đối tượng |
| Toán tử/biểu thức | &&, &#124;&#124;, !, chia int/ | and, or, not; / và // khác |
| Input/output | Scanner, println, printf | input, print, f-string |
| Rẽ nhánh | if/else if/else | if/elif/else |
| Lặp | while; for; enhanced for | while; for x in iterable |
| Hàm/phương thức | static int f(int n) | def f(n): |
| Mảng/list | int []; ArrayList<Integer> | list; append; len |
| Tham chiếu | Sao chép giá trị tham chiếu | Name binding tới đối tượng |

## 6. Ưu nhược và chọn ứng dụng

:::definition Ưu nhược và chọn ứng dụng
Python ít cú pháp khai báo, thư viện phong phú và thuận tiện thử ý tưởng; đánh đổi là một số lỗi kiểu xuất hiện khi chạy và vòng lặp thuần Python có thể chậm hơn mã native/JIT cho tác vụ tương tự. Java có kiểm tra kiểu sớm, hệ công cụ và runtime rộng, phù hợp ứng dụng backend lâu dài; thường cần nhiều cấu trúc khai báo hơn và môi trường JVM. Không kết luận tốc độ chỉ từ tên ngôn ngữ: workload, thuật toán, implementation và thư viện quyết định. Báo cáo chọn ứng dụng phải nêu tiêu chí cụ thể, nguồn và giới hạn.
:::

## Quy tắc và vì sao đúng

:::theorem Chuyển khái niệm cần giữ ngữ nghĩa, không chỉ cú pháp
**Điều kiện.** Đầu vào, miền kiểu, thứ tự đánh giá, quy ước chia/chỉ số và tác dụng phụ đã được xác định ở cả hai phía.

**Kết luận.** Hai snippet được xem là tương đương cho tác vụ khi cùng ánh xạ input hợp lệ thành output và trạng thái đúng đặc tả; không buộc source phải giống từng dòng.

**Nếu bỏ điều kiện.** Thay Java -7/3 bằng Python -7//3 giữ “chia nguyên” về tên nhưng cho kết quả khác. Thay Java String== bằng Python str== cũng đổi ý nghĩa đồng nhất thành nội dung.
:::
:::proof Giải thích quy tắc
Ý nghĩa của toán tử và kiểu là một phần ngữ nghĩa. Chuyển chương trình phải bảo toàn quan hệ input→output theo hợp đồng; khớp ký hiệu bề ngoài chưa đủ.
:::
:::figure v1-12-1-h3
Input âm làm lộ khác biệt mà ví dụ dương có thể che mất.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chốt ngôn ngữ và implementation/phiên bản sẽ khảo sát; dùng tài liệu chính thức.
2. Tách các trục: lịch sử/mục đích, mô hình dịch, kiểu, paradigm và giấy phép implementation.
3. Lập các hàng ánh xạ trước, chọn input nhỏ có biên.
4. Viết snippet độc lập, dự đoán output rồi chạy cả hai.
5. Ghi khác biệt và tác động; hoàn thành danh sách nguồn, AI declaration và phân công thuyết trình.
:::
:::figure v1-12-1-h4
Chỉ ghi từ khóa vào hai cột chưa chứng minh rằng bạn hiểu hành vi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Lexical và biến có tên {level=1 dang=D1}
So khai báo và phép tăng đơn giản.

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
**Nhận dạng.** So khai báo và phép tăng đơn giản.

**Giải.**

1. Java khai báo kiểu int và kết thúc lệnh bằng; .
2. Python gắn tên vào số nguyên và dùng # cho comment; 18+7=25 ở cả hai.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** Hai bản đều in `25`.
:::

:::
:::example Ví dụ 2 — Kiểu số và logic {level=1 dang=D2}
So biểu thức tính và điều kiện Boolean.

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
**Nhận dạng.** So biểu thức tính và điều kiện Boolean.

**Giải.**

1. Java 9.0 làm phép chia thực; Python/ cũng chia thực.
2. 2.25>2 đúng; cách viết giá trị bool khi in khác nhau.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** Java in 2.25 và true; Python in 2.25 và True.
:::

:::
:::example Ví dụ 3 — Nhập số và xuất kết quả {level=2 dang=D3}
Đọc số 6 rồi in gấp đôi; test input cố định.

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

Input thử: `6`.

:::solution 
**Nhận dạng.** Đọc số 6 rồi in gấp đôi; test input cố định.

**Giải.**

1. Java Scanner phân tích token thành int.
2. Python input trả str, phải int(...) trước phép nhân số.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** Hai bản đều in `12`.
:::

:::
:::example Ví dụ 4 — Rẽ nhánh có biên {level=2 dang=D4}
Phân loại số 0 là không âm.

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
**Nhận dạng.** Phân loại số 0 là không âm.

**Giải.**

1. Điều kiện 0<0 sai.
2. Hai bản chọn nhánh else; Python block được xác định bằng thụt lề.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** `nonnegative`.
:::

:::
:::example Ví dụ 5 — Lặp cùng miền nửa kín {level=2 dang=D5}
Tính tổng các số 1 đến 4.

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
**Nhận dạng.** Tính tổng các số 1 đến 4.

**Giải.**

1. Java i nhận 1, 2, 3, 4; Python range(1, 5) cũng bỏ 5.
2. Tổng 1+2+3+4=10.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** `10`.
:::

:::
:::example Ví dụ 6 — Hàm có tham số và trả về {level=2 dang=D6}
Chuyển phút sang giây bằng hàm riêng.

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
**Nhận dạng.** Chuyển phút sang giây bằng hàm riêng.

**Giải.**

1. Đưa 7 vào tham số minutes.
2. Nhân 60 cho 420; return đưa kết quả về người gọi.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** `420`.
:::

:::
:::example Ví dụ 7 — Mảng và danh sách {level=2 dang=D7}
Lưu số phút rồi tổng hợp và thêm một mục vào list.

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
**Nhận dạng.** Lưu số phút rồi tổng hợp và thêm một mục vào list.

**Giải.**

1. Mảng Java hai phần tử có tổng 25 và độ dài cố định.
2. ArrayList/Python list có thể thêm 5; số phần tử lúc sau là 3.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** Tổng ban đầu `25`, số mục sau thêm `3`.
:::

:::
:::example Ví dụ 8 — Chia nguyên âm không thể dịch máy móc {level=3 dang=D8}
Thử input âm để kiểm ngữ nghĩa của phép chia.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(-7 / 3);
```

Bản Python 3 tương ứng:

```python
print(-7 // 3)
```

:::solution 
**Nhận dạng.** Thử input âm để kiểm ngữ nghĩa của phép chia.

**Giải.**

1. Java int chia cắt về 0 nên -2.
2. Python// làm tròn xuống nên -3; biểu thức không tương đương.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** Java `-2`, Python `-3`.
:::

:::
:::example Ví dụ 9 — Bí danh và sửa đối tượng {level=3 dang=D9}
Dự đoán alias của tập dữ liệu có đổi cùng không.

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
**Nhận dạng.** Dự đoán alias của tập dữ liệu có đổi cùng không.

**Giải.**

1. b=a cùng trỏ mảng; sửa ô 0 qua b làm a[0]=9.
2. Gán b sang mảng/list mới chỉ đổi tên b; a vẫn giữ đối tượng cũ.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** Cả hai bản in `9` rồi `9`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Kiểu động nghĩa giá trị không có kiểu. **Đúng:** Đối tượng vẫn có kiểu; thời điểm kiểm phép toán khác Java.
- **Sai:** Python list là mảng Java đổi tên. **Đúng:** Xét độ dài thay đổi, kiểu phần tử và thao tác.
- **Sai:** Giống output dương thì mọi input đều tương đương. **Đúng:** Thử số âm, 0, rỗng và lỗi kiểu.
- **Sai:** Mã nguồn mở của implementation là tính chất cú pháp. **Đúng:** Tách giấy phép phần mềm khỏi đặc tả ngôn ngữ.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Tĩnh / động | Thời điểm ràng buộc và kiểm kiểu, không phải compiled/interpreted. |
| Java / CPython bytecode | Hai định dạng và runtime khác; không chạy chéo. |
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
| implementation | bản cài đặt ngôn ngữ |
| dynamic typing | định kiểu động |
| static typing | định kiểu tĩnh |
| multi-paradigm | đa mô hình lập trình |
| name binding | gắn tên với đối tượng |
| construct mapping | ánh xạ cấu trúc |
| open source | mã nguồn mở |

## Tự kiểm tra

:::quiz Câu 1
Python kiểu động nghĩa 2+"x" luôn hợp lệ phải không?

:::answer Không
Đối tượng có kiểu; phép cộng số với str không được ngầm chấp nhận như nối String của Java.
:::

:::
:::quiz Câu 2
Java for i<4 tương ứng range(4) gồm các giá trị nào?

:::answer 0, 1, 2, 3 nếu bắt đầu 0
Mốc 4 bị loại, không chạy đến 4.
:::

:::
:::quiz Câu 3
Có thể gọi mọi Python implementation là CPython không?

:::answer Không
CPython chỉ là một implementation; JIT/bytecode có thể khác.
:::

:::
:::quiz Câu 4
Java -7/3 có bằng Python -7//3 không?

:::answer Không
Một bên cắt về 0, bên kia floor; input âm là phản ví dụ.
:::

:::
:::quiz Câu 5
Python list b=a rồi b [0]=9 có thể đổi a không?

:::answer Có
Hai tên đang cùng gắn với đối tượng list, khác với chỉ gán b sang list mới.
:::

:::
:::quiz Câu 6
Workshop có trọng số riêng rõ trong bảng chấm không?

:::answer Không
Syllabus có hoạt động nhưng không tách phần trăm, không tự cộng thêm vào tổng.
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
- [Oracle 21 HotSpot](https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html) — Đã mở giải thích tối ưu runtime/tiered compilation.
