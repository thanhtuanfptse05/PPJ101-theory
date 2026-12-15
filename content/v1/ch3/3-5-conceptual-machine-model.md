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

## Thử ngay · Hai người xem một bảng điểm

Một bảng điểm có hai ô. Bạn An mở bảng rồi gửi cho Bình xem. Nếu Bình sửa ô đầu, khi An đọc lại sẽ thấy 7 hay 9?

```java
public class Main {

    public static void main(String[] args) {
        int[] an = { 7, 8 };
        int[] binh = an;
        binh[0] = 9;
        System.out.println(an[0]);
    }
}
```

```text
9
```

1. `int[]` cho biết đây là một dãy số nguyên, gọi là mảng. `an[0]` là ô đầu của dãy, ban đầu giữ 7.
2. `binh = an` cho Bình đường tới đúng bảng An đang dùng. Hiện có hai tên nhưng chỉ một bảng.
3. Bình sửa ô đầu của bảng chung thành 9. An mở cùng ô đó nên cũng thấy 9.

**Thử sửa.** Đổi `int[] binh = an;` thành `int[] binh = an.clone();`. Bạn đoán màn hình sẽ in gì?

```text
7
```

`clone()` tạo một mảng riêng và chép hai số sang đó. Bình sửa bản của mình nên ô đầu bên An vẫn là 7. Với mảng chứa đối tượng, cách chép này vẫn chia sẻ các đối tượng bên trong.

:::summary Tóm tắt 1 phút
Hãy vẽ riêng ô biến và thứ nó dẫn tới. Mỗi lần gọi hàm có các ô biến riêng nhưng nhiều ô có thể cùng dẫn tới một đối tượng. Sơ đồ sẽ giúp bạn đoán thay đổi nào nhìn thấy được sau khi hàm chạy xong.
:::
:::goals Học xong làm được
- Vẽ biến, mảng và mũi tên giữa chúng.
- Phân biệt sửa một ô trong mảng với đổi sang mảng khác.
- Biết khi nào một đối tượng có thể được dọn khỏi bộ nhớ.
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

## 1. Máy nhớ mình đang làm dở ở đâu?

:::definition Máy nhớ mình đang làm dở ở đâu?
Khi `main` nhờ một phương thức tính giúp, hãy vẽ thêm một khung phía trên `main`. Khung (frame) chứa tham số, biến riêng và thông tin để thực hiện lời gọi. Máy ảo còn có chỗ tạm giữ các giá trị đang tính trong khung (operand stack).

Các khung xếp chồng thành ngăn xếp lời gọi (call stack). Mỗi luồng có ngăn xếp riêng. Gọi lại cùng phương thức vẫn có khung mới. Khi phương thức xong, bỏ khung trên cùng. Nếu hoàn thành bình thường, nơi gọi làm tiếp và nhận kết quả nếu có.
:::
:::figure v1-3-5-h2
p và a là hai ô biến ở hai frame khác nhau nhưng cùng trỏ h1. Lệnh p[0]=9 sửa phần tử của đối tượng dùng chung.
:::

## 2. Mảng nằm đâu trong hình?

:::definition Mảng nằm đâu trong hình?
Vẽ mảng của An thành một hình riêng trong vùng chứa đối tượng (heap). Đặt nhãn `h1` cho dễ gọi. Đây là tên trên giấy, không phải địa chỉ bộ nhớ. Vẽ mũi tên từ ô `an` tới `h1`.

Mũi tên biểu diễn **tham chiếu** (reference). Một ô tham chiếu có thể dẫn tới một đối tượng hoặc giữ `null`, nghĩa là không dẫn tới đâu. Số nguyên trong mảng hay trong một thuộc tính của đối tượng thuộc về chính đối tượng đó trong mô hình này.
:::

## 3. Khi gọi hàm, giá trị nào được chép?

:::definition Khi gọi hàm, giá trị nào được chép?
Sao chép `int` thì được một số riêng. Sao chép biến mảng thì được một mũi tên nữa tới cùng mảng. Việc có nhiều tên cùng dẫn tới một nơi gọi là **aliasing**.

Java luôn truyền bản sao giá trị (pass by value). Hàm nhận một bản sao của mũi tên, nên có thể lần theo nó để sửa bảng chung. Nếu hàm đổi mũi tên của mình sang bảng khác, mũi tên ban đầu của người gọi vẫn giữ nguyên.
:::

## 4. Khi nào có thể dọn một đối tượng?

:::definition Khi nào có thể dọn một đối tượng?
Thử lần theo các mũi tên còn dùng được, chẳng hạn từ biến đang cần trong một lời gọi hoặc từ biến `static`. Nếu còn đường tới đối tượng, nó vẫn có thể được truy cập (reachable). Nếu không còn đường giữ đối tượng sống, bộ dọn rác (garbage collector, GC) có thể thu hồi bộ nhớ.

Không có hẹn giờ dọn cụ thể, kể cả khi gọi `System.gc()`. Gán một biến chuỗi bằng `null` chưa nói lên chuỗi đã hết người dùng, vì chuỗi viết trực tiếp có thể được chia sẻ.
:::

## 5. Bộ dọn rác có làm hết mọi việc không?

:::definition Bộ dọn rác có làm hết mọi việc không?
Java và nhiều bản triển khai Python tự thu hồi bộ nhớ, dù cách thực hiện có thể khác. Trong C, người viết thường phải tự giải phóng vùng nhớ xin bằng `malloc` qua `free`. Quên giải phóng hay giải phóng quá sớm đều có thể gây lỗi.

Ở Java, giữ mũi tên tới dữ liệu không cần nữa vẫn có thể gây lãng phí. Với tài nguyên như tệp đang mở, bạn vẫn cần đóng đúng cách.
:::

## 6. Dùng hình để trả lời câu hỏi nào?

:::definition Dùng hình để trả lời câu hỏi nào?
Viết thời điểm đang xét lên hình. Vẽ khung nào còn hoạt động, đánh dấu mũi tên nào còn dẫn tới mỗi bảng. Dùng hình để dự đoán lệnh tiếp theo sẽ nhìn thấy gì.

Khi chạy thật, bộ dịch JIT có thể ghép phần thân hàm vào nơi gọi (inlining) hoặc phân tích đối tượng có thoát ra ngoài lời gọi không (escape analysis) để tối ưu. Sơ đồ không thể cho biết địa chỉ vật lý từng byte hay lúc GC chạy.
:::

## Quy tắc và vì sao đúng

:::theorem Khi nào cả hai biến cùng thấy số mới?
**Điều kiện.** Hai biến `a` và `b` đang trỏ tới cùng một đối tượng có thể sửa. Bạn thay một thuộc tính hoặc phần tử bên trong và cả hai vẫn trỏ tới đó.

**Kết luận.** Đọc qua tên nào cũng thấy nội dung đã sửa. Nếu chỉ đổi riêng biến `a` sang đối tượng khác, biến `b` vẫn giữ mũi tên cũ.

**Nếu bỏ điều kiện.** Biến số nguyên giữ bản sao của số. Với chuỗi, hàm đổi chữ hoa cũng không sửa trực tiếp chuỗi ban đầu.
:::
:::proof Giải thích quy tắc
Hãy đếm số bảng trên hình. Một bảng chung chỉ có một ô đầu, dù có nhiều cách đi tới ô đó.
:::
:::figure v1-3-5-h3
Sau b=new int[]{8}, a vẫn tới h1 còn b tới h2. Đây là đổi tham chiếu của b, không sửa nội dung h1.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Vẽ mỗi lời gọi trên một khung riêng.
2. Vẽ một hình cho mỗi mảng hoặc đối tượng được tạo.
3. Khi gán hoặc truyền tham số, chép số hoặc vẽ thêm mũi tên.
4. Phân biệt thay nội dung tại đầu mũi tên với đổi hướng mũi tên.
5. Khi hàm xong, bỏ khung rồi lần theo những đường còn dùng.
:::
:::figure v1-3-5-h4
a=null chưa làm h1 đủ điều kiện GC vì b còn trỏ h1. Chỉ sau b=null, và nếu không có gốc khác giữ h1, nó mới có thể được thu gom.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Bản sao số nguyên {level=2 dang=D1}
Thực hiện a=4, b=a rồi b=9.

```java
int a = 4,
    b = a;

b = 9;

System.out.print(a + " " + b);
```

:::solution
**Nhận dạng.** Ở đây ta chép một số.

**Giải.**

1. `b` nhận bản sao của 4.
2. Đổi `b` sang 9 chỉ ghi vào ô thứ hai.

**Kiểm tra.** Ô `a` không nhận thêm lần gán nào.

**Đáp số.** a bằng `4`, b bằng `9`.
:::

:::
:::example Ví dụ 2 — Hai alias của một mảng {level=2 dang=D2}
Hãy vẽ các mũi tên rồi đoán kết quả in.

```java
int[] a = { 2, 6 };

int[] b = a;

b[0] = 7;

System.out.print(a[0] + " " + b[0]);
```

:::solution
**Nhận dạng.** Hai tên đang mở cùng mảng.

**Giải.**

1. Sau `b = a`, vẽ hai mũi tên chụm vào dãy 2, 6.
2. Thay phần tử đầu qua `b` nên dãy chung thành 7, 6.

**Kiểm tra.** Đọc từ bất kỳ tên nào cũng đi tới cùng ô đầu.

**Đáp số.** a[0] và b[0] cùng bằng `7`.
:::

:::
:::example Ví dụ 3 — Gán lại tham chiếu {level=2 dang=D3}
Hãy vẽ các mũi tên rồi đoán kết quả in.

```java
int[] a = { 3 };

int[] b = a;

b = new int[] { 8 };

System.out.print(a[0] + " " + b[0]);
```

:::solution
**Nhận dạng.** Nhìn chỗ xuất hiện từ khóa `new`.

**Giải.**

1. Ban đầu cả hai cùng dẫn tới mảng chứa 3.
2. `new` tạo mảng chứa 8. Chỉ `b` nhận mũi tên tới mảng mới.

**Kiểm tra.** Bây giờ phải vẽ hai hình mảng riêng.

**Đáp số.** `3` và `8`.
:::

:::
:::example Ví dụ 4 — Tham số int {level=2 dang=D4}
change nhận một int rồi gán tham số thành 99. Biến của người gọi có đổi không?

Đặt phương thức sau bên trong lớp `Main`, phía trên `main`. Đoạn code thứ hai đặt trong `main`.

```java
static void change(int x) {
    x = 99;
}
```

```java
int n = 5;

change(n);

System.out.print(n);
```

:::solution
**Nhận dạng.** Tham số là ô riêng trong hàm.

**Giải.**

1. Khi gọi, số 5 được chép từ `n` sang `x`.
2. Hàm ghi 99 vào `x` rồi kết thúc. Khung chứa `x` được bỏ đi.

**Kiểm tra.** Lệnh in ngoài hàm đọc `n`, không đọc `x`.

**Đáp số.** Biến n của người gọi vẫn bằng `5`.
:::

:::
:::example Ví dụ 5 — Tham số mảng: sửa rồi gán lại {level=2 dang=D5}
change(p) sửa ô 0 thành 9 rồi cho p trỏ mảng mới.

Đặt phương thức sau bên trong lớp `Main`, phía trên `main`. Đoạn code thứ hai đặt trong `main`.

```java
static void change(int[] p) {
    p[0] = 9;
    p = new int[] { 4 };
}
```

```java
int[] a = { 1 };

change(a);

System.out.print(a[0]);
```

:::solution
**Nhận dạng.** Trong hàm có hai việc rất khác nhau.

**Giải.**

1. `p[0] = 9` đi theo mũi tên tới mảng chung và thay số đầu.
2. Gán lại `p` chỉ đổi hướng mũi tên trong hàm. Biến `a` bên ngoài vẫn chỉ vào mảng vừa sửa.

**Kiểm tra.** Lần theo `a` sau khi hàm kết thúc, bạn không tới mảng chứa 4.

**Đáp số.** a[0] bằng `9`.
:::

:::
:::example Ví dụ 6 — Đặt một alias thành null {level=2 dang=D6}
Hãy vẽ các mũi tên rồi đoán kết quả in.

```java
int[] a = { 6 };

int[] b = a;

a = null;

System.out.print(b[0]);
```

:::solution
**Nhận dạng.** Một trong hai mũi tên bị xóa.

**Giải.**

1. `a = null` bỏ đường đi từ `a`.
2. `b` vẫn dẫn tới mảng chứa 6 nên lệnh đọc còn hợp lệ.

**Kiểm tra.** Không thể kết luận mảng được dọn khi vẫn còn dùng qua `b`.

**Đáp số.** In 6. Mảng vẫn dùng được.
:::

:::
:::example Ví dụ 7 — Mỗi lời gọi có frame riêng {level=2 dang=D7}
main gọi f(3); f gọi g(3) rồi cộng 1.

Đặt phương thức sau bên trong lớp `Main`, phía trên `main`. Đoạn code thứ hai đặt trong `main`.

```java
static int g(int y) {
    return y * 2;
}

static int f(int x) {
    return g(x) + 1;
}
```

```java
System.out.print(f(3));
```

:::solution
**Nhận dạng.** Tính từ lời gọi nằm sâu nhất.

**Giải.**

1. Trong `g`, lấy 3 nhân 2 được 6. Trả 6 cho `f`.
2. Hàm `f` cộng thêm 1 rồi trả 7 cho `main`.

**Kiểm tra.** Tại lúc `g` đang làm việc, cả `main` và `f` đều đang chờ.

**Đáp số.** In 7. Lúc sâu nhất có ba khung của các hàm đang xét.
:::

:::
:::example Ví dụ 8 — Gọi phương thức qua null {level=2 dang=D8}
String s=null; sau đó gọi s.length().

```java
String s = null;

System.out.print(s.length());
```

:::solution
**Nhận dạng.** Biến không dẫn tới chuỗi nào.

**Giải.**

1. `s` đang là `null`, khác với một chuỗi có độ dài 0.
2. Java không tìm được đối tượng để thực hiện `length()`.

**Kiểm tra.** Kiểm tra `s != null` trước khi gọi nếu đầu vào có thể vắng.

**Đáp số.** `NullPointerException`
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Mọi giá trị nguyên thủy đều ở trên stack. **Đúng:** Trong hình, số nằm trong một mảng được vẽ cùng mảng ở vùng heap.
- **Sai:** Đổi tham số sang mảng mới thì biến bên ngoài cũng đổi theo. **Đúng:** Hàm nhận bản sao của mũi tên. Gán lại chỉ đổi mũi tên trong hàm.
- **Sai:** Gán `null` là máy dọn đối tượng ngay. **Đúng:** Cần xem còn ai giữ đối tượng không. Ta không biết chính xác lúc máy dọn nó.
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
`b = a` với mảng có tự chép từng phần tử không?

:::answer Không
Nó chép đường tới mảng. Cả hai vẫn dùng chung một mảng.
:::

:::
:::quiz Câu 2
Hai tên cùng trỏ tới mảng có ô đầu là 2. Tăng ô đó qua tên thứ hai, tên đầu đọc được gì?

:::answer 3
Có một ô duy nhất. Sau khi tăng, ô đó giữ 3.
:::

:::
:::quiz Câu 3
Đổi tham số `p` sang mảng mới trong hàm có đổi biến ở nơi gọi không?

:::answer Không
Lệnh chỉ ghi lại mũi tên trong khung của hàm.
:::

:::
:::quiz Câu 4
Khi một biến hết phạm vi, đối tượng có được dọn ngay không?

:::answer Không bảo đảm
Có thể còn đường khác tới nó. Ngay cả khi không còn đường giữ nó sống, thời điểm dọn vẫn chưa biết.
:::

:::
:::quiz Câu 5
Có phải mọi số nguyên đều nằm trong khung lời gọi không?

:::answer Không
Số nguyên có thể là phần tử mảng hoặc thuộc tính của đối tượng trong vùng heap.
:::

:::
:::quiz Câu 6
Hai lần gọi cùng phương thức có khung riêng không?

:::answer Có, trong mô hình máy ảo
Mỗi lần có tham số và biến riêng. Máy có thể tối ưu cách lưu mà vẫn giữ hành vi này.
:::

:::

## Nguồn đối chiếu

- [JVMS21 §2.5–2.6](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [MOOC Primitive/reference](https://java-programming.mooc.fi/part-5/3-primitive-and-reference-variables/) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 5.1](https://math.hws.edu/javanotes/c5/s1.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
- [Javanotes 5.2](https://math.hws.edu/javanotes/c5/s2.html) — Đã mở trang và phần kiến thức liên quan; ví dụ và hình trong bài được tạo mới.
