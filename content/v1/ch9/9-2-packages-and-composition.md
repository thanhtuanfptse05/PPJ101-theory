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

:::summary Tóm tắt 1 phút
Package nhóm các kiểu liên quan, tạo không gian tên và một ranh giới truy cập. Composition xây chương trình bằng các đối tượng chứa hoặc tham chiếu đối tượng khác. Bạn sẽ tổ chức source tree, biên dịch nhiều file và chạy đúng tên đầy đủ thay vì dựa vào thư mục IDE tình cờ.
:::
:::goals Học xong làm được
- Viết package/import và sắp cấu trúc source/class tương ứng.
- Biên dịch bằng javac -d và chạy bằng java -cp tên đầy đủ.
- Diễn tả quan hệ has-a và trách nhiệm bằng composition.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-9-1]].
:::
:::intuition Bức tranh lớn
Hai phòng đều có người tên Main; địa chỉ đầy đủ tên-phòng giúp không nhầm. Package giống phần tên phòng trong tên kiểu; thư mục nguồn là cách tổ chức thường dùng để công cụ tìm thấy kiểu đó.
:::
:::figure v1-9-2-h1
Phần app/model được đặt bên dưới root src hoặc out.
:::

## 1. Package và tên đầy đủ

:::definition Package và tên đầy đủ
`package app.model;` đặt lớp vào package app.model, thường ở file `src/app/model/Book.java`. Tên đầy đủ (fully qualified name) là app.model.Book. Khai báo package đứng trước import và khai báo kiểu, sau comments nếu có. Dùng tên package chữ thường; mặc định không package có thể dùng bài nhỏ nhưng không phù hợp nhiều lớp dự án.
:::
:::figure v1-9-2-h2
Không dùng chính thư mục package làm classpath root.
:::

## 2. Import không sao chép mã

:::definition Import không sao chép mã
`import app.model.Book;` cho phép dùng tên ngắn Book trong compilation unit đó. Import không tải mã vào file, không đổi package lớp và không cấp quyền truy cập private/package. `java.lang` được import tự động; `java.util.*` không tự import các package con. Khi hai kiểu trùng tên, dùng tên đầy đủ để phân biệt.
:::

## 3. Quyền truy cập giữa package

:::definition Quyền truy cập giữa package
Lớp top-level public có thể được dùng từ package khác khi có thể truy cập trên classpath; tên file thường phải trùng tên lớp public. Thành viên public tạo giao diện, package-private chỉ dùng trong cùng package, private cho nội bộ lớp. Package con không tự là một phần quyền của package cha: app và app.model là hai package khác.
:::

## 4. Biên dịch và chạy

:::definition Biên dịch và chạy
Từ thư mục gốc dự án, `javac -encoding UTF-8 -d out src/app/model/Book.java src/app/Main.java` sinh class theo cây package trong out. Chạy `java -cp out app.Main`, không phải java out/app/Main.class. -cp chỉ root nơi bắt đầu tìm package; -d chỉ nơi xuất class. Tạo thư mục out trước là cách thao tác ổn định. Module nâng cao không nằm trong phạm vi bài.
:::

## 5. Composition và trách nhiệm

:::definition Composition và trách nhiệm
Composition ở đây là cách xây lớp bằng các thành phần có trách nhiệm: Cart chứa danh sách Line, mỗi Line có Product và quantity. Cart tính tổng bằng hỏi Line.total, không tự đọc lại từng field Product để lặp quy tắc. Cần nêu ai tạo/giữ thành phần, có chia sẻ hay không và phần nào được khách sửa; quan hệ có field không tự bảo đảm sở hữu độc quyền.
:::

## Quy tắc và vì sao đúng

:::theorem Classpath root và tên nhị phân phải khớp
**Điều kiện.** Các source khai báo đúng package, được biên dịch -d out; lớp entry có main hợp lệ và các lớp phụ truy cập được.

**Kết luận.** java -cp out app.Main tìm class tại out/app/Main.class và chạy theo tên app.Main.

**Nếu bỏ điều kiện.** Dùng -cp out/app rồi chạy app.Main tìm sai root; import không sửa được classpath sai.
:::
:::proof Giải thích quy tắc
Tên package được ánh xạ thành các thành phần đường dẫn dưới classpath root. -d dựng cây output đó; runtime ghép root với tên đầy đủ khi tìm class.
:::
:::figure v1-9-2-h3
Tổng giỏ dựa trên trách nhiệm Line.total, tránh lặp quy tắc ở UI.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chọn package theo trách nhiệm: app.ui, app.model, app.service.
2. Đặt file trong cây src tương ứng; khai báo package đầu file.
3. Mở public API cần dùng và import tên lớp ở khách.
4. Biên dịch mọi file liên quan với -d out.
5. Chạy entry bằng tên đầy đủ; kiểm lỗi quyền, tên file và root classpath.
:::
:::figure v1-9-2-h4
Theo ba điểm này trước khi sửa source ngẫu nhiên.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tên đầy đủ thư viện {level=1 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống tên đầy đủ thư viện.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
java.util.ArrayList<String> a = new java.util.ArrayList<>();

a.add("x");

System.out.print(a.size());
```

:::solution 
**Nhận dạng.** Dùng tên đầy đủ không cần import ngắn.

**Giải.**

1. Tạo list trong package java.util.
2. Thêm một ô nên size1.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `1`.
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
**Nhận dạng.** Biên dịch nhiều compilation units có package riêng.

**Giải.**

1. Book thuộc app.model và file tên Book.java.
2. Main thuộc app, import public Book.
3. -d out sinh hai nhánh cây; -cp out app.Main chạy entry.

**Kiểm tra.** Phép kiểm riêng của bài tạo đúng cây tạm, chạy javac và java thật; xác nhận output96.

**Đáp số.** Output `96`; file class ở out/app/Main.class và out/app/model/Book.class.
:::

:::
:::example Ví dụ 3 — Hai kiểu cùng tên ngắn {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống hai kiểu cùng tên ngắn.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
java.util.Date utilDate = new java.util.Date(0);

java.sql.Date sqlDate = new java.sql.Date(0);

System.out.println(utilDate.getClass().getName());

System.out.print(sqlDate.getClass().getName());
```

:::solution 
**Nhận dạng.** Tên đầy đủ phân biệt kiểu khác package.

**Giải.**

1. Hai Date có tên ngắn giống nhau.
2. Tên class đầy đủ khác nhau nên không nhập nhằng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `java.util.Date` rồi `java.sql.Date`.
:::

:::
:::example Ví dụ 4 — Composition tính tổng dòng {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống composition tính tổng dòng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Product {

    private int price;

    Product(int p) {
        price = p;
    }

    int price() {
        return price;
    }
}

static class Line {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Product p = new Product(14);

Line l = new Line(p, 3);

System.out.print(l.total());
```

:::solution 
**Nhận dạng.** Line có Product và số lượng.

**Giải.**

1. Product trả giá14.
2. Line.total nhân14*3=42, khách chỉ hỏi kết quả.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `42`.
:::

:::
:::example Ví dụ 5 — Giỏ cộng tác với dòng {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống giỏ cộng tác với dòng.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Line {

    int p, q;

    Line(int p, int q) {
        this.p = p;
        this.q = q;
    }

    int total() {
        return p * q;
    }
}

static class Cart {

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

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Cart c = new Cart();

c.add(new Line(12, 2));

c.add(new Line(5, 3));

System.out.print(c.total());
```

:::solution 
**Nhận dạng.** Cart cộng kết quả do Line chịu trách nhiệm.

**Giải.**

1. Hai dòng lần lượt24 và15.
2. Cart cộng24+15=39.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `39`.
:::

:::
:::example Ví dụ 6 — Import không vượt quyền {level=2 dang=D6}
Giả sử Book khai báo top-level không public trong app.model, còn Main ở app. Main có dùng import để truy cập Book không?

:::solution 
**Nhận dạng.** Đây là kiểm quyền truy cập giữa hai package khác nhau.

**Giải.**

1. Không modifier trên Book nghĩa package-private.
2. Main thuộc app, không phải app.model.
3. Import chỉ cho tên ngắn; không đổi quyền nên javac từ chối.

**Kiểm tra.** Bộ kiểm riêng biên dịch đúng trường hợp lớp package-private và yêu cầu javac trả lỗi.

**Đáp số.** Không; cần public nếu lớp là API dùng từ package khác.
:::

:::
:::example Ví dụ 7 — Không cần lộ thành phần {level=3 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống không cần lộ thành phần.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Line {

    private int p, q;

    Line(int p, int q) {
        this.p = p;
        this.q = q;
    }

    int total() {
        return p * q;
    }
}

static class Order {

    private Line line;

    Order(int p, int q) {
        line = new Line(p, q);
    }

    int total() {
        return line.total();
    }
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Order o = new Order(6, 4);

System.out.print(o.total());
```

:::solution 
**Nhận dạng.** Lớp ngoài cung cấp hành vi thay vì đưa field ra UI.

**Giải.**

1. Order tạo Line với giá6,số lượng4.
2. Order.total ủy quyền cho Line, trả24.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `24`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Import đổi quyền truy cập. **Đúng:** Quyền do khai báo lớp/thành viên quyết định.
- **Sai:** Package con tự nhận quyền package của cha. **Đúng:** app và app.model là hai package khác.
- **Sai:** Chạy bằng đường dẫn .class. **Đúng:** Dùng java -cp out app.Main.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| package / import | Xác định không gian tên / cho phép viết tên ngắn. |
| -d / -cp | Root xuất class / root tìm class khi chạy. |
| Has-a / alias | Quan hệ thành phần / hai tên cùng đối tượng; cần phân tích sở hữu. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-9-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Công việc | Mẫu |
|---|---|
| Package | package app.model; |
| Import | import app.model.Book; |
| Biên dịch | javac -d out <source files> |
| Chạy | java -cp out app.Main |
| Classpath | Root trước thư mục app |
| Composition | Lớp A dùng đối tượng B như thành phần |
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

## Tự kiểm tra

:::quiz Câu 1
app.Main.class được chạy bằng tên nào?

:::answer app.Main
Tên đầy đủ không có đuôi .class.
:::

:::
:::quiz Câu 2
Import có sao mã nguồn vào file không?

:::answer Không
Nó hỗ trợ phân giải tên, không nhân bản lớp.
:::

:::
:::quiz Câu 3
java.util.* có tự import java.util.concurrent không?

:::answer Không
Package con là package riêng.
:::

:::
:::quiz Câu 4
File public Book trong package app.model thường ở đâu?

:::answer src/app/model/Book.java
Tên file trùng Book, cây thư mục theo package.
:::

:::
:::quiz Câu 5
Một Line giá8 số lượng5 có total?

:::answer 40
Line giữ trách nhiệm tính giá dòng.
:::

:::
:::quiz Câu 6
-cp nên là out hay out/app nếu Main thuộc app?

:::answer out
Runtime ghép app/Main.class bên dưới classpath root.
:::

:::

## Nguồn đối chiếu

- [Oracle: Creating a Package](https://docs.oracle.com/javase/tutorial/java/package/createpkgs.html) — Đã mở cú pháp package và vị trí khai báo.
- [Oracle: Using Package Members](https://docs.oracle.com/javase/tutorial/java/package/usepkgs.html) — Đã mở import, tên đầy đủ và quyền truy cập.
- [Oracle: Managing Source and Class Files](https://docs.oracle.com/javase/tutorial/java/package/managingfiles.html) — Đã mở cấu trúc thư mục nguồn/class.
- [Java21 javac](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) — Đã mở đặc tả -d và biên dịch nhiều file.
