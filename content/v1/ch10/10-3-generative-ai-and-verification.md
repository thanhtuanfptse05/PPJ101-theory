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
:::recall Dùng lại kiến thức
Ôn [[v1-10-2]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Hãy coi lời AI là một đề xuất cần thử, không phải đáp án đã được chứng minh. Một đề xuất có thể giúp bạn tiến nhanh, nhưng câu chắc chắn đúng không thay kết quả compiler, tài liệu API hoặc test bạn tự chạy.
:::
:::figure v1-10-3-h1
Quyền sử dụng và tính đúng là hai điều kiện riêng, đều cần kiểm.
:::

## 1. AI sinh nội dung ở mức khái quát

:::definition AI sinh nội dung ở mức khái quát
Mô hình ngôn ngữ lớn (large language model) học các quan hệ trong dữ liệu rồi tạo nội dung từng đơn vị nhỏ gọi là token. Một token có thể là từ, một phần từ hoặc dấu. Đây không phải việc compiler đã xác nhận mã đáp ứng đề; cùng câu hỏi có thể nhận lời giải khác. Một công cụ agent có thể chạy compiler/test, nhưng bạn cần phân biệt log thật của việc chạy với câu nói đã kiểm trong lời trả lời.
:::
:::figure v1-10-3-h2
Đặt tiêu chí trước khi xem gợi ý để tránh chấp nhận theo cảm giác.
:::

## 2. Khả năng hữu ích

:::definition Khả năng hữu ích
Trong bài cho phép, bạn có thể nhờ gợi ý khung mã, giải thích thông báo lỗi, nghĩ thêm ca thử hoặc đề xuất tách phương thức. Hãy tự thử trước và đưa Java 21, yêu cầu, giới hạn, mã hiện tại cùng expected cụ thể. Nhờ giải thích từng nhánh rồi tự kiểm bằng tài liệu và chạy lại; đừng bỏ qua phần hiểu chỉ vì đã có mã để dán.
:::

## 3. Lỗi logic và API ảo giác

:::definition Lỗi logic và API ảo giác
Một gợi ý có thể chia nguyên sai như ví dụ mở đầu, quên mảng rỗng hoặc dùng tên phương thức không tồn tại. Thông tin nghe hợp lý nhưng bịa/sai ấy thường gọi là ảo giác (hallucination). Tra API đúng phiên bản Java 21 và dùng javac để xác nhận; đừng cài thư viện lạ chỉ để hợp thức hóa một cái tên. Test do AI tạo cũng có thể lặp lại cùng giả định sai nên expected phải dựa vào đề.
:::

## 4. Bias, thiếu ngữ cảnh và phụ thuộc quá mức

:::definition Bias, thiếu ngữ cảnh và phụ thuộc quá mức
Nếu đề cho tên tiếng Việt mà mã chỉ nhận A-Z và a-z, nó đã loại dữ liệu hợp lệ. Giả định lệch như vậy có thể đến từ mẫu dữ liệu hoặc ngữ cảnh thiếu, thường được bàn dưới tên thiên lệch (bias). Compile không bắt được hết việc sai yêu cầu này. Nếu không còn tự vết, giải thích hoặc sửa được mã vì dựa vào AI quá nhiều, đó là phụ thuộc quá mức (over-reliance); hãy tập đoán và giải thích trước khi chạy.
:::

## 5. Prompt dựa IPO và test

:::definition Prompt dựa IPO và test
Một prompt dễ đánh giá nên nói đầu vào, đầu ra, giới hạn, dữ liệu rỗng/sai và vài ca có expected. Nêu rõ chỉ dùng kiến thức và API nào. Không đưa bí mật hoặc thông tin cá nhân không cần thiết. Bạn cũng có thể xin gợi ý từng bước thay vì xin trọn mã. Prompt rõ giúp kiểm gợi ý theo cùng tiêu chí, nhưng vẫn không bảo đảm gợi ý đúng.
:::

## 6. Liêm chính và khai báo theo môn

:::definition Liêm chính và khai báo theo môn
Theo syllabus, không dùng AI trong PT, Lab 1/2, PE và vấn đáp cá nhân. Workshop và project cho dùng khi khai báo. Nhãn CP3(CQ3.4)/CP5 không nhất quán với lịch CP2(S31)/CP3(S54), nên phải theo hướng dẫn giảng viên trước khi dùng cho CP cụ thể. Tài liệu môn, Java docs, thông báo compiler/IDE và visualizer được cho dùng không có nghĩa tính năng AI trong IDE cũng được dùng ở bài cấm. Bản khai ghi công cụ, mục đích, phần ảnh hưởng, test và phần bạn sửa; người nộp vẫn tự giải thích mã.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Hoạt động cho phép AI; có yêu cầu và expected độc lập; bạn tra API, compile, thử và giải thích được phần nộp.

**Điều bạn có thể tin vào.** Bạn có thể dùng gợi ý như một phần giải pháp được khai báo, với kết luận giới hạn theo bằng chứng thật.

**Nếu làm sai điều kiện.** Qua một ca thường chưa chứng minh mã đúng; có bản khai cũng không biến Lab cấm AI thành hoạt động được phép.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Quy định trả lời câu hỏi có được dùng không. Kiểm chứng trả lời câu hỏi làm đúng yêu cầu không. Hai câu hỏi cần hai căn cứ riêng, không lấy một câu trả lời thay cho câu còn lại.
:::
:::figure v1-10-3-h3
Một gợi ý qua compiler vẫn cần hai bước kiểm tiếp theo.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Kiểm quy định hoạt động trước; CP chưa rõ thì theo hướng dẫn giảng viên.
2. Tự phân tích yêu cầu và tính expected trước khi nhận gợi ý.
3. Nếu được phép, hỏi rõ Java 21, giới hạn và phần đang cần giúp.
4. Đọc từng bước, tra API và chạy ca thường, sai, biên.
5. Sửa theo nguyên nhân, lưu bằng chứng rồi khai báo phần AI ảnh hưởng.
:::
:::figure v1-10-3-h4
Không chỉ ghi “có dùng AI”; nêu việc đã làm để kiểm và sửa.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Prompt từ đặc tả tìm kiếm {level=2 dang=D1}
Cần AI gợi ý phương thức tìm vị trí đầu trong int[] cho bài được phép.

:::solution
Trước khi hỏi mã, chốt rằng a khác null, dãy chưa cần sắp, kết quả là vị trí đầu hoặc -1 và không sửa a. Ba ca mẫu buộc gợi ý phải xử lý khóa trùng, dãy rỗng và không thấy. Yêu cầu giải thích vòng lặp giúp bạn còn kiểm được lý do, không chỉ nhận một khối mã.

**Kết quả để đối chiếu.** Prompt gồm IPO, ràng buộc,3 ca kiểm và yêu cầu giải thích; không bảo đảm gợi ý đúng.
:::

:::
:::example Ví dụ 2 — Mã đúng cú pháp nhưng sai trung bình {level=2 dang=D2}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 3 };

int sum = 0;

for (int x : a) sum += x;

System.out.println(sum / a.length);

System.out.print((double) sum / a.length);
```

:::solution
sum là 5 và length là 2. Chia hai int được 2, không phải 2,5. Khi ép sum sang double trước phép chia, kết quả thành 2.5. Compile thành công chưa phát hiện được bạn chọn phép chia không đúng ý đề.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `2.5`.
:::

:::
:::example Ví dụ 3 — API nghe hợp lý nhưng không có {level=2 dang=D3}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 3 };

System.out.print(Arrays.average(a));
```

:::solution
Arrays của Java 21 không có average(int[]) như lời gợi ý. Compiler sẽ không tìm được phương thức. Hãy dùng cách tổng hợp đã học hoặc một API đã tra thật, không đoán tên từ vẻ hợp lý.

**Kết quả để đối chiếu.** Lỗi biên dịch ở mức ngữ nghĩa tĩnh về api.
:::

:::
:::example Ví dụ 4 — Khởi tạo cực trị sai {level=2 dang=D4}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { -7, -2 };

int bad = 0;

for (int x : a) bad = Math.max(bad, x);

int good = a[0];

for (int x : a) good = Math.max(good, x);

System.out.println(bad);

System.out.print(good);
```

:::solution
bad bắt đầu bằng 0 nên không số âm nào làm nó tăng, kết quả sai thành 0. good bắt đầu từ -7 thật trong dãy rồi đổi thành -2 khi đọc số sau. Dữ liệu toàn âm đã bác bỏ giả định khởi tạo bằng 0.

**Kết quả để đối chiếu.** Chương trình in: `0` rồi `-2`.
:::

:::
:::example Ví dụ 5 — Giả định ASCII làm lệch yêu cầu {level=2 dang=D5}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
String name = "Lâm";

System.out.println(name.matches("[A-Za-z]+"));

boolean valid = true;

for (int i = 0; i < name.length(); i++) if (!Character.isLetter(name.charAt(i))) valid =
    false;

System.out.print(valid);
```

:::solution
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

## Bẫy thường gặp và đối chiếu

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

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-4]].
:::

## Mở lại khi quên cú pháp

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

## Nguồn đối chiếu

- [OpenAI: Cách phát triển mô hình nền tảng](https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-foundation-models-are-developed) — Đã mở: học mẫu từ dữ liệu, token và sinh nội dung theo ngữ cảnh.
- [GitHub: Responsible use of agents](https://docs.github.com/en/copilot/responsible-use/agents) — Đã mở: giới hạn, gợi ý sai, bias và trách nhiệm review/test.
- [GitHub: Review AI-generated code](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code) — Đã mở: kiểm chức năng, đúng mục đích, dependencies và lỗi đặc thù AI.
