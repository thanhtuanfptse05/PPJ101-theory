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

## Thử ngay · Hàm cộng một có sửa số táo ban đầu không?

Bạn có 3 quả táo, gọi addOne để tính số sau khi thêm một quả. Hãy đoán apples có tự thành 4 không hay chỉ biến after nhận 4.

```java
public class Main {

    public static void main(String[] args) {
        int apples = 3;
        int after = addOne(apples);
        System.out.println("Ban dau: " + apples);
        System.out.println("Ket qua: " + after);
    }

    static int addOne(int x) {
        x++;
        return x;
    }
}
```

```text
Ban dau: 3
Ket qua: 4
```

1. main giữ apples=3 và gửi giá trị 3 vào lời gọi.
2. addOne có biến riêng tên x, nhận bản sao 3. Nó tăng x thành 4 và return 4.
3. main gán 4 vào after. Không có dòng nào gán lại apples nên apples vẫn 3.
4. Hai biến apples và x không phải cùng một chỗ chứa, dù lúc đầu cùng mang số 3.

**Thử sửa.** Đổi `int apples = 3;` thành `int apples = 0;`. Hai dòng bây giờ là 0 và 0 hay 0 và 1?

```text
Ban dau: 0
Ket qua: 1
```

Gửi 0 thì x tăng từ 0 lên 1; after nhận 1 còn apples giữ 0. Java luôn sao chép **giá trị** khi truyền vào tham số. Cần theo dõi chỗ chứa nào đang bị sửa, không chỉ nhìn tên hàm.

:::summary Tóm tắt 1 phút
Mỗi lần gọi phương thức, các tham số và biến cục bộ của lần đó là riêng. Sửa một tham số số nguyên không tự sửa biến của main. Với đối tượng, bản sao tham chiếu có thể vẫn trỏ chung dữ liệu; bài này giúp bạn phân biệt sửa dữ liệu chung với chỉ đổi một biến cục bộ.
:::

:::goals Học xong làm được
- Vẽ được các biến riêng của main và phương thức được gọi.
- Giải thích return khác với tự sửa biến nơi gọi.
- Phân biệt đổi tham chiếu và sửa đối tượng được trỏ tới.
:::

:::recall Dùng lại kiến thức
Ôn mô hình máy ở [[v1-3-5]] và cách khai báo/gọi phương thức ở [[v1-6-1]].
:::

:::intuition Bức tranh lớn
Bạn đưa cho người khác một bản sao địa chỉ nhà. Họ có thể tới đúng căn nhà và sửa đồ bên trong. Nhưng nếu họ đổi địa chỉ ghi trên bản sao của họ, tờ địa chỉ bạn giữ không tự đổi. Tham chiếu tới đối tượng cũng cần đọc theo hai việc khác nhau như thế.
:::

:::figure v1-6-2-h1
n ở main và x ở inc là hai chỗ chứa; x tăng không tự làm n tăng.
:::

## 1. Pass-by-value

:::definition Pass-by-value
Gọi f(n) trước hết tính giá trị của n rồi sao chép vào tham số của f. Với int, đó là con số; với String hoặc mảng, đó là giá trị tham chiếu. Cơ chế này gọi là truyền theo giá trị (pass-by-value). Java không đưa nguyên biến của main cho phương thức gán lại. Vì thế không gọi cơ chế truyền mảng là “truyền tham chiếu”; nó vẫn sao chép một giá trị, chỉ khác giá trị ấy là tham chiếu.
:::

:::figure v1-6-2-h2
Tên x xuất hiện ở hai khung không biến chúng thành một biến chung.
:::

## 2. Frame và thứ tự trả về

:::definition Frame và thứ tự trả về
Mỗi lời gọi có thể hình dung một tờ ghi việc riêng: tham số đang nhận gì, biến cục bộ là gì và sẽ quay về dòng nào. Tờ đó gọi là khung lời gọi (stack frame). main chờ phương thức làm xong; return gửi kết quả về rồi khung của lần gọi ấy kết thúc. Hai phương thức cùng có biến x vẫn là hai biến khác nhau. Đây là mô hình để đọc mã, không khẳng định JIT đặt mọi biến ở một vị trí vật lý cố định.
:::

## 3. Phạm vi lexical

:::definition Phạm vi lexical
Biến khai báo trong một khối chỉ dùng được từ chỗ khai báo tới cuối khối đó. Vùng mã có thể dùng tên biến gọi là phạm vi (scope). Phương thức này không tự đọc được local của phương thức khác. Một local có thể che field cùng tên; nhưng không được khai báo lại local cùng tên trong khối lồng khi phạm vi cũ còn chồng lên. Trước lúc đọc, biến local cũng phải được gán giá trị.
:::

## 4. Return, kiểu và đường đi

:::definition Return, kiểu và đường đi
return kèm giá trị kết thúc lời gọi hiện tại và gửi giá trị tương thích với kiểu trả về. Trong void dùng return; nếu muốn dừng sớm mà không gửi giá trị. Return không tự kết thúc mọi phương thức phía ngoài; caller còn có thể làm tiếp. Nếu main bỏ kết quả trả về thì biến main vẫn không đổi. Phương thức còn có thể trả một tham chiếu để caller dùng đối tượng đó.
:::

## 5. Aliasing và tác dụng phụ

:::definition Aliasing và tác dụng phụ
Nếu a và p cùng trỏ tới một mảng, p[0]=9 sửa chính ô dữ liệu mà a cũng nhìn thấy. Nhưng p=new int[]{5} chỉ chuyển biến p sang mảng khác; a vẫn trỏ mảng cũ. Nhiều tham chiếu chung một đích gọi là aliasing. String bất biến nên gán chuỗi mới qua tham số không sửa chữ của đối tượng cũ. Khi viết phương thức, nói rõ nó có sửa dữ liệu chung hay chỉ tạo kết quả mới.
:::

## Điều cần nhớ khi viết mã

:::theorem Gán lại tham số không gán lại biến của main
**Cần thỏa những gì?** Đang xét phép gán vào tham số riêng của lời gọi, không phải sửa đối tượng chung; caller không tự gán kết quả và không có thao tác khác đổi biến ấy.

**Khi đó điều gì xảy ra?** Biến của caller giữ giá trị cũ sau lời gọi. Tham số có thể đã đổi trong khung của nó, nhưng đó là chỗ chứa khác.

**Nếu viết khác đi.** p[0]=9 đi theo tham chiếu để sửa mảng chung nên caller có thể thấy thay đổi. Đó không phải cùng hành động với p=new int[]{9}.
:::

:::proof Giải thích quy tắc
Hai chỗ chứa có thể ban đầu giữ cùng một con số hoặc cùng một tham chiếu. Ghi vào chỗ chứa thứ hai không ghi vào chỗ thứ nhất. Nếu cả hai giữ địa chỉ của cùng đối tượng, đi theo địa chỉ để sửa dữ liệu lại là câu chuyện khác.
:::

:::figure v1-6-2-h3
Sửa p[0] làm mảng chung đổi, nên a cũng đọc được số 9.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Ghi giá trị ở main trước lời gọi.
2. Tạo một khung mới và chép giá trị từng đối số sang tham số.
3. Mỗi dòng gán: hỏi nó sửa biến riêng hay đi theo tham chiếu sửa dữ liệu?
4. Khi gặp return, đưa kết quả về đúng chỗ lời gọi ở main.
5. Kiểm riêng biến caller, dữ liệu chung và biến nhận kết quả.
:::

:::figure v1-6-2-h4
Gán p sang mảng mới chỉ chuyển mũi tên p; a còn chỉ vào mảng cũ.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Tăng bản sao {level=1 dang=D1}
Gọi inc(n) rồi in n ở main. Có dòng nào gán lại n không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void inc(int x) {
    x++;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
int n = 4;

inc(n);

System.out.print(n);
```
:::solution
**Đọc từng bước.**

1. n=4 được sao chép vào x của inc. x++ thành 5 trong khung inc.
2. inc không trả kết quả và main không gán lại n, nên lệnh in thấy n vẫn 4.

**Đáp số.** 4.
:::

:::

:::example Ví dụ 2 — Gán kết quả trả về {level=2 dang=D2}
Lần này main gán lại n bằng kết quả inc(n).

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int inc(int x) {
    return x + 1;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
int n = 4;

n = inc(n);

System.out.print(n);
```
:::solution
**Đọc từng bước.**

1. inc nhận 4 và return 5.
2. Lệnh n=... đang ở main ghi 5 vào chính n của main, nên kết quả khác ví dụ trước.

**Đáp số.** 5.
:::

:::

:::example Ví dụ 3 — Vết lời gọi lồng {level=2 dang=D3}
Đọc từ trong ra ngoài với f(g(3)).

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int g(int x) {
    return x + 2;
}

static int f(int x) {
    return 2 * x;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.print(f(g(3)));
```
:::solution
**Đọc từng bước.**

1. Muốn gọi f, trước hết phải có đối số: g(3) trả 5.
2. Sau đó f nhận 5 và nhân 2, trả 10 để in. Hai lần gọi có khung riêng.

**Đáp số.** 10.
:::

:::

:::example Ví dụ 4 — Local che field {level=2 dang=D4}
Có field n=9 nhưng main lại khai báo local n=3.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int n = 9;

static int readField() {
    return n;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
int n = 3;

System.out.print(n + "," + readField());
```
:::solution
**Đọc từng bước.**

1. Tên n trong main trỏ tới local 3 nên phần đầu in 3.
2. readField không có local n, nên nó đọc field 9 và trả 9.

**Đáp số.** 3,9.
:::

:::

:::example Ví dụ 5 — Sửa mảng rồi gán lại {level=2 dang=D5}
Truyền mảng có một ô 2 vào change. Theo dõi hai kiểu gán trong đó.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void change(int[] p) {
    p[0] = 9;
    p = new int[] { 5 };
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
int[] a = { 2 };

change(a);

System.out.print(a[0]);
```
:::solution
**Đọc từng bước.**

1. p nhận bản sao tham chiếu đang trỏ cùng mảng với a. p[0]=9 sửa mảng đó.
2. p=new int[]{5} chỉ đổi p sang mảng mới; a vẫn trỏ mảng đã chứa 9 nên in 9.

**Đáp số.** 9.
:::

:::

:::example Ví dụ 6 — Early return {level=2 dang=D6}
Hàm abs trả sớm khi gặp số âm.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static int abs(int x) {
    if (x < 0) return -x;
    return x;
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
System.out.println(abs(-6));

System.out.print(abs(4));
```
:::solution
**Đọc từng bước.**

1. Với −6, nhánh x<0 đúng và return−x gửi 6 về; dòng returnx phía sau không chạy trong lần này.
2. Với 4, máy bỏ nhánh đầu và tới returnx, gửi 4 về.

**Đáp số.** 6 rồi 4.
:::

:::

:::example Ví dụ 7 — String bất biến qua tham số {level=2 dang=D7}
Đổi tên chuỗi qua tham số có làm biến s của main đổi chữ không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java
static void rename(String text) {
    text = "changed";
}
```

Sau đó đặt các lệnh gọi này vào `main`:

```java
String s = "ok";

rename(s);

System.out.print(s);
```
:::solution
**Đọc từng bước.**

1. text ban đầu giữ cùng tham chiếu với s, nhưng text="changed" chỉ gán lại text.
2. s của main còn trỏ tới chuỗi ok. Không có thao tác nào sửa nội dung đối tượng String cũ.

**Đáp số.** ok.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Nói truyền mảng là Java truyền theo tham chiếu. **Nên viết:** Nói Java sao chép giá trị tham chiếu; hai biến có thể cùng trỏ một mảng.
- **Dễ viết nhầm:** Cho rằng gán tham số sang new sẽ kéo biến caller sang theo. **Nên viết:** Tách rõ đổi biến tham số với sửa ô dữ liệu của đối tượng chung.
- **Dễ viết nhầm:** Thấy hai biến cùng tên thì coi là cùng biến. **Nên viết:** Vẽ mỗi lời gọi một khung riêng và đặt biến đúng khung.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Rebind / mutate | Gán lại tham chiếu cục bộ / sửa nội dung đối tượng. |
| Scope / lifetime frame | Vùng mã thấy tên / khoảng thời gian lời gọi hoạt động. |
| Return / gán ở caller | Tạo giá trị lời gọi / ghi giá trị vào biến caller. |

:::note Nhìn trước
Đã hiểu dữ liệu đi vào và trở ra, bạn có thể mô tả một phương thức rõ hơn bằng hợp đồng nhỏ ở [[v1-6-3]].
:::

## Bảng nhớ nhanh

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
x ở main bằng 7, f chỉ gán tham số p=0. Sau đó in x được gì?
:::answer 7
7. f sửa biến p của nó, không có dòng nào gán vào x của main.
:::

:::

:::quiz Câu 2
a={1}; f nhận p và gán p[0]=8. main đọc a[0] được gì?
:::answer 8
8. a và p cùng trỏ mảng đó, nên sửa ô qua p được a nhìn thấy.
:::

:::

:::quiz Câu 3
a={1}; f chỉ gán p sang một mảng mới{8}. main đọc a[0] được gì?
:::answer 1
1. Mũi tên p đã chuyển nhưng a chưa chuyển sang mảng mới.
:::

:::

:::quiz Câu 4
Gọi f(2) trả 3 nhưng bỏ kết quả, sau đó in end. Có tự in 3 không?
:::answer Không; chỉ lệnh in end chạy
Không. Return đưa giá trị về biểu thức gọi chứ không viết chữ ra console. Chỉ lệnh in end tạo output.
:::

:::

:::quiz Câu 5
f(x)=2*x; f(3)+f(4) bằng mấy?
:::answer 14
14. Hai lần gọi trả 6 và 8, rồi caller mới cộng chúng.
:::

:::

:::quiz Câu 6
Đã return ở nhánh số âm thì có chạy tiếp dòng return còn lại không?
:::answer Không
Không trong lời gọi ấy. Caller nhận kết quả rồi mới tiếp tục phần việc của caller.
:::

:::

## Nguồn đối chiếu

- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: tham số, đối số và truyền theo giá trị.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, phạm vi và nạp chồng.
