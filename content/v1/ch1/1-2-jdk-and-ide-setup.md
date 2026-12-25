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

## Thử ngay · Máy có đang chạy đúng tệp vừa sửa?

Bạn vừa cài Java. Muốn biết nút Run có đang chạy bản mới nhất, hãy in một lời nhắn riêng. Bạn sẽ thấy gì khi bấm Run?

```java
public class Main {

    public static void main(String[] args) {
        System.out.println("Lan da san sang");
    }
}
```

```text
Lan da san sang
```

1. Tạo tệp `Main.java`. Chữ `Main` viết hoa giống hệt tên sau `class`.
2. Chép cả chương trình vào tệp và lưu lại. Mở PowerShell ngay trong thư mục đó, gõ `java Main.java` rồi nhấn Enter.
3. Máy bắt đầu ở `main`, gặp `println` và in phần giữa hai dấu nháy kép. Dấu nháy chỉ giúp Java nhận ra đoạn chữ.

**Thử sửa.** Đổi `"Lan da san sang"` thành `"Minh da san sang"`. Bạn đoán màn hình sẽ in gì?

```text
Minh da san sang
```

Nếu bạn vẫn thấy tên Lan, hãy lưu tệp và kiểm tra đường dẫn tệp đang mở. Khi biên dịch riêng bằng `javac`, bạn phải biên dịch lại sau mỗi lần sửa.

:::summary Tóm tắt 1 phút
Bạn cần bộ công cụ JDK 21 để làm bài. Có thể chạy chương trình từ cửa sổ lệnh hoặc từ phần mềm viết code. Hãy bắt đầu bằng cách in một dòng chữ và tự thay đổi nó.
:::

:::goals Học xong làm được
- Kiểm tra máy đang dùng Java phiên bản nào.
- Chạy được tệp vừa viết cả bằng lệnh lẫn nút Run.
- Tìm đúng chỗ cần sửa khi máy báo không thấy lệnh hoặc lớp.
:::

:::intuition Bức tranh lớn
Bạn có thể cài nhiều phiên bản Java cùng lúc. Gõ lệnh trong PowerShell và bấm Run trong IDE có thể gọi hai phiên bản khác nhau. Hãy kiểm tra cả hai nơi.
:::

## 1. Ba chữ viết tắt cần phân biệt

- **JDK** (Java Development Kit): bộ đồ nghề đầy đủ để **viết** Java. Đây là thứ bạn cài.
- **JVM** (Java Virtual Machine): bộ máy **chạy** chương trình, nằm sẵn trong JDK.
- **IDE** (IntelliJ, VS Code, NetBeans...): phần mềm **soạn thảo** tiện lợi. Nó gọi JDK giúp bạn chứ không thay thế JDK.

Trong JDK có hai lệnh dùng hằng ngày:

| Lệnh | Việc | Ví như |
|---|---|---|
| `javac Main.java` | dịch file bạn viết thành `Main.class` | người phiên dịch |
| `java Main` | chạy chương trình đã dịch | người thực hiện |

:::figure v1-1-2-h1
IDE dùng bộ công cụ; JVM thực hiện bytecode trong môi trường runtime.
:::

## 2. Cài và kiểm tra

1. Tải JDK **21** từ [adoptium.net](https://adoptium.net/) hoặc trang của Oracle, chọn bản cài (.msi) cho Windows.
2. Khi cài, bật mục thêm vào **PATH** nếu có.
3. **Mở cửa sổ PowerShell mới** (cửa sổ cũ chưa biết có JDK).
4. Gõ:

```powershell
java -version
javac -version
```

Cả hai phải bắt đầu bằng `21`. Chương trình sau tự khai báo phiên bản đang chạy nó:

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("Java " + Runtime.version().feature());
    }
}
```

```text
Java 21
```

**PATH** là danh sách thư mục mà Windows đi tìm khi bạn gõ một lệnh. “Không nhận ra lệnh `javac`” nghĩa là thư mục `bin` của JDK không có trong danh sách đó.

| Triệu chứng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| `javac is not recognized` | PATH thiếu thư mục `bin` của JDK | thêm vào PATH, **mở lại** cửa sổ |
| `java` ra 21, `javac` ra 17 | máy có nhiều JDK | gõ `Get-Command javac` xem đang dùng bản nào |
| Vẫn báo thiếu sau khi cài | cửa sổ lệnh mở từ trước | đóng, mở lại |

:::figure v1-1-2-h2
Terminal và IDE phải được kiểm riêng; các ô không phải một đường chạy tuần tự.
:::

## 3. Chạy chương trình đầu tiên bằng tay

Tạo thư mục `D:\ppj101`, trong đó tạo file `Main.java`:

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("May cua toi da san sang");
    }
}
```

```text
May cua toi da san sang
```

Mở PowerShell rồi gõ từng lệnh:

```powershell
cd D:\ppj101
dir
javac Main.java
java Main
```

- `cd` đi tới thư mục. `dir` xem có đúng `Main.java` trong đó không.
- `javac Main.java`: **có** đuôi `.java`. Không hiện gì là **thành công**.
- `java Main`: **không** có đuôi. Bạn đưa tên **lớp**, không phải tên file.

Chỉ có một file thì gộp hai bước được: `java Main.java`.

:::wrong Ba lỗi hay gặp ở bước này
- `error: file not found: Main.java`: đang đứng sai thư mục, hoặc file tên là `Main.java.txt` (Windows giấu đuôi). Bật “File name extensions” trong File Explorer.
- `Could not find or load main class Main.class`: gõ thừa đuôi. Viết `java Main`.
- `class Main is public, should be declared in a file named Main.java`: tên lớp và tên file phải giống nhau, kể cả chữ hoa.
:::

Thư mục Java tìm các file `.class` gọi là **classpath**. Mặc định là thư mục hiện tại. Khi cần chỉ rõ: `java -cp . Main`, dấu chấm nghĩa là “ở đây”.

:::figure v1-1-2-h3
`PATH` giúp máy tìm lệnh. `-cp` giúp Java tìm lớp. Hai loại đường dẫn có vai trò khác nhau.
:::

## 4. Sửa file rồi phải dịch lại

Đây là hiểu lầm khiến nhiều bạn mất cả buổi: sửa `Main.java` xong gõ `java Main`, kết quả **vẫn như cũ**. Vì `java Main` chạy file `Main.class`, bản dịch cũ. Chu trình đúng luôn là:

**Sửa → Lưu (Ctrl+S) → `javac` → `java`**

IDE tự làm các bước này khi bạn bấm Run, nên lúc đầu dùng IDE thấy dễ. Nhưng hiểu bước tay giúp bạn xử lý khi IDE báo lỗi lạ.

## 5. Dùng IDE

1. Tạo **New Project**, chọn Java, **Project SDK** là 21.
2. Trong thư mục `src`, tạo lớp `Main`.
3. Viết `main`, bấm nút ▶ màu xanh.

Tính năng đáng học sớm nhất là **debug**: bấm vào lề trái cạnh số dòng để đặt chấm đỏ (breakpoint), rồi bấm nút hình con bọ. Chương trình dừng ở dòng đó, bạn đi từng dòng và nhìn giá trị biến. Nút **Chạy từng dòng** trên trang này cho cảm giác tương tự.

Nếu IDE và PowerShell cho kết quả khác nhau, kiểm ba thứ: đã lưu file chưa, có cùng phiên bản Java không, có đang chạy đúng lớp không.

:::figure v1-1-2-h4
Ba hiện tượng cần ba phép kiểm khác nhau, không sửa mã một cách ngẫu nhiên.
:::

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Sai:** Chỉ cài IDE là đủ. **Đúng:** Hãy kiểm tra dự án và trình dịch đều đang dùng JDK 21.
- **Sai:** JAVA_HOME trỏ tới bin. **Đúng:** Trỏ tới gốc JDK; PATH thường thêm thư mục bin.
- **Sai:** Chạy java Demo.class. **Đúng:** Chạy java -cp . Demo.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| PATH / classpath | Đường tìm chương trình / đường tìm lớp và thư viện. |
| javac / java | Biên dịch / khởi động và thực thi. |
| Source / project SDK | Nội dung chương trình / công cụ và mức ngôn ngữ dùng để xử lý nguồn. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Kiểm phiên bản chính {level=2 dang=D1}
Trong Java 21, thuộc tính java.specification.version có giá trị gì?

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print(System.getProperty("java.specification.version"));
    }
}
```

:::solution
```text
21
```

**Nhận dạng.** Đọc phiên bản chính của Java đang chạy.

**Giải.**

1. `System.getProperty` hỏi máy một thông tin có tên cụ thể.
2. Khóa `java.specification.version` cho biết phiên bản đặc tả Java mà máy đang dùng.

**Kiểm tra.** Bản vá có thể đổi mà thông tin này vẫn là 21.

**Đáp số.** 21.
:::

:::

:::example Ví dụ 2 — Đường dẫn chứa khoảng trắng {level=2 dang=D2}
Đi tới D:\Lop Java\buoi2 trong PowerShell.

```powershell
Set-Location -LiteralPath "D:\Lop Java\buoi2"
```

:::solution
**Nhận dạng.** Tên thư mục có dấu cách ở giữa.

**Giải.**

1. Đặt cả đường dẫn trong một cặp nháy để PowerShell coi đây là một tên.
2. `Set-Location` chuyển thư mục. `-LiteralPath` yêu cầu dùng đúng tên bạn gõ.

**Kiểm tra.** Thư mục phải có sẵn. Gõ `Get-Location` để xem đường dẫn mới.

**Đáp số.** `Set-Location -LiteralPath "D:\Lop Java\buoi2"`.
:::

:::

:::example Ví dụ 3 — Biên dịch và chạy {level=2 dang=D3}
Demo.java chứa main in READY. Chọn hai lệnh đúng.

```java
System.out.print("READY");
```

```powershell
javac -encoding UTF-8 Demo.java
java -cp . Demo
```

:::solution
**Nhận dạng.** Đọc lệnh theo thứ tự tạo tệp rồi chạy lớp.

**Giải.**

1. `javac` đọc `Demo.java` và tạo `Demo.class` nếu biên dịch thành công.
2. `java -cp . Demo` tìm lớp ở thư mục hiện tại và chạy `main`.

**Kiểm tra.** Đối chiếu màn hình với chữ trong dấu nháy.

**Đáp số.** Bạn sẽ thấy `READY`.
:::

:::

:::example Ví dụ 4 — Không nhận javac {level=2 dang=D4}
java chạy được nhưng javac không được nhận diện.

:::solution
**Nhận dạng.** Máy chưa tìm thấy công cụ dịch.

**Giải.**

1. Chạy `Get-Command java` rồi `Get-Command javac` để xem cái nào bị thiếu.
2. Tìm `javac.exe` trong `bin` của JDK 21. Chọn đúng đường dẫn đến thư mục đó rồi mở lại cửa sổ lệnh.

**Kiểm tra.** Thử lại `javac -version` trước khi sửa code.

**Đáp số.** Kiểm tra đã cài đủ JDK và `PATH` có trỏ đúng `bin` hay chưa.
:::

:::

:::example Ví dụ 5 — Không tìm thấy lớp {level=2 dang=D5}
Demo.class nằm trong out nhưng bạn chạy java Demo từ thư mục cha.

:::solution
**Nhận dạng.** Lệnh chạy được nhưng Java chưa thấy lớp.

**Giải.**

1. Đứng ở thư mục cha, kiểm tra bên trong `out` có `Demo.class`.
2. Chỉ rõ `out` sau `-cp` để Java tìm ở đó.

**Kiểm tra.** Nếu lớp thuộc một gói, tên chạy phải gồm cả tên gói.

**Đáp số.** Với lớp không thuộc gói có tên, chạy `java -cp out Demo`.
:::

:::

:::example Ví dụ 6 — IDE chọn JDK khác {level=2 dang=D6}
Terminal là 21 nhưng project language level thấp hơn.

:::solution
**Nhận dạng.** Nút Run dùng cấu hình riêng của dự án.

**Giải.**

1. Mở thiết lập dự án, chọn JDK 21 và mức ngôn ngữ 21.
2. Kiểm tra công cụ biên dịch và phần cấu hình chạy cũng chọn đúng JDK.

**Kiểm tra.** Chạy ví dụ 1 ở cả hai nơi rồi đối chiếu.

**Đáp số.** Cả hai cùng báo 21. Lưu cấu hình để lần sau kiểm tra.
:::

:::

:::example Ví dụ 7 — Minh chứng cài đặt {level=2 dang=D7}
Chọn bộ minh chứng đủ để người khác kiểm lại môi trường.

:::solution
**Nhận dạng.** Để bạn khác có thể làm lại, cần ghi các bước.

**Giải.**

1. Lưu tệp nguồn, phiên bản JDK, thư mục đang đứng và từng lệnh.
2. Chụp cả kết quả chạy và thiết lập IDE.

**Kiểm tra.** Nhờ bạn khác dựa vào đó để chạy thử mà không cần đoán tên tệp.

**Đáp số.** Một bản hướng dẫn có thể làm theo kèm kết quả.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Cài JDK 21 theo hướng dẫn chính thức cho hệ điều hành.
2. Mở PowerShell mới, kiểm phiên bản của cả hai lệnh và xem đường dẫn bằng `Get-Command`.
3. Tạo thư mục học có quyền ghi, lưu Demo.java bằng UTF-8.
4. Biên dịch bằng `javac -encoding UTF-8 Demo.java`.
5. Chạy `java -cp . Demo`; cấu hình IDE dùng cùng JDK.
6. Lưu tệp, lệnh, kết quả và cách cài đặt. Kiểm tra máy đã chạy đúng tệp trước khi sửa cách tính.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Tự kiểm tra máy {level=1}
Mở PowerShell mới, gõ bốn lệnh `java -version`, `javac -version`, `Get-Command java`, `Get-Command javac`. Ghi lại phiên bản và đường dẫn.

:::solution
Hai phiên bản phải cùng là 21 và hai đường dẫn cùng nằm trong một thư mục `bin` của JDK 21. Nếu khác nhau, máy đang có nhiều bản Java. Đưa thư mục `bin` của JDK 21 lên đầu PATH rồi mở lại cửa sổ.
:::
:::

:::exercise Bài 2. Cố tình làm hỏng {level=2}
Với `Main.java` đang chạy tốt, thử lần lượt và ghi lại thông báo: (a) đổi tên lớp thành `Hello` mà giữ tên file; (b) xóa `Main.class` rồi gõ `java Main`; (c) sửa dòng in, lưu, rồi gõ `java Main` mà không `javac`.

:::solution
(a) `javac` báo lớp public `Hello` phải nằm trong file `Hello.java`. (b) `Could not find or load main class Main`. (c) In ra nội dung **cũ**.

Thấy trước những thông báo này lúc bình tĩnh thì khi thi gặp lại sẽ nhận ra ngay.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
IDE có thay thế JDK không?

:::answer Không
IDE có thể tải kèm JDK. Khi bấm chạy, nó vẫn cần bộ công cụ đó để dịch và chạy code.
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
Máy tìm lệnh theo `PATH`. Java tìm lớp ở nơi bạn chỉ sau `-cp`.
:::

:::
:::quiz Câu 4
Runtime 21 có chứng minh javac cũng là 21 không?

:::answer Không
Hai lệnh có thể nằm trong hai bộ JDK khác nhau. Hãy xem phiên bản từng lệnh.
:::

:::
:::quiz Câu 5
Khi báo lỗi môi trường nên lưu gì?

:::answer Lệnh đã gõ, thông báo lỗi, đường dẫn công cụ và thư mục đang đứng
Bạn khác cần biết đã chạy lệnh gì và ở đâu để thử lại.
:::

:::
:::quiz Câu 6
Khi ví dụ 1 in ra 21, ta biết điều gì?

:::answer Chương trình đang chạy trên Java 21
Đó không phải số bản vá 21.0.x; xem java -version để biết chi tiết.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Cần kiểm | Lệnh hoặc thao tác |
|---|---|
| Runtime | java -version |
| Compiler | javac -version |
| Tìm nơi chứa lệnh chạy | `Get-Command java` |
| Tìm nơi chứa trình dịch | `Get-Command javac` |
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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Tên lớp, đường dẫn và phiên bản phải khớp
**Điều kiện.** Bạn đã viết đúng code, dùng JDK 21 cho cả hai lệnh và có hàm `main` chuẩn. Java tìm được thư mục gốc chứa lớp.

**Kết luận.** Sau khi biên dịch, chạy bằng tên lớp không có đuôi `.class` sẽ cho launcher tìm đúng điểm vào nếu các đường dẫn và phiên bản đều phù hợp.

**Nếu bỏ điều kiện.** Có Demo.class nhưng chạy `java Demo.class` không phải lệnh gọi tên lớp chuẩn. Runtime Java 17 có thể không chạy được class được javac 21 biên dịch mặc định, gây UnsupportedClassVersionError.
:::

:::proof Giải thích quy tắc
Java tìm lớp theo tên và kiểm tra định dạng tệp trước khi gọi `main`. Vì vậy một tệp có sẵn vẫn có thể không chạy được.
:::
:::

:::recall Dùng lại kiến thức
Ôn bản đồ học ở [[v1-1-1]]. Chưa cần biết hết cú pháp để chạy chương trình mẫu.
:::

## Nguồn đối chiếu

- [JDK 21 Installation](https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javac21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [java21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
