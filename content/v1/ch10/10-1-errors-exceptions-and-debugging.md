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
:::recall Dùng lại kiến thức
Ôn từ vựng/cú pháp/ngữ nghĩa ở [[v1-1-4]], frame ở [[v1-3-5]], hợp đồng [[v1-6-3]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Một câu có thể sai chữ, sai cấu trúc, hoặc dùng đúng chữ mà nói không đúng điều bạn muốn. Mã Java cũng có những mức sai khác nhau. Biên dịch thành công chỉ qua được một phần kiểm, chưa nói chương trình đáp ứng đề bài.
:::
:::figure v1-10-1-h1
Ba câu hỏi khác nhau; biên dịch được không loại trừ lỗi logic.
:::

## 1. Các lớp lỗi

:::definition Các lớp lỗi
String s = "abc mà thiếu nháy đóng khiến Java không nhận đúng đoạn chữ: đó là lỗi từ vựng (lexical). int x = ; có các ký hiệu nhận được nhưng thiếu biểu thức: lỗi cú pháp (syntax). int x = "12"; có cấu trúc nhưng gán sai kiểu: lỗi ngữ nghĩa tĩnh (static semantic). javac có thể phát hiện các lỗi này trước khi chạy. Hãy đọc lỗi đầu và cả dòng trước, vì nơi bị báo chưa chắc là nơi bạn đã gõ sai. Một số sách còn dùng semantic cho lỗi ý nghĩa rộng hơn; bài này tách rõ phần tĩnh với logic.
:::
:::figure v1-10-1-h2
Đọc từ nơi lỗi phát sinh rồi lần ra các nơi gọi, không đọc trace như thứ tự thực thi xuôi.
:::

## 2. Runtime và lỗi logic

:::definition Runtime và lỗi logic
Chia số nguyên cho 0, đọc ra ngoài mảng hoặc gọi qua null là các lỗi khi chạy (runtime error). Chúng chỉ lộ trên đường chạy và dữ liệu tương ứng. Còn lấy trung bình bằng chia nguyên có thể không ném ngoại lệ, nhưng sai yêu cầu giữ phần lẻ: đó là lỗi logic (logic error). Vì vậy chạy được cũng chưa đủ; còn phải so với điều đề yêu cầu.
:::

## 3. Throw, stack trace và lan truyền

:::definition Throw, stack trace và lan truyền
Khi một thao tác báo ngoại lệ (exception), luồng bình thường bị ngắt. Java tìm chỗ catch phù hợp qua các lời gọi; những khung chưa xử lý sẽ bị tháo khi lỗi đi ra ngoài. Stack trace ghi loại lỗi, thông báo và các dòng at Class.method(File.java: line). Frame đầu thường là nơi tạo/ghi nhận ngoại lệ, sau đó là nơi gọi. Tìm frame thuộc mã của bạn và đọc Caused by nếu có, đừng chỉ nhìn dòng cuối. printStackTrace() mặc định ghi stderr, không phải stdout.
:::

## 4. Try/catch và phản ứng có ý nghĩa

:::definition Try/catch và phản ứng có ý nghĩa
Đặt thao tác có thể lỗi trong try. Nếu có ngoại lệ phù hợp, Java bỏ các lệnh còn lại trong try và chạy catch; nó không tự quay lại lệnh vừa lỗi. Bạn có thể throw IllegalArgumentException để từ chối đối số ngoài miền. Chỉ catch khi bạn biết phải làm gì tiếp theo, không bắt mọi thứ rồi coi như dữ liệu đúng. Nếu có nhiều catch, đặt loại cụ thể trước loại tổng quát.
:::

## 5. Kiểm đầu vào và finally

:::definition Kiểm đầu vào và finally
Dữ liệu nhập sai có thể được kiểm trước hoặc bắt lỗi đổi kiểu rồi yêu cầu nhập lại. Với Scanner, nếu tiếp tục thì phải bỏ qua token sai, nếu không sẽ gặp lại nó mãi. finally thường chạy khi rời try để dọn dẹp; không bảo đảm khi JVM bị dừng cưỡng bức. Tránh return trong finally vì có thể che kết quả hoặc ngoại lệ. Với checked exception, Java yêu cầu catch hoặc khai báo throws; RuntimeException không bị bắt buộc theo quy tắc đó.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Một ngoại lệ xuất hiện trong try và có catch phù hợp; phần xử lý không bị lỗi khác phá luồng của ví dụ.

**Điều bạn có thể tin vào.** Những lệnh sau điểm lỗi trong try bị bỏ qua. Sau catch, chương trình tiếp tục theo phần bạn đã viết.

**Nếu làm sai điều kiện.** Bắt lỗi đổi số mà vẫn dùng dữ liệu chưa hợp lệ, hoặc lặp lại token sai không tiêu thụ, vẫn để nguyên vấn đề.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Throw làm phần đang chạy kết thúc đột ngột. Java chuyển tới handler, không chèn một lần thử lại. Muốn đọc lại hoặc chọn giá trị khác, bạn phải viết những bước phục hồi ấy trong chương trình.
:::
:::figure v1-10-1-h3
Lệnh còn lại trong try sau parse không được thực hiện.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Giữ một đầu vào gây sai và ghi kết quả mong/nhận.
2. Nếu không compile, đọc chẩn đoán đầu tiên và dòng trước.
3. Nếu runtime, đọc loại lỗi và frame liên quan tới mã mình.
4. Nếu kết quả sai, theo biến từ đầu để tìm bước đầu khác với dự đoán.
5. Sửa một nguyên nhân, giữ ca lỗi làm test rồi thử lại các ca cũ.
:::
:::figure v1-10-1-h4
Chọn bằng chứng phù hợp trước khi sửa mã.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Chuỗi chưa đóng {level=2 dang=D1}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
String s = "abc;
```

:::solution
Dấu nháy đã mở chuỗi nhưng chưa có dấu đóng. Vì vậy javac không tạo được literal String hợp lệ và từ chối trước khi có chương trình để chạy. Sửa chuỗi rồi mới xét các bước sau.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức từ vựng.
:::

:::
:::example Ví dụ 2 — Thiếu biểu thức {level=2 dang=D2}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int x =;
```

:::solution
Sau dấu = cần một biểu thức cho biết giá trị khởi đầu. Dấu ; xuất hiện ngay nên cấu trúc khai báo chưa hoàn chỉnh. Đây là lỗi cú pháp chứ chưa phải một phép tính chạy sai.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức cú pháp.
:::

:::
:::example Ví dụ 3 — Sai kiểu tĩnh {level=2 dang=D3}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int x = "12";
```

:::solution
"12" là chuỗi, không phải int. Java không tự coi gán chuỗi cho int là một phép đổi số. Hãy dùng parse phù hợp nếu mục đích thật sự là lấy số từ chữ; việc đổi đó còn có thể thất bại khi dữ liệu sai.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức ngữ nghĩa tĩnh.
:::

:::
:::example Ví dụ 4 — Chia nguyên cho 0 {level=2 dang=D4}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int d = 0;

System.out.print(8 / d);
```

:::solution
d bằng 0, nên phép chia nguyên 8 / d báo ArithmeticException. println chưa nhận được một kết quả số. Đừng mong Java tự trả 0 thay cho phép chia không hợp lệ này.

**Kết quả để đối chiếu.** Phát sinh `ArithmeticException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 5 — Đọc hai frame của trace {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static int divide(int d) {
    return 8 / d;
}

static void caller() {
    divide(0);
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
try {
    caller();
}

catch(ArithmeticException e) {
    System.out.println(e.getStackTrace()[0].getMethodName());
    System.out.print(e.getStackTrace()[1].getMethodName());
}
```

:::solution
caller gọi divide và divide thực hiện phép chia có mẫu 0. Vì vậy trace ghi divide trước, caller sau. Ví dụ chỉ in tên phương thức để bạn dễ so; tên lớp và số dòng đầy đủ có thể thay theo file bạn đặt.

**Kết quả để đối chiếu.** Chương trình in: `divide` rồi `caller`.
:::

:::
:::example Ví dụ 6 — Bắt lỗi parse và finally {level=2 dang=D6}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
try {
    System.out.print(Integer.parseInt("x"));
    System.out.print("after parse");
}

catch(NumberFormatException e) {
    System.out.print("INVALID");
}

finally {
    System.out.print("|DONE");
}
```

:::solution
parseInt("x") báo lỗi trước khi trả số, nên dòng after parse bị bỏ qua. catch in INVALID. Khi rời try/catch, finally in |DONE. Nó không quay lại thực hiện dòng bị bỏ.

**Kết quả để đối chiếu.** Chương trình in: `INVALID|DONE`.
:::

:::
:::example Ví dụ 7 — Tiêu thụ token sai để tiếp tục {level=2 dang=D7}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Scanner sc = new Scanner("x 7");

while (sc.hasNext()) {
    if (sc.hasNextInt()) {
        System.out.print(sc.nextInt());
        break;
    }
    System.out.print("skip " + sc.next() + "|");
}
```

:::solution
hasNextInt kiểm token x nhưng không tiêu thụ nó. Nhánh else dùng next để bỏ x, nên lượt sau mới đi tới 7. Không có next ở nhánh sai thì Scanner vẫn đứng trước x và có thể lặp mãi.

**Kết quả để đối chiếu.** Chương trình in: `skip x|7`.
:::

:::

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-2]].
:::

## Mở lại khi quên cú pháp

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

## Nguồn đối chiếu

- [Java21 Throwable API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html) — Đã mở: getStackTrace và printStackTrace; mặc định ghi stderr.

- [Oracle: Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html) — Đã mở: ngoại lệ và truyền điều khiển khi throw.
- [Oracle: Handling Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/handling.html) — Đã mở: try, catch và finally.
- [Javanotes9 §8.3](https://math.hws.edu/javanotes/c8/s3.html) — Đã mở: ngoại lệ, stack và xử lý; đối chiếu Java 21 khi mô tả output.
