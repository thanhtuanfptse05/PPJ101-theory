---
id: v1-9-2
section: "9.2"
vol: 1
chapter: 9
title: Packages and Composition
titleVi: Package, thành phần và trách nhiệm
sessions: [44]
clo: [CLO4, CLO6]
exams: [PT3]
tag: core
prereq: [v1-9-1]
next: [v1-9-3]
---

# 9.2 Package, thành phần và trách nhiệm (Packages and Composition)

## Thử ngay · Đơn hàng nhờ món hàng tính tiền

Một đơn có món giá 7 nghìn và số lượng 2. Ta để đơn giữ món hàng như một thành phần. Hãy theo dõi số nào nằm ở món, số nào nằm ở đơn.

```java
public class Main {

    public static void main(String[] args) {
        int quantity = 2;
        Order order = new Order(new Item(7), quantity);
        System.out.println("Tổng đơn: " + order.total());
    }
}

class Item {

    int price;

    Item(int price) {
        this.price = price;
    }
}

class Order {

    Item item;
    int count;

    Order(Item item, int count) {
        this.item = item;
        this.count = count;
    }

    int total() {
        return item.price * count;
    }
}
```

```text
Tổng đơn: 14
```

Item giữ giá 7. Order giữ tham chiếu tới Item ấy và count bằng 2. order.total() đọc giá của món rồi nhân số lượng của đơn: 7 * 2 = 14.

Đơn hàng không phải là một món hàng: nó có một món như thành phần. Khi ứng dụng lớn hơn, các lớp có trách nhiệm khác nhau cũng có thể được đặt ở các package khác nhau.

**Thử sửa.** Đổi `int quantity = 2;` thành `int quantity = 5;`. Tăng số lượng mà giữ cùng giá thì đơn trả tổng nào?

```text
Tổng đơn: 35
```

count nhận 5 nên total là 7 * 5 = 35. Phần dưới nối cách chia trách nhiệm này với việc đặt tên package, sắp file và biên dịch nhiều lớp.

:::summary Bài này giúp bạn làm gì?
Bạn sẽ tổ chức các lớp thành nhóm có tên để dễ tìm và tránh trùng tên. Bạn cũng sẽ đọc cách một lớp dùng đối tượng khác như thành phần. Sau cùng, bạn biết biên dịch và chạy theo đúng cây thư mục, không chỉ bấm nút trong IDE.
:::

:::goals Học xong, bạn tự làm được
- Đặt package, import và file đúng chỗ.
- Biên dịch nhiều file bằng javac -d rồi chạy đúng tên lớp.
- Giải thích quan hệ có một thành phần và nơi giữ trách nhiệm.
:::

:::intuition Hình dung trước khi đọc tên gọi
Hai phòng đều có người tên Main. Gọi cả tên phòng lẫn tên người sẽ giúp không nhầm. Package là phần tên nhóm đi cùng tên lớp; thư mục là cách công cụ thường dùng để sắp và tìm nhóm ấy.
:::

## 1. Package: thư mục cho các lớp

Máy tính của bạn không để mọi file trên Desktop. Khi có vài chục lớp cũng vậy: nhóm chúng vào các **gói** (package).

```text
quan-ly-sach/
└── src/
    └── app/
        ├── Main.java            package app;
        ├── model/
        │   └── Book.java        package app.model;
        └── service/
            └── Catalog.java     package app.service;
```

Hai luật cứng:

1. Dòng `package app.model;` phải là **dòng code đầu tiên** của file.
2. Đường dẫn thư mục phải **khớp** tên gói: `app.model` ↔ `app/model/`.

:::figure v1-9-2-h1
Phần app/model được đặt bên dưới root src hoặc out.
:::

Tên đầy đủ của lớp là `app.model.Book`. Bạn đã dùng gói từ đầu rồi: `java.util.Scanner` là lớp `Scanner` trong gói `java.util`.

## 2. import chỉ là cách viết tắt

Không có `import` thì phải viết tên đầy đủ mỗi lần:

```java run
public class Main {

    public static void main(String[] args) {
        java.util.ArrayList<String> a = new java.util.ArrayList<>();
        a.add("khong can import");
        System.out.println(a);
    }
}
```

```text
[khong can import]
```

`import java.util.ArrayList;` cho phép viết gọn `ArrayList`. Nó **không** chép code vào file, **không** làm chương trình nặng hơn, và **không** mở khóa thành viên `private`.

- Lớp cùng gói, và lớp trong `java.lang` (`String`, `Math`, `System`) không cần import.
- `import java.util.*;` lấy mọi lớp trong `java.util`, nhưng **không** lấy các gói con.

## 3. Ba file làm việc cùng nhau

`src/app/model/Book.java`

```java
package app.model;

public class Book {

    private final String id;
    private final String title;

    public Book(String id, String title) {
        this.id = id;
        this.title = title;
    }

    public String getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }
}
```

`src/app/service/Catalog.java`

```java
package app.service;

import app.model.Book;
import java.util.ArrayList;

public class Catalog {

    private final ArrayList<Book> books = new ArrayList<>();

    public void add(Book book) {
        books.add(book);
    }

    public int count() {
        return books.size();
    }
}
```

`src/app/Main.java`

```java
package app;

import app.model.Book;
import app.service.Catalog;

public class Main {

    public static void main(String[] args) {
        Catalog catalog = new Catalog();
        catalog.add(new Book("B1", "Java"));
        System.out.println("So sach: " + catalog.count());
    }
}
```

Biên dịch và chạy từ thư mục `quan-ly-sach`:

```powershell
javac -encoding UTF-8 -d out src/app/model/Book.java src/app/service/Catalog.java src/app/Main.java
java -cp out app.Main
```

- `-d out`: đặt các file `.class` vào thư mục `out`, tự tạo thư mục con theo gói.
- `-cp out`: bắt đầu tìm từ `out`.
- `app.Main`: tên **đầy đủ**, dùng dấu chấm.

:::figure v1-9-2-h2
Không dùng chính thư mục package làm classpath root.
:::

:::wrong Ba lỗi hay gặp với package
- `package app.model does not exist`: quên đưa file đó vào lệnh `javac`, hoặc đang đứng sai thư mục.
- `Could not find or load main class Main`: phải gõ `java -cp out app.Main`, không phải `Main`.
- `Book is not public in app.model; cannot be accessed from outside package`: quên chữ `public` trước `class`, hàm tạo hoặc phương thức.
:::

## 4. Mở cửa tới đâu

| Từ khóa | Cùng lớp | Cùng gói | Gói khác |
|---|---|---|---|
| `private` | ✓ | | |
| (không ghi) | ✓ | ✓ | |
| `public` | ✓ | ✓ | ✓ |

Ở các bài trước mọi lớp nằm chung một file nên không ghi `public` vẫn chạy. Chia gói rồi thì phải ghi. `app` và `app.model` là **hai gói khác nhau**, gói cha không có đặc quyền gì với gói con.

:::figure v1-9-2-h4
Theo ba điểm này trước khi sửa source ngẫu nhiên.
:::

## 5. Ghép lớp từ các lớp nhỏ

Một hóa đơn **có** nhiều dòng, mỗi dòng **có** một sản phẩm. Quan hệ “có” này gọi là **composition** (has-a). Mỗi lớp lo đúng phần của mình:

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Product pen = new Product("But", 5);
        Product book = new Product("Vo", 12);
        Invoice invoice = new Invoice();
        invoice.add(pen, 4);
        invoice.add(book, 2);
        System.out.println("Tong " + invoice.total());
    }
}

class Product {

    private final String name;
    private final int price;

    Product(String name, int price) {
        this.name = name;
        this.price = price;
    }

    String getName() {
        return name;
    }

    int getPrice() {
        return price;
    }
}

class Line {

    private final Product product;
    private final int quantity;

    Line(Product product, int quantity) {
        this.product = product;
        this.quantity = quantity;
    }

    int total() {
        return product.getPrice() * quantity;
    }
}

class Invoice {

    private final ArrayList<Line> lines = new ArrayList<>();

    void add(Product product, int quantity) {
        lines.add(new Line(product, quantity));
    }

    int total() {
        int sum = 0;
        for (Line line : lines) {
            sum += line.total();
        }
        return sum;
    }
}
```

```text
Tong 44
```

`Invoice` không biết giá từng sản phẩm. Nó **hỏi** mỗi `Line`, và `Line` hỏi `Product`. Mai mốt dòng hàng có giảm giá thì chỉ sửa `Line.total()`.

Dấu hiệu làm sai: chuỗi chấm dài như `invoice.getLines().get(0).getProduct().getPrice()`. Nơi gọi biết quá nhiều về bên trong. Hãy thêm phương thức để **nhờ** đối tượng làm hộ.

:::figure v1-9-2-h3
Tổng giỏ dựa trên trách nhiệm Line.total, tránh lặp quy tắc ở UI.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Tưởng import mở được quyền truy cập. **Hãy sửa thế này:** Quyền vẫn do khai báo lớp và thành viên quyết định.
- **Dễ viết nhầm:** Tưởng package con thuộc cùng phạm vi với cha. **Hãy sửa thế này:** app và app.model là hai package khác nhau.
- **Dễ viết nhầm:** Chạy bằng đường dẫn kết thúc .class. **Hãy sửa thế này:** Dùng tên đầy đủ, ví dụ java -cp out app.Main.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| package / import | Xác định không gian tên / cho phép viết tên ngắn. |
| -d / -cp | Root xuất class / root tìm class khi chạy. |
| Has-a / alias | Quan hệ thành phần / hai tên cùng đối tượng; cần phân tích sở hữu. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tên đầy đủ thư viện {level=1 dang=D1}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        java.util.ArrayList<String> a = new java.util.ArrayList<>();
        a.add("x");
        System.out.print(a.size());
    }
}
```

:::solution
```text
1
```

java.util.ArrayList là tên đầy đủ nên không cần import tên ngắn để nhận ra lớp. Một lần add tạo một phần tử; size vì vậy là 1.

**Kết quả để đối chiếu.** Chương trình in: `1`.
:::

:::

:::example Ví dụ 2 — Cây package hai file {level=2 dang=D2}
Tạo đúng hai file dưới đây; từ root chạy các lệnh.

```java
// src/app/model/Book.java
package app.model;

public class Book {

    public int pages() {
        return 96;
    }
}
```

```java
// src/app/Main.java
package app;

import app.model.Book;

public class Main {

    public static void main(String[] args) {
        System.out.print(new Book().pages());
    }
}
```

```powershell
New-Item -ItemType Directory -Force out
javac -encoding UTF-8 -d out src/app/model/Book.java src/app/Main.java
java -cp out app.Main
```

:::solution
Book khai báo package app.model nên mang tên app.model.Book. Main thuộc app và import Book công khai. javac -d out tạo đúng cây cho cả hai; java -cp out app.Main tìm từ gốc out và in 96.

**Kết quả để đối chiếu.** Output `96`; file class ở out/app/Main.class và out/app/model/Book.class.
:::

:::

:::example Ví dụ 3 — Hai kiểu cùng tên ngắn {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        java.util.Date utilDate = new java.util.Date(0);
        java.sql.Date sqlDate = new java.sql.Date(0);
        System.out.println(utilDate.getClass().getName());
        System.out.print(sqlDate.getClass().getName());
    }
}
```

:::solution
```text
java.util.Date
java.sql.Date
```

Hai tên Date ngắn trùng nhau nhưng java.util.Date và java.sql.Date là hai kiểu khác. Viết đầy đủ ở từng chỗ tạo giúp Java chọn đúng. getName in tên đầy đủ để bạn nhìn thấy sự khác biệt.

**Kết quả để đối chiếu.** Chương trình in: `java.util.Date` rồi `java.sql.Date`.
:::

:::

:::example Ví dụ 4 — Composition tính tổng dòng {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Product p = new Product(14);
        Line l = new Line(p, 3);
        System.out.print(l.total());
    }
}

class Product {

    private int price;

    Product(int p) {
        price = p;
    }

    int price() {
        return price;
    }
}

class Line {

    private Product p;
    private int q;

    Line(Product p, int q) {
        this.p = p;
        this.q = q;
    }

    int total() {
        return p.price() * q;
    }
}
```

:::solution
```text
42
```

Product giữ giá 14. Line giữ Product ấy và số lượng 3. Khi gọi total, nó đọc giá rồi tính 14 * 3 = 42; phía sử dụng không phải tự mở từng dữ liệu để tính lại.

**Kết quả để đối chiếu.** Chương trình in: `42`.
:::

:::

:::example Ví dụ 5 — Giỏ cộng tác với dòng {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Cart c = new Cart();
        c.add(new Line(12, 2));
        c.add(new Line(5, 3));
        System.out.print(c.total());
    }
}

class Line {

    int p, q;

    Line(int p, int q) {
        this.p = p;
        this.q = q;
    }

    int total() {
        return p * q;
    }
}

class Cart {

    private ArrayList<Line> lines = new ArrayList<>();

    void add(Line l) {
        lines.add(l);
    }

    int total() {
        int s = 0;
        for (Line l : lines) s += l.total();
        return s;
    }
}
```

:::solution
```text
39
```

Hai Line có tổng 12 * 2 = 24 và 5 * 3 = 15. Cart chỉ hỏi tổng từng dòng rồi cộng 24 + 15 = 39. Mỗi nơi giữ một việc rõ.

**Kết quả để đối chiếu.** Chương trình in: `39`.
:::

:::

:::example Ví dụ 6 — Import không vượt quyền {level=2 dang=D6}
Giả sử Book khai báo top-level không public trong app.model, còn Main ở app. Main có dùng import để truy cập Book không?

:::solution
Book không public nên chỉ dùng được từ cùng package theo tình huống này. Main ở app, khác app.model. import chỉ giúp viết tên, không cấp quyền; cần công khai lớp nếu nó là phần cho package khác dùng.

**Kết quả để đối chiếu.** Không; cần public nếu lớp là API dùng từ package khác.
:::

:::

:::example Ví dụ 7 — Không cần lộ thành phần {level=3 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        Order o = new Order(6, 4);
        System.out.print(o.total());
    }
}

class Line {

    private int p, q;

    Line(int p, int q) {
        this.p = p;
        this.q = q;
    }

    int total() {
        return p * q;
    }
}

class Order {

    private Line line;

    Order(int p, int q) {
        line = new Line(p, q);
    }

    int total() {
        return line.total();
    }
}
```

:::solution
```text
24
```

Order giữ một Line bên trong. total của Order chuyển việc tính cho Line, dùng giá 6 và số lượng 4 để nhận 24. Người dùng Order chỉ cần gọi total, không cần sửa trường của Line.

**Kết quả để đối chiếu.** Chương trình in: `24`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Chia package theo việc của các lớp, chẳng hạn giao diện, dữ liệu, xử lý.
2. Đặt file trong cây src tương ứng và khai báo package.
3. Chỉ mở public những phần cần gọi từ package khác, rồi import tên phù hợp.
4. Biên dịch các file liên quan với -d out.
5. Chạy bằng tên đầy đủ; nếu lỗi, kiểm tên, file class và gốc -cp trước.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đặt file ở đâu? {level=1}
Lớp `Student` có dòng `package school.model;`. File nằm ở đâu trong `src`? Từ lớp `school.Main` cần dòng import nào? Lệnh chạy là gì nếu biên dịch vào `out`?

:::solution
File `src/school/model/Student.java`. Trong `Main`: `import school.model.Student;`. Chạy: `java -cp out school.Main`.
:::
:::

:::exercise Bài 2. Đội bóng {level=2}
`Player` có tên và số bàn thắng. `Team` có tên đội và danh sách cầu thủ, có `addPlayer`, `totalGoals()`, `topScorer()` trả về tên. Dùng composition, trường đều `private`.

:::solution
```java run
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Team team = new Team("SE1901");
        System.out.println(team.summary());
        team.addPlayer(new Player("An", 2));
        team.addPlayer(new Player("Binh", 5));
        System.out.println(team.summary());
    }
}

class Player {

    private final String name;
    private final int goals;

    Player(String name, int goals) {
        this.name = name;
        this.goals = goals;
    }

    String getName() {
        return name;
    }

    int getGoals() {
        return goals;
    }
}

class Team {

    private final String name;
    private final ArrayList<Player> players = new ArrayList<>();

    Team(String name) {
        this.name = name;
    }

    void addPlayer(Player p) {
        players.add(p);
    }

    int totalGoals() {
        int sum = 0;
        for (Player p : players) {
            sum += p.getGoals();
        }
        return sum;
    }

    String topScorer() {
        if (players.isEmpty()) {
            return "chua co ai";
        }
        Player best = players.get(0);
        for (Player p : players) {
            if (p.getGoals() > best.getGoals()) {
                best = p;
            }
        }
        return best.getName();
    }

    String summary() {
        return name + ": " + totalGoals() + " ban, nhieu nhat " + topScorer();
    }
}
```

```text
SE1901: 0 ban, nhieu nhat chua co ai
SE1901: 7 ban, nhieu nhat Binh
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Lớp Main thuộc app được chạy bằng tên nào?

:::answer app.Main
app.Main, không có đuôi .class và không phải đường dẫn file.
:::
:::
:::quiz Câu 2
import có chép mã lớp vào file của bạn không?

:::answer Không
Không. Nó chỉ giúp dùng và phân giải tên ngắn.
:::
:::
:::quiz Câu 3
java.util.* có tự đưa cả java.util.concurrent vào không?

:::answer Không
Không. Package con vẫn là một package riêng.
:::
:::
:::quiz Câu 4
public Book thuộc app.model thường đặt ở file nào?

:::answer src/app/model/Book.java
src/app/model/Book.java: tên lớp công khai khớp tên file và cây theo package.
:::
:::
:::quiz Câu 5
Một Line giá 8, số lượng 5 cho total bằng gì?

:::answer 40
Bằng 40. Line là nơi chịu trách nhiệm nhân giá với số lượng.
:::
:::
:::quiz Câu 6
Main thuộc app, đã biên dịch -d out. Gốc -cp nên là gì?

:::answer out
Là out, để runtime ghép thêm app/Main.class phía dưới.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Việc | Ví dụ cần nhớ |
|---|---|
| Chọn nhóm | package app.model; |
| Dùng tên ngắn | import app.model.Book; |
| Xuất class | javac -d out <các file nguồn> |
| Chạy | java -cp out app.Main |
| Gốc classpath | out, nằm trước thư mục app |
| Dùng thành phần | A giữ B và gọi phương thức của B |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| package | gói |
| namespace | không gian tên |
| fully qualified name | tên đầy đủ |
| classpath | đường dẫn tìm lớp |
| composition | kết hợp thành phần |
| delegation | ủy quyền thao tác |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Nguồn khai báo package đúng; đã biên dịch vào out; lớp chạy có main hợp lệ và các lớp phụ truy cập được.

**Điều bạn có thể tin vào.** java -cp out app.Main tìm lớp theo đường out/app/Main.class.

**Nếu làm sai điều kiện.** Đặt -cp out/app rồi vẫn chạy app.Main sẽ sai gốc tìm. Thêm import không sửa được lỗi đường dẫn khi chạy.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Runtime ghép gốc classpath với đường từ tên đầy đủ. Phần app trở thành thư mục app, tên Main thành Main.class. javac -d đã tạo cây tương ứng nên hai bên cần dùng cùng một gốc.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-9-1]].
:::

## Nguồn đối chiếu

- [Oracle: Creating a Package](https://docs.oracle.com/javase/tutorial/java/package/createpkgs.html) — Đã mở cú pháp package và vị trí khai báo.
- [Oracle: Using Package Members](https://docs.oracle.com/javase/tutorial/java/package/usepkgs.html) — Đã mở import, tên đầy đủ và quyền truy cập.
- [Oracle: Managing Source and Class Files](https://docs.oracle.com/javase/tutorial/java/package/managingfiles.html) — Đã mở cấu trúc thư mục nguồn/class.
- [Java21 javac](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) — Đã mở đặc tả -d và biên dịch nhiều file.
