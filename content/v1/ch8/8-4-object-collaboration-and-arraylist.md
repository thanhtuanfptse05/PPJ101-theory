---
id: v1-8-4
section: "8.4"
vol: 1
chapter: 8
title: Object Collaboration and ArrayList
titleVi: Cộng tác đối tượng và ArrayList
sessions: [42]
clo: [CLO8]
exams: [PT3]
tag: core
prereq: [v1-8-3]
next: [v1-9-1]
---

# 8.4 Cộng tác đối tượng và ArrayList (Object Collaboration and ArrayList)

## Thử ngay · Thêm các cuốn sách vào danh sách

Bạn ghi tên sách khi mua thêm, không biết trước sẽ có bao nhiêu cuốn. Đoạn mã dưới tạo đúng số tên cần ghi. Hãy đoán size và danh sách được in.

```java
public class Main {

    public static void main(String[] args) {
        java.util.ArrayList<String> books = new java.util.ArrayList<>();
        int count = 2;
        for (int i = 0; i < count; i++) {
            books.add("Sách " + (i + 1));
        }
        System.out.println(books.size());
        System.out.println(books);
    }
}
```

```text
2
[Sách 1, Sách 2]
```

ArrayList bắt đầu rỗng. Hai lượt lặp gọi add để thêm Sách 1 rồi Sách 2. size() vì thế trả 2.

ArrayList quản lý số ô đang dùng và tự tăng dung lượng khi cần. Khác với mảng thường, bạn thêm phần tử bằng add thay vì cố viết vào một ô chưa có.

**Thử sửa.** Đổi `int count = 2;` thành `int count = 0;`. Không thêm cuốn nào thì danh sách có dùng được không?

```text
0
[]
```

count bằng 0 khiến vòng không chạy. books vẫn là một danh sách hợp lệ nhưng chưa có phần tử: size là 0 và in ra []. Phần dưới giải thích thêm, thay, xóa và lưu đối tượng trong danh sách.

:::summary Bài này giúp bạn làm gì?
ArrayList giữ một dãy có thể thêm hoặc xóa phần tử. Bạn sẽ biết lúc nào dùng add, get, set, remove và vì sao thêm đối tượng không tự tạo một bản sao. Các lớp nên cộng tác qua trách nhiệm rõ thay vì để giao diện làm mọi việc.
:::
:::goals Học xong, bạn tự làm được
- Dùng ArrayList để thêm, đọc, thay và xóa đúng chỉ số.
- Phân biệt số phần tử với dung lượng phía sau.
- Theo dõi đối tượng trong danh sách và chia trách nhiệm giữa các lớp.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-8-3]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Danh sách sách giống sổ có các dòng chỉ tới từng cuốn. Ghi thêm cùng một cuốn hai lần không tự tạo một cuốn mới. Một lớp Catalog nên quản lý sổ; từng Book giữ dữ liệu và việc thuộc chính cuốn sách ấy.
:::
:::figure v1-8-4-h1
Mũi tên thể hiện lời gọi từ giao diện đến quản lý và đối tượng miền.
:::

## 1. ArrayList và kiểu phần tử

:::definition ArrayList và kiểu phần tử
ArrayList<Book> books = new ArrayList<>(); tạo danh sách rỗng chứa tham chiếu Book. Đọc số phần tử bằng size(), không dùng length. Với s phần tử, chỉ số đang có là 0 đến s - 1. Kiểu trong dấu <> phải là kiểu tham chiếu; dùng Integer thay cho int, Java có thể tự đóng hộp/mở hộp khi phù hợp. ArrayList cho phép null, nhưng ứng dụng của bạn có thể đặt quy tắc cấm null.
:::
:::figure v1-8-4-h2
Không có bản sao Book tự động khi thêm vào list.
:::

## 2. Thao tác cơ bản và miền chỉ số

:::definition Thao tác cơ bản và miền chỉ số
add(x) nối cuối; add(i, x) chèn vào vị trí i và cho phép i bằng size. get(i) đọc ô có sẵn; set(i, x) thay ô ấy và trả giá trị cũ, không thêm ô. remove(i) xóa theo chỉ số rồi dịch phần tử sau sang trái. remove(Object) tìm lần đầu bằng equals và trả boolean. get, set, remove theo chỉ số đều cần 0 <= i < size; sai miền gây IndexOutOfBoundsException.
:::

## 3. Size, capacity và xóa khi duyệt

:::definition Size, capacity và xóa khi duyệt
size là số phần tử thật, còn capacity là dung lượng mảng nền. Còn chỗ chứa không có nghĩa get được ô chưa thêm. Khi remove(i), phần tử kế tiếp dịch vào i nên vòng tăng i có thể bỏ sót. Muốn xóa nhiều phần tử bằng cách đơn giản trong bài, duyệt chỉ số từ cuối về đầu. Không gọi list.remove để sửa cấu trúc trong for-each thông thường.
:::

## 4. Đối tượng trong danh sách và alias

:::definition Đối tượng trong danh sách và alias
add(book) chỉ chép tham chiếu vào ô. Sửa Book qua một biến khác thì get từ danh sách cũng thấy thay đổi nếu đó là cùng đối tượng. Thêm cùng book hai lần tạo hai ô cùng trỏ tới nó. Xóa một ô cũng chưa chắc khiến đối tượng đủ điều kiện thu gom: biến khác hoặc ô khác có thể còn trỏ đến.
:::

## 5. Cộng tác, composition và tìm kiếm

:::definition Cộng tác, composition và tìm kiếm
Catalog có danh sách Book và cung cấp thêm, tìm, đếm. Giao diện hỏi Catalog; Catalog duyệt và hỏi các Book qua phương thức. Đó là cộng tác (collaboration) và cách dùng các đối tượng như thành phần (composition, quan hệ has-a). Cần nói rõ ai tạo, giữ và được sửa thành phần; chỉ có một trường tham chiếu chưa tự chứng minh sở hữu độc quyền. Tìm id phải chốt cách xử lý trùng và không thấy, dùng so nội dung cho chuỗi.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Duyệt i từ size ban đầu - 1 về 0; chỉ xóa ô i nếu thỏa điều kiện; không có nơi khác cùng sửa cấu trúc.

**Điều bạn có thể tin vào.** Bạn xét đủ từng phần tử ban đầu mà không bỏ qua phần tử dịch chỗ.

**Nếu làm sai điều kiện.** Duyệt tăng i rồi xóa trong [2, 2, 3] có thể bỏ số 2 thứ hai vì nó dịch vào ô vừa xét.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Xóa ô i chỉ làm các ô phía sau dịch trái. Những ô nhỏ hơn i mà bạn chưa xét vẫn nằm nguyên. Giảm i tiếp sẽ đi đúng tới phần tử chưa xét kế tiếp.
:::
:::figure v1-8-4-h3
Không dùng chỉ số cũ sau xóa mà chưa tính lại vị trí.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chọn kiểu phần tử, quy tắc null và dữ liệu trùng.
2. Phân biệt đang thêm một ô hay thay ô đã có.
3. Kiểm chỉ số theo size hiện tại và theo thao tác.
4. Chỉ đọc thì dùng for-each; xóa nhiều thì dùng cách kiểm soát được sự dịch ô.
5. Thử rỗng, một phần tử, trùng, không thấy và hai kiểu remove của Integer.
:::
:::figure v1-8-4-h4
Với Integer, phân biệt remove(1) và remove(Integer.valueOf(1)).
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Thêm và đọc {level=1 dang=D1}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
ArrayList<String> a = new ArrayList<>();

a.add("Lan");

a.add("Minh");

System.out.println(a.size());

System.out.print(a.get(1));
```

:::solution
Hai lần add đưa Lan vào ô 0 và Minh vào ô 1. size là 2. get(1) lấy ô thứ hai nên được Minh.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `Minh`.
:::

:::
:::example Ví dụ 2 — Thay khác chèn {level=2 dang=D2}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
ArrayList<String> a = new ArrayList<>(List.of("A", "C"));

a.add(1, "B");

String old = a.set(0, "X");

System.out.println(old);

System.out.print(a);
```

:::solution
Chèn B ở chỉ số 1 làm C dịch sang 2. set(0, X) thay A bằng X mà không đổi size và trả lại A. Danh sách cuối là [X, B, C].

**Kết quả để đối chiếu.** Chương trình in: `A` rồi `[X, B, C]`.
:::

:::
:::example Ví dụ 3 — Remove theo chỉ số {level=2 dang=D3}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
ArrayList<Integer> a = new ArrayList<>(List.of(7, 1, 9));

System.out.println(a.remove(1));

System.out.print(a);
```

:::solution
Đối số 1 là int nên Java chọn remove(int index). Nó xóa ô 1 chứa số 1 và trả phần tử ấy. Số 9 dịch về ô 1, danh sách còn [7, 9].

**Kết quả để đối chiếu.** Chương trình in: `1` rồi `[7, 9]`.
:::

:::
:::example Ví dụ 4 — Remove theo giá trị {level=2 dang=D4}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
ArrayList<Integer> a = new ArrayList<>(List.of(7, 1, 9));

System.out.println(a.remove(Integer.valueOf(7)));

System.out.print(a);
```

:::solution
Integer.valueOf(7) làm đối số thuộc kiểu Integer, chọn remove(Object). Nó tìm giá trị 7, xóa lần đầu và trả true. Đây không phải yêu cầu xóa ô số 7.

**Kết quả để đối chiếu.** Chương trình in: `true` rồi `[1, 9]`.
:::

:::
:::example Ví dụ 5 — Sửa đối tượng đã thêm {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Book {

    int price;

    Book(int p) {
        price = p;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Book b = new Book(10);

ArrayList<Book> a = new ArrayList<>();

a.add(b);

b.price = 20;

System.out.print(a.get(0).price);
```

:::solution
b và ô đầu danh sách cùng trỏ Book B. Thay b.price thành 20 là sửa B, nên lấy qua get(0) cũng đọc 20. add không tạo Book thứ hai.

**Kết quả để đối chiếu.** Chương trình in: `20`.
:::

:::
:::example Ví dụ 6 — Xóa nhiều từ cuối {level=2 dang=D6}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
ArrayList<Integer> a = new ArrayList<>(List.of(2, 2, 3, 2));

for (int i = a.size() - 1; i >= 0; i--) if (a.get(i) == 2) a.remove(i);

System.out.print(a);
```

:::solution
Vòng đi từ chỉ số cuối. Nó xóa số 2 ở ô 3, rồi ô 1, rồi ô 0. Các ô nhỏ hơn chỉ số đang xét chưa bị dịch, nên không bỏ sót hai số 2 đứng cạnh nhau. Chỉ còn [3].

**Kết quả để đối chiếu.** Chương trình in: `[3]`.
:::

:::
:::example Ví dụ 7 — Tìm đối tượng theo id {level=3 dang=D7}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Book {

    String id;

    Book(String id) {
        this.id = id;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
ArrayList<Book> a = new ArrayList<>();

a.add(new Book("B1"));

a.add(new Book("B2"));

Book found = null;

for (Book b : a)
    if (b.id.equals("B2")) {
        found = b;
        break;
    }

System.out.print(found == null ? "missing" : found.id);
```

:::solution
Lượt đầu gặp B1 nên chưa chọn. Lượt sau id của Book bằng nội dung B2 thì found nhận tham chiếu đối tượng ấy và thoát. Nếu không có Book phù hợp, found giữ null và nhánh in sẽ báo missing.

**Kết quả để đối chiếu.** Chương trình in: `B2`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Viết ArrayList<int>. **Hãy sửa thế này:** Dùng ArrayList<Integer>.
- **Dễ viết nhầm:** Gọi set(size, x) để thêm cuối. **Hãy sửa thế này:** Dùng add(x); set cần một ô đang tồn tại.
- **Dễ viết nhầm:** Dùng remove(7) để xóa giá trị 7 trong danh sách Integer. **Hãy sửa thế này:** Dùng remove(Integer.valueOf(7)) nếu muốn xóa theo giá trị.
- **Dễ viết nhầm:** Xóa bằng list.remove trong for-each. **Hãy sửa thế này:** Chọn cách duyệt/xóa phù hợp, như chỉ số ngược trong bài.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| array / ArrayList | length cố định / size thay đổi. |
| add / set | Thêm ô / thay giá trị ô đã có. |
| remove(int) / remove(Object) | Theo vị trí / theo giá trị bằng equals. |
| size / capacity | Phần tử logic / dung lượng nền. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-9-1]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Việc | Lệnh và giới hạn |
|---|---|
| Nối cuối | add(x) |
| Chèn | add(i, x), 0 <= i <= size |
| Đọc/thay/xóa theo ô | get, set, remove(i), 0 <= i < size |
| Đếm phần tử | size() |
| Xóa theo giá trị | remove(Object), dùng equals, trả boolean |
| Xóa nhiều | Duyệt chỉ số từ cuối về 0 |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| ArrayList | danh sách mảng co giãn |
| size | số phần tử |
| capacity | dung lượng |
| composition | kết hợp thành phần |
| collaboration | cộng tác |
| boxing | đóng hộp kiểu nguyên thủy |

## Tự kiểm tra

:::quiz Câu 1
Danh sách mới tạo chưa thêm gì có size bằng mấy?

:::answer 0
Bằng 0; dung lượng bên trong nếu có không được tính là phần tử.
:::
:::
:::quiz Câu 2
set có tăng số phần tử không?

:::answer Không
Không. Nó thay giá trị của một ô đã có; add mới thêm ô.
:::
:::
:::quiz Câu 3
Với [5, 7, 9], remove(1) xóa số nào?

:::answer 7
Xóa 7 vì đối số int 1 là chỉ số.
:::
:::
:::quiz Câu 4
Muốn xóa giá trị 1 trong ArrayList<Integer> thì chọn cách nào?

:::answer remove(Integer.valueOf(1))
Dùng remove(Integer.valueOf(1)) để chọn bản nhận Object.
:::
:::
:::quiz Câu 5
Thêm cùng Book hai lần có tạo hai Book không?

:::answer Không
Không. Chỉ có hai ô chứa cùng tham chiếu, trừ khi bạn chủ động tạo đối tượng khác.
:::
:::
:::quiz Câu 6
Danh sách hai phần tử có get(2) được không?

:::answer Không
Không. Hai chỉ số hợp lệ là 0 và 1; 2 bằng size nên đã vượt biên.
:::
:::

## Nguồn đối chiếu

- [Java21 ArrayList API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) — Đã mở đặc tả size, add, get, set, remove và hợp đồng chỉ số.
- [MOOC.fi Part4.2](https://java-programming.mooc.fi/part-4/2-objects-in-a-list/) — Đã mở: thêm và duyệt các đối tượng trong danh sách.
