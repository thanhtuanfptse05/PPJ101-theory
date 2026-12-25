---
id: v1-11-3
section: "11.3"
vol: 1
chapter: 11
title: Constructive Participation Three
titleVi: CP3: rà soát mã và hồ sơ kiểm chứng
sessions: [54]
clo: [CLO3, CLO4, CLO6, CLO9, CLO10]
exams: [CP3, PROJECT]
tag: core
prereq: [v1-11-1, v1-11-2, v1-10-3]
next: [v1-12-1]
---

# 11.3 CP3: rà soát mã và hồ sơ kiểm chứng (Constructive Participation Three)

:::note Phạm vi và lưu ý
Đây là bài luyện tự đặt cho CP3 ở buổi 54, không phải CQ5.1–CQ5.5 chính thức. Syllabus lẫn nhãn CP3/CP5/CQ5; dùng lịch CP1=S9, CP2=S31, CP3=S54 theo bảng đánh giá. Quyền AI của worksheet mâu thuẫn phải theo hướng dẫn giảng viên; không suy ra được phép chỉ từ nhãn.
:::

## Thử ngay · Kiểm lại ba kết quả trước khi nộp

Bạn và bạn cùng nhóm có ba ca thử. Hai kết quả đầu đúng, nhưng ca thứ ba cần 7 mà chương trình lại cho 6. Hãy đoán dòng nào sẽ báo SAI.

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int[] actual = { 15, 0, 6 };
        int[] expected = { 15, 0, 7 };
        for (int i = 0; i < n; i++) {
            String result = actual[i] == expected[i] ? "DAT" : "SAI";
            System.out.println("Ca " + (i + 1) + ": " + result);
        }
        System.out.println("Da chay: " + n);
    }
}
```

```text
Ca 1: DAT
Ca 2: DAT
Ca 3: SAI
Da chay: 3
```

1. Hai mảng ghi kết quả thực tế và kết quả cần có. Các ô được đánh số 0,1,2.
2. Với i=0, hai giá trị cùng là 15 nên result nhận DAT. Với i=1, cả hai cùng 0 nên cũng DAT.
3. Với i=2, giá trị 6 khác 7 nên result nhận SAI. i+1 chỉ để in tên ca bắt đầu từ 1 cho người đọc.
4. Dòng cuối cho biết đã chọn chạy 3 ca; nó không có nghĩa cả 3 ca đều đúng.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu không chạy ca nào, ta có được nói “mọi ca đều đạt” không?

```text
Da chay: 0
```

Khi n=0, điều kiện i<n sai ngay nên không có phép so sánh nào. Chỉ có dòng Da chay: 0. Chưa có lỗi được tìm thấy không đồng nghĩa đã có bằng chứng chương trình đúng; đó là điều cần nhớ khi kiểm tra bài theo cặp.

:::summary Bài này giúp bạn làm được gì?
Trước khi nộp bài nhóm, hãy để một người khác lấy mã và chạy lại theo hướng dẫn của bạn. Nếu họ không biết nhập gì hoặc dự kiến nhận gì, hồ sơ của bạn còn thiếu. Bài này ghép đọc mã, kiểm thử, sửa và tài liệu thành một bộ có thể kiểm lại.
:::

:::goals Sau bài này, bạn có thể
- Chuẩn bị mã, hướng dẫn chạy, các ca thử và nhật ký thay đổi khớp nhau.
- Ghi một lỗi để người khác tái hiện được, rồi sửa và kiểm lại.
- Trình bày đúng đóng góp cá nhân và việc dùng AI khi hoạt động cho phép.
:::

:::intuition Hiểu bằng một tình huống gần gũi
Bạn đưa bài cho người khác mà chỉ nói “máy mình chạy được” thì họ chưa biết bắt đầu từ đâu. Hãy thử đứng ở vị trí người nhận: cần file nào, gõ lệnh gì, nhập gì, và kết quả đúng trông ra sao?
:::

## 1. CP3 kiểm gì

Buổi 54, hai cặp đổi bài và rà soát lẫn nhau: đọc code, chạy thử, tìm lỗi, góp ý, rồi sửa. Bài mang tới phải **để người lạ chạy được**, gồm:

| Thứ | Kiểm nhanh |
|---|---|
| Mã nguồn | biên dịch sạch từ thư mục trống |
| README | làm theo đúng từng dòng thì chạy được |
| Bảng ca thử | có cột mong đợi, nhận được, đạt/trượt |
| Nhật ký | ghi lỗi nào, sửa gì, chạy lại ra sao |
| Khai báo AI | nếu hoạt động đó cho phép |

:::figure v1-11-3-h1
Người nhận cần cả mã, cách chạy, dữ liệu thử và lời giải thích về thay đổi. Các phần phải khớp cùng một bản.
:::

README tối thiểu chỉ cần:

```text
# Quản lý sách
Cần: JDK 21
Biên dịch: javac -encoding UTF-8 -d out src/*.java
Chạy:      java -cp out Main
Lệnh: 1 thêm, 2 tìm, 3 liệt kê, 0 thoát
Giới hạn: dữ liệu mất khi thoát, mã sách không có dấu cách
```

Cách kiểm README tốt nhất: nhờ một bạn ngoài nhóm làm theo mà **bạn không được nói gì**.

## 2. Cách đọc code của người khác

Đừng đọc từ dòng 1 tới dòng cuối. Đi theo thứ tự:

1. Đọc README và đề để biết nó **định** làm gì.
2. Tìm `main`, xem các bước lớn.
3. Với mỗi phương thức: đọc tên, tham số, kiểu trả về. **Đoán** nó làm gì.
4. Đọc thân, xem có đúng như đoán không. Chỗ khác với dự đoán là chỗ đáng soi.
5. Chọn một dữ liệu nhỏ, lập bảng vết.

Thực hành với đoạn này. Có **ba** vấn đề, tìm trước khi đọc tiếp:

```java run
import java.util.ArrayList;
import java.util.List;

public class Main {

    static double average(ArrayList<Integer> scores) {
        int sum = 0;
        for (int i = 1; i < scores.size(); i++) {
            sum += scores.get(i);
        }
        return sum / scores.size();
    }

    public static void main(String[] args) {
        ArrayList<Integer> scores = new ArrayList<>(List.of(8, 7, 9, 5));
        System.out.println(average(scores) + " (tinh tay 7.25)");
    }
}
```

```text
5.0 (tinh tay 7.25)
```

1. `i = 1` bỏ sót điểm đầu tiên (8).
2. `sum / scores.size()` là chia nguyên, mất phần lẻ.
3. Danh sách rỗng gây chia cho 0.

Thử từng lỗi một bằng dữ liệu riêng: `{8}` lộ lỗi 1, `{0, 7, 8}` lộ lỗi 2 (nhận 5.0 đúng, nên phải thử `{0, 7, 9}`: mong 5.33), rỗng lộ lỗi 3.

```java run
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class Main {

    static double average(ArrayList<Integer> scores) {
        if (scores.isEmpty()) {
            throw new IllegalArgumentException("Danh sach rong");
        }
        int sum = 0;
        for (int score : scores) {
            sum += score;
        }
        return (double) sum / scores.size();
    }

    public static void main(String[] args) {
        System.out.println(
            average(new ArrayList<>(List.of(8, 7, 9, 5))) + " mong 7.25"
        );
        System.out.println(average(new ArrayList<>(List.of(8))) + " mong 8.0");
        System.out.printf(
            Locale.US,
            "%.2f mong 5.33%n",
            average(new ArrayList<>(List.of(0, 7, 9)))
        );
    }
}
```

```text
7.25 mong 7.25
8.0 mong 8.0
5.33 mong 5.33
```

:::figure v1-11-3-h2
Cặp kiểm chạy lại theo yêu cầu; cặp tác giả phản hồi; giảng viên xác nhận đánh giá.
:::

## 3. Phiếu góp ý dùng được

```text
Mức độ:    LỖI (kết quả sai)
Chỗ:       ScoreBook.average, vòng for
Dữ liệu:   {8}
Mong:      8.0
Nhận:      0.0
Nghi ngờ:  i bắt đầu từ 1 nên bỏ phần tử đầu
```

Phân biệt ba mức để người nhận biết sửa gì trước:

| Mức | Ví dụ |
|---|---|
| **Lỗi** | kết quả sai, chương trình sập |
| **Rủi ro** | chưa thử danh sách rỗng, trường để `public` |
| **Gợi ý** | đổi tên `x`, tách phương thức dài |

Nói về **code**, không nói về **người**. Và ghi cả điểm làm tốt: “tách `findById` riêng nên dễ thử”.

:::figure v1-11-3-h3
Đi từ dữ liệu và hiện tượng tới giả thuyết, rồi mới sửa. Không nhảy ngay sang một cách sửa đoán mò.
:::

## 4. Nhận góp ý rồi làm gì

1. Chạy lại đúng dữ liệu trong phiếu, xác nhận có lỗi thật.
2. Sửa theo mức: lỗi trước, gợi ý sau.
3. Thêm dữ liệu đó vào bộ ca thử **mãi mãi**.
4. Chạy lại toàn bộ ca.
5. Cập nhật README nếu cách chạy hoặc giới hạn thay đổi.

Không đồng ý thì trả lời bằng đề bài: “đề ghi điểm nguyên nên không cần nhận 7.5”.

## 5. Khai báo AI trung thực

Trong hoạt động **được phép**, ghi: công cụ, nhờ việc gì, giữ lại gì, bỏ gì và vì sao, kiểm thế nào. Trong hoạt động **bị cấm**, tờ khai không biến việc dùng AI thành hợp lệ. Dù có khai hay không, người nộp vẫn phải giải thích được từng dòng.

Đề cương ghi nhãn không thống nhất giữa CP3 và CP5 cho buổi này. Hỏi giảng viên về quyền dùng AI trước khi làm.

:::figure v1-11-3-h4
Hãy tự hỏi: mã có chạy, tài liệu có khớp, và từng người có giải thích được không?
:::

## Chỗ dễ nhầm

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Dùng ảnh PASS thay cả bảng thử.
  **Cách nên làm:** Ghi dữ liệu, kết quả cần có, kết quả thực tế và bản mã.
- **Cách dễ sai:** Người kiểm sửa luôn mà không ghi lỗi.
  **Cách nên làm:** Để lại phiếu nhận xét để tác giả hiểu, sửa và giải thích.
- **Cách dễ sai:** Thấy nhãn CP5 thì tự cho phép dùng AI.
  **Cách nên làm:** Theo hướng dẫn hoạt động vì các nhãn trong syllabus đang mâu thuẫn.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| kiểm tra chéo / chấm cuối | Góp ý có checklist / giảng viên xác nhận. |
| mã nguồn / bằng chứng | Chương trình / dữ kiện kiểm chương trình. |
| khai báo việc dùng AI / tính đúng | Minh bạch hỗ trợ / vẫn cần test và giải thích. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Viết README để người khác chạy {level=1 dang=D1}
Một người mới nhận Main.java của nhóm. Hãy ghi đủ để họ chạy mà không phải hỏi lại.

```text
Yêu cầu: JDK21.
Biên dịch: javac -encoding UTF-8 Main.java
Chạy: java Main
Input: mỗi dòng một số nguyên; dòng end kết thúc.
Dữ liệu chỉ ở RAM, mất khi thoát.
```

:::solution
**Cùng đọc mã.** Người đọc chưa biết máy cần gì hay các dòng nhập có nghĩa gì.

1. Ghi yêu cầu JDK 21 và cách biên dịch với UTF-8.
2. Ghi lệnh chạy và thứ tự nhập dữ liệu.
3. Nói rõ chương trình chỉ giữ dữ liệu trong RAM, nên thoát là mất dữ liệu.

**Tự đối chiếu.** Mở một terminal mới và làm đúng những bước đã ghi. Nếu phải đoán thêm, README chưa đủ.

**Đáp số.** README có mục yêu cầu, chạy, dữ liệu vào/ra và giới hạn.
:::

:::

:::example Ví dụ 2 — Đọc vòng lặp trước khi phê bình {level=1 dang=D2}
Mảng là [3,5,7]. Vòng lặp hiện có cộng hết cả ba số không?

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 3, 5, 7 };
        int sum = 0;
        for (int i = 0; i < a.length - 1; i++) sum += a[i];
        System.out.print(sum);
    }
}
```

:::solution
```text
8
```

**Cùng đọc mã.** Hãy ghi các giá trị i thật sự được phép đi qua.

1. length=3 nên điều kiện i<length-1 trở thành i<2.
2. i chỉ nhận 0 và 1, cộng 3 rồi 5 thành 8.
3. Số 7 ở ô 2 chưa được cộng; theo yêu cầu tổng phải là 15.

**Tự đối chiếu.** So tổng chạy ra 8 với tổng tính độc lập 3+5+7=15 để chứng minh lỗi.

**Đáp số.** kết quả thực tế `8`; đúng theo đề phải `15`.
:::

:::

:::example Ví dụ 3 — Sửa giới hạn vòng lặp {level=2 dang=D3}
Đổi điều kiện để cộng đủ mảng [3,5,7].

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 3, 5, 7 };
        int sum = 0;
        for (int i = 0; i < a.length; i++) sum += a[i];
        System.out.print(sum);
    }
}
```

:::solution
```text
15
```

**Cùng đọc mã.** Đi tới mọi ô hợp lệ nhưng dừng trước ô bằng length.

1. Với i<length, i chạy 0,1,2.
2. sum lần lượt là 3,8,15.
3. Khi i=3, điều kiện sai nên không đọc ra ngoài mảng.

**Tự đối chiếu.** Ca vừa sai cần thành đúng; sau đó vẫn phải thử mảng rỗng và mảng một phần tử.

**Đáp số.** `15`.
:::

:::

:::example Ví dụ 4 — Thêm ca mảng rỗng {level=2 dang=D4}
Nếu không có phần tử, chương trình tính tổng nên làm gì?

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = {};
        int sum = 0;
        for (int x : a) sum += x;
        System.out.print(sum);
    }
}
```

:::solution
```text
0
```

**Cùng đọc mã.** Tổng bắt đầu từ 0; vòng lặp không có số nào để cộng.

1. a.length bằng 0.
2. Vòng for-each không chạy lần nào.
3. sum giữ giá trị 0 ban đầu.

**Tự đối chiếu.** Không được sửa vòng lặp bằng cách đọc a[0] khi chưa chắc mảng có phần tử.

**Đáp số.** `0`.
:::

:::

:::example Ví dụ 5 — Viết phiếu lỗi có dữ liệu {level=2 dang=D5}
Bạn đã tìm ra lỗi bỏ phần tử cuối. Hãy ghi để cặp tác giả chạy lại được.

```text
RV01 | tổng mảng | [3,5,7]
Expected:15 | Actual:8 | FAIL
Giả thuyết: điều kiện i<length-1 bỏ ô cuối.
Sửa: i<length | Actual sau:15 | PASS
Hồi quy: []→0, [6]→6.
```

:::solution
**Cùng đọc mã.** Tách điều quan sát được khỏi điều mình đang đoán là nguyên nhân.

1. Ghi nơi tính tổng và đầu vào [3,5,7].
2. Ghi cần 15 nhưng thực tế được 8.
3. Nêu giả thuyết i<length-1 làm mất ô cuối, rồi ghi cách sửa và kết quả 15 sau sửa.
4. Giữ thêm ca [] và [6] để kiểm lại các biên.

**Tự đối chiếu.** Cặp nhận phiếu cần tái hiện được 8 trước sửa và 15 sau sửa, chứ không chỉ tin tên lỗi RV01.

**Đáp số.** RV01 có thể được tác giả kiểm lại và đóng bằng chứng.
:::

:::

:::example Ví dụ 6 — Khai báo phần AI đã hỗ trợ {level=2 dang=D6}
Giả sử hoạt động cho phép AI và bạn dùng nó để hiểu lỗi chỉ số. Cần ghi điều gì?

```text
Công cụ/ngày: ghi đúng công cụ và ngày thực dùng.
Mục đích: giải thích lỗi bỏ phần tử cuối.
Đã dùng: gợi ý kiểm giới hạn for.
Đã bác bỏ: đổi mảng sang cấu trúc ngoài yêu cầu.
Xác minh: RV01, EMPTY, SINGLE; vết i=0..n-1.
Người chịu trách nhiệm: từng thành viên ghi rõ phần mình.
```

:::solution
**Cùng đọc mã.** Tờ khai cần kể đúng việc đã xảy ra và cách bạn tự kiểm.

1. Ghi đúng công cụ và ngày dùng.
2. Nêu gợi ý kiểm giới hạn vòng lặp đã được dùng; nêu gợi ý ngoài yêu cầu đã bị bỏ.
3. Dẫn tới ca thử và bảng vết mà bạn tự kiểm lại.

**Tự đối chiếu.** Người kiểm có thể yêu cầu bạn giải thích vì sao i cần chạy tới n-1. Tờ khai không thay câu trả lời đó.

**Đáp số.** Khai báo phân biệt hỗ trợ với đóng góp do người học chịu trách nhiệm.
:::

:::

:::example Ví dụ 7 — Một phần tử cũng phải được cộng {level=2 dang=D7}
Mảng [6] là ca ngắn để tìm lỗi giới hạn. Kết quả phải ra sao?

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 6 };
        int s = 0;
        for (int x : a) s += x;
        System.out.print(s);
    }
}
```

:::solution
```text
6
```

**Cùng đọc mã.** Một phần tử nghĩa là có đúng một lượt xử lý.

1. sum khởi đầu bằng 0.
2. Vòng lặp nhận x=6 và cộng một lần.
3. sum thành 6; bản cũ dùng length-1 sẽ không chạy lượt nào.

**Tự đối chiếu.** Giữ ca này sau khi sửa vì nó nhanh chóng cho thấy bạn có bỏ ô cuối không.

**Đáp số.** `6`.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm theo thứ tự này
1. Nhận đúng danh sách việc cần làm từ giảng viên và chốt bản mã sẽ kiểm.
2. Tính kết quả dự kiến trước khi chạy, cho cả dữ liệu thường, biên và sai.
3. Đổi bài cho cặp khác; người kiểm ghi các bước và kết quả thực tế.
4. Sửa từng lỗi, kiểm lại rồi mới làm mã dễ đọc hơn.
5. Cập nhật hồ sơ và để mỗi người tự giải thích phần mình phụ trách.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Rà một lớp {level=2}
Tìm ít nhất ba vấn đề, xếp mức **lỗi / rủi ro / gợi ý**, mỗi lỗi kèm dữ liệu chứng minh.

```java
class PhoneBook {

    public ArrayList<String> names = new ArrayList<>();
    public ArrayList<String> phones = new ArrayList<>();

    String find(String n) {
        for (int i = 0; i <= names.size(); i++) {
            if (names.get(i) == n) return phones.get(i);
        }
        return "";
    }
}
```

:::hint
Kiểm ba thứ: cận vòng lặp, cách so chuỗi, ai có thể sửa hai danh sách.
:::

:::solution
- **Lỗi**: `i <= names.size()`. Tìm tên không có → `IndexOutOfBoundsException` thay vì `""`.
- **Lỗi**: `names.get(i) == n` so mũi tên. Tên đọc từ bàn phím không bao giờ khớp.
- **Rủi ro**: hai danh sách `public`, thêm tên mà quên thêm số là lệch hết.
- **Gợi ý**: tạo lớp `Contact` gồm tên và số, dùng một danh sách.

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        PhoneBook book = new PhoneBook();
        book.add("An", "0901");
        System.out.println("[" + book.find(new Scanner("An").next()) + "] mong [0901]");
        System.out.println("[" + book.find("Binh") + "] mong []");
    }
}

class Contact {

    private final String name;
    private final String phone;

    Contact(String name, String phone) {
        this.name = name;
        this.phone = phone;
    }

    String getName() {
        return name;
    }

    String getPhone() {
        return phone;
    }
}

class PhoneBook {

    private final ArrayList<Contact> contacts = new ArrayList<>();

    void add(String name, String phone) {
        contacts.add(new Contact(name, phone));
    }

    String find(String name) {
        for (Contact c : contacts) {
            if (c.getName().equals(name)) {
                return c.getPhone();
            }
        }
        return "";
    }
}
```

```text
[0901] mong [0901]
[] mong []
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
README nói có lưu tệp nhưng mã chỉ giữ RAM. Hồ sơ có khớp không?
:::answer Không
Không. Hãy sửa lời hướng dẫn cho đúng hoặc triển khai tính năng theo yêu cầu; đừng để người dùng tin một việc chưa có.
:::
:::
:::quiz Câu 2
Nhận xét “sai rồi” đã đủ cho tác giả sửa chưa?
:::answer Chưa
Chưa. Cần biết nhập gì, cần ra gì, thực tế ra gì và chạy bằng bản nào.
:::
:::
:::quiz Câu 3
Ai xác nhận điểm CP cuối cùng?
:::answer Giảng viên
Giảng viên tổng hợp quan sát và kiểm tra; nhận xét chéo hỗ trợ việc đánh giá chứ không tự chốt điểm.
:::
:::
:::quiz Câu 4
Tổng của [2,9] cần bằng bao nhiêu?
:::answer 11
Bằng 11, vì cả hai phần tử đều được cộng: 2+9=11.
:::
:::
:::quiz Câu 5
Đã ghi khai báo AI thì có thể không hiểu mã mình nộp không?
:::answer Không
Không. Bạn vẫn phải lần theo, chạy thử và giải thích được bài.
:::
:::
:::quiz Câu 6
Các câu tự luyện trên website có phải CQ5 chính thức không?
:::answer Không
Không. Guide chính thức chưa được cung cấp trong dữ liệu; các tình huống này do website tự biên soạn.
:::
:::

## Bảng tra nhanh

:::formulas Tra nhanh
| sản phẩm cần nộp | Nội dung tối thiểu |
|---|---|
| README | JDK, lệnh chạy, dữ liệu vào/ra, giới hạn |
| bảng ghi kết quả kiểm thử | ID, dữ liệu đầu vào, kết quả dự kiến, kết quả thực tế, PASS/FAIL |
| nhật ký tìm lỗi | Quan sát, giả thuyết, thử nghiệm, sửa, hồi quy |
| nhật ký thay đổi | Thay đổi, lý do, người phụ trách, bằng chứng |
| khai báo việc dùng AI | Công cụ, mục đích, phạm vi, cách xác minh |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| mốc kiểm tra | mốc kiểm tiến độ |
| kiểm tra chéo | kiểm tra chéo |
| reproducibility | khả năng tái hiện |
| test oracle | căn cứ xác định kết quả đúng |
| nhật ký thay đổi | nhật ký thay đổi |
| khai báo việc dùng AI | khai báo sử dụng AI |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Một nhận xét tốt phải cho người khác kiểm lại được
**Khi nào dùng được?** Người kiểm có đúng phiên bản mã, môi trường, dữ liệu và kết quả cần có theo yêu cầu; các bước chạy được ghi rõ.

**Điều bạn có thể kết luận.** Người khác có thể lặp lại một ca để xác nhận nhận xét ấy. Sau khi sửa, cần chạy lại ca lỗi và những ca trước đó đã đúng.

**Thử bỏ một điều kiện xem sao.** Ảnh chỉ có chữ PASS mà không có dữ liệu và bản mã thì chưa cho biết ta đã kiểm gì. Lấy kết quả đang chạy làm đáp án sẽ có thể giữ nguyên chính lỗi.
:::

:::proof Vì sao cách này đúng?
Kết quả không chỉ phụ thuộc mã. Nó còn phụ thuộc dữ liệu, trạng thái ban đầu và cách bạn biết đâu là đúng. Ghi các phần này giúp người khác lặp lại việc kiểm. Vì vậy, một báo cáo có thể chạy lại hữu ích hơn một câu “em đã test rồi”.
:::
:::

:::recall Nhớ lại một chút
Cách đọc tài liệu ở [[v1-11-1]], sửa cấu trúc mã ở [[v1-11-2]] và kiểm chứng AI ở [[v1-10-3]] đều được dùng trong buổi này.
:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: Scanner nhập thử, unit test, stack trace và kiểm thử lặp lại.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở phần đặc tả, tiền/hậu điều kiện, bất biến và kiểm đầu vào.
- [MOOC.fi Part 6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở phần trách nhiệm lớp và tách mối quan tâm; trang này là tổng kết ngắn.
