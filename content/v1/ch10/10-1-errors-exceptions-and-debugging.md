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

:::summary Tóm tắt 1 phút
Lỗi biên dịch ngăn tạo chương trình hợp lệ; lỗi khi chạy làm gián đoạn thực thi; lỗi logic vẫn chạy nhưng trái đặc tả. Ngoại lệ mang loại lỗi và stack trace để tìm đường gọi. Bài này giúp đọc thông báo từ nguyên nhân đầu tiên và xử lý dữ liệu sai có chủ đích.
:::
:::goals Học xong làm được
- Phân loại lỗi từ vựng/cú pháp/ngữ nghĩa tĩnh, runtime và logic.
- Đọc stack trace theo các frame và vị trí nguồn.
- Dùng kiểm đầu vào, try/catch, throw và finally cơ bản đúng mục đích.
:::
:::recall Dùng lại kiến thức
Ôn từ vựng/cú pháp/ngữ nghĩa ở [[v1-1-4]], frame ở [[v1-3-5]], hợp đồng [[v1-6-3]].
:::
:::intuition Bức tranh lớn
Một câu lệnh có thể viết sai chữ, viết đúng chữ nhưng sai cấu trúc, hoặc cấu trúc đúng nhưng dùng kiểu không phù hợp. Dù vượt qua cả ba bước, chương trình vẫn có thể lấy nhầm công thức. Trình biên dịch không biết ý định nghiệp vụ nếu bạn không đặc tả và kiểm.
:::
:::figure v1-10-1-h1
Ba câu hỏi khác nhau; biên dịch được không loại trừ lỗi logic.
:::

## 1. Các lớp lỗi

:::definition Các lớp lỗi
Lỗi từ vựng (lexical) như literal chuỗi chưa đóng làm không nhận đúng token. Lỗi cú pháp (syntax) như thiếu biểu thức sau dấu= làm không khớp ngữ pháp. Lỗi ngữ nghĩa tĩnh như gán String vào int vi phạm quy tắc kiểu/danh khai báo. Đây đều có thể bị javac phát hiện trước chạy; vị trí báo là nơi phát hiện, nguyên nhân có thể nằm dòng trước. Thuật ngữ “semantic error” trong một số sách còn dùng cho sai ý nghĩa khi chạy; bài này tách rõ tĩnh và logic.
:::
:::figure v1-10-1-h2
Đọc từ nơi lỗi phát sinh rồi lần ra các nơi gọi, không đọc trace như thứ tự thực thi xuôi.
:::

## 2. Runtime và lỗi logic

:::definition Runtime và lỗi logic
Lỗi runtime xuất hiện với đường thực thi/dữ liệu cụ thể, ví dụ chia nguyên cho0, chỉ số mảng sai, dereference null. Lỗi logic cho kết quả trái yêu cầu mà có thể không ném ngoại lệ, ví dụ trung bình dùng chia nguyên hoặc điều kiện > thay >=. Một chương trình biên dịch được chưa chứng minh tính đúng theo đặc tả.
:::

## 3. Throw, stack trace và lan truyền

:::definition Throw, stack trace và lan truyền
Ngoại lệ là đối tượng Throwable biểu diễn sự kiện làm ngắt luồng bình thường. throw tìm handler phù hợp theo đường lời gọi; các frame chưa xử lý bị tháo (unwind) khi lan ra. Stack trace thường ghi loại/thông báo và các dòng `at Class.method(File.java:line)`: frame đầu là nơi tạo/ghi nhận ngoại lệ, các frame sau là nơi gọi. Đọc cả nguyên nhân `Caused by` nếu có, không chỉ dòng cuối. printStackTrace() mặc định in ra stderr.
:::

## 4. Try/catch và phản ứng có ý nghĩa

:::definition Try/catch và phản ứng có ý nghĩa
Mã có thể phát sinh ngoại lệ nằm trong try; catch chọn loại phù hợp và chỉ chạy nếu bắt được. Các lệnh còn lại trong try sau chỗ throw bị bỏ qua, không tự chạy lại từ đầu. Có thể throw IllegalArgumentException khi đối số ngoài miền. Không catch Exception rồi tiếp tục như thể dữ liệu hợp lệ nếu không có cách phục hồi. Đặt catch cụ thể trước loại tổng quát; không cần học kế thừa sâu để dùng các loại chuẩn này.
:::

## 5. Kiểm đầu vào và finally

:::definition Kiểm đầu vào và finally
Đối với dữ liệu dự kiến sai, có thể kiểm miền trước xử lý hoặc bắt lỗi chuyển kiểu rồi yêu cầu nhập lại. Với Scanner, token sai cần được tiêu thụ nếu muốn tiếp tục, tránh vòng vô hạn. finally dùng dọn dẹp và thường chạy khi rời try dù có lỗi; không hứa chạy nếu JVM bị chấm dứt cưỡng bức. Tránh return trong finally vì che kết quả/ngoại lệ. Checked exception cơ bản phải được catch hoặc khai báo throws; RuntimeException không bị bắt buộc quy tắc đó.
:::

## Quy tắc và vì sao đúng

:::theorem Handler chuyển luồng, không sửa nguyên nhân tự động
**Điều kiện.** Trong try phát sinh ngoại lệ, có catch phù hợp và không có ngoại lệ khác phá luồng xử lý của ví dụ.

**Kết luận.** Những lệnh sau throw trong try bị bỏ qua; catch tương ứng xử lý rồi chương trình tiếp tục sau cấu trúc try/catch.

**Nếu bỏ điều kiện.** Bắt NumberFormatException nhưng vẫn dùng biến chưa có giá trị hợp lệ hoặc lặp lại cùng token sai thì lỗi thiết kế còn nguyên.
:::
:::proof Giải thích quy tắc
Throw kết thúc đột ngột phần đang chạy. Runtime tìm catch phù hợp; không có bước tự động quay lại câu lệnh gây lỗi, nên phục hồi cần được viết rõ.
:::
:::figure v1-10-1-h3
Lệnh còn lại trong try sau parse không được thực hiện.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Tái hiện bằng một input cụ thể và ghi expected/actual.
2. Nếu không biên dịch, đọc lỗi đầu tiên, xem cả dòng trước.
3. Nếu runtime, đọc loại lỗi và frame đầu thuộc mã mình rồi theo người gọi.
4. Nếu logic, dùng bảng vết và đặc tả để tìm trạng thái lệch đầu tiên.
5. Sửa tối thiểu; thêm test lỗi vừa thấy và chạy lại test cũ.
:::
:::figure v1-10-1-h4
Chọn bằng chứng phù hợp trước khi sửa mã.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Chuỗi chưa đóng {level=2 dang=D1}
Phân tích, dự đoán và kiểm tra tình huống chuỗi chưa đóng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "abc;
```

:::solution 
**Nhận dạng.** Từ vựng

**Giải.**

1. Dấu nháy mở không có dấu nháy đóng; không tạo được literal String hợp lệ.
2. javac phải từ chối; sửa nguyên nhân rồi biên dịch lại.

**Kiểm tra.** Bộ kiểm gọi javac và yêu cầu biên dịch thất bại với chẩn đoán tương ứng.

**Đáp số.** Lỗi biên dịch ở mức từ vựng.
:::

:::
:::example Ví dụ 2 — Thiếu biểu thức {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống thiếu biểu thức.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x =;
```

:::solution 
**Nhận dạng.** Cú pháp

**Giải.**

1. Sau dấu= cần biểu thức nhưng gặp ngay dấu; không khớp câu khai báo.
2. javac phải từ chối; sửa nguyên nhân rồi biên dịch lại.

**Kiểm tra.** Bộ kiểm gọi javac và yêu cầu biên dịch thất bại với chẩn đoán tương ứng.

**Đáp số.** Lỗi biên dịch ở mức cú pháp.
:::

:::
:::example Ví dụ 3 — Sai kiểu tĩnh {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống sai kiểu tĩnh.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = "12";
```

:::solution 
**Nhận dạng.** Ngữ nghĩa tĩnh

**Giải.**

1. Chuỗi "12" không tự gán vào int; phải chuyển kiểu bằng parse phù hợp.
2. javac phải từ chối; sửa nguyên nhân rồi biên dịch lại.

**Kiểm tra.** Bộ kiểm gọi javac và yêu cầu biên dịch thất bại với chẩn đoán tương ứng.

**Đáp số.** Lỗi biên dịch ở mức ngữ nghĩa tĩnh.
:::

:::
:::example Ví dụ 4 — Chia nguyên cho0 {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống chia nguyên cho0.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int d = 0;

System.out.print(8 / d);
```

:::solution 
**Nhận dạng.** Đầu vào làm phép chia nguyên không xác định.

**Giải.**

1. d=0; biểu thức8/d phát sinh lỗi.
2. Chưa có kết quả để println in.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Phát sinh `ArithmeticException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 5 — Đọc hai frame của trace {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống đọc hai frame của trace.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static int divide(int d) {
    return 8 / d;
}

static void caller() {
    divide(0);
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Trace giữ đường gọi đang hoạt động.

**Giải.**

1. caller gọi divide với0.
2. Ngoại lệ ghi frame divide trước, caller tiếp theo; tên class/line có thể khác tùy file.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `divide` rồi `caller`.
:::

:::
:::example Ví dụ 6 — Bắt lỗi parse và finally {level=2 dang=D6}
Phân tích, dự đoán và kiểm tra tình huống bắt lỗi parse và finally.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Parse sai ngắt try trước lệnh sau.

**Giải.**

1. parseInt phát sinh NumberFormatException.
2. catch inINVALID, finally in|DONE; không inafter parse.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `INVALID|DONE`.
:::

:::
:::example Ví dụ 7 — Tiêu thụ token sai để tiếp tục {level=2 dang=D7}
Phân tích, dự đoán và kiểm tra tình huống tiêu thụ token sai để tiếp tục.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Không để Scanner đứng mãi tại token sai.

**Giải.**

1. hasNextInt vớix trảfalse; next tiêu thụx.
2. Lượt sau đọc7 và thoát.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `skip x|7`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Sửa dòng cuối stack trace trước. **Đúng:** Tìm frame đầu liên quan và đường gọi gây dữ liệu sai.
- **Sai:** Catch là tự chạy lại lệnh lỗi. **Đúng:** Viết rõ phục hồi/nhập lại và state hợp lệ.
- **Sai:** Biên dịch được là chương trình đúng. **Đúng:** Còn cần test theo đặc tả, vì lỗi logic không bắt buộc gây exception.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Lexical / syntax | Không nhận token đúng / token không ghép thành cấu trúc hợp lệ. |
| Static semantic / logic | Vi phạm kiểu/quy tắc tĩnh / trái đặc tả khi chạy. |
| throw / catch | Phát sinh và chuyển luồng / tiếp nhận xử lý. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Dấu hiệu | Hướng kiểm |
|---|---|
| javac từ chối | Lỗi đầu, dòng trước, token/cấu trúc/kiểu |
| Exception | Loại, thông báo, stack trace, input |
| Output sai | Đặc tả, trạng thái đầu tiên lệch |
| Scanner token sai | Tiêu thụ hoặc dừng theo hợp đồng |
| Checked exception | catch hoặc throws |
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
int n="2" là loại lỗi gì?

:::answer Ngữ nghĩa tĩnh về kiểu
Token và cấu trúc có nghĩa cú pháp, nhưng String không gán trực tiếp vào int.
:::

:::
:::quiz Câu 2
Chia7/2 ra3 khi đề cần3,5 là lỗi gì?

:::answer Logic
Java thực hiện chia nguyên đúng quy tắc nhưng người viết chọn sai cách tính.
:::

:::
:::quiz Câu 3
catch có tự thử lại parse không?

:::answer Không
Throw bỏ phần còn lại trong try, handler cần viết hành vi tiếp theo.
:::

:::
:::quiz Câu 4
Frame đầu trong trace thường là nơi nào?

:::answer Nơi ngoại lệ được ghi nhận/tạo
Các frame sau là nơi gọi; cần chọn frame thuộc mã mình.
:::

:::
:::quiz Câu 5
printStackTrace mặc định ghi stdout?

:::answer Không, stderr
stdout dùng cho kết quả chương trình; stderr thường dành chẩn đoán.
:::

:::
:::quiz Câu 6
finally chắc chắn chạy kể cả kill JVM?

:::answer Không
Không bảo đảm khi chấm dứt cưỡng bức; dùng phát biểu có điều kiện.
:::

:::

## Nguồn đối chiếu

- [Java21 Throwable API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html) — Đã mở: getStackTrace và printStackTrace; mặc định ghi stderr.

- [Oracle: Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html) — Đã mở: ngoại lệ và truyền điều khiển khi throw.
- [Oracle: Handling Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/handling.html) — Đã mở: try, catch và finally.
- [Javanotes9 §8.3](https://math.hws.edu/javanotes/c8/s3.html) — Đã mở: ngoại lệ, stack và xử lý; đối chiếu Java21 khi mô tả output.
