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

:::intuition Hình dung trước khi đọc tên gọi
Danh sách sách giống sổ có các dòng chỉ tới từng cuốn. Ghi thêm cùng một cuốn hai lần không tự tạo một cuốn mới. Một lớp Catalog nên quản lý sổ; từng Book giữ dữ liệu và việc thuộc chính cuốn sách ấy.
:::

## 1. ArrayList: mảng biết co giãn

Mảng có kích thước cố định. `ArrayList` tự nới rộng khi thêm, tự dồn lại khi xóa.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("An");
        names.add("Binh");
        names.add("Chi");
        System.out.println(names);
        System.out.println("So nguoi: " + names.size());
        System.out.println("Dau tien: " + names.get(0));
        names.remove("Binh");
        System.out.println(names);
    }
}
```

```text
[An, Binh, Chi]
So nguoi: 3
Dau tien: An
[An, Chi]
```

- `ArrayList<String>`: danh sách chứa `String`. Kiểu trong `< >` cho biết bên trong là gì.
- `new ArrayList<>()`: tạo danh sách rỗng, vế phải để trống `<>` được.
- Cần `import java.util.ArrayList;`.
- In thẳng ra được nội dung, không cần `Arrays.toString`.

| Việc | Mảng | ArrayList |
|---|---|---|
| Đọc phần tử | `a[i]` | `list.get(i)` |
| Sửa phần tử | `a[i] = x` | `list.set(i, x)` |
| Số phần tử | `a.length` | `list.size()` |
| Thêm cuối | không được | `list.add(x)` |
| Chèn giữa | không được | `list.add(i, x)` |
| Xóa | không được | `list.remove(i)` |
| Có chứa? | tự viết | `list.contains(x)` |
| Vị trí | tự viết | `list.indexOf(x)` |

Trong `< >` phải là kiểu đối tượng. Danh sách số nguyên viết `ArrayList<Integer>`, không viết `<int>`. Java tự đổi qua lại giữa `int` và `Integer`.

## 2. set thay, add chèn

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        list.add(10);
        list.add(20);
        list.add(30);
        list.set(1, 99);
        System.out.println("set(1, 99): " + list);
        list.add(1, 55);
        System.out.println("add(1, 55): " + list);
        list.remove(0);
        System.out.println("remove(0) : " + list);
        System.out.println(list.get(3));
    }
}
```

```text
set(1, 99): [10, 99, 30]
add(1, 55): [10, 55, 99, 30]
remove(0) : [55, 99, 30]
Exception in thread "main" java.lang.IndexOutOfBoundsException: Index 3 out of bounds for length 3
	... (các dòng bên trong thư viện Java)
	at Main.main(Main.java:16)
```

- `set(1, 99)` **ghi đè** ô 1, số ô không đổi.
- `add(1, 55)` **chen** vào ô 1, các ô sau lùi lại một chỗ.
- `remove(0)` xóa ô 0, các ô sau dồn lên.
- Còn 3 phần tử (0, 1, 2) mà gọi `get(3)` thì sập với `IndexOutOfBoundsException`.

:::wrong remove với danh sách số
```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        list.add(5);
        list.add(1);
        list.add(7);
        list.remove(1);
        System.out.println(list);
        list.remove(Integer.valueOf(7));
        System.out.println(list);
    }
}
```

```text
[5, 7]
[5]
```
`remove(1)` xóa **vị trí** 1, không phải số 1. Muốn xóa theo **giá trị** thì viết `Integer.valueOf(7)`.
:::

:::figure v1-8-4-h4
Với Integer, phân biệt remove(1) và remove(Integer.valueOf(1)).
:::

## 3. Danh sách đối tượng

Đây là cách dùng phổ biến nhất: mỗi phần tử là một đối tượng của lớp bạn tự viết.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<Book> books = new ArrayList<>();
        books.add(new Book("B1", "Java co ban", 3));
        books.add(new Book("B2", "Thuat toan", 0));
        books.add(new Book("B3", "Mang may tinh", 5));
        int total = 0;
        for (Book b : books) {
            System.out.println(b.getId() + " - " + b.getTitle());
            total += b.getCopies();
        }
        System.out.println("Tong so cuon: " + total);
    }
}

class Book {

    private final String id;
    private final String title;
    private int copies;

    Book(String id, String title, int copies) {
        this.id = id;
        this.title = title;
        this.copies = copies;
    }

    String getId() {
        return id;
    }

    String getTitle() {
        return title;
    }

    int getCopies() {
        return copies;
    }
}
```

```text
B1 - Java co ban
B2 - Thuat toan
B3 - Mang may tinh
Tong so cuon: 8
```

Danh sách chứa **mũi tên** tới các đối tượng. Lấy ra rồi sửa thì đối tượng trong danh sách cũng đổi, vì chỉ có một đối tượng:

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<Book> books = new ArrayList<>();
        Book b = new Book("Java");
        books.add(b);
        b.title = "Java 21";
        System.out.println(books.get(0).title);
    }
}

class Book {

    String title;

    Book(String title) {
        this.title = title;
    }
}
```

```text
Java 21
```

:::figure v1-8-4-h2
Không có bản sao Book tự động khi thêm vào list.
:::

## 4. Lớp quản lý: gom danh sách và thao tác

Đừng để `main` tự vọc vào danh sách. Tạo một lớp giữ danh sách và cung cấp các việc cần làm. Đây là khung của hầu hết bài Lab 2 và dự án:

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Library lib = new Library();
        System.out.println("Them B1: " + lib.add(new Book("B1", "Java")));
        System.out.println("Them B2: " + lib.add(new Book("B2", "SQL")));
        System.out.println("Them B1 lan nua: " + lib.add(new Book("B1", "Trung ma")));
        Book b = lib.findById("B2");
        System.out.println("Tim B2: " + (b == null ? "khong co" : b.getTitle()));
        System.out.println("Xoa B9: " + lib.removeById("B9"));
        System.out.println("Con " + lib.count() + " cuon");
    }
}

class Book {

    private final String id;
    private final String title;

    Book(String id, String title) {
        this.id = id;
        this.title = title;
    }

    String getId() {
        return id;
    }

    String getTitle() {
        return title;
    }
}

class Library {

    private final ArrayList<Book> books = new ArrayList<>();

    Book findById(String id) {
        for (Book b : books) {
            if (b.getId().equals(id)) {
                return b;
            }
        }
        return null;
    }

    boolean add(Book book) {
        if (findById(book.getId()) != null) {
            return false;
        }
        books.add(book);
        return true;
    }

    boolean removeById(String id) {
        Book found = findById(id);
        if (found == null) {
            return false;
        }
        books.remove(found);
        return true;
    }

    int count() {
        return books.size();
    }
}
```

```text
Them B1: true
Them B2: true
Them B1 lan nua: false
Tim B2: SQL
Xoa B9: false
Con 2 cuon
```

- `Book` lo việc của **một** cuốn sách.
- `Library` lo việc của **cả tập** sách: thêm, tìm, xóa, không cho trùng mã.
- `main` chỉ nhờ `Library` làm.

`findById` trả `null` khi không thấy, nên nơi gọi **luôn phải kiểm `null`**. `Library` **có** nhiều `Book` bên trong: quan hệ này gọi là **has-a** (composition).

:::figure v1-8-4-h1
Mũi tên thể hiện lời gọi từ giao diện đến quản lý và đối tượng miền.
:::

## 5. Xóa trong khi duyệt

Xóa trong for-each gây lỗi `ConcurrentModificationException`. Xóa trong vòng `for` đi xuôi thì **bỏ sót**:

```java run
import java.util.ArrayList;
import java.util.List;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>(List.of(2, 4, 6, 7));
        for (int i = 0; i < a.size(); i++) {
            if (a.get(i) % 2 == 0) {
                a.remove(i);
            }
        }
        System.out.println("di xuoi : " + a);

        ArrayList<Integer> b = new ArrayList<>(List.of(2, 4, 6, 7));
        for (int i = b.size() - 1; i >= 0; i--) {
            if (b.get(i) % 2 == 0) {
                b.remove(i);
            }
        }
        System.out.println("di nguoc: " + b);
    }
}
```

```text
di xuoi : [4, 7]
di nguoc: [7]
```

Đi xuôi: xóa số 2 ở ô 0 thì số 4 dồn về ô 0, nhưng `i` đã sang 1, nên số 4 thoát. Đi **ngược từ cuối** thì phần bị dồn là phần đã xét rồi.

:::figure v1-8-4-h3
Không dùng chỉ số cũ sau xóa mà chưa tính lại vị trí.
:::

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Thêm và đọc {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        ArrayList<String> a = new ArrayList<>();
        a.add("Lan");
        a.add("Minh");
        System.out.println(a.size());
        System.out.print(a.get(1));
    }
}
```

:::solution
```text
2
Minh
```

Hai lần add đưa Lan vào ô 0 và Minh vào ô 1. size là 2. get(1) lấy ô thứ hai nên được Minh.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `Minh`.
:::

:::

:::example Ví dụ 2 — Thay khác chèn {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;
import java.util.List;

public class Main {

    public static void main(String[] args) {
        ArrayList<String> a = new ArrayList<>(List.of("A", "C"));
        a.add(1, "B");
        String old = a.set(0, "X");
        System.out.println(old);
        System.out.print(a);
    }
}
```

:::solution
```text
A
[X, B, C]
```

Chèn B ở chỉ số 1 làm C dịch sang 2. set(0, X) thay A bằng X mà không đổi size và trả lại A. Danh sách cuối là [X, B, C].

**Kết quả để đối chiếu.** Chương trình in: `A` rồi `[X, B, C]`.
:::

:::

:::example Ví dụ 3 — Remove theo chỉ số {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;
import java.util.List;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>(List.of(7, 1, 9));
        System.out.println(a.remove(1));
        System.out.print(a);
    }
}
```

:::solution
```text
1
[7, 9]
```

Đối số 1 là int nên Java chọn remove(int index). Nó xóa ô 1 chứa số 1 và trả phần tử ấy. Số 9 dịch về ô 1, danh sách còn [7, 9].

**Kết quả để đối chiếu.** Chương trình in: `1` rồi `[7, 9]`.
:::

:::

:::example Ví dụ 4 — Remove theo giá trị {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;
import java.util.List;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>(List.of(7, 1, 9));
        System.out.println(a.remove(Integer.valueOf(7)));
        System.out.print(a);
    }
}
```

:::solution
```text
true
[1, 9]
```

Integer.valueOf(7) làm đối số thuộc kiểu Integer, chọn remove(Object). Nó tìm giá trị 7, xóa lần đầu và trả true. Đây không phải yêu cầu xóa ô số 7.

**Kết quả để đối chiếu.** Chương trình in: `true` rồi `[1, 9]`.
:::

:::

:::example Ví dụ 5 — Sửa đối tượng đã thêm {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Book b = new Book(10);
        ArrayList<Book> a = new ArrayList<>();
        a.add(b);
        b.price = 20;
        System.out.print(a.get(0).price);
    }
}

class Book {

    int price;

    Book(int p) {
        price = p;
    }
}
```

:::solution
```text
20
```

b và ô đầu danh sách cùng trỏ Book B. Thay b.price thành 20 là sửa B, nên lấy qua get(0) cũng đọc 20. add không tạo Book thứ hai.

**Kết quả để đối chiếu.** Chương trình in: `20`.
:::

:::

:::example Ví dụ 6 — Xóa nhiều từ cuối {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;
import java.util.List;

public class Main {

    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>(List.of(2, 2, 3, 2));
        for (int i = a.size() - 1; i >= 0; i--) if (a.get(i) == 2) a.remove(i);
        System.out.print(a);
    }
}
```

:::solution
```text
[3]
```

Vòng đi từ chỉ số cuối. Nó xóa số 2 ở ô 3, rồi ô 1, rồi ô 0. Các ô nhỏ hơn chỉ số đang xét chưa bị dịch, nên không bỏ sót hai số 2 đứng cạnh nhau. Chỉ còn [3].

**Kết quả để đối chiếu.** Chương trình in: `[3]`.
:::

:::

:::example Ví dụ 7 — Tìm đối tượng theo id {level=3 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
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
    }
}

class Book {

    String id;

    Book(String id) {
        this.id = id;
    }
}
```

:::solution
```text
B2
```

Lượt đầu gặp B1 nên chưa chọn. Lượt sau id của Book bằng nội dung B2 thì found nhận tham chiếu đối tượng ấy và thoát. Nếu không có Book phù hợp, found giữ null và nhánh in sẽ báo missing.

**Kết quả để đối chiếu.** Chương trình in: `B2`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chọn kiểu phần tử, quy tắc null và dữ liệu trùng.
2. Phân biệt đang thêm một ô hay thay ô đã có.
3. Kiểm chỉ số theo size hiện tại và theo thao tác.
4. Chỉ đọc thì dùng for-each; xóa nhiều thì dùng cách kiểm soát được sự dịch ô.
5. Thử rỗng, một phần tử, trùng, không thấy và hai kiểu remove của Integer.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Danh sách mua sắm {level=1}
Đọc tên các món (mỗi món một từ) tới khi gặp `xong`. Món đã có thì in `Trung`. Cuối cùng in danh sách. Thử `sua`, `trung`, `sua`, `gao`, `xong`.

:::solution
```java run in="sua|trung|sua|gao|xong"
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> items = new ArrayList<>();
        String s = sc.next();
        while (!s.equals("xong")) {
            if (items.contains(s)) {
                System.out.println("Trung " + s);
            } else {
                items.add(s);
            }
            s = sc.next();
        }
        System.out.println(items);
    }
}
```

```text
Trung sua
[sua, trung, gao]
```

`contains` so bằng `equals`, nên hoạt động đúng với `String`.
:::
:::

:::exercise Bài 2. Lớp học {level=2}
Lớp `Student` có tên và điểm. Lớp `Classroom` có: `add`, `average()`, `best()` trả về sinh viên điểm cao nhất (lớp rỗng thì trả `null`), `passed()` trả về **danh sách** sinh viên từ 5 điểm.

:::hint
`best()` là bài tìm lớn nhất, chỉ thay `a[i]` bằng `s.getScore()`. `passed()` tạo một `ArrayList` mới rồi thêm dần vào.
:::

:::solution
```java run
import java.util.ArrayList;
import java.util.Locale;

public class Main {

    public static void main(String[] args) {
        Classroom room = new Classroom();
        System.out.println("Rong: " + room.best());
        room.add(new Student("An", 7));
        room.add(new Student("Binh", 4));
        room.add(new Student("Chi", 9));
        System.out.printf(Locale.US, "TB %.2f%n", room.average());
        System.out.println("Cao nhat " + room.best().getName());
        for (Student s : room.passed()) {
            System.out.println("Dat: " + s.getName());
        }
    }
}

class Student {

    private final String name;
    private final int score;

    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

class Classroom {

    private final ArrayList<Student> list = new ArrayList<>();

    void add(Student s) {
        list.add(s);
    }

    double average() {
        if (list.isEmpty()) {
            return 0;
        }
        int sum = 0;
        for (Student s : list) {
            sum += s.getScore();
        }
        return (double) sum / list.size();
    }

    Student best() {
        Student best = null;
        for (Student s : list) {
            if (best == null || s.getScore() > best.getScore()) {
                best = s;
            }
        }
        return best;
    }

    ArrayList<Student> passed() {
        ArrayList<Student> result = new ArrayList<>();
        for (Student s : list) {
            if (s.getScore() >= 5) {
                result.add(s);
            }
        }
        return result;
    }
}
```

```text
Rong: null
TB 6.67
Cao nhat Chi
Dat: An
Dat: Chi
```

`best == null ||` đứng trước để lượt đầu tiên không gọi `getScore()` trên `null`.
:::
:::

:::exercise Bài 3. Giỏ hàng {level=3}
Lớp `Cart` lưu tên món, giá, số lượng. Thêm món **đã có** thì tăng số lượng chứ không thêm dòng mới. Có `total()` và `print()`.

:::hint
Tạo lớp `Line` cho một dòng trong giỏ. Khi thêm: tìm dòng có cùng tên; thấy thì tăng số lượng, không thấy thì thêm dòng mới.
:::

:::solution
```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Cart cart = new Cart();
        cart.add("But", 5, 2);
        cart.add("Vo", 12, 1);
        cart.add("But", 5, 3);
        cart.print();
    }
}

class Line {

    private final String name;
    private final int price;
    private int quantity;

    Line(String name, int price, int quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    String getName() {
        return name;
    }

    void addQuantity(int n) {
        quantity += n;
    }

    int total() {
        return price * quantity;
    }

    String text() {
        return name + " x" + quantity + " = " + total();
    }
}

class Cart {

    private final ArrayList<Line> lines = new ArrayList<>();

    void add(String name, int price, int quantity) {
        for (Line line : lines) {
            if (line.getName().equals(name)) {
                line.addQuantity(quantity);
                return;
            }
        }
        lines.add(new Line(name, price, quantity));
    }

    int total() {
        int sum = 0;
        for (Line line : lines) {
            sum += line.total();
        }
        return sum;
    }

    void print() {
        for (Line line : lines) {
            System.out.println(line.text());
        }
        System.out.println("Tong " + total());
    }
}
```

```text
But x5 = 25
Vo x1 = 12
Tong 37
```
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Duyệt i từ size ban đầu - 1 về 0; chỉ xóa ô i nếu thỏa điều kiện; không có nơi khác cùng sửa cấu trúc.

**Điều bạn có thể tin vào.** Bạn xét đủ từng phần tử ban đầu mà không bỏ qua phần tử dịch chỗ.

**Nếu làm sai điều kiện.** Duyệt tăng i rồi xóa trong [2, 2, 3] có thể bỏ số 2 thứ hai vì nó dịch vào ô vừa xét.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Xóa ô i chỉ làm các ô phía sau dịch trái. Những ô nhỏ hơn i mà bạn chưa xét vẫn nằm nguyên. Giảm i tiếp sẽ đi đúng tới phần tử chưa xét kế tiếp.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-8-3]].
:::

## Nguồn đối chiếu

- [Java21 ArrayList API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) — Đã mở đặc tả size, add, get, set, remove và hợp đồng chỉ số.
- [MOOC.fi Part4.2](https://java-programming.mooc.fi/part-4/2-objects-in-a-list/) — Đã mở: thêm và duyệt các đối tượng trong danh sách.
