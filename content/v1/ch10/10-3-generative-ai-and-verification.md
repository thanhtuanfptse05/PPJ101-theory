---
id: v1-10-3
section: "10.3"
vol: 1
chapter: 10
title: Generative AI and Verification
titleVi: AI sinh mã, kiểm chứng và khai báo
sessions: [47]
clo: [CLO9, CLO10]
exams: [PT3]
tag: core
prereq: [v1-10-2]
next: [v1-10-4]
---

# 10.3 AI sinh mã, kiểm chứng và khai báo (Generative AI and Verification)

:::note Phạm vi và lưu ý
Theo syllabus: AI không được dùng trong Progress Tests, Lab 1/2, PE và vấn đáp cá nhân. Cho phép có khai báo: workshop, project và các mục được ghi CP3(CQ3.4)/CP5. Nhãn CP này mâu thuẫn lịch CP1/2/3; không tự gán quyền cho S31/S54, phải theo hướng dẫn giảng viên.
:::

## Thử ngay · Mã được gợi ý có lấy đúng trung bình không?

Một gợi ý nói rằng đoạn sau tính trung bình của hai số có tổng là 5. Bạn hãy tự tính 5 chia 2 rồi so với chương trình; đừng vội tin chỉ vì mã chạy được.

```java
public class Main {

    public static void main(String[] args) {
        int total = 5;
        int count = 2;
        double average = total / count;
        System.out.println(average);
    }
}
```

```text
2.0
```

total và count đều là int nên total / count thực hiện chia nguyên trước, nhận 2. Sau đó 2 mới được gán sang double, thành 2.0.

Tên biến average và lời giải thích nghe hợp lý không thay đổi quy tắc Java. Bạn cần một kết quả đúng tự tính trước để phát hiện điều chưa đúng.

**Thử sửa.** Đổi `double average = total / count;` thành `double average = (double) total / count;`. Vì sao thêm kiểu double vào phép chia mới giữ được phần lẻ?

```text
2.5
```

(double) total biến một toán hạng thành số thực trước khi chia nên 5.0 / 2 cho 2.5. Đây là ví dụ nhỏ về việc đọc, thử và sửa gợi ý bằng bằng chứng, dù mã đến từ AI hay từ chính bạn.

:::summary Bài này giúp bạn làm gì?
AI có thể gợi ý mã và giải thích lỗi, nhưng bạn vẫn phải hiểu và thử kết quả. Bài này hướng dẫn hỏi bằng đặc tả rõ, kiểm API, tìm ca làm sai và khai báo dùng AI đúng quy định. Có quyền dùng không có nghĩa mã đúng; mã đúng cũng không tự cấp quyền dùng trong bài cấm.
:::

:::goals Học xong, bạn tự làm được
- Nêu được AI giúp việc gì và có thể sai chỗ nào.
- Dùng yêu cầu, tài liệu và test để đánh giá một gợi ý.
- Giữ trách nhiệm hiểu mã và khai báo theo đúng hoạt động.
:::

:::intuition Hình dung trước khi đọc tên gọi
Hãy coi lời AI là một đề xuất cần thử, không phải đáp án đã được chứng minh. Một đề xuất có thể giúp bạn tiến nhanh, nhưng câu chắc chắn đúng không thay kết quả compiler, tài liệu API hoặc test bạn tự chạy.
:::

## 1. AI viết code bằng cách nào

Mô hình ngôn ngữ lớn đã đọc rất nhiều văn bản và code, rồi học cách đoán **mẩu chữ tiếp theo nào hợp lý**. Nó sinh ra từng mẩu nhỏ gọi là **token**, ghép lại thành câu trả lời.

Hệ quả cần nhớ:

- Nó viết thứ **trông giống** code đúng. Đa số là đúng thật, nhưng không có gì bảo đảm.
- Nó không tự chạy thử, trừ khi công cụ có chức năng chạy code và bạn thấy **kết quả thật**.
- Hỏi lại cùng một câu có thể ra câu trả lời khác.
- Nó nói sai với giọng tự tin **y hệt** lúc nói đúng.

## 2. Bốn kiểu sai hay gặp

**Kiểu 1: sai logic nhưng chạy êm.** “Viết hàm tính trung bình”, AI đưa:

```java run
public class Main {

    static double average(int[] a) {
        int sum = 0;
        for (int x : a) {
            sum += x;
        }
        return sum / a.length;
    }

    public static void main(String[] args) {
        System.out.println(average(new int[] { 7, 8 }) + " (mong 7.5)");
    }
}
```

```text
7.0 (mong 7.5)
```

Kiểu trả về là `double` nên nhìn rất ổn. Nhưng phép chia là chia nguyên. Nếu không tính tay 7.5 trước thì bạn đã tin 7.0.

**Kiểu 2: bịa ra phương thức không tồn tại** (hallucination):

```java bad
public class Main {

    public static void main(String[] args) {
        String s = "level";
        System.out.println(s.reverse());
    }
}
```

```text
Main.java:5: error: cannot find symbol
        System.out.println(s.reverse());
                            ^
  symbol:   method reverse()
  location: variable s of type String
1 error
```

Tên nghe rất hợp lý, vì `StringBuilder` có `reverse()`, còn `String` thì không. Trình dịch bắt được lỗi này. Đừng cài thư viện lạ chỉ để có phương thức AI nhắc tới.

**Kiểu 3: quên trường hợp biên.**

```java run
public class Main {

    static int max(int[] a) {
        int max = 0;
        for (int x : a) {
            if (x > max) max = x;
        }
        return max;
    }

    public static void main(String[] args) {
        System.out.println(max(new int[] { 3, 9, 4 }) + " (mong 9)");
        System.out.println(max(new int[] { -3, -9 }) + " (mong -3)");
    }
}
```

```text
9 (mong 9)
0 (mong -3)
```

**Kiểu 4: giả định ngầm lệch với yêu cầu.** “Kiểm tra tên hợp lệ”, AI chỉ chấp nhận A–Z:

```java run
public class Main {

    static boolean validName(String s) {
        return s.matches("[A-Za-z ]+");
    }

    public static void main(String[] args) {
        System.out.println(validName("John Smith"));
        System.out.println(validName("Tuấn"));
    }
}
```

```text
true
false
```

Tên tiếng Việt bị từ chối. Dữ liệu học thiên về tiếng Anh nên giả định cũng nghiêng theo. Đây là một dạng **thiên lệch** (bias).

:::figure v1-10-3-h3
Một gợi ý qua compiler vẫn cần hai bước kiểm tiếp theo.
:::

## 3. Quy trình nhận code từ AI

1. **Viết ca thử trước khi hỏi.** Có đáp án rồi mới biết nó đúng hay sai.
2. **Đọc từng dòng**, tự giải thích được. Dòng nào không hiểu thì hỏi hoặc tra.
3. **Tra phương thức lạ** trong tài liệu Java 21.
4. **Biên dịch và chạy** các ca của bạn, nhất là ca biên.
5. **Sửa hoặc bỏ.** Không bắt buộc dùng.

:::figure v1-10-3-h2
Đặt tiêu chí trước khi xem gợi ý để tránh chấp nhận theo cảm giác.
:::

## 4. Hỏi sao cho dễ kiểm

| Câu hỏi yếu | Câu hỏi tốt |
|---|---|
| “Viết code tìm max” | “Java 21, không dùng thư viện ngoài. Viết `static int max(int[] a)`. Mảng rỗng thì ném `IllegalArgumentException`. Phải đúng với `{-3, -9}` → −3 và `{5}` → 5. Giải thích dòng khởi tạo.” |

Công thức: **ngữ cảnh + chữ ký + trường hợp đặc biệt + ví dụ có đáp án**. Đó chính là IPO và ca thử của chương 2.

Để học được nhiều hơn, hãy hỏi cách khác: “gợi ý bước tiếp theo, đừng viết code”, “tìm dữ liệu làm hàm này sai”, “giải thích thông báo lỗi này”. Không dán mật khẩu hay thông tin cá nhân vào câu hỏi.

## 5. Quy định của môn

| Hoạt động | AI |
|---|---|
| PT, Lab 1, Lab 2, PE, vấn đáp cá nhân | **Cấm** |
| Workshop, dự án | Được dùng, phải khai báo |
| CP | Theo thông báo của giảng viên |

Tính năng AI trong IDE cũng là AI: tắt nó trong bài bị cấm.

:::figure v1-10-3-h1
Quyền sử dụng và tính đúng là hai điều kiện riêng, đều cần kiểm.
:::

Mẫu khai báo:

```text
Công cụ: ...            Ngày: ...
Nhờ việc gì: gợi ý khung lớp Catalog
Giữ lại: phương thức findById
Đã sửa: so mã bằng equals thay vì ==
Đã bỏ: phần lưu file, ngoài phạm vi
Đã kiểm: 6 ca trong CatalogTest, tất cả đạt
```

Nguy cơ lớn nhất không phải là code sai, mà là **phụ thuộc quá mức** (over-reliance): PE chiếm 50% và bạn phải tự viết. Tự kiểm: hôm sau viết lại phần đó từ trang trắng. Không viết được thì chưa học được.

:::figure v1-10-3-h4
Không chỉ ghi “có dùng AI”; nêu việc đã làm để kiểm và sửa.
:::

## Chỗ dễ nhầm

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Tin câu đã test mà không có lần chạy để xem. **Hãy sửa thế này:** Giữ log và tự chạy lại các ca quan trọng.
- **Dễ viết nhầm:** Có khai báo là dùng được trong mọi bài. **Hãy sửa thế này:** Phải được phép ở hoạt động ấy trước; khai báo là điều kiện thêm.
- **Dễ viết nhầm:** Cho AI viết cả code lẫn expected rồi xem như hai nguồn độc lập. **Hãy sửa thế này:** Expected cần đến từ đề hoặc cách kiểm riêng của bạn.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Compiler / AI explanation | Quy tắc ngôn ngữ và chẩn đoán thực / gợi ý có thể sai. |
| Allowed / correct | Quyền hoạt động / đáp ứng đặc tả. |
| Bias / syntax error | Giả định lệch dữ liệu/yêu cầu / cấu trúc ngôn ngữ sai. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Prompt từ đặc tả tìm kiếm {level=2 dang=D1}
Cần AI gợi ý phương thức tìm vị trí đầu trong int[] cho bài được phép.

:::solution
Trước khi hỏi mã, chốt rằng a khác null, dãy chưa cần sắp, kết quả là vị trí đầu hoặc -1 và không sửa a. Ba ca mẫu buộc gợi ý phải xử lý khóa trùng, dãy rỗng và không thấy. Yêu cầu giải thích vòng lặp giúp bạn còn kiểm được lý do, không chỉ nhận một khối mã.

**Kết quả để đối chiếu.** Prompt gồm IPO, ràng buộc,3 ca kiểm và yêu cầu giải thích; không bảo đảm gợi ý đúng.
:::

:::

:::example Ví dụ 2 — Mã đúng cú pháp nhưng sai trung bình {level=2 dang=D2}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { 2, 3 };
        int sum = 0;
        for (int x : a) sum += x;
        System.out.println(sum / a.length);
        System.out.print((double) sum / a.length);
    }
}
```

:::solution
```text
2
2.5
```

sum là 5 và length là 2. Chia hai int được 2, không phải 2,5. Khi ép sum sang double trước phép chia, kết quả thành 2.5. Compile thành công chưa phát hiện được bạn chọn phép chia không đúng ý đề.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `2.5`.
:::

:::

:::example Ví dụ 3 — API nghe hợp lý nhưng không có {level=2 dang=D3}
Chương trình in gì? Đoán trước khi mở lời giải.

```java bad
import java.util.Arrays;

public class Main {

    public static void main(String[] args) {
        int[] a = { 2, 3 };
        System.out.print(Arrays.average(a));
    }
}
```

:::solution
```text
Main.java:7: error: cannot find symbol
        System.out.print(Arrays.average(a));
                               ^
  symbol:   method average(int[])
  location: class Arrays
1 error
```

Arrays của Java 21 không có average(int[]) như lời gợi ý. Compiler sẽ không tìm được phương thức. Hãy dùng cách tổng hợp đã học hoặc một API đã tra thật, không đoán tên từ vẻ hợp lý.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức ngữ nghĩa tĩnh về api.
:::

:::

:::example Ví dụ 4 — Khởi tạo cực trị sai {level=2 dang=D4}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        int[] a = { -7, -2 };
        int bad = 0;
        for (int x : a) bad = Math.max(bad, x);
        int good = a[0];
        for (int x : a) good = Math.max(good, x);
        System.out.println(bad);
        System.out.print(good);
    }
}
```

:::solution
```text
0
-2
```

bad bắt đầu bằng 0 nên không số âm nào làm nó tăng, kết quả sai thành 0. good bắt đầu từ -7 thật trong dãy rồi đổi thành -2 khi đọc số sau. Dữ liệu toàn âm đã bác bỏ giả định khởi tạo bằng 0.

**Kết quả để đối chiếu.** Chương trình in: `0` rồi `-2`.
:::

:::

:::example Ví dụ 5 — Giả định ASCII làm lệch yêu cầu {level=2 dang=D5}
Chương trình in gì? Đoán trước khi mở lời giải.

```java run
public class Main {

    public static void main(String[] args) {
        String name = "Lâm";
        System.out.println(name.matches("[A-Za-z]+"));
        boolean valid = true;
        for (int i = 0; i < name.length(); i++) if (
            !Character.isLetter(name.charAt(i))
        ) valid = false;
        System.out.print(valid);
    }
}
```

:::solution
```text
false
true
```

Mẫu [A-Za-z]+ không có chữ â nên loại Lâm. Kiểm Character.isLetter ở ví dụ các chữ Latin tiếng Việt này nhận được các chữ và trả true. Tên có dấu tổ hợp hoặc ký tự khác còn cần đặc tả Unicode riêng; đừng hứa một ví dụ đã xử lý mọi dạng tên.

**Kết quả để đối chiếu.** Chương trình in: `false` rồi `true`.
:::

:::

:::example Ví dụ 6 — Khai báo không cấp quyền {level=2 dang=D6}
Sinh viên dùng AI trong Lab 1 rồi ghi đầy đủ tool/prompt/test.

:::solution
Lab 1 đã được ghi là không AI. Khai báo trung thực vẫn cần, nhưng không tự thay quy định hoạt động. Hãy tự làm bằng những công cụ được cho phép và xử lý việc đã dùng theo hướng dẫn của giảng viên.

**Kết quả để đối chiếu.** Bản khai không thay quyền dùng AI; quy định hoạt động vẫn quyết định.
:::

:::

:::example Ví dụ 7 — Ghi bằng chứng sửa gợi ý {level=2 dang=D7}
Trong project được phép, AI gợi ý max=0 nhưng nhóm cần dữ liệu có số âm.

:::solution
Ghi gợi ý AI đã đặt max = 0 ở đâu, test [-7, -2] mong -2 nhưng nhận 0. Sau khi sửa từ phần tử đầu với điều kiện không rỗng, chạy thêm rỗng, một ô, toàn âm. Bản khai cần chỉ ra bạn kiểm và sửa gì, không chỉ ghi có dùng AI.

**Kết quả để đối chiếu.** Bản khai nêu phần AI ảnh hưởng, test làm sai, nguyên nhân và thay đổi do nhóm chịu trách nhiệm.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Làm lần lượt, đừng đoán
1. Kiểm quy định hoạt động trước; CP chưa rõ thì theo hướng dẫn giảng viên.
2. Tự phân tích yêu cầu và tính expected trước khi nhận gợi ý.
3. Nếu được phép, hỏi rõ Java 21, giới hạn và phần đang cần giúp.
4. Đọc từng bước, tra API và chạy ca thường, sai, biên.
5. Sửa theo nguyên nhân, lưu bằng chứng rồi khai báo phần AI ảnh hưởng.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Bắt lỗi gợi ý {level=2}
AI đưa hàm kiểm số nguyên tố dưới đây. Viết năm ca thử với đáp án tự biết, tìm ca sai rồi sửa.

```java
static boolean isPrime(int n) {
    for (int i = 2; i < n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}
```

:::hint
Thử những số nhỏ nhất.
:::

:::solution
0, 1 và số âm đều cho `true`, vì vòng lặp không chạy lượt nào.

```java run
public class Main {

    static boolean isPrime(int n) {
        if (n < 2) {
            return false;
        }
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        int[] tests = { -5, 0, 1, 2, 9, 13 };
        for (int n : tests) {
            System.out.println(n + " " + isPrime(n));
        }
    }
}
```

```text
-5 false
0 false
1 false
2 true
9 false
13 true
```
:::
:::

:::exercise Bài 2. Viết lại câu hỏi {level=2}
Viết lại câu “làm giúp em hàm đếm từ” thành câu hỏi có thể kiểm được. Cần ít nhất ba ví dụ có đáp án.

:::solution
“Java 21. Viết `static int countWords(String s)` đếm số từ, các từ cách nhau bởi một hoặc nhiều dấu cách. `null` thì ném `IllegalArgumentException`. Phải đúng: `"hoc java"` → 2, `"  hoc   java "` → 2, `""` → 0, `"   "` → 0. Chỉ dùng `String` và vòng lặp.”

Ca chuỗi rỗng rất đáng ghi: `"".split(" ").length` trả về 1 chứ không phải 0, và nhiều gợi ý mắc đúng lỗi này.
:::
:::

## Tự kiểm tra

:::quiz Câu 1
Mã AI compile được đã chứng minh làm đúng đề chưa?

:::answer Không
Chưa. Compiler kiểm quy tắc ngôn ngữ, không biết hết điều bài toán cần.
:::
:::
:::quiz Câu 2
AI viết Arrays.average thì có thể tin phương thức ấy có thật không?

:::answer Không
Không. Tra API đúng phiên bản và compile để xác nhận tên cùng chữ ký.
:::
:::
:::quiz Câu 3
Hai int 5 / 2 có giữ phần lẻ không?

:::answer Không
Không. Nó cho 2; gán kết quả sau đó sang double không khôi phục phần lẻ.
:::
:::
:::quiz Câu 4
Workshop cho dùng AI với điều kiện nào?

:::answer Có khai báo và tự kiểm/giải thích
Có khai báo, và bạn vẫn tự kiểm, hiểu, giải thích phần nộp.
:::
:::
:::quiz Câu 5
Có thể tự coi CP3 trong policy là mọi hoạt động ở S54 không?

:::answer Không
Không. Nhãn và mã câu hỏi đang mâu thuẫn; cần theo hướng dẫn giảng viên.
:::
:::
:::quiz Câu 6
Tên API bị bịa chỉ là vấn đề viết sai chữ nhỏ thôi sao?

:::answer Không
Không. Nó có thể kéo theo giả định sai về thư viện hoặc phiên bản, nên phải kiểm việc tồn tại và cách dùng thật.
:::
:::

## Bảng tra nhanh

:::formulas Mở lại khi bạn quên cú pháp
| Cần kiểm | Căn cứ |
|---|---|
| Có được dùng? | Quy định hoạt động, hướng dẫn CP khi nhãn mâu thuẫn |
| API có thật? | Java 21 docs và compile |
| Làm đúng đề? | Yêu cầu, expected, vết và test |
| Có hiểu? | Tự đoán, giải thích và sửa được |
| Khai báo | Công cụ, mục đích, phần ảnh hưởng, kiểm và sửa |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| generative AI | AI tạo sinh |
| token | đơn vị văn bản mô hình |
| hallucination | thông tin/API ảo giác |
| bias | thiên lệch |
| over-reliance | phụ thuộc quá mức |
| academic integrity | liêm chính học thuật |
| AI-use declaration | khai báo sử dụng AI |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Hoạt động cho phép AI; có yêu cầu và expected độc lập; bạn tra API, compile, thử và giải thích được phần nộp.

**Điều bạn có thể tin vào.** Bạn có thể dùng gợi ý như một phần giải pháp được khai báo, với kết luận giới hạn theo bằng chứng thật.

**Nếu làm sai điều kiện.** Qua một ca thường chưa chứng minh mã đúng; có bản khai cũng không biến Lab cấm AI thành hoạt động được phép.
:::

:::proof Giải thích bằng những bước bạn vừa làm
Quy định trả lời câu hỏi có được dùng không. Kiểm chứng trả lời câu hỏi làm đúng yêu cầu không. Hai câu hỏi cần hai căn cứ riêng, không lấy một câu trả lời thay cho câu còn lại.
:::
:::

:::recall Dùng lại kiến thức
Ôn [[v1-10-2]].
:::

## Nguồn đối chiếu

- [OpenAI: Cách phát triển mô hình nền tảng](https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-foundation-models-are-developed) — Đã mở: học mẫu từ dữ liệu, token và sinh nội dung theo ngữ cảnh.
- [GitHub: Responsible use of agents](https://docs.github.com/en/copilot/responsible-use/agents) — Đã mở: giới hạn, gợi ý sai, bias và trách nhiệm review/test.
- [GitHub: Review AI-generated code](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code) — Đã mở: kiểm chức năng, đúng mục đích, dependencies và lỗi đặc thù AI.
