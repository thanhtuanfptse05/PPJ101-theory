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

:::intuition Bức tranh lớn
Mã nguồn là hướng dẫn cho người đọc và compiler; .class chứa bytecode cho JVM. Output là thứ quan sát được trong một lần chạy với input cụ thể. Đừng nhầm file class với chữ được in ra console.
:::

:::figure v1-1-3-h1
File class và kết quả văn bản là hai sản phẩm khác nhau.
:::

## 1. Bộ khung của mọi chương trình

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("Xin chao");
    }
}
```

```text
Xin chao
```

Từng dòng trong đó nghĩa là gì:

| Dòng | Ý nghĩa |
|---|---|
| `public class Main {` | mở một lớp tên `Main`. Mọi code Java đều nằm trong một lớp |
| `public static void main(String[] args) {` | cửa vào. Máy luôn bắt đầu chạy từ đây |
| `System.out.println("Xin chao");` | lệnh thật sự làm việc |
| `}` | đóng `main` |
| `}` | đóng lớp |

Dòng `main` có nhiều từ lạ. Tạm thời **chép y nguyên**, ý nghĩa sẽ rõ dần: `public` là ai cũng gọi được, `static` là không cần tạo đối tượng (chương 8), `void` là không trả kết quả (chương 6), `String[] args` là dữ liệu truyền từ dòng lệnh.

Việc của bạn lúc này chỉ là viết các lệnh **bên trong** ngoặc nhọn của `main`.

:::figure v1-1-3-h2
Đọc các khung bao nhau: main nằm trong lớp Demo; lệnh println nằm trong thân main. Thụt lề giúp nhìn, ngoặc nhọn quyết định ranh giới.
:::

## 2. Máy chạy từ trên xuống

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("Buoc 1: dun nuoc");
        System.out.println("Buoc 2: cho tra");
        System.out.println("Buoc 3: rot ra ly");
    }
}
```

```text
Buoc 1: dun nuoc
Buoc 2: cho tra
Buoc 3: rot ra ly
```

Mỗi **câu lệnh** (statement) kết thúc bằng dấu chấm phẩy `;`, như câu văn kết thúc bằng dấu chấm. Đổi chỗ hai lệnh là đổi kết quả.

Ngoặc nhọn `{ }` gom nhiều lệnh thành một **khối** (block), luôn đi theo cặp. Mỗi khi vào một khối, thụt vào 4 dấu cách. Máy không cần thụt lề, nhưng mắt người cần: thụt đúng thì nhìn là biết thiếu ngoặc ở đâu.

Java phân biệt chữ hoa và chữ thường: `System` khác `system`, `main` khác `Main`.

## 3. print và println

- `println` in xong thì **xuống dòng** (ln = line).
- `print` in xong thì **đứng yên**, lần in sau nối tiếp.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print("Ca phe");
        System.out.print(" sua");
        System.out.println(" da");
        System.out.println("Dong moi");
        System.out.println();
        System.out.println("Sau mot dong trong");
    }
}
```

```text
Ca phe sua da
Dong moi

Sau mot dong trong
```

Để ý dấu cách trong `" sua"`. Máy không tự thêm dấu cách, muốn có thì phải tự gõ vào trong nháy.

:::figure v1-1-3-h3
Theo dõi con trỏ để thấy kết quả là AB rồi C ở dòng mới.
:::

## 4. Ghép chữ với số

Chữ nằm trong nháy kép được in **nguyên văn**. Không có nháy thì máy **tính** rồi mới in:

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("3 + 4");
        System.out.println(3 + 4);
        System.out.println("Ket qua: " + (3 + 4));
        System.out.println("Ket qua: " + 3 + 4);
    }
}
```

```text
3 + 4
7
Ket qua: 7
Ket qua: 34
```

Dấu `+` cạnh một chuỗi có nghĩa là **nối**. Dòng cuối nối từ trái sang: `"Ket qua: " + 3` thành chữ, rồi nối tiếp `4`. Muốn cộng trước thì thêm ngoặc.

## 5. Ký tự đặc biệt

Muốn in dấu nháy kép, không thể viết `"Anh noi "xin chao""` vì máy tưởng chuỗi kết thúc ở nháy thứ hai. Dùng dấu `\` phía trước:

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("Anh noi \"xin chao\"");
        System.out.println("Dong 1\nDong 2");
        System.out.println("Ten\tDiem");
        System.out.println("C:\\ppj101\\Main.java");
    }
}
```

```text
Anh noi "xin chao"
Dong 1
Dong 2
Ten	Diem
C:\ppj101\Main.java
```

| Viết | In ra |
|---|---|
| `\"` | dấu nháy kép |
| `\n` | xuống dòng |
| `\t` | cách ra một cột |
| `\\` | một dấu gạch ngược |

## 6. Ghi chú cho người đọc

```java run
    public class Main {

        public static void main(String[] args) {
            // Ghi chú một dòng: máy bỏ qua
            /* Ghi chú
nhiều dòng */
            int minutes = 90; // thời lượng phim
            System.out.println(minutes);
            // System.out.println("Dong nay bi tat");
        }
    }
```

```text
90
```

Thêm `//` trước một lệnh để **tắt tạm** nó khi thử nghiệm.

## 7. Đọc thông báo lỗi đầu tiên của bạn

```java bad
public class Main {
    public static void main(String[] args) {
        System.out.println("Dong 1") System.out.println("Dong 2");
    }
}
```

```text
Main.java:3: error: ';' expected
        System.out.println("Dong 1") System.out.println("Dong 2");
                                    ^
1 error
```

Tập đọc theo thứ tự:

1. `Main.java:3`: file nào, **dòng số mấy**.
2. `';' expected`: máy cần gì. Ở đây là dấu chấm phẩy.
3. Dấu `^` chỉ đúng vị trí.

Một lỗi nữa cũng rất hay gặp:

```java bad
public class Main {

    public static void main(String[] args) {
        system.out.println("Xin chao");
    }
}
```

```text
Main.java:4: error: package system does not exist
        system.out.println("Xin chao");
              ^
1 error
```

`package system does not exist` nghe khó hiểu, nhưng nguyên nhân chỉ là viết thường chữ `S`.

:::remember
Nhiều lỗi cùng lúc thì **chỉ sửa lỗi đầu tiên** rồi dịch lại. Một dấu ngoặc thiếu có thể kéo theo cả chục lỗi giả phía sau. Dòng được báo có vẻ đúng thì nhìn lên **dòng ngay phía trên**.
:::

:::figure v1-1-3-h4
Đánh giá kết quả sau khi nguồn mới đã biên dịch thành công.
:::

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Lời chào {level=1 dang=D1}
In một dòng Chao PPJ.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("Chao PPJ");
    }
}
```

:::solution
```text
Chao PPJ
```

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

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print("A");
        System.out.println("B");
        System.out.print("C");
    }
}
```

:::solution
```text
AB
C
```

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

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print("Java ");
        System.out.print("21");
    }
}
```

:::solution
```text
Java 21
```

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

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("\"Hi\"");
        System.out.print("C:\\Java");
    }
}
```

:::solution
```text
"Hi"
C:\Java
```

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

```java run
public class Main {

    public static void main(String[] args) {
        System.out.print("A\n2");
    }
}
```

:::solution
```text
A
2
```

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

```java bad
public class Main {
    public static void main(String[] args) {
        System.out.println("X")
    }
}
```

:::solution
```text
Main.java:3: error: ';' expected
        System.out.println("X")
                               ^
1 error
```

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

```java run
public class Main {

    public static void main(String[] args) {
        // System.out.print("0");
        System.out.print("1");
        /* ghi chu */ System.out.print("2");
    }
}
```

:::solution
```text
12
```

**Nhận dạng.** Phân biệt lời nhắc cho người đọc và lệnh cho máy.

**Giải.**

1. Dòng in 0 bắt đầu bằng `//` nên Java bỏ qua. Lệnh tiếp theo in 1.
2. Phần nằm giữa `/*` và `*/` kết thúc trước lệnh in 2. Lệnh này vẫn chạy.

**Kiểm tra.** Cả hai đều dùng `print` nên chữ số đứng sát nhau.

**Đáp số.** `12`
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Lưu Demo.java UTF-8 và khung main chuẩn.
2. Mỗi câu lệnh làm một việc; dùng ngoặc và thụt lề rõ.
3. Dự đoán kết quả trên giấy, ghi cả dấu cách và xuống dòng.
4. Biên dịch, sửa lỗi đầu tiên rồi biên dịch lại.
5. Chạy tên lớp, so kết quả mong đợi với thực tế và lưu nguồn, lệnh, kết quả.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Danh thiếp {level=1}
In đúng ba dòng: tên bạn, lớp, và câu `"Hoc Java that vui"` **có cả dấu nháy kép**.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("Nguyen Van An");
        System.out.println("Lop SE1901");
        System.out.println("\"Hoc Java that vui\"");
    }
}
```

```text
Nguyen Van An
Lop SE1901
"Hoc Java that vui"
```
:::
:::

:::exercise Bài 2. Một lệnh, ba dòng {level=1}
Chỉ dùng **một** lệnh `print` để in ba dòng `A`, `B`, `C`.

:::solution
```java run
public class Main {

    public static void main(String[] args) {
        System.out.print("A\nB\nC\n");
    }
}
```

```text
A
B
C
```
:::
:::

:::exercise Bài 3. Tìm bốn lỗi {level=2}
Đoạn này có bốn lỗi. Tìm bằng mắt trước:

```java
public class Main {
    public static void main(string[] args) {
        System.out.printn("Hoa don");
        System.out.println("Tong: + 50);
        System.out.println("Cam on")
    }
}
```

:::solution
`string` phải là `String`; `printn` phải là `println`; `"Tong: + 50` thiếu nháy đóng; dòng `Cam on` thiếu dấu `;`.

```java run
public class Main {

    public static void main(String[] args) {
        System.out.println("Hoa don");
        System.out.println("Tong: " + 50);
        System.out.println("Cam on");
    }
}
```

```text
Hoa don
Tong: 50
Cam on
```
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Thứ tự lệnh trong khối main
**Điều kiện.** Một luồng, không nhánh/lặp; mỗi lệnh trước hoàn tất bình thường, không ném ngoại lệ.

**Kết luận.** Các lệnh thực hiện theo thứ tự viết. Ghép những gì mỗi lệnh in theo thứ tự ấy, kể cả khoảng trắng và ký tự xuống dòng.

**Nếu bỏ điều kiện.** Nếu lệnh trước ném ngoại lệ, lệnh sau có thể không được chạy. Khi có rẽ nhánh, phải theo đường điều khiển chứ không chỉ đọc từ trên xuống.
:::

:::proof Giải thích quy tắc
Mỗi lần in xong, máy đi tiếp từ đúng vị trí mà lần in trước để lại. Đây là lý do bạn cần theo dõi cả chỗ xuống dòng.
:::
:::

:::recall Dùng lại kiến thức
Môi trường và lệnh compile/run ở [[v1-1-2]].
:::

## Nguồn đối chiếu

- [Javanotes §2.1](https://math.hws.edu/javanotes/c2/s1.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [java21 launcher](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
- [javac21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) — Đã mở và đọc phần liên quan; trình bày và bài tập trong bài được biên soạn mới.
