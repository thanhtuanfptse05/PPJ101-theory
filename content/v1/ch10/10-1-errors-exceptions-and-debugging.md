---
id: v1-10-1
section: "10.1"
vol: 1
chapter: 10
title: Errors Exceptions and Debugging
titleVi: Phân loại lỗi, ngoại lệ và stack trace
sessions: [46]
clo: [CLO4, CLO10]
exams: [PT3]
tag: core
prereq: [v1-9-3]
next: [v1-10-2]
---

# 10.1 Phân loại lỗi, ngoại lệ và stack trace (Errors Exceptions and Debugging)

## Thử ngay · Chữ nào đổi được thành tuổi?

Chương trình đang đọc một tuổi được viết bằng chuỗi. Chưa cần bàn phím: bạn có thể thử ngay một chuỗi đúng rồi một chuỗi không phải số.

```java
public class Main {

    public static void main(String[] args) {
        String input = "18";
        try {
            int age = Integer.parseInt(input);
            System.out.println("Tuổi: " + age);
        } catch (NumberFormatException e) {
            System.out.println("Chưa phải số");
        }
    }
}
```

```text
Tuổi: 18
```

parseInt đổi chuỗi "18" thành số nguyên 18. Việc đổi thành công nên máy in Tuổi: 18 và bỏ qua catch.

try bao quanh phần có thể gặp dữ liệu không đổi được. catch chọn đúng loại lỗi NumberFormatException và chỉ chạy nếu lỗi ấy xuất hiện.

**Thử sửa.** Đổi `String input = "18";` thành `String input = "mười tám";`. Vì sao máy đi vào catch thay vì in một tuổi?

```text
Chưa phải số
```

Chuỗi mười tám không có dạng số nguyên mà parseInt chấp nhận. Lỗi ngắt phần còn lại trong try và chuyển sang catch. Nó không tự sửa dữ liệu hoặc tự thử lại; bạn cần viết rõ hành vi đó nếu muốn.

:::summary Bài này giúp bạn làm gì?
Bạn sẽ phân biệt không biên dịch được, lỗi khi chạy và chạy xong nhưng kết quả sai. Bạn cũng sẽ đọc đường gọi trong stack trace và dùng try/catch để xử lý lỗi có chủ đích. Bắt lỗi không có nghĩa nguyên nhân đã tự được sửa.
:::

:::goals Học xong, bạn tự làm được
- Nhìn thông báo và chọn đúng loại lỗi cần kiểm.
- Đọc các lời gọi dẫn tới lỗi.
- Kiểm dữ liệu và viết cách phục hồi rõ bằng try/catch.
:::

:::intuition Hình dung trước khi đọc tên gọi
Một câu có thể sai chữ, sai cấu trúc, hoặc dùng đúng chữ mà nói không đúng điều bạn muốn. Mã Java cũng có những mức sai khác nhau. Biên dịch thành công chỉ qua được một phần kiểm, chưa nói chương trình đáp ứng đề bài.
:::

## 1. Thông báo lỗi là người chỉ đường

Người mới thấy chữ đỏ là hoảng và đóng lại. Thực ra thông báo lỗi trả lời gần hết câu hỏi của bạn: **sai ở file nào, dòng nào, sai kiểu gì**. Có ba nhóm lỗi:

| Nhóm | Khi nào lộ ra | Ai báo |
|---|---|---|
| Biên dịch | lúc `javac` | trình dịch, kèm số dòng |
| Khi chạy (exception) | lúc chạy tới dòng đó | máy ảo, kèm stack trace |
| Logic | kết quả sai | **không ai**, bạn phải tự so |

:::figure v1-10-1-h1
Ba câu hỏi khác nhau; biên dịch được không loại trừ lỗi logic.
:::

## 2. Đọc lỗi biên dịch

```java bad
public class Main {

    public static void main(String[] args) {
        int total = 10;
        String name = "An";
        totl = total + 5;
        System.out.println(name.size());
    }
}
```

```text
Main.java:6: error: cannot find symbol
        totl = total + 5;
        ^
  symbol:   variable totl
  location: class Main
Main.java:7: error: cannot find symbol
        System.out.println(name.size());
                               ^
  symbol:   method size()
  location: variable name of type String
2 errors
```

Đọc từng khối: `Main.java:6` là file và dòng, rồi loại lỗi, rồi dòng code, rồi dấu `^` chỉ chỗ. Phần `symbol` cho biết máy không tìm thấy tên nào.

Từ điển những câu hay gặp:

| Thông báo | Nghĩa là | Thường do |
|---|---|---|
| `';' expected` | thiếu dấu `;` | nhìn cả **dòng trên** |
| `cannot find symbol` | không biết tên này | gõ sai, quên khai báo, quên import, hết phạm vi |
| `incompatible types` | sai kiểu | gán chữ vào số, `double` vào `int` |
| `missing return statement` | có đường đi không trả gì | `if` thiếu `else` |
| `might not have been initialized` | biến chưa có giá trị | chỉ gán trong một nhánh |
| `reached end of file while parsing` | thiếu `}` | đếm lại ngoặc nhọn |
| `unclosed string literal` | thiếu `"` | chuỗi chưa đóng nháy |

:::remember
Sửa lỗi **đầu tiên**, dịch lại, rồi mới xem lỗi tiếp theo.
:::

## 3. Đọc stack trace

Khi chạy bị lỗi, máy in ra chuỗi các lời gọi đang mở lúc đó:

```java run
public class Main {

    static int divide(int a, int b) {
        return a / b;
    }

    static int average(int sum, int count) {
        return divide(sum, count);
    }

    public static void main(String[] args) {
        System.out.println(average(10, 0));
    }
}
```

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.divide(Main.java:4)
	at Main.average(Main.java:8)
	at Main.main(Main.java:12)
```

Đọc theo thứ tự:

1. **Dòng đầu**: loại lỗi `ArithmeticException` và lý do `/ by zero`.
2. **Dòng `at` đầu tiên**: nơi lỗi xảy ra, `Main.divide`, kèm số dòng.
3. **Các dòng `at` tiếp theo**: ai đã gọi nó. `divide` ← `average` ← `main`.

Nơi **nổ** chưa chắc là nơi **sai**. `divide` chia đúng như được nhờ. Lỗi thật là `main` đưa `count = 0`. Đi xuống từng dòng `at` để tìm chỗ dữ liệu bắt đầu sai. Với trace dài, tìm dòng `at` đầu tiên thuộc **lớp của bạn**.

:::figure v1-10-1-h2
Đọc từ nơi lỗi phát sinh rồi lần ra các nơi gọi, không đọc trace như thứ tự thực thi xuôi.
:::

| Exception | Nghĩa là | Kiểm tra gì |
|---|---|---|
| `NullPointerException` | dùng dấu chấm trên `null` | biến nào chưa được tạo |
| `ArrayIndexOutOfBoundsException` | chỉ số ngoài mảng | `<=` hay `<`, mảng rỗng |
| `StringIndexOutOfBoundsException` | chỉ số ngoài chuỗi | `charAt`, `substring` |
| `NumberFormatException` | chuỗi không phải số | dữ liệu nhập, dấu cách |
| `ArithmeticException` | chia số nguyên cho 0 | mẫu số |
| `InputMismatchException` | `nextInt` gặp chữ | dữ liệu gõ vào |

## 4. try / catch: bắt lỗi và đi tiếp

Người dùng gõ sai là chuyện bình thường, không nên làm sập chương trình.

```java run
public class Main {

    public static void main(String[] args) {
        String[] inputs = { "12", "abc", "7" };
        for (String s : inputs) {
            try {
                int n = Integer.parseInt(s);
                System.out.println("Doc duoc " + n);
            } catch (NumberFormatException e) {
                System.out.println("Bo qua \"" + s + "\"");
            }
        }
        System.out.println("Van chay toi cuoi");
    }
}
```

```text
Doc duoc 12
Bo qua "abc"
Doc duoc 7
Van chay toi cuoi
```

Quy tắc chạy:

- Không có lỗi: chạy hết `try`, bỏ qua `catch`.
- Có lỗi: **nhảy ngay** từ dòng lỗi sang `catch`. Các dòng còn lại trong `try` bị bỏ qua. Xong `catch` thì đi tiếp phía dưới, **không quay lại** `try`.

:::figure v1-10-1-h3
Lệnh còn lại trong try sau parse không được thực hiện.
:::

`finally` chạy trong **cả hai** trường hợp, dùng để dọn dẹp:

```java run
public class Main {

    static void read(String s) {
        try {
            System.out.println("  so " + Integer.parseInt(s));
        } catch (NumberFormatException e) {
            System.out.println("  loi");
        } finally {
            System.out.println("  don dep");
        }
    }

    public static void main(String[] args) {
        read("5");
        read("x");
    }
}
```

```text
  so 5
  don dep
  loi
  don dep
```

:::wrong Nuốt lỗi
```java
try {
    ...
} catch (Exception e) {
}
```
`catch` trống làm lỗi **biến mất không dấu vết**. Chương trình chạy tiếp với dữ liệu hỏng, và bạn mất cả buổi đi tìm. Chỉ bắt loại lỗi mà bạn **biết phải làm gì**, và ít nhất phải in ra thông báo.
:::

## 5. Tự ném lỗi

Khi phương thức nhận dữ liệu vô lý, dừng ngay với lời giải thích:

```java run
public class Main {

    static int daysOf(int weeks) {
        if (weeks < 0) {
            throw new IllegalArgumentException("So tuan am: " + weeks);
        }
        return weeks * 7;
    }

    public static void main(String[] args) {
        try {
            System.out.println(daysOf(2));
            System.out.println(daysOf(-1));
            System.out.println("Dong nay khong chay");
        } catch (IllegalArgumentException e) {
            System.out.println("Loi: " + e.getMessage());
        }
    }
}
```

```text
14
Loi: So tuan am: -1
```

Có hai loại ngoại lệ. **Unchecked** (như các loại trong bảng trên) thường do code sai, không bắt buộc `catch`. **Checked** (như `IOException` khi đọc file) thì Java bắt phải `catch` hoặc ghi `throws` ở đầu phương thức.

## 6. Nhập lại tới khi đúng

```java run in="muoi|10"
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n;
        while (true) {
            if (sc.hasNextInt()) {
                n = sc.nextInt();
                break;
            }
            System.out.println("Khong phai so: " + sc.next());
        }
        System.out.println("n = " + n);
    }
}
```

```text
Khong phai so: muoi
n = 10
```

Lệnh `sc.next()` trong thân rất quan trọng: nó **lấy mẩu sai ra khỏi bộ đệm**. Thiếu nó, `hasNextInt()` nhìn thấy chữ `muoi` mãi mãi và vòng lặp không dừng.

:::figure v1-10-1-h4
Chọn bằng chứng phù hợp trước khi sửa mã.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Sửa nơi gọi cuối trong trace ngay. **Hãy sửa thế này:** Tìm điểm lỗi được ghi nhận và frame đầu liên quan tới mã mình trước.
- **Dễ viết nhầm:** Nghĩ catch tự thử lại thao tác. **Hãy sửa thế này:** Viết rõ đọc lại, bỏ dữ liệu hay dừng theo hợp đồng.
- **Dễ viết nhầm:** Thấy compile được là kết luận đúng. **Hãy sửa thế này:** Còn test theo đề để bắt lỗi logic.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Lexical / syntax | Không nhận token đúng / token không ghép thành cấu trúc hợp lệ. |
| Static semantic / logic | Vi phạm kiểu/quy tắc tĩnh / trái đặc tả khi chạy. |
| throw / catch | Phát sinh và chuyển luồng / tiếp nhận xử lý. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Chuỗi chưa đóng {level=2 dang=D1}
Vì sao javac không chấp nhận đoạn này?

```java bad
public class Main {
    public static void main(String[] args) {
        String s = "abc;
    }
}
```

:::solution
```text
Main.java:3: error: unclosed string literal
        String s = "abc;
                   ^
1 error
```

Dấu nháy đã mở chuỗi nhưng chưa có dấu đóng. Vì vậy javac không tạo được literal String hợp lệ và từ chối trước khi có chương trình để chạy. Sửa chuỗi rồi mới xét các bước sau.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức từ vựng.
:::

:::

:::example Ví dụ 2 — Thiếu biểu thức {level=2 dang=D2}
Vì sao javac không chấp nhận đoạn này?

```java bad
public class Main {
    public static void main(String[] args) {
        int x =;
    }
}
```

:::solution
```text
Main.java:3: error: illegal start of expression
        int x =;
               ^
1 error
```

Sau dấu = cần một biểu thức cho biết giá trị khởi đầu. Dấu ; xuất hiện ngay nên cấu trúc khai báo chưa hoàn chỉnh. Đây là lỗi cú pháp chứ chưa phải một phép tính chạy sai.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức cú pháp.
:::

:::

:::example Ví dụ 3 — Sai kiểu tĩnh {level=2 dang=D3}
Vì sao javac không chấp nhận đoạn này?

```java bad
public class Main {

    public static void main(String[] args) {
        int x = "12";
    }
}
```

:::solution
```text
Main.java:4: error: incompatible types: String cannot be converted to int
        int x = "12";
                ^
1 error
```

"12" là chuỗi, không phải int. Java không tự coi gán chuỗi cho int là một phép đổi số. Hãy dùng parse phù hợp nếu mục đích thật sự là lấy số từ chữ; việc đổi đó còn có thể thất bại khi dữ liệu sai.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức ngữ nghĩa tĩnh.
:::

:::

:::example Ví dụ 4 — Chia nguyên cho 0 {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int d = 0;
        System.out.print(8 / d);
    }
}
```

:::solution
```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.main(Main.java:5)
```

d bằng 0, nên phép chia nguyên 8 / d báo ArithmeticException. println chưa nhận được một kết quả số. Đừng mong Java tự trả 0 thay cho phép chia không hợp lệ này.

**Kết quả để đối chiếu.** Phát sinh `ArithmeticException` trước khi hoàn tất thao tác.
:::

:::

:::example Ví dụ 5 — Đọc hai frame của trace {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    static int divide(int d) {
        return 8 / d;
    }

    static void caller() {
        divide(0);
    }

    public static void main(String[] args) {
        try {
            caller();
        } catch (ArithmeticException e) {
            System.out.println(e.getStackTrace()[0].getMethodName());
            System.out.print(e.getStackTrace()[1].getMethodName());
        }
    }
}
```

:::solution
```text
divide
caller
```

caller gọi divide và divide thực hiện phép chia có mẫu 0. Vì vậy trace ghi divide trước, caller sau. Ví dụ chỉ in tên phương thức để bạn dễ so; tên lớp và số dòng đầy đủ có thể thay theo file bạn đặt.

**Kết quả để đối chiếu.** Chương trình in: `divide` rồi `caller`.
:::

:::

:::example Ví dụ 6 — Bắt lỗi parse và finally {level=2 dang=D6}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        try {
            System.out.print(Integer.parseInt("x"));
            System.out.print("after parse");
        } catch (NumberFormatException e) {
            System.out.print("INVALID");
        } finally {
            System.out.print("|DONE");
        }
    }
}
```

:::solution
```text
INVALID|DONE
```

parseInt("x") báo lỗi trước khi trả số, nên dòng after parse bị bỏ qua. catch in INVALID. Khi rời try/catch, finally in |DONE. Nó không quay lại thực hiện dòng bị bỏ.

**Kết quả để đối chiếu.** Chương trình in: `INVALID|DONE`.
:::

:::

:::example Ví dụ 7 — Tiêu thụ token sai để tiếp tục {level=2 dang=D7}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("x 7");
        while (sc.hasNext()) {
            if (sc.hasNextInt()) {
                System.out.print(sc.nextInt());
                break;
            }
            System.out.print("skip " + sc.next() + "|");
        }
    }
}
```

:::solution
```text
skip x|7
```

hasNextInt kiểm token x nhưng không tiêu thụ nó. Nhánh else dùng next để bỏ x, nên lượt sau mới đi tới 7. Không có next ở nhánh sai thì Scanner vẫn đứng trước x và có thể lặp mãi.

**Kết quả để đối chiếu.** Chương trình in: `skip x|7`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Giữ một đầu vào gây sai và ghi kết quả mong/nhận.
2. Nếu không compile, đọc chẩn đoán đầu tiên và dòng trước.
3. Nếu runtime, đọc loại lỗi và frame liên quan tới mã mình.
4. Nếu kết quả sai, theo biến từ đầu để tìm bước đầu khác với dự đoán.
5. Sửa một nguyên nhân, giữ ca lỗi làm test rồi thử lại các ca cũ.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đọc trace {level=1}
Cho biết: lỗi gì, dòng nào, và ai đáng bị sửa?

```text
Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "name" is null
	at Main.longest(Main.java:12)
	at Main.printReport(Main.java:20)
	at Main.main(Main.java:28)
```

:::solution
Gọi `length()` trên `name` đang là `null`, tại dòng 12 trong `longest`. `longest` được gọi từ `printReport` dòng 20, và `printReport` từ `main` dòng 28. Cần xem dữ liệu đưa vào ở dòng 20 và 28: có phần tử `null` trong danh sách tên. Sửa ở nơi tạo dữ liệu, hoặc cho `longest` bỏ qua `null` nếu yêu cầu cho phép.
:::
:::

:::exercise Bài 2. Máy chia an toàn {level=2}
Viết `static String safeDivide(String a, String b)`: trả thương dạng chuỗi, hoặc `Khong phai so`, hoặc `Chia cho 0`. Không để chương trình sập.

:::solution
```java run
public class Main {

    static String safeDivide(String a, String b) {
        try {
            int x = Integer.parseInt(a);
            int y = Integer.parseInt(b);
            return String.valueOf(x / y);
        } catch (NumberFormatException e) {
            return "Khong phai so";
        } catch (ArithmeticException e) {
            return "Chia cho 0";
        }
    }

    public static void main(String[] args) {
        System.out.println(safeDivide("10", "3"));
        System.out.println(safeDivide("10", "x"));
        System.out.println(safeDivide("10", "0"));
    }
}
```

```text
3
Khong phai so
Chia cho 0
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
int n = "2"; sai ở đâu?

:::answer Ngữ nghĩa tĩnh về kiểu
Chuỗi không gán trực tiếp vào int. Đây là quy tắc kiểu tĩnh, không phải máy đã chạy phép tính sai.
:::
:::
:::quiz Câu 2
Đề cần 3,5 nhưng 7 / 2 cho 3. Đây là lỗi gì?

:::answer Logic
Là logic: Java chia nguyên đúng quy tắc, nhưng bạn chọn cách tính không đáp ứng yêu cầu.
:::
:::
:::quiz Câu 3
Catch có tự chạy lại parse vừa thất bại không?

:::answer Không
Không. Nó chỉ chạy phần xử lý bạn viết; muốn thử lại cần có mã đọc lại.
:::
:::
:::quiz Câu 4
Frame đầu trong trace thường giúp tìm điều gì?

:::answer Nơi ngoại lệ được ghi nhận/tạo
Nơi ngoại lệ được tạo hoặc ghi nhận. Các frame sau cho biết ai đã gọi tới đó.
:::
:::
:::quiz Câu 5
printStackTrace mặc định ghi ra stdout phải không?

:::answer Không, stderr
Không, nó dùng stderr. stdout thường dành cho kết quả chính của chương trình.
:::
:::
:::quiz Câu 6
finally có chắc chạy nếu JVM bị kill không?

:::answer Không
Không. Phát biểu thường chạy khi rời try không bao gồm việc chấm dứt cưỡng bức runtime.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Dấu hiệu | Bắt đầu kiểm ở đâu? |
|---|---|
| javac từ chối | Lỗi đầu tiên, token, cấu trúc, kiểu, dòng trước |
| Ngoại lệ | Loại, thông báo, trace và input gây lỗi |
| Kết quả sai | Đề bài và bước đầu biến đi lệch |
| Token Scanner sai | Tiêu thụ hoặc dừng theo cách đã chọn |
| Checked exception | catch hoặc khai báo throws |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| lexical error | lỗi từ vựng |
| syntax error | lỗi cú pháp |
| compile-time error | lỗi khi biên dịch |
| runtime error | lỗi khi chạy |
| logic error | lỗi logic |
| exception | ngoại lệ |
| stack trace | vết ngăn xếp |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Một ngoại lệ xuất hiện trong try và có catch phù hợp; phần xử lý không bị lỗi khác phá luồng của ví dụ.

**Điều bạn có thể tin vào.** Những lệnh sau điểm lỗi trong try bị bỏ qua. Sau catch, chương trình tiếp tục theo phần bạn đã viết.

**Nếu làm sai điều kiện.** Bắt lỗi đổi số mà vẫn dùng dữ liệu chưa hợp lệ, hoặc lặp lại token sai không tiêu thụ, vẫn để nguyên vấn đề.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Throw làm phần đang chạy kết thúc đột ngột. Java chuyển tới handler, không chèn một lần thử lại. Muốn đọc lại hoặc chọn giá trị khác, bạn phải viết những bước phục hồi ấy trong chương trình.
:::
:::

:::recall Dùng lại kiến thức
Ôn từ vựng/cú pháp/ngữ nghĩa ở [[v1-1-4]], frame ở [[v1-3-5]], hợp đồng [[v1-6-3]].
:::

## Nguồn đối chiếu

- [Java21 Throwable API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html) — Đã mở: getStackTrace và printStackTrace; mặc định ghi stderr.

- [Oracle: Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html) — Đã mở: ngoại lệ và truyền điều khiển khi throw.
- [Oracle: Handling Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/handling.html) — Đã mở: try, catch và finally.
- [Javanotes9 §8.3](https://math.hws.edu/javanotes/c8/s3.html) — Đã mở: ngoại lệ, stack và xử lý; đối chiếu Java 21 khi mô tả output.
