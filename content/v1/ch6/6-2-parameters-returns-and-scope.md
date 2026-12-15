---
id: v1-6-2
section: "6.2"
vol: 1
chapter: 6
title: Parameters Returns and Scope
titleVi: Tham số, trả về và phạm vi
sessions: [27]
clo: [CLO3, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-6-1]
next: [v1-6-3]
---

# 6.2 Tham số, trả về và phạm vi (Parameters Returns and Scope)

:::summary Tóm tắt 1 phút
Mỗi lời gọi có một frame riêng với tham số và biến cục bộ riêng. Java truyền theo giá trị: biến số được sao chép giá trị số, biến tham chiếu được sao chép giá trị tham chiếu. Vì thế gán lại tham số không đổi biến caller, nhưng sửa đối tượng chung có thể được caller nhìn thấy.
:::
:::goals Học xong làm được
- Vết tham số, biến cục bộ và giá trị trả về qua nhiều frame.
- Phân biệt gán lại tham số với sửa đối tượng được tham chiếu.
- Giải thích phạm vi lexical và early return.
:::
:::recall Dùng lại kiến thức
Mô hình máy [[v1-3-5]], phương thức [[v1-6-1]].
:::
:::intuition Bức tranh lớn
Caller gửi một bản sao tấm địa chỉ. Callee có thể dùng địa chỉ ấy sửa ngôi nhà chung; đổi địa chỉ ghi trên bản sao chỉ đổi tờ giấy của callee. Với primitive, caller gửi bản sao con số nên phép tăng trong callee không làm biến caller tăng.
:::
:::figure v1-6-2-h1
Hai biến n, x nằm trong hai frame khác nhau.
:::

## 1. Pass-by-value

:::definition Pass-by-value
Đối số được đánh giá, giá trị kết quả sao chép vào tham số tương ứng. Với int là số; với int[]/String là giá trị tham chiếu. Java không truyền biến của caller để callee gán lại nó. Cách gọi “truyền tham chiếu” cho mảng là sai về cơ chế; đúng là truyền bản sao giá trị tham chiếu.
:::
:::figure v1-6-2-h2
Tên trùng không làm biến của caller thành cùng một ô.
:::

## 2. Frame và thứ tự trả về

:::definition Frame và thứ tự trả về
Mỗi lời gọi tạo frame khái niệm chứa tham số, biến cục bộ và nơi tiếp tục. Caller tạm chờ callee; return kết thúc callee và đưa giá trị về biểu thức lời gọi. Biến cùng tên trong hai frame vẫn là hai biến. Mô hình stack này phục vụ vết, không khẳng định mọi biến nằm vật lý trên stack sau JIT.
:::

## 3. Phạm vi lexical

:::definition Phạm vi lexical
Scope của biến cục bộ theo cấu trúc mã: từ khai báo đến hết block bao chứa; tham số dùng trong thân phương thức. Không truy cập biến local của phương thức khác. Local có thể che field cùng tên nhưng không khai báo lại một local cùng tên trong block lồng khi scope còn chồng lấp. Biến phải được gán chắc chắn trước đọc.
:::

## 4. Return, kiểu và đường đi

:::definition Return, kiểu và đường đi
return expression yêu cầu kiểu tương thích với kiểu trả về; return; dùng trong void. Return sớm (early return) ngừng phần còn lại của lời gọi hiện tại, không tự kết thúc mọi caller. Nếu caller không gán kết quả trả về thì biến caller không đổi. Phương thức có thể return tham chiếu, khi đó caller nhận bản sao tham chiếu tới đối tượng.
:::

## 5. Aliasing và tác dụng phụ

:::definition Aliasing và tác dụng phụ
Hai tham chiếu có thể trỏ cùng đối tượng. Gán a[0]=... sửa đối tượng mảng chung; a=new int[]{...} chỉ thay tham số cục bộ. Với String bất biến, phương thức không sửa nội dung qua tham chiếu nhưng có thể tạo và return chuỗi mới. Tài liệu hóa phương thức có mutate hay không.
:::

## Quy tắc và vì sao đúng

:::theorem Gán tham số không gán biến caller
**Điều kiện.** Đối số là giá trị được truyền vào tham số theo quy tắc Java; thao tác đang xét là gán lại tham số, không phải sửa đối tượng chung.

**Kết luận.** Sau lời gọi, biến caller giữ nguyên giá trị nếu caller không tự gán kết quả và không có thao tác khác thay đổi nó.

**Nếu bỏ điều kiện.** `a[0]=9` qua bản sao tham chiếu có thể làm caller thấy mảng đổi; đó là sửa đối tượng, không phải đổi biến tham chiếu caller.
:::
:::proof Giải thích quy tắc
Tham số là biến riêng trong frame callee. Phép gán ghi vào biến riêng đó; caller có ô biến khác. Hai ô có thể cùng chứa một tham chiếu, dẫn tới chung đối tượng.
:::
:::figure v1-6-2-h3
Cùng đối tượng nên caller nhìn thấy nội dung bị sửa.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi giá trị đối số trước lời gọi.
2. Vẽ frame mới, sao chép giá trị vào từng tham số.
3. Vết lệnh: ghi vào local hay đi theo tham chiếu sửa heap?
4. Khi return, đưa kết quả về biểu thức caller rồi bỏ frame.
5. Đối chiếu biến caller, đối tượng chung và kết quả sau lời gọi.
:::
:::figure v1-6-2-h4
Phân biệt đổi mũi tên p với sửa dữ liệu tại đích.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tăng bản sao {level=1 dang=D1}
Gọi inc có đổi n của main không?

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void inc(int x) {
    x++;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 4;

inc(n);

System.out.print(n);
```

:::solution 
**Nhận dạng.** Tham số primitive là bản sao.

**Giải.**

1. x nhận 4 trong callee.
2. x tăng 5 nhưng return void; n vẫn 4.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 4.

**Đáp số.** 4.
:::

:::
:::example Ví dụ 2 — Gán kết quả trả về {level=2 dang=D2}
Muốn thay n phải dùng kết quả.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int inc(int x) {
    return x + 1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 4;

n = inc(n);

System.out.print(n);
```

:::solution 
**Nhận dạng.** Caller chủ động gán giá trị mới.

**Giải.**

1. inc trả 5.
2. Lệnh n=... trong caller ghi 5.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 5.

**Đáp số.** 5.
:::

:::
:::example Ví dụ 3 — Vết lời gọi lồng {level=2 dang=D3}
Tính f(g(3)).

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int g(int x) {
    return x + 2;
}

static int f(int x) {
    return 2 * x;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(f(g(3)));
```

:::solution 
**Nhận dạng.** Đối số lời gọi ngoài cần tính từ lời gọi trong.

**Giải.**

1. g(3) trả 5.
2. f(5) trả 10.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 10.

**Đáp số.** 10.
:::

:::
:::example Ví dụ 4 — Local che field {level=2 dang=D4}
Phân biệt field n và local n.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int n = 9;

static int readField() {
    return n;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 3;

System.out.print(n + "," + readField());
```

:::solution 
**Nhận dạng.** Tên cùng chữ nhưng scope khác.

**Giải.**

1. main local n=3.
2. readField không có local n nên dùng field static n=9.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 3,9.

**Đáp số.** 3,9.
:::

:::
:::example Ví dụ 5 — Sửa mảng rồi gán lại {level=2 dang=D5}
Theo dõi nội dung chung và tham số mới.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void change(int[] p) {
    p[0] = 9;
    p = new int[] { 5 };
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2 };

change(a);

System.out.print(a[0]);
```

:::solution 
**Nhận dạng.** Mutate khác rebind.

**Giải.**

1. p[0]=9 sửa Array#1 đang được a trỏ.
2. p=new... chuyển riêng p; a vẫn Array#1 có 9.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 9.

**Đáp số.** 9.
:::

:::
:::example Ví dụ 6 — Early return {level=2 dang=D6}
Kiểm trường hợpx âm và dương.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int abs(int x) {
    if (x < 0) return -x;
    return x;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(abs(-6));

System.out.print(abs(4));
```

:::solution 
**Nhận dạng.** Return sớm kết thúc lời gọi hiện tại.

**Giải.**

1. x−6 đi return−x=6.
2. x 4 bỏ if, đi return x=4.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: 6 rồi 4.

**Đáp số.** 6 rồi 4.
:::

:::
:::example Ví dụ 7 — String bất biến qua tham số {level=2 dang=D7}
Gán lại String trong callee.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void rename(String text) {
    text = "changed";
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "ok";

rename(s);

System.out.print(s);
```

:::solution 
**Nhận dạng.** Tham số tham chiếu riêng; String không bị sửa.

**Giải.**

1. text được gán chuỗi mới trong callee.
2. Biến s caller còn trỏ ok.

**Kiểm tra.** Biên dịch và chạy Java 21; đối chiếu trạng thái/kết quả: ok.

**Đáp số.** ok.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Nói Java truyền mảng theo tham chiếu. **Đúng:** Java sao chép giá trị tham chiếu.
- **Sai:** Đổi tham số thành new thì caller đổi theo. **Đúng:** Chỉ tham số đổi; sửa phần tử mới tác động mảng chung.
- **Sai:** Biến cùng tên ở hai method là cùng biến. **Đúng:** Mỗi lời gọi có frame và local riêng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Rebind / mutate | Gán lại tham chiếu cục bộ / sửa nội dung đối tượng. |
| Scope / lifetime frame | Vùng mã thấy tên / khoảng thời gian lời gọi hoạt động. |
| Return / gán ở caller | Tạo giá trị lời gọi / ghi giá trị vào biến caller. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-6-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Hành động | Ảnh hưởng |
|---|---|
| p=x; gọi f(p) | Sao chép giá trị đối số |
| parameter=newObj | Chỉ đổi biến callee |
| parameter[index]=v | Có thể sửa đối tượng chung |
| caller=f(caller) | Caller chủ động nhận kết quả |
| return | Kết thúc một lời gọi hiện tại |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| pass-by-value | truyền theo giá trị |
| stack frame | khung lời gọi |
| scope | phạm vi tên |
| local variable | biến cục bộ |
| aliasing | nhiều tham chiếu chung đích |
| early return | trả về sớm |

## Tự kiểm tra

:::quiz Câu 1
f(x) đặt tham số 0, x caller=7 còn gì?

:::answer 7
Gán bản sao không ghi biến caller.
:::

:::
:::quiz Câu 2
a={1};f(a) gán p[0]=8 thì a[0]?

:::answer 8
Cùng đối tượng mảng.
:::

:::
:::quiz Câu 3
a={1};f(a) gán p=new[]{8} thì a[0]?

:::answer 1
Chỉ đổi p, không đổi tham chiếu a.
:::

:::
:::quiz Câu 4
Caller bỏ kết quả f(2) có tự in không?

:::answer Không; chỉ lệnh in end chạy
Return không là console output.
:::

:::
:::quiz Câu 5
f(3)+f(4), f(x)=x*2?

:::answer 14
Hai frame độc lập trả 6 và 8.
:::

:::
:::quiz Câu 6
return ở nhánh âm có chạy lệnh sau nó không?

:::answer Không
Lời gọi đã hoàn tất.
:::

:::

## Nguồn đối chiếu

- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: tham số, đối số và truyền theo giá trị.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, phạm vi và nạp chồng.
