---
id: v1-1-3
section: "1.3"
vol: 1
chapter: 1
title: First Java Program
titleVi: Chương trình Java đầu tiên
sessions: [3]
clo: [CLO1, CLO2]
exams: [PT1]
tag: core
prereq: [v1-1-2]
next: [v1-1-4]
---

# 1.3 Chương trình Java đầu tiên (First Java Program)

:::summary Tóm tắt 1 phút
Một ứng dụng console Java chuẩn có lớp và điểm vào main. Bạn viết mã nguồn; javac kiểm tra và tạo bytecode; launcher java nạp lớp rồi JVM thực thi. In màn hình giúp quan sát thứ tự lệnh, xuống dòng và escape. Biên dịch thành công vẫn cần đối chiếu output với yêu cầu.
:::
:::goals Học xong làm được
- Đọc và viết khung lớp/main chuẩn Java 21.
- Giải thích quan hệ .java, .class, bytecode và output.
- Dự đoán print/println, escape và sửa lỗi cấu trúc đơn giản.
:::
:::recall Dùng lại kiến thức
Môi trường và lệnh compile/run ở [[v1-1-2]].
:::
:::intuition Bức tranh lớn
Mã nguồn là hướng dẫn cho người đọc và compiler; .class chứa bytecode cho JVM. Output là thứ quan sát được trong một lần chạy với input cụ thể. Đừng nhầm file class với chữ được in ra console.
:::
:::figure v1-1-3-h1
File class và output văn bản là hai sản phẩm khác nhau.
:::

## 1. Khung ứng dụng console

:::definition Khung ứng dụng console
Khung dưới đây là Java 21 chuẩn, không dùng preview. `class Demo` đặt tên lớp; nếu lớp mức ngoài cùng là public thì tên file cần là Demo.java. `main` là phương thức static để launcher gọi mà chưa cần tạo đối tượng Demo. `void` nghĩa không trả giá trị; `String[] args` nhận đối số dòng lệnh.
:::
```java
public class Demo {

    public static void main(String[] args) {
        System.out.println("Chao Java");
    }
}
```
:::figure v1-1-3-h2
Đọc các khung bao nhau: main nằm trong lớp Demo; lệnh println nằm trong thân main. Thụt lề giúp nhìn, ngoặc nhọn quyết định ranh giới.
:::

## 2. Câu lệnh, khối và chú thích

:::definition Câu lệnh, khối và chú thích
Lời gọi in là một câu lệnh kết thúc bằng dấu chấm phẩy. Cặp ngoặc nhọn gom các lệnh thành khối. `//` chú thích đến cuối dòng; `/*...*/` là chú thích khối. Chú thích không được in ra. Thụt lề giúp người đọc hiểu cấu trúc, nhưng không thay ngoặc nhọn.
:::

## 3. print, println và escape

:::definition print, println và escape
`System.out.print(x)` in biểu diễn của x mà không tự xuống dòng; `println(x)` thêm dấu kết thúc dòng phía sau. Trong chuỗi, `\n` là linefeed, `\t` là tab, `\"` là nháy kép và `\\` là dấu gạch chéo ngược. println dùng dấu kết thúc dòng của hệ điều hành, nên so output đa nền tảng cần chuẩn hóa có chủ đích.
:::

## 4. Biên dịch và thực thi

:::definition Biên dịch và thực thi
`javac Demo.java` phân tích nguồn, kiểm quy tắc và tạo Demo.class. `java -cp . Demo` nạp lớp, thực hiện liên kết/khởi tạo cần thiết và gọi main. JVM thực hiện bytecode, có thể bằng interpreter và JIT. Đổi nguồn nhưng chạy class cũ có thể cho output cũ; hãy lưu, biên dịch thành công rồi mới chạy.
:::

## Quy tắc và vì sao đúng

:::theorem Thứ tự lệnh trong khối main
**Điều kiện.** Một luồng, không nhánh/lặp; mỗi lệnh trước hoàn tất bình thường, không ném ngoại lệ.

**Kết luận.** Các lệnh thực hiện theo thứ tự viết. Output là nối hiệu ứng của từng print/println theo đúng thứ tự đó.

**Nếu bỏ điều kiện.** Nếu lệnh trước ném ngoại lệ, lệnh sau có thể không được chạy. Khi có rẽ nhánh, phải theo đường điều khiển chứ không chỉ đọc từ trên xuống.
:::
:::proof Giải thích quy tắc
Ngữ nghĩa khối chuyển điều khiển sang câu lệnh kế tiếp khi câu lệnh hiện tại hoàn tất bình thường.
:::
:::figure v1-1-3-h3
Theo dõi con trỏ để thấy output là AB rồi C ở dòng mới.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Lưu Demo.java UTF-8 và khung main chuẩn.
2. Mỗi câu lệnh làm một việc; dùng ngoặc và thụt lề rõ.
3. Dự đoán output trên giấy, ghi cả dấu cách và xuống dòng.
4. Biên dịch, sửa lỗi đầu tiên rồi biên dịch lại.
5. Chạy tên lớp, so expected/actual và lưu nguồn, lệnh, kết quả.
:::
:::figure v1-1-3-h4
Đánh giá kết quả sau khi nguồn mới đã biên dịch thành công.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Lời chào {level=1 dang=D1}
In một dòng Chao PPJ.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println("Chao PPJ");
```

:::solution 
**Nhận dạng.** Một lời gọi println trong main.

**Giải.**

1. Đặt lời gọi println trong thân main.
2. Chuỗi là dữ liệu cần in; println thêm kết thúc dòng.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Chao PPJ.
:::

:::
:::example Ví dụ 2 — Hai lệnh cùng dòng {level=2 dang=D2}
Dự đoán output khi print rồi println.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print("A");

System.out.println("B");

System.out.print("C");
```

:::solution 
**Nhận dạng.** Phân biệt hành vi xuống dòng.

**Giải.**

1. print A chưa xuống dòng.
2. println B nối B rồi xuống dòng; print C bắt đầu ở dòng sau.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Hai dòng AB và C.
:::

:::
:::example Ví dụ 3 — Dấu cách có chủ ý {level=2 dang=D3}
Tạo hai từ cách nhau đúng một dấu cách.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print("Java ");

System.out.print("21");
```

:::solution 
**Nhận dạng.** Lệnh print không tự chèn dấu cách.

**Giải.**

1. Chuỗi đầu chứa một dấu cách cuối.
2. Lời gọi sau nối ngay vị trí con trỏ hiện tại.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Java 21.
:::

:::
:::example Ví dụ 4 — In nháy kép và gạch ngược {level=2 dang=D4}
In lời trích và một đường dẫn Windows.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println("\"Hi\"");

System.out.print("C:\\Java");
```

:::solution 
**Nhận dạng.** Ký tự đặc biệt phải escape trong literal.

**Giải.**

1. Escape nháy kép để nó là dữ liệu, không kết thúc chuỗi.
2. Mỗi dấu gạch ngược trong output được viết bằng hai dấu gạch ngược trong literal.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Hai dòng `"Hi"` và `C:\Java`.
:::

:::
:::example Ví dụ 5 — Một chuỗi có xuống dòng {level=2 dang=D5}
In hai hàng chỉ bằng một chuỗi có escape.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print("A\n2");
```

:::solution 
**Nhận dạng.** Escape xuống dòng nằm trong dữ liệu.

**Giải.**

1. `\n` tạo linefeed.
2. Sau đó in ký tự 2 trên dòng tiếp theo; không cần hai lời gọi.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Hai dòng A và 2.
:::

:::
:::example Ví dụ 6 — Thiếu dấu chấm phẩy {level=2 dang=D6}
Đoạn sau có biên dịch được không?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println("X")
```

:::solution 
**Nhận dạng.** Một câu lệnh gọi phương thức phải kết thúc đúng cú pháp.

**Giải.**

1. Đoạn thiếu dấu; sau lời gọi.
2. Compiler từ chối; thêm; rồi biên dịch lại.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** Lỗi cú pháp, chưa có output chương trình.
:::

:::
:::example Ví dụ 7 — Chú thích không phải output {level=2 dang=D7}
Dự đoán output khi có chú thích giữa các lệnh in.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
// System.out.print("0");
System.out.print("1");

/* ghi chu */ System.out.print("2");
```

:::solution 
**Nhận dạng.** Comment không có hiệu ứng in.

**Giải.**

1. Comment bị bỏ qua khi xử lý từ vựng.
2. Chỉ hai lệnh print tạo output.

**Kiểm tra.** Đối chiếu từng bước với dữ kiện và quy tắc; ví dụ có mã được biên dịch, chạy lại bằng Java 21 trong bộ kiểm.

**Đáp số.** 12.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng nháy cong “ ” trong mã. **Đúng:** Dùng ký tự nháy thẳng hợp cú pháp Java.
- **Sai:** Đổi nguồn rồi chạy lại class cũ. **Đúng:** Lưu và biên dịch thành công trước chạy.
- **Sai:** Nghĩ println tự thêm dấu cách trước chữ. **Đúng:** Nó thêm kết thúc dòng sau giá trị.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| .java / .class | Nguồn / bytecode. |
| Compiler diagnostic / program output | Thông báo quá trình biên dịch / kết quả lúc chạy. |
| print / println | Không tự xuống dòng / thêm kết thúc dòng. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-1-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thành phần | Mẫu |
|---|---|
| Entry point | public static void main(String[] args) |
| Lớp public | Demo ↔ Demo.java |
| Biên dịch | javac -encoding UTF-8 Demo.java |
| Chạy | java -cp . Demo |
| In dòng | System.out.println(value); |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| source code | mã nguồn |
| bytecode | mã byte |
| entry point | điểm vào |
| statement | câu lệnh |
| block | khối |
| escape sequence | chuỗi thoát |

## Tự kiểm tra

:::quiz Câu 1
Chạy `java Demo` hay `java Demo.class`?

:::answer java Demo
Launcher nhận tên lớp trong cách chạy class chuẩn.
:::

:::
:::quiz Câu 2
`print("x");print("y");` in gì?

:::answer xy
Không tự thêm dấu cách hoặc xuống dòng.
:::

:::
:::quiz Câu 3
Comment có tự in ra không?

:::answer Không
Comment không phải lời gọi print.
:::

:::
:::quiz Câu 4
Điểm vào main chuẩn của bài học là gì?

:::answer public static void main(String[] args)
Dùng khung Java 21 chuẩn, không bỏstatic hoặc dùng cú pháp preview.
:::

:::
:::quiz Câu 5
Compiler chấp nhận đã chứng minh đúng đề chưa?

:::answer Chưa
Vẫn có thể sai thuật toán hoặc yêu cầu; cần test với expected độc lập.
:::

:::
:::quiz Câu 6
`println(2);println(3);` có mấy dòng giá trị?

:::answer 2 dòng
Mỗi lời gọi in một giá trị rồi thêm kết thúc dòng.
:::

:::

## Nguồn đối chiếu

- [Javanotes §2.1](https://math.hws.edu/javanotes/c2/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [java21 launcher](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javac21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
