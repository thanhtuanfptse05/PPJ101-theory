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

:::summary Tóm tắt 1 phút
Mảng là đối tượng; biến và tham số chỉ giữ giá trị tham chiếu. Hai biến có thể cùng trỏ một mảng, nên sửa ô qua biến này hiện ra qua biến kia. Java vẫn truyền theo giá trị: gán tham số sang mảng mới không thay biến của bên gọi.
:::
:::goals Học xong làm được
- Vẽ stack/heap cho gán mảng và gọi phương thức.
- Phân biệt sửa tại chỗ, gán lại tham số và trả mảng mới.
- Sửa lỗi aliasing, sao chép và biên ở thuật toán đảo mảng.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-7-3]].
:::
:::intuition Bức tranh lớn
Hai người giữ bản sao cùng địa chỉ một căn nhà. Sửa đồ trong nhà thì cả hai nhìn thấy; một người đổi tờ địa chỉ của mình không làm tờ của người kia đổi. Giá trị tham chiếu đóng vai địa chỉ trong mô hình, không phải địa chỉ bộ nhớ cần biết chính xác.
:::
:::figure v1-7-4-h1
Sửa b[0] cập nhật ô của A; a vẫn nhìn cùng ô đó.
:::

## 1. Bí danh và sao chép tham chiếu

:::definition Bí danh và sao chép tham chiếu
`int[] b=a` tạo bí danh (alias): b và a giữ giá trị tham chiếu tới cùng một đối tượng. `b[0]=9` thay ô của đối tượng đó, nên a[0] cũng là9. `a==b` kiểm có cùng tham chiếu; `Arrays.equals(a,b)` so nội dung mảng một chiều phù hợp bài này.
:::
:::figure v1-7-4-h2
Hai frame có hai biến riêng nhưng đối tượng heap chung.
:::

## 2. Truyền giá trị tham chiếu

:::definition Truyền giá trị tham chiếu
Khi gọi `change(a)`, tham số p nhận bản sao giá trị tham chiếu của a trong stack frame mới. p và a lúc đầu cùng trỏ một mảng. `p[0]=9` sửa đối tượng chung; `p=new int[]{9}` chỉ đổi biến p. Khi phương thức trả, frame biến mất, biến a vẫn giữ giá trị của nó. Đọc thành lời: Java truyền bản sao của giá trị, không truyền biến của bên gọi.
:::

## 3. Trả mảng và hợp đồng tác dụng phụ

:::definition Trả mảng và hợp đồng tác dụng phụ
Phương thức có thể trả tham chiếu tới mảng mới hoặc mảng đang có. Hợp đồng phải nêu có sửa dữ liệu đầu vào không. Muốn nhận mảng mới phải dùng `a=makeCopy(a)` hoặc giữ vào biến khác. Trả mảng nội bộ trực tiếp có thể làm lộ trạng thái của lớp; chương đóng gói sẽ dùng sao chép để bảo vệ bất biến.
:::

## 4. Sao chép dữ liệu

:::definition Sao chép dữ liệu
Với int[], `a.clone()` hoặc `Arrays.copyOf(a,a.length)` tạo mảng mới chứa cùng các số; sửa ô của bản sao không đổi bản gốc. Với mảng đối tượng, sao chép mảng chỉ sao các tham chiếu phần tử (shallow copy), không nhân bản mọi đối tượng. Đừng hứa độc lập sâu nếu chưa tự sao từng đối tượng.
:::

## 5. Đảo tại chỗ và miền truy cập

:::definition Đảo tại chỗ và miền truy cập
Đảo dùng hai chỉ số left=0,right=n−1; khi left<right, hoán đổi rồi left++,right--. Mỗi lượt đặt đúng hai đầu. n=0 hoặc1 không vào thân. Bất biến: ngoài [left,right] đã đúng vị trí cuối, vùng trong còn cần xử lý. Không gán a[left]=a[right] trước khi lưu giá trị cũ, nếu không sẽ mất dữ liệu.
:::

## Quy tắc và vì sao đúng

:::theorem Sửa đối tượng chung khác gán biến tham số
**Điều kiện.** a trỏ mảng A khác null; phương thức nhận int[] p; chưa gán lại p trước thao tác xét.

**Kết luận.** Ghi p[i] cập nhật A; gán p sang mảng B không đổi giá trị biến a của bên gọi.

**Nếu bỏ điều kiện.** Nói Java truyền tham chiếu rồi kỳ vọng reset(a) với p=new int[3] làm a trỏ mảng mới là sai.
:::
:::proof Giải thích quy tắc
Lúc gọi, một frame chứa biến p độc lập được tạo. Sao chép giá trị tham chiếu làm p cùng xác định A. Toán tử truy cập ô đi tới A, còn phép gán p chỉ ghi vào ô biến p trong frame đó.
:::
:::figure v1-7-4-h3
Theo mũi tên a ở hộp đầu; phép gán p không đụng biến a.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Đặt tên đối tượng A,B riêng với tên biến a,p.
2. Khi gán biến, vẽ mũi tên nhận bản sao tham chiếu.
3. Khi gọi, tạo frame riêng và chép từng giá trị tham số.
4. Phân loại lệnh: sửa ô, đổi tham chiếu hay tạo đối tượng.
5. Kiểm kết quả qua mọi alias; kiểm empty/null theo hợp đồng.
:::
:::figure v1-7-4-h4
Sau mỗi lượt, hai ô ngoài vùng còn lại đã ở vị trí đích.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Bí danh sửa cùng ô {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống bí danh sửa cùng ô.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3, 7 };

int[] b = a;

b[0] = 8;

System.out.println(a[0]);

System.out.print(a == b);
```

:::solution 
**Nhận dạng.** Phép gán mảng sao tham chiếu.

**Giải.**

1. a,b cùng mảng A.
2. Ghi b[0] làm A[0]=8; == xác nhận cùng đối tượng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `8` rồi `true`.
:::

:::
:::example Ví dụ 2 — Sửa qua tham số {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống sửa qua tham số.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void change(int[] p) {
    p[0] = 12;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3 };

change(a);

System.out.print(a[0]);
```

:::solution 
**Nhận dạng.** Tham số giữ tham chiếu tới mảng chung.

**Giải.**

1. p nhận bản sao tham chiếu a.
2. p[0]=12 cập nhật đối tượng mà a nhìn thấy.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `12`.
:::

:::
:::example Ví dụ 3 — Gán lại tham số {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống gán lại tham số.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void reset(int[] p) {
    p = new int[] { 12 };
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 3 };

reset(a);

System.out.print(a[0]);
```

:::solution 
**Nhận dạng.** Gán biến cục bộ p không gán a.

**Giải.**

1. p ban đầu trỏ A chứa3.
2. p được gán sang B chứa12; a còn A.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `3`.
:::

:::
:::example Ví dụ 4 — Sao chép int[] {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống sao chép int[].

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 5 };

int[] b = a.clone();

b[0] = 9;

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution 
**Nhận dạng.** Bản sao có các ô độc lập.

**Giải.**

1. clone tạo mảng B khác A.
2. Ghi B[0] không đổi A[0].

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[2, 5]` rồi `[9, 5]`.
:::

:::
:::example Ví dụ 5 — Trả mảng mới {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống trả mảng mới.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int[] doubled(int[] a) {
    int[] r = new int[a.length];
    for (int i = 0; i < a.length; i++) r[i] = 2 * a[i];
    return r;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 5 };

int[] b = doubled(a);

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution 
**Nhận dạng.** Hợp đồng không sửa đầu vào.

**Giải.**

1. Tạo r cùng độ dài và gán từng ô2*a[i].
2. Trả r cho b; a giữ nội dung ban đầu.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[2, 5]` rồi `[4, 10]`.
:::

:::
:::example Ví dụ 6 — Đảo tại chỗ {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống đảo tại chỗ.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void reverse(int[] a) {
    for (int l = 0, r = a.length - 1; l < r; l++, r--) {
        int t = a[l];
        a[l] = a[r];
        a[r] = t;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 6, 8, 9 };

reverse(a);

System.out.print(Arrays.toString(a));
```

:::solution 
**Nhận dạng.** Hoán đổi đối xứng với biến tạm.

**Giải.**

1. Đổi ô0 và3, rồi1 và2.
2. Hai chỉ số gặp/vượt nhau thì dừng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[9, 8, 6, 2]`.
:::

:::
:::example Ví dụ 7 — Mảng rỗng và một ô {level=2 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống mảng rỗng và một ô.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static void reverse(int[] a) {
    for (int l = 0, r = a.length - 1; l < r; l++, r--) {
        int t = a[l];
        a[l] = a[r];
        a[r] = t;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = {},
    b = { 7 };

reverse(a);

reverse(b);

System.out.println(Arrays.toString(a));

System.out.print(Arrays.toString(b));
```

:::solution 
**Nhận dạng.** Điều kiện left<right tự xử lý biên.

**Giải.**

1. Rỗng: left0,right−1, thân không chạy.
2. Một ô: left=right=0, không cần đổi.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[]` rồi `[7]`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Gọi là truyền tham chiếu. **Đúng:** Nói truyền theo giá trị; giá trị có thể là tham chiếu.
- **Sai:** b=a rồi coi b là bản sao độc lập. **Đúng:** Dùng clone/copyOf cho ô int độc lập.
- **Sai:** Đổi a[l]=a[r] rồi a[r]=a[l]. **Đúng:** Lưu giá trị cũ bằng biến tạm trước khi ghi đè.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| b=a / b=a.clone() | Cùng mảng / mảng mới với cùng dữ liệu int. |
| p[i]=x / p=new T[n] | Sửa đối tượng / đổi biến p. |
| In-place / new result | Sửa dữ liệu đầu vào / trả đối tượng mới theo hợp đồng. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-8-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Hệ quả |
|---|---|
| b=a | Sao giá trị tham chiếu |
| p nhận a | Biến p riêng, đối tượng có thể chung |
| a.clone() | Mảng mới, sao n giá trị ô |
| Đảo | l=0,r=n−1; l<r; đổi rồi l++,r-- |
| So nội dung | Arrays.equals(a,b) |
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
a={1}; b=a; b[0]=6; a[0] là?

:::answer 6
Hai biến cùng trỏ mảng.
:::

:::
:::quiz Câu 2
p=new int[2] trong phương thức có đổi biến a bên gọi?

:::answer Không
Chỉ biến tham số p được gán lại.
:::

:::
:::quiz Câu 3
a.clone()==a có đúng với int[] không null?

:::answer false
clone tạo đối tượng mảng mới, == so tham chiếu.
:::

:::
:::quiz Câu 4
Đảo [1,2,3] ra gì?

:::answer [3,2,1]
Chỉ đổi hai đầu, ô giữa giữ nguyên.
:::

:::
:::quiz Câu 5
Clone mảng đối tượng có tự clone mọi đối tượng không?

:::answer Không
Chỉ tạo mảng mới và sao giá trị tham chiếu từng ô.
:::

:::
:::quiz Câu 6
Arrays.equals([1,2],[1,2]) và == có cùng nghĩa?

:::answer Không
equals kiểu này so dữ liệu; == kiểm một đối tượng.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part5.3](https://java-programming.mooc.fi/part-5/3-primitive-and-reference-variables/) — Đã mở: biến nguyên thủy, tham chiếu, phép gán và tham số.
- [MOOC.fi Part3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở phần tạo, truy cập, duyệt và truyền mảng.
- [Javanotes9 §3.8](https://math.hws.edu/javanotes/c3/s8.html) — Đã mở: mảng, chỉ số, độ dài và mảng dùng một phần.
