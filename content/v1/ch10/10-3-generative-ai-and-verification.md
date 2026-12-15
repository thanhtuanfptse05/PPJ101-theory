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
Theo syllabus: AI không được dùng trong Progress Tests, Lab1/2, PE và vấn đáp cá nhân. Cho phép có khai báo: workshop, project và các mục được ghi CP3(CQ3.4)/CP5. Nhãn CP này mâu thuẫn lịch CP1/2/3; không tự gán quyền cho S31/S54, phải theo hướng dẫn giảng viên.
:::
:::summary Tóm tắt 1 phút
AI sinh mã có thể gợi ý giải pháp, giải thích lỗi và đề xuất sửa, nhưng câu trả lời trôi chảy không chứng minh đúng. Ta bắt đầu bằng IPO và test, đối chiếu API rồi chạy mã để đánh giá. Người nộp vẫn chịu trách nhiệm hiểu, sửa và khai báo sử dụng AI đúng phạm vi môn học.
:::
:::goals Học xong làm được
- Giải thích khái quát sinh token và giới hạn trong lập trình.
- Phát hiện API bịa, lỗi logic, giả định thiên lệch và thiếu biên.
- Viết prompt có đặc tả/test và bản khai có bằng chứng kiểm chứng.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-10-2]].
:::
:::intuition Bức tranh lớn
Hãy coi AI là người đề xuất nhiều giả thuyết rất nhanh. Giả thuyết có thể ích lợi nhưng cần được so với hợp đồng, compiler và test. Chữ “chắc chắn đúng” trong câu trả lời không thay cho kết quả chạy.
:::
:::figure v1-10-3-h1
Quyền sử dụng và tính đúng là hai điều kiện riêng, đều cần kiểm.
:::

## 1. AI sinh nội dung ở mức khái quát

:::definition AI sinh nội dung ở mức khái quát
Mô hình ngôn ngữ lớn (large language model) học các quan hệ từ dữ liệu và tạo nội dung từng token dựa trên ngữ cảnh. Token có thể là phần từ, từ hoặc dấu. Đây không phải việc trình biên dịch chứng minh mã đúng; cùng yêu cầu có thể tạo lời giải khác. Công cụ agent có thể thêm bước chạy compiler/test, nhưng phải phân biệt kết quả công cụ thực với lời tự khẳng định đã kiểm.
:::
:::figure v1-10-3-h2
Đặt tiêu chí trước khi xem gợi ý để tránh chấp nhận theo cảm giác.
:::

## 2. Khả năng hữu ích

:::definition Khả năng hữu ích
Trong hoạt động được phép, AI có thể gợi ý skeleton, giải thích thông báo lỗi, đề xuất test và cách refactor. Đưa đặc tả, JDK21, giới hạn kiến thức, code hiện tại và test giúp ngữ cảnh rõ hơn. Tự thử trước; yêu cầu giải thích từng nhánh và phản ví dụ, rồi xác minh với tài liệu chính thức và chạy thực tế.
:::

## 3. Lỗi logic và API ảo giác

:::definition Lỗi logic và API ảo giác
Mã có thể biên dịch nhưng chia nguyên sai hoặc bỏ ca biên. API hallucination là tên lớp/phương thức nghe hợp lý nhưng không tồn tại hoặc sai phiên bản; kiểm Java21 API và javac, không cài thư viện lạ chỉ vì lời gợi ý. Test do AI tạo cũng có thể sao cùng giả định sai nên oracle phải đến từ IPO/đặc tả.
:::

## 4. Bias, thiếu ngữ cảnh và phụ thuộc quá mức

:::definition Bias, thiếu ngữ cảnh và phụ thuộc quá mức
Mẫu trong dữ liệu hoặc giả định trong prompt có thể ưu tiên một kiểu tên/ngôn ngữ/định dạng và bỏ dữ liệu người dùng khác. Ví dụ yêu cầu chấp nhận tên có chữ Việt nhưng mã chỉ cho ASCII là lệch yêu cầu. Chạy được không giải quyết tự động vấn đề đó. Phụ thuộc quá mức (over-reliance) khiến người học không vết hoặc giải thích được mã; cần tự dự đoán, test và sửa bằng lý do.
:::

## 5. Prompt dựa IPO và test

:::definition Prompt dựa IPO và test
Prompt tốt nêu input/output/constraints, hành vi sai/rỗng, ví dụ test expected và giới hạn API. Không chứa thông tin cá nhân hoặc bí mật không cần cho bài. Có thể yêu cầu hướng dẫn từng bước trước mã để còn tự làm. Prompt càng rõ vẫn không bảo đảm đúng; nó giúp kết quả dễ đánh giá theo cùng hợp đồng.
:::

## 6. Liêm chính và khai báo theo môn

:::definition Liêm chính và khai báo theo môn
Syllabus cấm AI ở PT, Lab1/2, PE và individual viva. Workshop và project cho phép với khai báo. Các nhãn CP3(CQ3.4)/CP5 không nhất quán với CP2(S31)/CP3(S54), nên hỏi hướng dẫn chính thức trước dùng AI cho CP cụ thể. Tài liệu môn, Java docs, thông báo compiler/IDE và visualizer luôn được syllabus cho dùng; điều đó không biến tính năng AI tích hợp IDE thành được phép trong bài cấm AI. Bản khai ghi công cụ, mục đích, phần ảnh hưởng, test, sửa đổi và đóng góp hiểu biết của người nộp.
:::

## Quy tắc và vì sao đúng

:::theorem Nhận mã theo bằng chứng và phạm vi được phép
**Điều kiện.** Hoạt động cho phép AI; có IPO và oracle độc lập; người học đã kiểm API, compile, chạy test và tự giải thích được phần nộp.

**Kết luận.** Có thể dùng gợi ý như một phần giải pháp được khai báo, với kết luận giới hạn theo bằng chứng kiểm đã thực hiện.

**Nếu bỏ điều kiện.** Mã qua một test thường nhưng thiếu ca mảng rỗng, hoặc dùng trong Lab cấm AI, không trở thành hợp lệ chỉ vì có bản khai.
:::
:::proof Giải thích quy tắc
Tính đúng dựa hợp đồng và kiểm chứng; liêm chính còn phụ thuộc quy tắc hoạt động. Hai điều kiện độc lập: test không cấp quyền dùng AI và quyền dùng AI không chứng minh mã đúng.
:::
:::figure v1-10-3-h3
Một gợi ý qua compiler vẫn cần hai bước kiểm tiếp theo.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Kiểm quy định hoạt động; chưa rõ CP thì theo hướng dẫn giảng viên.
2. Tự phân tích IPO, thử giải và lập test với expected độc lập.
3. Nếu được phép, prompt rõ Java21, constraints, test và phần cần hỗ trợ.
4. Đọc/vết, tra API, biên dịch và chạy thường/sai/biên.
5. Sửa theo nguyên nhân, lưu bằng chứng và khai báo trung thực phần AI ảnh hưởng.
:::
:::figure v1-10-3-h4
Không chỉ ghi “có dùng AI”; nêu việc đã làm để kiểm và sửa.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Prompt từ đặc tả tìm kiếm {level=2 dang=D1}
Cần AI gợi ý phương thức tìm vị trí đầu trong int[] cho bài được phép.

:::solution 
**Nhận dạng.** Nêu hợp đồng trước khi xin mã.

**Giải.**

1. Input:a khác null, không yêu cầu sắp; key là int.
2. Output:chỉ số đầu hoặc-1; không sửa a.
3. Test:[4,7,4],4→0; [],4→-1; [1],9→-1. Yêu cầu Java21, vòng for, giải thích invariant.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Prompt gồm IPO, ràng buộc,3 ca kiểm và yêu cầu giải thích; không bảo đảm gợi ý đúng.
:::

:::
:::example Ví dụ 2 — Mã đúng cú pháp nhưng sai trung bình {level=2 dang=D2}
Phân tích, dự đoán và kiểm tra tình huống mã đúng cú pháp nhưng sai trung bình.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 3 };

int sum = 0;

for (int x : a) sum += x;

System.out.println(sum / a.length);

System.out.print((double) sum / a.length);
```

:::solution 
**Nhận dạng.** Compile không phát hiện chọn sai phép chia.

**Giải.**

1. sum=5,length2.
2. Chia int cho2 được2; ép trước chia được2.5 theo đặc tả trung bình.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `2` rồi `2.5`.
:::

:::
:::example Ví dụ 3 — API nghe hợp lý nhưng không có {level=2 dang=D3}
Phân tích, dự đoán và kiểm tra tình huống api nghe hợp lý nhưng không có.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int[] a = { 2, 3 };

System.out.print(Arrays.average(a));
```

:::solution 
**Nhận dạng.** Ngữ nghĩa tĩnh về API

**Giải.**

1. java.util.Arrays của Java21 không có phương thức average(int[]); cần tự tổng hợp hoặc API đã kiểm thật.
2. javac phải từ chối; sửa nguyên nhân rồi biên dịch lại.

**Kiểm tra.** Bộ kiểm gọi javac và yêu cầu biên dịch thất bại với chẩn đoán tương ứng.

**Đáp số.** Lỗi biên dịch ở mức ngữ nghĩa tĩnh về api.
:::

:::
:::example Ví dụ 4 — Khởi tạo cực trị sai {level=2 dang=D4}
Phân tích, dự đoán và kiểm tra tình huống khởi tạo cực trị sai.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Gợi ý giả định dữ liệu không âm không khớp IPO.

**Giải.**

1. bad bắt đầu0 nên không nhận số âm.
2. good bắt đầu phần tử thật−7 rồi nâng thành−2.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `0` rồi `-2`.
:::

:::
:::example Ví dụ 5 — Giả định ASCII làm lệch yêu cầu {level=2 dang=D5}
Phân tích, dự đoán và kiểm tra tình huống giả định ascii làm lệch yêu cầu.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String name = "Lâm";

System.out.println(name.matches("[A-Za-z]+"));

boolean valid = true;

for (int i = 0; i < name.length(); i++) if (!Character.isLetter(name.charAt(i))) valid =
    false;

System.out.print(valid);
```

:::solution 
**Nhận dạng.** Tên chữ Việt bị loại bởi mẫu chỉ ASCII.

**Giải.**

1. Regex A-Z/a-z không bao gồmâ nênfalse.
2. Kiểm Character.isLetter cho ví dụ Latin tiếng Việt này nhận tất cả ô nêntrue; tên có emoji/combining mark cần đặc tả Unicode riêng.

**Kiểm tra.** Chạy đoạn Java 21 và đối chiếu từng dòng với trạng thái vừa suy ra; kết quả kiểm tự động nằm trong file verify của bài.

**Đáp số.** Output: `false` rồi `true`.
:::

:::
:::example Ví dụ 6 — Khai báo không cấp quyền {level=2 dang=D6}
Sinh viên dùng AI trong Lab1 rồi ghi đầy đủ tool/prompt/test.

:::solution 
**Nhận dạng.** Phải kiểm quy định trước chất lượng kết quả.

**Giải.**

1. Lab1 được syllabus ghi không AI.
2. Khai báo trung thực không biến hoạt động cấm thành được phép.
3. Dùng tài liệu/Java docs/compiler/visualizer theo quy định và tự làm; xử lý việc đã dùng theo hướng dẫn giảng viên.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Bản khai không thay quyền dùng AI; quy định hoạt động vẫn quyết định.
:::

:::
:::example Ví dụ 7 — Ghi bằng chứng sửa gợi ý {level=2 dang=D7}
Trong project được phép, AI gợi ý max=0 nhưng nhóm cần dữ liệu có số âm.

:::solution 
**Nhận dạng.** Cần hồ sơ thể hiện người học kiểm và sửa.

**Giải.**

1. Ghi mục đích:gợi ý tìm max, file Statistics.java và method liên quan.
2. Giữ test[-7,-2] expected−2, actual0 trước sửa.
3. Đổi khởi tạo a[0] với điều kiện không rỗng; kiểm rỗng,1 ô,toàn âm; ghi pass và giải thích.

**Kiểm tra.** Đối chiếu đặc tả, trách nhiệm và bằng chứng nêu trong tình huống; đây là mẫu tự biên soạn, không phải rubric chính thức của giảng viên.

**Đáp số.** Bản khai nêu phần AI ảnh hưởng, test làm sai, nguyên nhân và thay đổi do nhóm chịu trách nhiệm.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** AI nói đã test nên tin ngay. **Đúng:** Yêu cầu/giữ log công cụ và tự chạy lại.
- **Sai:** Có khai báo thì dùng AI trong mọi bài. **Đúng:** Phải được phép trước; khai báo là điều kiện bổ sung.
- **Sai:** AI sinh cả code và expected thì oracle chắc độc lập. **Đúng:** Tính expected từ đặc tả, đối chiếu bằng cách riêng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Compiler / AI explanation | Quy tắc ngôn ngữ và chẩn đoán thực / gợi ý có thể sai. |
| Allowed / correct | Quyền hoạt động / đáp ứng đặc tả. |
| Bias / syntax error | Giả định lệch dữ liệu/yêu cầu / cấu trúc ngôn ngữ sai. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-10-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Kiểm gợi ý | Căn cứ |
|---|---|
| Quyền | Policy hoạt động, CP nhãn mâu thuẫn phải làm rõ |
| API | Tài liệu Java21 + compile thật |
| Logic | IPO + oracle + trace + normal/invalid/boundary |
| Hiểu | Tự dự đoán, giải thích và sửa |
| Khai báo | Tool, purpose, phần ảnh hưởng, test, repair |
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
Mã do AI tạo compile được có chứng minh đúng không?

:::answer Không
Compiler không kiểm đầy đủ yêu cầu nghiệp vụ.
:::

:::
:::quiz Câu 2
Arrays.average tồn tại chắc vì AI đề xuất?

:::answer Không
Tra API phiên bản và biên dịch để xác nhận, không suy từ tên hợp lý.
:::

:::
:::quiz Câu 3
Trung bình int của2 và3 có giữ phần lẻ không?

:::answer Không
5/2 với int cắt phần lẻ; cần chia thực.
:::

:::
:::quiz Câu 4
Workshop được dùng AI theo điều kiện nào?

:::answer Có khai báo và tự kiểm/giải thích
Syllabus cho phép nhưng người học vẫn chịu trách nhiệm.
:::

:::
:::quiz Câu 5
CP3 trong policy có thể tự đồng nhất mọi CP ởS54?

:::answer Không
Các nhãn và mã câu hỏi mâu thuẫn; cần theo hướng dẫn giảng viên.
:::

:::
:::quiz Câu 6
API bịa chỉ là vấn đề chính tả?

:::answer Không
Có thể sai toàn bộ giả định thư viện/phiên bản; phải xác minh hợp đồng tồn tại.
:::

:::

## Nguồn đối chiếu

- [OpenAI: Cách phát triển mô hình nền tảng](https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-foundation-models-are-developed) — Đã mở: học mẫu từ dữ liệu, token và sinh nội dung theo ngữ cảnh.
- [GitHub: Responsible use of agents](https://docs.github.com/en/copilot/responsible-use/agents) — Đã mở: giới hạn, gợi ý sai, bias và trách nhiệm review/test.
- [GitHub: Review AI-generated code](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code) — Đã mở: kiểm chức năng, đúng mục đích, dependencies và lỗi đặc thù AI.
