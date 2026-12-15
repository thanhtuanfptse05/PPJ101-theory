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

## Thử ngay · In hai dòng trên hóa đơn

Bạn muốn tên món và giá nằm trên hai dòng. Hai lệnh in dưới đây có làm được điều đó không?

```java
public class Main {

    public static void main(String[] args) {
        System.out.print("Banh mi");
        System.out.println("15000");
    }
}
```

```text
Banh mi15000
```

1. Lệnh `print` viết `Banh mi`. Vị trí in tiếp theo nằm sát sau chữ `i`.
2. Lệnh `println` viết `15000` ngay ở đó, **sau đó** mới xuống dòng. Java không tự thêm khoảng trắng giữa hai lần in.

**Thử sửa.** Đổi `print("Banh mi")` thành `println("Banh mi")`. Bạn đoán màn hình sẽ in gì?

```text
Banh mi
15000
```

Lần này lệnh đầu đã đưa vị trí in xuống hàng mới trước khi in giá. Hãy thử tự thêm dòng thứ ba ghi lời cảm ơn.

:::summary Tóm tắt 1 phút
Khi đọc chương trình, tìm `main` trước. Lần theo từng lệnh, để ý cả chỗ xuống dòng. Bạn có thể viết một hóa đơn nhiều dòng chỉ với `print` và `println`.
:::
:::goals Học xong làm được
- Tạo và chạy một tệp Java từ đầu.
- Đoán chính xác chữ, khoảng trắng và số dòng được in.
- Tìm lỗi thiếu dấu nháy, dấu ngoặc hoặc dấu chấm phẩy.
:::
:::recall Dùng lại kiến thức
Môi trường và lệnh compile/run ở [[v1-1-2]].
:::
:::intuition Bức tranh lớn
Mã nguồn là hướng dẫn cho người đọc và compiler; .class chứa bytecode cho JVM. Output là thứ quan sát được trong một lần chạy với input cụ thể. Đừng nhầm file class với chữ được in ra console.
:::
:::figure v1-1-3-h1
File class và kết quả văn bản là hai sản phẩm khác nhau.
:::

## 1. Bắt đầu đọc chương trình từ đâu?

:::definition Bắt đầu đọc chương trình từ đâu?
Trong tệp `Main.java`, dòng `public class Main` đặt tên lớp chứa chương trình. Hai dấu ngoặc nhọn đánh dấu phần nằm bên trong lớp. Ở bài này hãy tìm dòng `public static void main(String[] args)` rồi đọc các lệnh bên trong cặp ngoặc của nó.

`public` cho phép gọi từ bên ngoài, `static` cho phép gọi mà chưa cần tạo đối tượng, `void` nghĩa là không trả về giá trị. `main` là tên điểm bắt đầu theo mẫu Java 21 này. `String[] args` nhận các từ bạn gõ thêm khi chạy. Bạn có thể giữ nguyên cả dòng khi mới học.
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

## 2. Dấu nào kết thúc một lệnh?

:::definition Dấu nào kết thúc một lệnh?
Dấu `;` kết thúc một lệnh in (statement). Hai dấu `{` và `}` gom nhiều lệnh thành một khối (block). Hãy thụt vào bốn khoảng trắng khi bước vào một khối để thấy lệnh nào thuộc khối nào.

Chữ sau `//` tới cuối dòng là ghi chú (comment). Ghi chú dài có thể nằm giữa `/*` và `*/`. Java bỏ qua những phần này khi thực hiện lệnh. Nếu `//` nằm trong chuỗi giữa hai dấu nháy, nó vẫn là nội dung sẽ in.
:::

## 3. Muốn xuống dòng ở đâu?

:::definition Muốn xuống dòng ở đâu?
`print` in rồi đứng tại chỗ. `println` in rồi chuyển xuống dòng kế tiếp. `println()` không có chữ trong ngoặc vẫn chuyển dòng. Muốn có khoảng trắng, gõ khoảng trắng bên trong dấu nháy.

Để viết ký tự đặc biệt trong chuỗi, dùng cách viết thay thế (escape sequence). `\n` xuống dòng, `\t` nhảy đến mốc tab, `\"` tạo một dấu nháy kép và `\\` tạo một dấu gạch ngược.
:::

## 4. Sau khi lưu, làm gì tiếp?

:::definition Sau khi lưu, làm gì tiếp?
Ở thư mục chứa tệp, dùng `javac Main.java` để dịch mã nguồn (compile). Nếu không có lỗi, chạy `java Main` để thực hiện chương trình (run). Nếu đổi tên lớp thành `Demo`, hãy đổi tên tệp và cả hai lệnh cho khớp.

Khi máy báo lỗi, đọc dòng đầu tiên và kiểm tra cả dòng ngay phía trên. Thiếu dấu kết thúc ở dòng trước có thể làm Java thắc mắc ở dòng kế tiếp. Sửa, lưu và dịch lại trước khi chạy.
:::

## Quy tắc và vì sao đúng

:::theorem Thứ tự lệnh trong khối main
**Điều kiện.** Một luồng, không nhánh/lặp; mỗi lệnh trước hoàn tất bình thường, không ném ngoại lệ.

**Kết luận.** Các lệnh thực hiện theo thứ tự viết. Ghép những gì mỗi lệnh in theo thứ tự ấy, kể cả khoảng trắng và ký tự xuống dòng.

**Nếu bỏ điều kiện.** Nếu lệnh trước ném ngoại lệ, lệnh sau có thể không được chạy. Khi có rẽ nhánh, phải theo đường điều khiển chứ không chỉ đọc từ trên xuống.
:::
:::proof Giải thích quy tắc
Mỗi lần in xong, máy đi tiếp từ đúng vị trí mà lần in trước để lại. Đây là lý do bạn cần theo dõi cả chỗ xuống dòng.
:::
:::figure v1-1-3-h3
Theo dõi con trỏ để thấy kết quả là AB rồi C ở dòng mới.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Lưu Demo.java UTF-8 và khung main chuẩn.
2. Mỗi câu lệnh làm một việc; dùng ngoặc và thụt lề rõ.
3. Dự đoán kết quả trên giấy, ghi cả dấu cách và xuống dòng.
4. Biên dịch, sửa lỗi đầu tiên rồi biên dịch lại.
5. Chạy tên lớp, so kết quả mong đợi với thực tế và lưu nguồn, lệnh, kết quả.
:::
:::figure v1-1-3-h4
Đánh giá kết quả sau khi nguồn mới đã biên dịch thành công.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Lời chào {level=1 dang=D1}
In một dòng Chao PPJ.

```java
System.out.println("Chao PPJ");
```

:::solution
**Nhận dạng.** Bạn cần in trọn lời chào rồi xuống dòng.

**Giải.**

1. Đặt phần chữ bên trong cặp nháy kép để Java coi đó là văn bản.
2. `println` in chữ rồi đưa vị trí in sang dòng kế.

**Kiểm tra.** Hai dấu nháy không xuất hiện trên màn hình.

**Đáp số.** `Chao PPJ`
:::

:::
:::example Ví dụ 2 — Hai lệnh cùng dòng {level=2 dang=D2}
Dự đoán kết quả khi print rồi println.

```java
System.out.print("A");

System.out.println("B");

System.out.print("C");
```

:::solution
**Nhận dạng.** Ba lần in có thể tạo ít hơn ba dòng chữ.

**Giải.**

1. `print` viết A và để vị trí in ngay sau A. `println` viết tiếp B rồi xuống dòng.
2. Lệnh cuối viết C trên dòng mới.

**Kiểm tra.** Lần xuống dòng duy nhất nằm sau B.

**Đáp số.** Hai dòng AB và C.
:::

:::
:::example Ví dụ 3 — Dấu cách có chủ ý {level=2 dang=D3}
Tạo hai từ cách nhau đúng một dấu cách.

```java
System.out.print("Java ");

System.out.print("21");
```

:::solution
**Nhận dạng.** Khoảng trắng cũng là một ký tự.

**Giải.**

1. Phần trước dấu nháy đóng của `"Java "` có một khoảng trắng.
2. `print` tiếp theo nối 21 ngay sau khoảng trắng đó.

**Kiểm tra.** Xóa dấu cách trong chuỗi đầu, hai phần sẽ dính vào nhau.

**Đáp số.** `Java 21`
:::

:::
:::example Ví dụ 4 — In nháy kép và gạch ngược {level=2 dang=D4}
In lời trích và một đường dẫn Windows.

```java
System.out.println("\"Hi\"");

System.out.print("C:\\Java");
```

:::solution
**Nhận dạng.** Dấu gạch ngược báo cho Java đọc hai ký tự trong mã thành một ký tự cần in.

**Giải.**

1. Hai cặp `\"` tạo hai dấu nháy quanh Hi. Sau đó `println` chuyển dòng.
2. Cặp `\\` trong đường dẫn cho ra một dấu gạch ngược.

**Kiểm tra.** Đếm xem kết quả có đúng hai dấu nháy và một gạch ngược hay chưa.

**Đáp số.** Hai dòng `"Hi"` và `C:\Java`.
:::

:::
:::example Ví dụ 5 — Một chuỗi có xuống dòng {level=2 dang=D5}
In hai hàng chỉ bằng một chuỗi có escape.

```java
System.out.print("A\n2");
```

:::solution
**Nhận dạng.** Trong chuỗi đã có lệnh xuống dòng viết bằng `\n`.

**Giải.**

1. Máy in A, sau đó gặp `\n` và chuyển xuống hàng tiếp theo.
2. Máy in chữ số 2 ở hàng mới.

**Kiểm tra.** Bạn không thấy hai ký tự gạch ngược và n trên màn hình.

**Đáp số.** Hai dòng A và 2.
:::

:::
:::example Ví dụ 6 — Thiếu dấu chấm phẩy {level=2 dang=D6}
Đoạn sau có biên dịch được không?

```java
System.out.println("X")
```

:::solution
**Nhận dạng.** Đây là ví dụ cố tình viết thiếu dấu.

**Giải.**

1. Cặp ngoặc tròn đã đủ nhưng câu lệnh chưa có `;` ở cuối.
2. Thêm dấu đó sau ngoặc đóng và biên dịch lại.

**Kiểm tra.** Bản ban đầu bị từ chối trước khi đến bước in.

**Đáp số.** Lỗi cú pháp, chương trình ban đầu chưa chạy.
:::

:::
:::example Ví dụ 7 — Chú thích không phải kết quả {level=2 dang=D7}
Dự đoán kết quả khi có chú thích giữa các lệnh in.

```java
// System.out.print("0");
System.out.print("1");

/* ghi chu */ System.out.print("2");
```

:::solution
**Nhận dạng.** Phân biệt lời nhắc cho người đọc và lệnh cho máy.

**Giải.**

1. Dòng in 0 bắt đầu bằng `//` nên Java bỏ qua. Lệnh tiếp theo in 1.
2. Phần nằm giữa `/*` và `*/` kết thúc trước lệnh in 2. Lệnh này vẫn chạy.

**Kiểm tra.** Cả hai đều dùng `print` nên chữ số đứng sát nhau.

**Đáp số.** `12`
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng nháy cong “ ” trong mã. **Đúng:** Dùng ký tự nháy thẳng hợp cú pháp Java.
- **Sai:** Sửa code rồi chạy lại bản dịch cũ. **Đúng:** Lưu tệp, dịch lại rồi mới chạy.
- **Sai:** Nghĩ println tự thêm dấu cách trước chữ. **Đúng:** Nó thêm kết thúc dòng sau giá trị.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| .java / .class | Nguồn / bytecode. |
| Compiler diagnostic / program kết quả | Thông báo quá trình biên dịch / kết quả lúc chạy. |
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
Khi chạy tệp đã dịch, bạn gõ tên lớp sau lệnh `java`.
:::

:::
:::quiz Câu 2
Gọi `print("x")` rồi `print("y")` sẽ in gì?

:::answer xy
Không tự thêm dấu cách hoặc xuống dòng.
:::

:::
:::quiz Câu 3
Comment có tự in ra không?

:::answer Không
Máy bỏ qua nội dung bạn ghi chú.
:::

:::
:::quiz Câu 4
Điểm vào main chuẩn của bài học là gì?

:::answer public static void main(String[] args)
Dùng khung Java 21 chuẩn, không bỏ `static` hoặc dùng cú pháp preview.
:::

:::
:::quiz Câu 5
Biên dịch thành công có chắc là đã làm đúng đề chưa?

:::answer Chưa
Bạn có thể dùng sai phép tính. Hãy tự tính rồi so sánh với kết quả máy in.
:::

:::
:::quiz Câu 6
Gọi `println(2)` rồi `println(3)` sẽ có mấy dòng giá trị?

:::answer 2 dòng
Mỗi lời gọi in một giá trị rồi thêm kết thúc dòng.
:::

:::

## Nguồn đối chiếu

- [Javanotes §2.1](https://math.hws.edu/javanotes/c2/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [java21 launcher](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javac21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
