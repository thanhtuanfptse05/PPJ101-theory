---
id: v1-1-2
section: "1.2"
vol: 1
chapter: 1
title: JDK and IDE Setup
titleVi: Cài JDK và IDE
sessions: [2]
clo: [CLO2]
exams: [PT1]
tag: core
prereq: [v1-1-1]
next: [v1-1-3]
---

# 1.2 Cài JDK và IDE (JDK and IDE Setup)

:::summary Tóm tắt 1 phút
JDK chứa công cụ phát triển và chạy Java; IDE hỗ trợ chỉnh sửa, biên dịch và gỡ lỗi. Cài được ứng dụng IDE chưa bảo đảm terminal hay project dùng đúng JDK 21. Bạn sẽ kiểm phiên bản, đường dẫn, thư mục làm việc và classpath trước khi quy lỗi cho chương trình.
:::
:::goals Học xong làm được
- Phân biệt JDK, JVM, công cụ javac/java và IDE.
- Tạo và chạy một project Java 21 từ terminal lẫn IDE.
- Chẩn đoán sai PATH, sai phiên bản, sai thư mục và ghi bằng chứng cài đặt.
:::
:::recall Dùng lại kiến thức
Ôn bản đồ học ở [[v1-1-1]]. Chưa cần biết hết cú pháp để chạy chương trình mẫu.
:::
:::intuition Bức tranh lớn
IDE giống bàn làm việc có nhiều công cụ; JDK là bộ công cụ thực sự. Một bàn làm việc đẹp không bảo đảm đang dùng đúng máy biên dịch. Vì vậy hãy kiểm cả terminal và cấu hình project.
:::
:::figure v1-1-2-h1
IDE dùng bộ công cụ; JVM thực hiện bytecode trong môi trường runtime.
:::

## 1. JDK, JVM và runtime

:::definition JDK, JVM và runtime
**JDK** (Java Development Kit) gồm javac, launcher java, javadoc, javap và thành phần runtime. **JVM** là máy ảo thực thi định dạng class và quy tắc bytecode; một JVM cụ thể là phần mềm thực hiện đặc tả đó. Runtime là các thành phần cần để chạy gồm VM và thư viện. Không cần cài một JRE riêng khi đã có JDK cho môn.
:::
:::figure v1-1-2-h2
Terminal và IDE phải được kiểm riêng; các ô không phải một đường chạy tuần tự.
:::

## 2. Cài đúng phiên bản và kiểm đường dẫn

:::definition Cài đúng phiên bản và kiểm đường dẫn
Dùng JDK 21 phù hợp hệ điều hành và kiến trúc máy. Mở terminal mới, chạy `java -version` và `javac -version`; phiên bản chính cần là 21. Trong PowerShell, `Get-Command java` và `Get-Command javac` cho biết công cụ được chọn. PATH dùng để tìm chương trình; JAVA_HOME thường trỏ tới gốc JDK, không phải thư mục bin. Không phải mọi công cụ đều tự sử dụng JAVA_HOME.
:::

## 3. Project và thư mục làm việc

:::definition Project và thư mục làm việc
Thư mục làm việc (working directory) là nơi đường dẫn tương đối được diễn giải. Lưu `Demo.java` ở thư mục riêng. PowerShell cần nháy kép/đơn quanh đường dẫn có dấu cách. Lệnh `javac Demo.java` tạo `Demo.class`; `java -cp . Demo` nạp lớp Demo từ thư mục hiện tại. `-cp` là classpath cho lớp, khác PATH tìm executable.
:::

## 4. IDE và bằng chứng

:::definition IDE và bằng chứng
Chọn một IDE được syllabus nêu: IntelliJ IDEA Community Edition 2025.3, Visual Studio Code với Java extensions, hoặc Eclipse. Kiểm project SDK và language level là 21. Tạo Java console project và chạy main, rồi đối chiếu với terminal. Lưu phiên bản java/javac, cấu hình SDK, mã nguồn và output làm minh chứng. IDE có thể chọn JDK khác terminal, nên cần kiểm riêng hai môi trường.
:::

## Quy tắc và vì sao đúng

:::theorem Tên lớp, đường dẫn và phiên bản phải khớp
**Điều kiện.** Nguồn hợp lệ; javac/java thuộc JDK 21; lớp chính có main chuẩn và classpath chứa gốc đường dẫn package.

**Kết luận.** Sau khi biên dịch, chạy bằng tên lớp không có đuôi.class sẽ cho launcher tìm đúng điểm vào nếu các đường dẫn và phiên bản đều phù hợp.

**Nếu bỏ điều kiện.** Có Demo.class nhưng chạy `java Demo.class` không phải lệnh gọi tên lớp chuẩn. Runtime Java 17 có thể không chạy được class được javac 21 biên dịch mặc định, gây UnsupportedClassVersionError.
:::
:::proof Giải thích quy tắc
Launcher tìm tên nhị phân của lớp trên classpath. Bộ nạp kiểm phiên bản định dạngclass trước khi gọi main; sự tồn tại của file chưa bảo đảm nạp được lớp.
:::
:::figure v1-1-2-h3
PATH tìm executable; -cp chọn đường tìm lớp. Hai loại đường dẫn có vai trò khác nhau.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Cài JDK 21 theo hướng dẫn chính thức cho hệ điều hành.
2. Mở terminal mới; kiểm java/javac phiên bản chính 21 và đường dẫn Get-Command.
3. Tạo thư mục học có quyền ghi, lưu Demo.java bằng UTF-8.
4. Biên dịch bằng `javac -encoding UTF-8 Demo.java`.
5. Chạy `java -cp . Demo`; cấu hình IDE dùng cùng JDK.
6. Lưu nguồn, lệnh, output và cấu hình; khoanh vùng lỗi môi trường trước khi đổi thuật toán.
:::
:::figure v1-1-2-h4
Ba hiện tượng cần ba phép kiểm khác nhau, không sửa mã một cách ngẫu nhiên.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Kiểm phiên bản chính {level=2 dang=D1}
Trong Java 21, thuộc tính java.specification.version có giá trị gì?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(System.getProperty("java.specification.version"));
```

:::solution 
**Nhận dạng.** Đọc phiên bản đặc tả runtime, không phải toàn bộ số bản vá.

**Giải.**

1. Lấy thuộc tính java.specification.version.
2. So với 21; bản vá 21.0.x có thể thay đổi mà phiên bản chính không đổi.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** 21.
:::

:::
:::example Ví dụ 2 — Đường dẫn chứa khoảng trắng {level=2 dang=D2}
Đi tới D:\Lop Java\buoi 2 trong PowerShell.

```powershell
Set-Location -LiteralPath "D:\Lop Java\buoi2"
```

:::solution 
**Nhận dạng.** Đường dẫn có khoảng trắng cần là một đối số.

**Giải.**

1. Đặt đường dẫn trong nháy.
2. Dùng Set-Location -LiteralPath để không diễn giải wildcard.

**Kiểm tra.** Lệnh là mẫu đường dẫn, không tự tạo thư mục đó; cú pháp LiteralPath tránh tách các từ.

**Đáp số.** `Set-Location -LiteralPath "D:\Lop Java\buoi2"`.
:::

:::
:::example Ví dụ 3 — Biên dịch và chạy {level=2 dang=D3}
Demo.java chứa main in READY. Chọn hai lệnh đúng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print("READY");
```

```powershell
javac -encoding UTF-8 Demo.java
java -cp . Demo
```

:::solution 
**Nhận dạng.** Tách công cụ biên dịch và launcher.

**Giải.**

1. `javac -encoding UTF-8 Demo.java` tạo Demo.class.
2. `java -cp . Demo` chạy tên lớp; không thêm đuôi.class.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Terminal in READY khi đứng đúng thư mục.
:::

:::
:::example Ví dụ 4 — Không nhận javac {level=2 dang=D4}
java chạy được nhưng javac không được nhận diện.

:::solution 
**Nhận dạng.** Công cụ không được hệ điều hành tìm thấy, chưa phải lỗi mã nguồn.

**Giải.**

1. Dùng Get-Command java để biết runtime hiện tại.
2. Kiểm JDK 21/bin có javac, rồi chỉnh PATH hoặc gọi đường dẫn tuyệt đối.
3. Mở terminal mới và kiểm lại cả hai lệnh.

**Kiểm tra.** Phân biệt công cụ không tồn tại trên PATH với lỗi compiler phát hiện trong nguồn.

**Đáp số.** Có thể chọn sai runtime hoặc PATH thiếu compiler; chưa cần sửa mã HelloWorld.
:::

:::
:::example Ví dụ 5 — Không tìm thấy lớp {level=2 dang=D5}
Demo.class nằm trong out nhưng bạn chạy java Demo từ thư mục cha.

:::solution 
**Nhận dạng.** Classpath chưa chứa thư mục mang lớp.

**Giải.**

1. Classpath mặc định không bao gồm thư mụccon out.
2. Chạy `java -cp out Demo`; nếu có package phải dùng tên đầy đủ của lớp.

**Kiểm tra.** Đối chiếu -cp với hướng dẫn launcherjava, không trộn PATH với classpath.

**Đáp số.** `java -cp out Demo` cho lớp không có package trong out.
:::

:::
:::example Ví dụ 6 — IDE chọn JDK khác {level=2 dang=D6}
Terminal là 21 nhưng project language level thấp hơn.

:::solution 
**Nhận dạng.** Hai cấu hình độc lập.

**Giải.**

1. Mở Project SDK và build settings, chọn 21.
2. Đồng bộ run/build và chạy lại chương trình kiểm phiên bản.

**Kiểm tra.** Đây là ca chẩn đoán, không khẳng định phiên bảnIDE cài trên máy người học.

**Đáp số.** Terminal và project cùng chọn 21; lưu ảnh cấu hình làm minh chứng.
:::

:::
:::example Ví dụ 7 — Minh chứng cài đặt {level=2 dang=D7}
Chọn bộ minh chứng đủ để người khác kiểm lại môi trường.

:::solution 
**Nhận dạng.** Một thao tác cần có công cụ, lệnh, nguồn và kết quả.

**Giải.**

1. Lưu output java -version và javac -version.
2. Lưu Demo.java, câu lệnh compile/run, output và cấu hình SDK.
3. Nếu lỗi, ghi nguyên văn lỗi và thư mục làm việc.

**Kiểm tra.** Có công cụ, nguồn, lệnh và kết quả để người khác thực hiện lại.

**Đáp số.** Một hồ sơ tái hiện được thao tác, không chỉ ảnh biểu tượng IDE.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Chỉ cài IDE là đủ. **Đúng:** Kiểm project SDK và compiler 21.
- **Sai:** JAVA_HOME trỏ tới bin. **Đúng:** Trỏ tới gốc JDK; PATH thường thêm thư mục bin.
- **Sai:** Chạy java Demo.class. **Đúng:** Chạy java -cp . Demo.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| PATH / classpath | Đường tìm chương trình / đường tìm lớp và thư viện. |
| javac / java | Biên dịch / khởi động và thực thi. |
| Source / project SDK | Nội dung chương trình / công cụ và mức ngôn ngữ dùng để xử lý nguồn. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-1-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Cần kiểm | Lệnh hoặc thao tác |
|---|---|
| Runtime | java -version |
| Compiler | javac -version |
| Đường dẫn PowerShell | Get-Command java; Get-Command javac |
| Biên dịch | javac -encoding UTF-8 Demo.java |
| Chạy | java -cp . Demo |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| development kit | bộ công cụ phát triển |
| working directory | thư mục làm việc |
| classpath | đường dẫn tìm lớp |
| launcher | trình khởi động |
| IDE | môi trường phát triển tích hợp |

## Tự kiểm tra

:::quiz Câu 1
IDE có thay thế JDK không?

:::answer Không
IDE có thể tải hoặc tích hợp JDK nhưng vẫn cần bộ công cụ để compile/run.
:::

:::
:::quiz Câu 2
`java -cp . Demo.class` đúng không?

:::answer Không
Đối số là tên lớp Demo, không phải tên file Demo.class.
:::

:::
:::quiz Câu 3
PATH và -cp có cùng chức năng không?

:::answer Không
PATH tìm chương trình ở hệ điều hành; -cp giúp runtime tìm lớp.
:::

:::
:::quiz Câu 4
Runtime 21 có chứng minh javac cũng là 21 không?

:::answer Không
Hai executable có thể thuộc hai JDK khác nhau; kiểm cả hai.
:::

:::
:::quiz Câu 5
Khi báo lỗi môi trường nên lưu gì?

:::answer Lệnh, output lỗi, đường dẫn công cụ và working directory
Ngữ cảnh này cho phép tái hiện; câu “không chạy” chưa đủ.
:::

:::
:::quiz Câu 6
Chương trình kiểm specification.version in 21 nghĩa gì?

:::answer Runtime hiện tại có phiên bản đặc tả chính 21
Đó không phải số bản vá 21.0.x; xem java -version để biết chi tiết.
:::

:::

## Nguồn đối chiếu

- [JDK21 Installation](https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javac21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [java21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
