---
id: v1-7-4
section: "7.4"
vol: 1
chapter: 7
title: Arrays Methods and References
titleVi: Mảng, phương thức và bí danh
sessions: [35]
clo: [CLO3, CLO7, CLO10]
exams: [PT2, PE]
tag: core
prereq: [v1-7-3]
next: [v1-8-1]
---

# 7.4 Mảng, phương thức và bí danh (Arrays Methods and References)

## Thử ngay · Bạn mình có đang sửa cùng túi hàng?

Túi hàng ghi số lượng [2, 3]. Bạn đưa nó cho bạn mình, rồi người đó sửa số đầu thành 5. Túi bạn đang giữ có đổi theo không?

```java
public class Main {

    public static void main(String[] args) {
        int[] bag = { 2, 3 };
        int[] friendBag = bag;
        friendBag[0] = 5;
        System.out.println(bag[0]);
        System.out.println(friendBag[0]);
    }
}
```

```text
5
5
```

friendBag = bag chỉ chép tham chiếu, không tạo mảng mới. Hai biến cùng dẫn tới một mảng.

friendBag[0] = 5 sửa đúng ô mà bag[0] cũng đọc. Hai dòng cùng in 5 vì có một mảng chung, không phải hai bản sao tự đồng bộ.

**Thử sửa.** Đổi `int[] friendBag = bag;` thành `int[] friendBag = bag.clone();`. Nếu đưa bản sao, bag của bạn còn đổi theo không?

```text
2
5
```

clone() tạo mảng int mới và chép các số sang. Sửa friendBag chỉ sửa bản sao; bag giữ 2. Đây là khác biệt giữa chép tham chiếu với chép các ô dữ liệu.

:::summary Bài này giúp bạn làm gì?
Bạn sẽ biết vì sao sửa một ô qua tham số có thể đổi mảng bên gọi, nhưng gán tham số sang mảng mới thì không. Java luôn truyền giá trị; với mảng, giá trị được chép là tham chiếu. Vẽ riêng biến và đối tượng sẽ giúp bạn nhìn rõ.
:::
:::goals Học xong, bạn tự làm được
- Vẽ hai biến cùng trỏ đến một mảng.
- Phân biệt sửa ô, gán lại tham số và trả mảng mới.
- Đảo mảng và kiểm tác dụng phụ, mảng rỗng, một ô.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-7-3]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Bạn và bạn mình có hai tờ giấy ghi cùng địa chỉ nhà. Sửa đồ trong nhà thì cả hai thấy; người kia đổi địa chỉ trên tờ giấy của họ thì tờ của bạn không đổi. Hãy dùng hình dung đó để theo dõi tham chiếu.
:::
:::figure v1-7-4-h1
Sửa b[0] cập nhật ô của A; a vẫn nhìn cùng ô đó.
:::

## 1. Bí danh và sao chép tham chiếu

:::definition Bí danh và sao chép tham chiếu
b = a làm hai biến giữ cùng tham chiếu tới một mảng, gọi là bí danh (alias). Ghi b[0] = 9 thì a[0] cũng đọc 9. a == b hỏi có cùng đối tượng không; Arrays.equals(a, b) so nội dung mảng một chiều trong bài này.
:::
:::figure v1-7-4-h2
Hai frame có hai biến riêng nhưng đối tượng heap chung.
:::

## 2. Truyền giá trị tham chiếu

:::definition Truyền giá trị tham chiếu
Gọi change(a) tạo biến p riêng trong khung lời gọi. p nhận bản sao tham chiếu a đang giữ, nên p và a ban đầu cùng trỏ mảng A. p[0] = 9 sửa A. Nhưng p = new int[]{9}; chỉ đổi riêng nơi p trỏ tới, không gán a. Đây là truyền theo giá trị (pass by value), không phải truyền biến của người gọi.
:::

## 3. Trả mảng và hợp đồng tác dụng phụ

:::definition Trả mảng và hợp đồng tác dụng phụ
Phương thức có thể sửa mảng nhận vào, hoặc tạo và trả mảng khác. Hợp đồng cần nói rõ có đổi đầu vào không. Nếu trả mảng mới, hãy giữ kết quả bằng một biến hoặc gán lại a. Nếu lớp đưa thẳng mảng nội bộ ra ngoài, người dùng có thể sửa trạng thái qua các ô; đó là vấn đề đóng gói.
:::

## 4. Sao chép dữ liệu

:::definition Sao chép dữ liệu
Với int[], clone hoặc Arrays.copyOf tạo các ô mới có cùng số ban đầu. Sửa bản sao không đổi bản gốc. Với mảng đối tượng, các ô mới chỉ nhận bản sao tham chiếu tới đối tượng cũ, gọi là sao chép nông (shallow copy). Nó chưa tạo bản sao từng đối tượng bên trong.
:::

## 5. Đảo tại chỗ và miền truy cập

:::definition Đảo tại chỗ và miền truy cập
Muốn đảo tại chỗ, đặt left = 0, right = n - 1. Khi left < right, dùng biến tạm đổi hai ô rồi tiến hai chỉ số vào trong. Sau mỗi lượt, các ô ngoài vùng giữa đã đúng chỗ. Mảng rỗng hoặc một ô không vào thân. Nếu không lưu giá trị cũ trước ghi đè, bạn có thể làm mất một số.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** a trỏ mảng A khác null; p là tham số và ở thao tác đang xét vẫn trỏ A.

**Điều bạn có thể tin vào.** Ghi p[i] sửa ô trong A. Gán p sang B không đổi biến a bên gọi.

**Nếu làm sai điều kiện.** Không được nghĩ p = new int[3] trong reset(a) sẽ khiến a nhận mảng mới.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Vẽ a trong khung main và p trong khung của phương thức. Hai biến riêng có thể cùng dẫn tới A. Ghi p[i] đi theo mũi tên tới đối tượng; gán p chỉ đổi mũi tên của p. Khi phương thức kết thúc, a vẫn giữ giá trị riêng của nó.
:::
:::figure v1-7-4-h3
Theo mũi tên a ở hộp đầu; phép gán p không đụng biến a.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Đặt tên A, B cho đối tượng, tách khỏi tên biến a, p.
2. Sau phép gán biến, vẽ mũi tên; chưa có thao tác tạo thì đừng vẽ thêm mảng.
3. Khi gọi phương thức, tạo khung mới và chép giá trị tham số.
4. Mỗi lệnh hỏi: sửa ô, đổi mũi tên hay tạo đối tượng?
5. Kiểm qua mọi biến cùng trỏ đối tượng và thử rỗng, một ô.
:::
:::figure v1-7-4-h4
Sau mỗi lượt, hai ô ngoài vùng còn lại đã ở vị trí đích.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Bí danh sửa cùng ô {level=1 dang=D1}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 3, 7 };

int[] b = a;

b[0] = 8;

System.out.println(a[0]);

System.out.print(a == b);
```

:::solution
a và b cùng trỏ [3, 7]. Ghi b[0] = 8 đổi ô 0 chung nên a[0] là 8. == trả true vì hai biến vẫn dẫn tới cùng một mảng.

**Kết quả để đối chiếu.** Chương trình in: `8` rồi `true`.
:::

:::
:::example Ví dụ 2 — Sửa qua tham số {level=2 dang=D2}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static void change(int[] p) {
    p[0] = 12;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 3 };

change(a);

System.out.print(a[0]);
```

:::solution
p là biến mới nhưng trỏ đúng mảng a đang giữ. p[0] = 12 sửa ô chung; khi phương thức kết thúc, a đọc được 12.

**Kết quả để đối chiếu.** Chương trình in: `12`.
:::

:::
:::example Ví dụ 3 — Gán lại tham số {level=2 dang=D3}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static void reset(int[] p) {
    p = new int[] { 12 };
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 3 };

reset(a);

System.out.print(a[0]);
```

:::solution
p ban đầu dẫn tới A chứa 3. new tạo B chứa 12 và gán riêng p trỏ B. Không lệnh nào gán a nên a vẫn đọc 3 trong A.

**Kết quả để đối chiếu.** Chương trình in: `3`.
:::

:::
:::example Ví dụ 4 — Sao chép int[] {level=2 dang=D4}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 5 };

int[] b = a.clone();

b[0] = 9;

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution
clone tạo mảng B khác A. Chúng có các số bằng nhau lúc đầu, nhưng không phải cùng ô. Ghi b[0] chỉ đổi B, nên a còn [2, 5] và b thành [9, 5].

**Kết quả để đối chiếu.** Chương trình in: `[2, 5]` rồi `[9, 5]`.
:::

:::
:::example Ví dụ 5 — Trả mảng mới {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static int[] doubled(int[] a) {
    int[] r = new int[a.length];
    for (int i = 0; i < a.length; i++) r[i] = 2 * a[i];
    return r;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 5 };

int[] b = doubled(a);

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution
r là mảng mới. Mỗi ô r[i] nhận 2 * a[i]; không lệnh nào ghi a[i]. b giữ kết quả trả về nên b có [4, 10], còn a giữ [2, 5].

**Kết quả để đối chiếu.** Chương trình in: `[2, 5]` rồi `[4, 10]`.
:::

:::
:::example Ví dụ 6 — Đảo tại chỗ {level=2 dang=D6}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static void reverse(int[] a) {
    for (int l = 0, r = a.length - 1; l < r; l++, r--) {
        int t = a[l];
        a[l] = a[r];
        a[r] = t;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 6, 8, 9 };

reverse(a);

System.out.print(Arrays.toString(a));
```

:::solution
Lượt đầu đổi ô 0 và 3: được [9, 6, 8, 2]. Lượt sau đổi ô 1 và 2: được [9, 8, 6, 2]. Biến tạm giữ số cũ để không bị mất khi ghi đè.

**Kết quả để đối chiếu.** Chương trình in: `[9, 8, 6, 2]`.
:::

:::
:::example Ví dụ 7 — Mảng rỗng và một ô {level=2 dang=D7}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static void reverse(int[] a) {
    for (int l = 0, r = a.length - 1; l < r; l++, r--) {
        int t = a[l];
        a[l] = a[r];
        a[r] = t;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = {},
    b = { 7 };

reverse(a);

reverse(b);

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution
Mảng rỗng có left = 0, right = -1 nên không vào vòng. Mảng một ô có cả hai bằng 0 cũng không vào. Hai mảng giữ nguyên mà không cần đọc chỉ số ngoài miền.

**Kết quả để đối chiếu.** Chương trình in: `[]` rồi `[7]`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Gọi tham số mảng là truyền tham chiếu. **Hãy sửa thế này:** Nói truyền giá trị; giá trị ở đây là một tham chiếu được chép.
- **Dễ viết nhầm:** Nghĩ b = a tạo dữ liệu độc lập. **Hãy sửa thế này:** Dùng clone hoặc copyOf khi cần các ô int độc lập.
- **Dễ viết nhầm:** Ghi hai ô đổi chỗ mà không giữ số cũ. **Hãy sửa thế này:** Lưu một ô vào biến tạm trước.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| b=a / b=a.clone() | Cùng mảng / mảng mới với cùng dữ liệu int. |
| p[i]=x / p=new T[n] | Sửa đối tượng / đổi biến p. |
| In-place / new result | Sửa dữ liệu đầu vào / trả đối tượng mới theo hợp đồng. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-1]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Lệnh | Điều xảy ra |
|---|---|
| b = a | Chép giá trị tham chiếu |
| change(a) | Tham số mới nhận bản sao giá trị |
| p[i] = x | Sửa đối tượng p đang trỏ |
| p = new int[n] | Chỉ gán riêng biến p |
| a.clone() | Tạo mảng mới, sao giá trị từng ô |
| Đảo tại chỗ | Đổi hai đầu khi left < right rồi tiến vào trong |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| alias | bí danh |
| pass by value | truyền theo giá trị |
| in-place | tại chỗ |
| shallow copy | sao chép nông |
| side effect | tác dụng phụ |
| stack frame | khung lời gọi |

## Tự kiểm tra

:::quiz Câu 1
a có [1], b = a rồi b[0] = 6. a[0] là gì?

:::answer 6
Là 6 vì chỉ có một mảng; b sửa đúng ô a cũng đọc.
:::
:::
:::quiz Câu 2
Gán p = new int[2] trong phương thức có đổi a bên gọi không?

:::answer Không
Không. p là biến riêng, không phải tên khác của biến a.
:::
:::
:::quiz Câu 3
a.clone() == a có đúng với mảng int khác null không?

:::answer false
Không. clone tạo đối tượng khác; == không so các số trong ô.
:::
:::
:::quiz Câu 4
Đảo [1, 2, 3] có cần đổi ô giữa không?

:::answer [3,2,1]
Không. Đổi hai đầu là được [3, 2, 1]; số 2 đã nằm đúng chỗ.
:::
:::
:::quiz Câu 5
Clone mảng Book có tự tạo các Book mới không?

:::answer Không
Không. Các ô mới vẫn chứa tham chiếu tới Book cũ; muốn đối tượng độc lập phải có cách sao riêng.
:::
:::
:::quiz Câu 6
Hai mảng riêng cùng có [1, 2]. Vì sao Arrays.equals có thể true mà == false?

:::answer Không
Một phép so nội dung các ô; phép kia hỏi cùng đối tượng. Hai câu hỏi khác nhau.
:::
:::

## Nguồn đối chiếu

- [MOOC.fi Part5.3](https://java-programming.mooc.fi/part-5/3-primitive-and-reference-variables/) — Đã mở: biến nguyên thủy, tham chiếu, phép gán và tham số.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
