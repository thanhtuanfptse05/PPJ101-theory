---
id: v1-3-5
section: "3.5"
vol: 1
chapter: 3
title: Conceptual Machine Model
titleVi: Stack, heap, tham chiếu và thu gom rác
sessions: [16]
clo: [CLO2, CLO3]
exams: [PT1, PE]
tag: core
prereq: [v1-3-4]
next: [v1-4-1]
---

# 3.5 Stack, heap, tham chiếu và thu gom rác (Conceptual Machine Model)

:::summary Tóm tắt 1 phút
Mô hình máy khái niệm giúp bạn giải thích trạng thái khi chương trình chạy. Mỗi lời gọi có một frame riêng trên call stack; đối tượng và mảng được biểu diễn trên heap. Biến nguyên thủy giữ giá trị trực tiếp, còn biến tham chiếu giữ giá trị dùng để đi tới đối tượng. Phép gán và truyền tham số luôn sao chép giá trị; mất một tham chiếu không có nghĩa đối tượng được thu gom ngay.
:::
:::goals Học xong làm được
- Vẽ call stack, frame, heap và mũi tên tham chiếu tại một thời điểm.
- Phân biệt sao chép giá trị, aliasing, mutation và gán lại tham chiếu.
- Xác định đối tượng còn reachable và nêu đúng giới hạn của kết luận về GC.
:::
:::recall Dùng lại kiến thức
Biến ở [[v1-3-1]] và String bất biến ở [[v1-3-3]]. Chi tiết tham số và đệ quy sẽ dùng lại mô hình này ở [[v1-6-2]] và [[v1-6-4]].
:::
:::intuition Bức tranh lớn
Call stack giống chồng phiếu công việc đang làm: phiếu mới nhất ở trên cùng. Heap giống kho các đồ vật mà nhiều phiếu có thể cùng chỉ tới. Bỏ một phiếu không nhất thiết làm đồ vật mất đi; nếu phiếu khác vẫn giữ đường tới đồ vật, chương trình vẫn có thể dùng nó.
:::
:::figure v1-3-5-h1
x=7 là giá trị trong frame main; a giữ giá trị tham chiếu tới mảng h1. Các phần tử mảng thuộc trạng thái đối tượng.
:::

## 1. Frame và call stack

:::definition Frame và call stack
Mỗi luồng có JVM stack riêng chứa các frame. Khi gọi một phương thức, một frame mới được tạo để giữ tham số, biến cục bộ và thông tin phục vụ thực thi. Trong mô hình JVM, frame còn có operand stack. Khi lời gọi hoàn tất, frame được bỏ; nếu hoàn tất bình thường, luồng tiếp tục ở nơi gọi và nhận giá trị trả về nếu có. Sơ đồ môn học vẽ main ở đáy, lời gọi đang thực hiện ở trên. Mỗi lần gọi đệ quy có frame riêng.
:::
:::figure v1-3-5-h2
p và a là hai ô biến ở hai frame khác nhau nhưng cùng trỏ h1. Lệnh p[0]=9 sửa phần tử của đối tượng dùng chung.
:::

## 2. Heap, đối tượng và giá trị tham chiếu

:::definition Heap, đối tượng và giá trị tham chiếu
Heap là vùng dữ liệu runtime dùng cho đối tượng và mảng trong đặc tả JVM. Biến tham chiếu (reference variable) không chứa toàn bộ đối tượng; nó giữ một giá trị tham chiếu hoặc null. Trong hình, h1 và h2 là nhãn nhận diện đối tượng, không phải địa chỉ vật lý có thể in ra. Field nguyên thủy là một phần trạng thái của đối tượng trên heap trong mô hình, nên không phát biểu “mọi giá trị nguyên thủy đều nằm trên stack”.
:::

## 3. Truyền giá trị và aliasing

:::definition Truyền giá trị và aliasing
Lệnh b=a sao chép giá trị hiện tại của a. Với int, giá trị là một số; với mảng/đối tượng, giá trị được chép là tham chiếu. Tham số cũng nhận bản sao giá trị của đối số. Hai biến có thể cùng trỏ một đối tượng (aliasing), nên thay đổi nội dung đối tượng được nhìn thấy qua cả hai biến. Gán lại tham số tới đối tượng mới chỉ đổi ô tham số trong frame của lời gọi, không gán lại biến của người gọi.
:::

## 4. Reachability và thu gom rác

:::definition Reachability và thu gom rác
Một đối tượng còn reachable khi vẫn có đường tham chiếu từ các gốc sống mà GC xét, chẳng hạn tham chiếu trong frame đang hoạt động hoặc static field. Nếu không còn đường tới đối tượng từ các gốc đó, nó có thể đủ điều kiện thu gom. Không được kết luận nó bị xóa ngay hoặc System.gc() bảo đảm một thời điểm cụ thể. String literal có thể được intern/chia sẻ; chỉ đặt một biến String bằng null không đủ để khẳng định đối tượng literal đã unreachable.
:::

## 5. Quản lý bộ nhớ tự động và thủ công

:::definition Quản lý bộ nhớ tự động và thủ công
Java và các implementation Python phổ biến có quản lý bộ nhớ tự động, nhưng chi tiết thực hiện có thể khác. Trong mô hình cấp phát động C cơ bản, vùng nhớ lấy bằng malloc thường cần free tương ứng do chương trình quản lý; free quá sớm hoặc quên free gây các lớp lỗi khác. GC giảm công việc thu hồi bộ nhớ đối tượng nhưng không ngăn việc giữ tham chiếu không còn cần thiết, gây lãng phí bộ nhớ về logic. Tài nguyên như file vẫn cần được đóng đúng hợp đồng.
:::

## 6. Giới hạn của sơ đồ khái niệm

:::definition Giới hạn của sơ đồ khái niệm
Stack/heap trong bài là mô hình để suy luận đúng ngữ nghĩa, không cam kết bố trí vật lý từng byte. JVM/JIT có thể inline phương thức, dùng escape analysis hoặc tối ưu khác mà vẫn giữ hành vi được phép. Mỗi sơ đồ phải ghi thời điểm đang xét, các frame đang hoạt động và ai còn giữ đường tới đối tượng. Không dùng hình để suy địa chỉ vật lý hoặc bảo đảm thời điểm GC.
:::

## Quy tắc và vì sao đúng

:::theorem Sao chép tham chiếu không phải sao chép đối tượng
**Điều kiện.** a và b nhận tham chiếu tới cùng đối tượng sau b=a. Một thao tác sửa field hoặc phần tử của đối tượng đó; các biến vẫn giữ tham chiếu tương ứng.

**Kết luận.** Cả a và b quan sát cùng trạng thái đối tượng đã sửa. Nếu chỉ gán lại a sang đối tượng khác, b vẫn giữ tham chiếu cũ.

**Nếu bỏ điều kiện.** Với int a=3,b=a rồi a=5, b vẫn bằng 3 vì giá trị được chép là số nguyên. Với String bất biến, toUpperCase không sửa trực tiếp đối tượng cũ.
:::
:::proof Giải thích quy tắc
Hai giá trị tham chiếu cùng dẫn tới đối tượng h1. Thay state bên trong h1 được thấy qua mọi đường vẫn tới h1. Gán một đường mới cho a chỉ đổi ô biến a, không di chuyển các đường khác.
:::
:::figure v1-3-5-h3
Sau b=new int[]{8}, a vẫn tới h1 còn b tới h2. Đây là đổi tham chiếu của b, không sửa nội dung h1.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chọn một thời điểm cụ thể để dừng chương trình và vẽ trạng thái.
2. Vẽ một frame cho mỗi lời gọi đang hoạt động.
3. Ghi giá trị nguyên thủy trực tiếp trong ô biến; mỗi lần new tạo một đối tượng mới về mặt ngữ nghĩa.
4. Vẽ mũi tên từ biến/field tham chiếu tới đối tượng; null không có mũi tên tới đối tượng.
5. Khi mutation, đổi state của đối tượng. Khi reassignment, đổi giá trị hoặc mũi tên của đúng ô biến.
6. Theo các đường từ gốc sống. Chỉ kết luận đủ điều kiện GC khi không còn đường tới đối tượng; không hứa thu gom ngay.
:::
:::figure v1-3-5-h4
a=null chưa làm h1 đủ điều kiện GC vì b còn trỏ h1. Chỉ sau b=null, và nếu không có gốc khác giữ h1, nó mới có thể được thu gom.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Bản sao số nguyên {level=2 dang=D1}
Thực hiện a=4, b=a rồi b=9.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 4,
    b = a;

b = 9;

System.out.print(a + " " + b);
```

:::solution 
**Nhận dạng.** Giá trị primitive được sao chép vào hai ô biến độc lập.

**Giải.**

1. Sau khai báo có a=4 và b=4.
2. Gán b=9 chỉ đổi b, không đổi a.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** a bằng `4`, b bằng `9`.
:::

:::
:::example Ví dụ 2 — Hai alias của một mảng {level=2 dang=D2}
a={2,6}; b=a; sau đó b[0]=7.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 6 };

int[] b = a;

b[0] = 7;

System.out.print(a[0] + " " + b[0]);
```

:::solution 
**Nhận dạng.** a và b giữ hai bản sao tham chiếu tới cùng mảng.

**Giải.**

1. Vẽ cả hai mũi tên tới h1.
2. Sửa h1[0] thành 7; đọc qua a hay b đều đến cùng ô.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** a[0] và b[0] cùng bằng `7`.
:::

:::
:::example Ví dụ 3 — Gán lại tham chiếu {level=2 dang=D3}
a={3}; b=a; sau đó b=new int[]{8}.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3 };

int[] b = a;

b = new int[] { 8 };

System.out.print(a[0] + " " + b[0]);
```

:::solution 
**Nhận dạng.** Reassignment đổi mũi tên của b, không sửa mảng cũ.

**Giải.**

1. b chuyển tới đối tượng mới h2 có phần tử 8.
2. a vẫn giữ đường tới h1 có phần tử 3.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `3` và `8`.
:::

:::
:::example Ví dụ 4 — Tham số int {level=2 dang=D4}
change nhận một int rồi gán tham số thành 99. Biến của người gọi có đổi không?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void change(int x) {
    x = 99;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 5;

change(n);

System.out.print(n);
```

:::solution 
**Nhận dạng.** Tham số là ô local nhận bản sao của giá trị đối số.

**Giải.**

1. n của người gọi bằng 5; x trong change nhận bản sao 5.
2. Gán x=99 chỉ đổi x trong frame change.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** Biến n của người gọi vẫn bằng `5`.
:::

:::
:::example Ví dụ 5 — Tham số mảng: sửa rồi gán lại {level=2 dang=D5}
change(p) sửa ô 0 thành 9 rồi cho p trỏ mảng mới.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void change(int[] p) {
    p[0] = 9;
    p = new int[] { 4 };
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 1 };

change(a);

System.out.print(a[0]);
```

:::solution 
**Nhận dạng.** Phân biệt mutation của đối tượng chung và reassignment của tham số.

**Giải.**

1. Ban đầu p và a cùng tới h1; p[0]=9 làm h1 đổi.
2. p=new int[]{4} chỉ gán lại ô local p, không gán lại a.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** a[0] bằng `9`.
:::

:::
:::example Ví dụ 6 — Đặt một alias thành null {level=2 dang=D6}
a={6}; b=a; a=null; sau đó đọc b[0].

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 6 };

int[] b = a;

a = null;

System.out.print(b[0]);
```

:::solution 
**Nhận dạng.** Mất một đường không có nghĩa mất mọi đường tới đối tượng.

**Giải.**

1. a không còn tham chiếu tới h1.
2. b vẫn tới h1 nên vẫn đọc được phần tử 6.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `6`; không kết luận h1 đã được GC sau a=null.
:::

:::
:::example Ví dụ 7 — Mỗi lời gọi có frame riêng {level=2 dang=D7}
main gọi f(3); f gọi g(3) rồi cộng 1.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int g(int y) {
    return y * 2;
}

static int f(int x) {
    return g(x) + 1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(f(3));
```

:::solution 
**Nhận dạng.** Theo dõi frame và đường trả giá trị của lời gọi lồng nhau.

**Giải.**

1. f giữ x=3; g giữ y=3 và trả 6.
2. g hoàn tất; f nhận 6, cộng 1 rồi trả 7 về người gọi.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `7`. Ở điểm gọi sâu nhất, sơ đồ có frame người gọi, f và g.
:::

:::
:::example Ví dụ 8 — Gọi phương thức qua null {level=2 dang=D8}
String s=null; sau đó gọi s.length().

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = null;

System.out.print(s.length());
```

:::solution 
**Nhận dạng.** Không có đối tượng nhận cho một lời gọi instance.

**Giải.**

1. s giữ giá trị null, không trỏ một String.
2. Gọi length qua null phát sinh ngoại lệ trước khi in độ dài.

**Kiểm tra.** Dự đoán theo quy tắc Java, sau đó biên dịch và chạy đúng đoạn mã trong bài để đối chiếu. Kết quả được kiểm bởi file verify của bài; không thay phép toán Java bằng mô phỏng JavaScript.

**Đáp số.** `NullPointerException`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Mọi giá trị nguyên thủy đều ở trên stack. **Đúng:** Field và phần tử nguyên thủy có thể thuộc trạng thái đối tượng trên heap trong mô hình.
- **Sai:** Java truyền tham chiếu theo nghĩa hàm gán lại được biến của người gọi. **Đúng:** Java luôn truyền giá trị; giá trị được sao chép có thể là tham chiếu.
- **Sai:** Gán null là đối tượng bị GC ngay. **Đúng:** Xét mọi đường reachable, rồi chỉ kết luận đủ điều kiện thu gom.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Biến tham chiếu / đối tượng | Ô giữ giá trị dẫn tới đối tượng / thực thể có trạng thái. |
| Mutation / reassignment | Đổi trạng thái đối tượng / đổi giá trị trong ô biến. |
| Frame kết thúc / đối tượng không còn reachable | Kết thúc lời gọi / không còn đường từ mọi gốc sống. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-4-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Quy tắc | Mô hình |
|---|---|
| Gán và truyền tham số | Luôn sao chép giá trị |
| new | Tạo đối tượng mới về mặt ngữ nghĩa |
| Aliasing | Nhiều tham chiếu cùng tới một đối tượng |
| GC | Unreachable → có thể đủ điều kiện thu gom, không bảo đảm ngay |
| Local primitive | Vẽ giá trị trực tiếp trong frame |
| Field/phần tử mảng | Thuộc trạng thái đối tượng |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| call stack | ngăn xếp lời gọi |
| stack frame | khung ngăn xếp |
| heap | vùng nhớ đối tượng |
| reference | tham chiếu |
| aliasing | dùng chung đối tượng qua bí danh |
| reachability | khả năng đi tới từ gốc sống |
| garbage collection | thu gom rác |
| pass by value | truyền theo giá trị |

## Tự kiểm tra

:::quiz Câu 1
b=a với mảng có sao chép mọi phần tử không?

:::answer Không
Nó sao chép giá trị tham chiếu; không tự nhân đôi đối tượng mảng.
:::

:::
:::quiz Câu 2
a={2}; b=a; b[0]++; thì a[0] bằng bao nhiêu?

:::answer 3
Hai alias cùng tới một mảng; mutation được nhìn thấy qua cả hai biến.
:::

:::
:::quiz Câu 3
Gán lại p trong phương thức có đổi biến tham chiếu của người gọi không?

:::answer Không
p giữ bản sao giá trị tham chiếu. Gán lại p khác với sửa đối tượng mà p đang trỏ tới.
:::

:::
:::quiz Câu 4
Đối tượng có được thu gom ngay khi một biến ra khỏi phạm vi không?

:::answer Không bảo đảm
Đối tượng có thể còn alias hoặc gốc khác giữ. Ngay cả khi unreachable, thời điểm thu gom vẫn không được hứa.
:::

:::
:::quiz Câu 5
Mọi int đều phải vẽ trên stack có đúng không?

:::answer Không
Một int field hoặc phần tử mảng thuộc trạng thái đối tượng trên heap trong mô hình khái niệm.
:::

:::
:::quiz Câu 6
Một lời gọi phương thức mới có frame riêng không?

:::answer Có trong mô hình JVM
Mỗi lần gọi được biểu diễn riêng. Tối ưu bố trí vật lý của JIT không đổi ý nghĩa mà sơ đồ giải thích.
:::

:::

## Nguồn đối chiếu

- [JVMS21 §2.5–2.6](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Primitive/reference](https://java-programming.mooc.fi/part-5/3-primitive-and-reference-variables/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 5.2](https://math.hws.edu/javanotes/c5/s2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
