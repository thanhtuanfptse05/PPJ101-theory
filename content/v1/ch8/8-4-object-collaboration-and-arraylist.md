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

:::summary Tóm tắt 1 phút
Các đối tượng cộng tác qua phương thức và tham chiếu thành phần. ArrayList lưu một dãy tham chiếu có thể đổi kích thước, giúp quản lý nhiều đối tượng khi chưa biết số lượng trước. Bài này nối trách nhiệm lớp với add/get/set/remove, duyệt và tìm đối tượng.
:::
:::goals Học xong làm được
- Dùng ArrayList<T> để thêm, đọc, thay và xóa.
- Phân biệt size với capacity và ô danh sách với đối tượng phần tử.
- Thiết kế cộng tác giữa lớp quản lý và đối tượng miền.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-8-3]].
:::
:::intuition Bức tranh lớn
Danh sách mượn sách giữ các thẻ chỉ đến sách, không tự nhân bản sách mỗi lần thêm. Lớp Library chịu trách nhiệm quản lý tập sách; Book biết thông tin và hành vi của chính nó. Nhờ vậy giao diện không phải tự sửa hàng loạt fields.
:::
:::figure v1-8-4-h1
Mũi tên thể hiện lời gọi từ giao diện đến quản lý và đối tượng miền.
:::

## 1. ArrayList và kiểu phần tử

:::definition ArrayList và kiểu phần tử
`ArrayList<Book> books=new ArrayList<>();` tạo danh sách rỗng chứa tham chiếu Book. Chỉ số0..size−1, số lượng đọc bằng size(), không dùng length. Đối số kiểu là kiểu tham chiếu; dùng Integer thay int trong ArrayList<Integer>, Java tự boxing/unboxing khi phù hợp. ArrayList cho phép null, nhưng ứng dụng có thể cấm bằng hợp đồng riêng.
:::
:::figure v1-8-4-h2
Không có bản sao Book tự động khi thêm vào list.
:::

## 2. Thao tác cơ bản và miền chỉ số

:::definition Thao tác cơ bản và miền chỉ số
add(x) nối cuối; add(i,x) chèn với0≤i≤size; get(i) đọc, set(i,x) thay và trả phần tử cũ với0≤i<size. remove(i) xóa theo chỉ số, dịch các phần tử sau sang trái; remove(Object) xóa lần xuất hiện đầu bằng equals và trả boolean. Chỉ số không hợp lệ ném IndexOutOfBoundsException.
:::

## 3. Size, capacity và xóa khi duyệt

:::definition Size, capacity và xóa khi duyệt
size là số phần tử logic; capacity là dung lượng mảng nền, không đồng nghĩa số phần tử. Không truy cập ô trống chỉ vì capacity còn. Khi remove theo chỉ số, phần tử sau dịch trái: nếu duyệt tăng i vô điều kiện có thể bỏ sót. Cách đơn giản để xóa nhiều là duyệt chỉ số từ cuối về đầu; không sửa cấu trúc bằng list.remove trong for-each thông thường.
:::

## 4. Đối tượng trong danh sách và alias

:::definition Đối tượng trong danh sách và alias
add(book) sao giá trị tham chiếu vào ô danh sách. Sửa book qua method sẽ hiện khi lấy lại cùng đối tượng từ list; thêm cùng book hai lần tạo hai ô cùng trỏ một đối tượng, không hai sách độc lập. Xóa một ô không nhất thiết làm đối tượng không reachable nếu còn biến hoặc ô khác trỏ tới.
:::

## 5. Cộng tác, composition và tìm kiếm

:::definition Cộng tác, composition và tìm kiếm
Lớp Catalog có một ArrayList<Book> và cung cấp add/find/count. Đây là quan hệ has-a/composition theo thiết kế trách nhiệm; mức sở hữu vòng đời cần nêu rõ, không suy chỉ từ field. UI gọi Catalog, Catalog duyệt Book và hỏi getter; mỗi lớp giữ quy tắc riêng. Tìm theo id cần xử lý trùng/notfound theo hợp đồng; không dựa == để so chuỗi id.
:::

## Quy tắc và vì sao đúng

:::theorem Xóa từ cuối không bỏ sót ô chưa xét
**Điều kiện.** Duyệt i từ size ban đầu−1 về0, chỉ xóa ô i nếu thỏa điều kiện; không thay đổi cấu trúc ở nơi khác trong lúc duyệt.

**Kết luận.** Mỗi phần tử ban đầu được xét đúng một lần; các ô chưa xét ở chỉ số nhỏ hơn i không bị dịch khỏi vị trí.

**Nếu bỏ điều kiện.** Duyệt tăng i rồi remove(i) ở [2,2,3] có thể bỏ qua số2 thứ hai vì nó dịch vào ô vừa xét.
:::
:::proof Giải thích quy tắc
Xóa i chỉ dịch vùng chỉ số lớn hơn i sang trái. Vùng nhỏ hơn i chưa xét không đổi; giảm i vẫn chọn đúng phần tử kế tiếp cần xét.
:::
:::figure v1-8-4-h3
Không dùng chỉ số cũ sau xóa mà chưa tính lại vị trí.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chọn lớp phần tử và lớp quản lý danh sách cùng hợp đồng null/trùng.
2. Tạo list rỗng; phân biệt add chèn với set thay.
3. Kiểm chỉ số theo thao tác và size hiện tại.
4. Duyệt đọc bằng for-each; xóa có kiểm soát bằng chỉ số ngược.
5. Test0/1 phần tử, trùng, không thấy và remove Integer overload.
:::
:::figure v1-8-4-h4
Với Integer, phân biệt remove(1) và remove(Integer.valueOf(1)).
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Thêm và đọc {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống thêm và đọc.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<String> a = new ArrayList<>();

a.add("Lan");

a.add("Minh");

System.out.println(a.size());

System.out.print(a.get(1));
```

:::solution 
**Nhận dạng.** Danh sách tăng số phần tử bằng add.

**Giải.**

1. Hai lần add tạo hai ô logic0,1.
2. size2 và get(1) là Minh.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `2` rồi `Minh`.
:::

:::
:::example Ví dụ 2 — Thay khác chèn {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống thay khác chèn.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<String> a = new ArrayList<>(List.of("A", "C"));

a.add(1, "B");

String old = a.set(0, "X");

System.out.println(old);

System.out.print(a);
```

:::solution 
**Nhận dạng.** add(index) tăng size, set không tăng.

**Giải.**

1. Chèn B ở1, C dịch sang2.
2. Thay ô0 bằngX, set trả phần tử cũ A.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `A` rồi `[X, B, C]`.
:::

:::
:::example Ví dụ 3 — Remove theo chỉ số {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống remove theo chỉ số.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<Integer> a = new ArrayList<>(List.of(7, 1, 9));

System.out.println(a.remove(1));

System.out.print(a);
```

:::solution 
**Nhận dạng.** Đối số int chọn remove(int index).

**Giải.**

1. Xóa ô1 chứa1, trả giá trị đã xóa.
2. 9 dịch từ2 về1.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `1` rồi `[7, 9]`.
:::

:::
:::example Ví dụ 4 — Remove theo giá trị {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống remove theo giá trị.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<Integer> a = new ArrayList<>(List.of(7, 1, 9));

System.out.println(a.remove(Integer.valueOf(7)));

System.out.print(a);
```

:::solution 
**Nhận dạng.** Integer object chọn remove(Object).

**Giải.**

1. Tìm giá trị bằng7, lần đầu ở0.
2. Xóa và trảtrue; không hiểu7 là chỉ số.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `true` rồi `[1, 9]`.
:::

:::
:::example Ví dụ 5 — Sửa đối tượng đã thêm {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống sửa đối tượng đã thêm.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Book {

    int price;

    Book(int p) {
        price = p;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Book b = new Book(10);

ArrayList<Book> a = new ArrayList<>();

a.add(b);

b.price = 20;

System.out.print(a.get(0).price);
```

:::solution 
**Nhận dạng.** List giữ cùng tham chiếu.

**Giải.**

1. Ô0 và biến b cùng trỏ Book B.
2. Ghi B.price20 được thấy qua get(0).

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `20`.
:::

:::
:::example Ví dụ 6 — Xóa nhiều từ cuối {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống xóa nhiều từ cuối.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
ArrayList<Integer> a = new ArrayList<>(List.of(2, 2, 3, 2));

for (int i = a.size() - 1; i >= 0; i--) if (a.get(i) == 2) a.remove(i);

System.out.print(a);
```

:::solution 
**Nhận dạng.** Duyệt ngược tránh bỏ phần tử dịch trái.

**Giải.**

1. Xóa ô3 rồi ô1 rồi ô0.
2. Chỉ3 ở lại, không bỏ qua hai số2 kề nhau.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `[3]`.
:::

:::
:::example Ví dụ 7 — Tìm đối tượng theo id {level=3 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống tìm đối tượng theo id.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Book {

    String id;

    Book(String id) {
        this.id = id;
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Duyệt tham chiếu và hỏi thuộc tính miền.

**Giải.**

1. B1 không trùng, B2 trùng nội dung.
2. found nhận tham chiếu đối tượng B2; null là quy ước không thấy.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `B2`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** ArrayList<int>. **Đúng:** Dùng ArrayList<Integer>.
- **Sai:** set(size,x) để thêm cuối. **Đúng:** Dùng add(x); set cần i<size.
- **Sai:** remove(7) để xóa giá trị7 trong list Integer. **Đúng:** Dùng remove(Integer.valueOf(7)) nếu muốn xóa theo giá trị.
- **Sai:** Xóa trong for-each bằng list.remove. **Đúng:** Dùng cách duyệt/xóa đúng hợp đồng, ở bài này duyệt chỉ số ngược.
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

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Miền và kết quả |
|---|---|
| get,set,remove(index) | 0≤i<size |
| add(index,x) | 0≤i≤size |
| size() | Số phần tử logic |
| add(x) | Nối cuối |
| remove(value) | Lần đầu bằng equals; boolean |
| Xóa nhiều | Duyệt chỉ số từ cuối về0 |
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
List rỗng size bằng?

:::answer 0
Chưa có phần tử dù có thể có dung lượng nền.
:::

:::
:::quiz Câu 2
set có làm size tăng không?

:::answer Không
Nó thay ô hiện có; dùng add để thêm.
:::

:::
:::quiz Câu 3
[5,7,9].remove(1) xóa giá trị nào?

:::answer 7
1 là chỉ số vì đối số int.
:::

:::
:::quiz Câu 4
Muốn xóa giá trị1 phải viết gì?

:::answer remove(Integer.valueOf(1))
Chọn overload nhận Object, không overload chỉ số.
:::

:::
:::quiz Câu 5
Thêm cùng Book hai lần tạo hai Book?

:::answer Không
Tạo hai ô cùng tham chiếu; new mới tạo đối tượng.
:::

:::
:::quiz Câu 6
List2 ô get(2) có đúng không?

:::answer Không
Chỉ số hợp lệ0,1;2 bằng size.
:::

:::

## Nguồn đối chiếu

- [Java21 ArrayList API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) — Đã mở đặc tả size, add, get, set, remove và hợp đồng chỉ số.
- [MOOC.fi Part4.2](https://java-programming.mooc.fi/part-4/2-objects-in-a-list/) — Đã mở: thêm và duyệt các đối tượng trong danh sách.
