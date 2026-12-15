---
id: v1-12-2
section: "12.2"
vol: 1
chapter: 12
title: Cross Language Synthesis
titleVi: Thuyết trình và tổng hợp liên ngôn ngữ
sessions: [53]
clo: [CLO1, CLO2]
exams: [WORKSHOP]
tag: core
prereq: [v1-12-1]
next: [v1-13-1]
---

# 12.2 Thuyết trình và tổng hợp liên ngôn ngữ (Cross Language Synthesis)

:::note Phạm vi và lưu ý
Buổi 53: trình bày workshop khoảng 5 phút, có thể trước lớp hoặc theo từng nhóm đi xem sản phẩm. Bài hướng dẫn tự luyện; lịch, tiêu chí chấm điểm và phản hồi chính thức do giảng viên cung cấp. Không suy workshop có đầu điểm riêng từ việc có bài trên website.
:::

## Thử ngay · Canh thời gian cho một phần trình bày

Bạn dành 3 phút cho phần trình diễn ngắn. Đồng hồ đếm theo giây, nên bạn cần đổi phút thành giây. Hãy đoán con số hiện ra trước khi chạy.

```java
public class Main {

    public static void main(String[] args) {
        int n = 3;
        int seconds = n * 60;
        System.out.println("Thoi gian demo: " + seconds + " giay");
    }
}
```

```text
Thoi gian demo: 180 giay
```

1. n giữ số phút: 3. Mỗi phút có 60 giây.
2. seconds nhận 3*60=180. Tên biến cho biết kết quả đang dùng đơn vị giây.
3. Lệnh in nối số 180 vào câu thông báo. Python có thể tính tương tự với `seconds = n * 60`; thuật toán đổi đơn vị không phụ thuộc cách khai báo biến.
4. Đây chỉ là phần trình diễn ngắn để bạn tập canh giờ; thời lượng workshop toàn nhóm vẫn theo lịch giảng viên.

**Thử sửa.** Đổi `int n = 3;` thành `int n = 0;`. Nếu bạn bỏ phần demo và dành 0 phút, đồng hồ cần đếm bao nhiêu giây?

```text
Thoi gian demo: 0 giay
```

0*60 bằng 0 nên kết quả đổi theo đúng đơn vị. Khi thuyết trình, một con số cần gắn với ý nghĩa và phạm vi rõ như vậy; đừng chỉ đưa bảng so sánh mà không giải thích bạn đang so điều gì.

:::summary Bài này giúp bạn làm được gì?
Một bài trình bày dễ hiểu không cần nhồi hết cú pháp lên slide. Chọn một ý chính, chạy một ví dụ nhỏ rồi giải thích người nghe vừa thấy gì. Sau đó so những điều chuyển được giữa các ngôn ngữ với những điều bắt buộc phải kiểm lại.
:::
:::goals Sau bài này, bạn có thể
- Chuẩn bị bài nói khoảng 5 phút có ví dụ chạy và phần hỏi đáp.
- So sánh các ngôn ngữ theo cùng câu hỏi và biết nêu giới hạn.
- Ghi lại góp ý để sửa báo cáo, nguồn và việc phân công dự án.
:::
:::recall Nhớ lại một chút
Bảng Java–Python ở [[v1-12-1]] là nguyên liệu cho bài nói, không phải thứ cần đọc nguyên văn. Cách phân tích bài toán ở [[v1-2-1]]/[[v1-2-3]] giúp bạn giải thích cùng một ý tưởng bằng nhiều cách viết.
:::
:::intuition Hiểu bằng một tình huống gần gũi
Bạn có thể nói “hai ngôn ngữ chia số khác nhau” rất lâu mà người nghe chưa hiểu. Nhưng cho họ đoán -7 chia 3, chạy hai đoạn rồi chỉ ra -2 với -3 sẽ giúp câu chuyện rõ ngay.
:::
:::figure v1-12-2-h1
Bối cảnh, mã chạy và kết luận cần phục vụ cùng một ý chính; không phải đọc toàn bộ bảng cú pháp.
:::

## 1. Chọn một điều muốn người nghe nhớ

:::definition Chọn một điều muốn người nghe nhớ
Ví dụ, ý chính của nhóm là: “cách giải bài toán dùng lại được, nhưng phép chia và kiểu số phải kiểm lại”. Mọi phần trong bài nói nên phục vụ ý đó. Nói ngắn về lịch sử/mục đích, giới thiệu cách phân loại, chọn một cặp mã, chạy và tổng hợp.

Khoảng 5 phút là thời lượng workshop nêu trong buổi 53; tập nói theo lịch cụ thể giảng viên đưa. Mỗi thành viên biết phần mình và biết nó nối với phần trước ra sao. Kịch bản để giúp bạn nói rõ, không phải để học thuộc một đoạn văn khó hiểu.
:::
:::figure v1-12-2-h2
Giữ nguyên yêu cầu và ca thử, rồi mới đổi cách viết giữa các ngôn ngữ.
:::

## 2. Hỏi cùng câu hỏi ở mỗi ngôn ngữ

:::definition Hỏi cùng câu hỏi ở mỗi ngôn ngữ
Muốn so công bằng, hãy dùng cùng các cột: kiểu được kiểm lúc nào, mã chạy qua những bước nào, thường tổ chức theo cách nào và bộ nhớ động do ai quản lý. Đừng hỏi “ngôn ngữ nào tốt nhất” trước khi nêu việc cần làm.

Bảng dưới là phần tổng hợp ở mức khái niệm. C/GCC thường đi qua biên dịch, assembly và liên kết để tạo chương trình native; Java/HotSpot thường dùng bytecode và JVM; CPython có bytecode nội bộ; JavaScript được các engine hiện đại thông dịch và/hoặc JIT. Những mô tả này nói về cách cài đặt thường gặp, không là lời khẳng định mọi cách chạy đều giống nhau.
:::
| Ngôn ngữ / bản cài đặt thường gặp | Hệ kiểu | Thực thi thường gặp | Bộ nhớ động |
|---|---|---|---|
| Java 21 / HotSpot | Tĩnh | javac→bytecode, JVM thông dịch/JIT | GC |
| Python 3 / CPython | Động | mã nguồn→bytecode nội bộ, môi trường thực thi thực thi | Tự động; chi tiết theo bản cài đặt |
| C / GCC, mô hình native thường gặp | Tĩnh | biên dịch/assemble/link→native | Người viết quản lý cấp phát động thủ công |
| JavaScript / engine hiện đại | Động | Engine thông dịch và/hoặc JIT | GC |

JavaScript và Python hỗ trợ nhiều mô hình; C chủ yếu thủ tục/cấu trúc; Java tổ chức mã qua lớp cùng các cấu trúc mệnh lệnh. Bảng là mức khái niệm của workshop, không thêm C/JS vào phạm vi coding PE.

## 3. Giữ ý tưởng, kiểm lại các chi tiết

:::definition Giữ ý tưởng, kiểm lại các chi tiết
Khi đổi ngôn ngữ, bạn vẫn cần biết đầu vào, đầu ra, chia việc nhỏ, chọn nhánh và lặp. Bạn vẫn cần một cách biết kết quả đúng. Những ý tưởng này dùng lại được.

Nhưng cách viết khối lệnh, miền số, ép kiểu, phép chia, so sánh chuỗi, chỉ số âm hay cách giữ bộ nhớ có thể khác. Hãy lập bảng vết theo các giá trị đang có; nó giúp bạn giải thích thuật toán trước khi sa vào từ khóa.
:::

## 4. Chạy ví dụ để người nghe kiểm được

:::definition Chạy ví dụ để người nghe kiểm được
Chọn đoạn mã ngắn, ghi phiên bản, lệnh chạy, đầu vào và kết quả dự kiến. Cho người nghe đoán rồi chạy. Nếu cần một ảnh hoặc kết quả dự phòng khi máy lỗi, hãy nói rõ đó là bản đã chuẩn bị trước, không giả là vừa chạy.

Nguồn nên dẫn tới đúng trang của khái niệm đang nói. Gợi ý AI chưa là bằng chứng: kiểm lại trong tài liệu chính thức và chạy ví dụ. Khi hoạt động cho phép AI, ghi cả việc hỗ trợ làm slide hoặc báo cáo chứ không chỉ mã.
:::

## 5. Biến câu hỏi thành việc sửa được

:::definition Biến câu hỏi thành việc sửa được
Khi được hỏi một chỗ chưa rõ, ghi lại chính câu hỏi và ví dụ cần kiểm. Nhóm có thể bổ sung ca biên, sửa lời phân loại quá mức hoặc đổi nguồn dẫn chưa phù hợp. Báo cáo cuối cần có lịch sử/mục đích, phân loại, bảng đối chiếu đủ hàng, mã đã thử, nguồn, khai báo AI và đóng góp cá nhân.

Sau workshop là dự án nhóm. Chuyển cách làm có bằng chứng sang việc viết ứng dụng: chốt dữ liệu, trách nhiệm lớp và các mốc chức năng chạy được; đừng chỉ phân công ai làm slide nào.
:::

## Quy tắc và vì sao đúng

:::theorem So cùng một việc rồi mới nhận xét khác nhau
**Khi nào dùng được?** Hai phía làm cùng yêu cầu với cùng dữ liệu và tiêu chí. Nếu nói nhanh/chậm, nêu máy, bản phần mềm, thuật toán và cách đo.

**Điều bạn có thể kết luận.** Bạn có thể giải thích điều đã thấy trong phạm vi thí nghiệm. Không tự mở rộng thành “ngôn ngữ này luôn tốt hơn” chỉ từ một ví dụ.

**Thử bỏ một điều kiện xem sao.** So một vòng lặp Python với thư viện Java đã tối ưu trên dữ liệu khác không chứng minh Java luôn nhanh hơn Python. Một đoạn bị tối ưu bỏ hết cũng có thể không đo đúng việc đã nói.
:::
:::proof Vì sao cách này đúng?
Kết quả chịu ảnh hưởng của nhiều thứ ngoài tên ngôn ngữ. Khi giữ cùng yêu cầu và dữ liệu, bạn giảm bớt những thứ đang thay đổi và biết rõ mình quan sát gì. Muốn kết luận rộng hơn thì phải có nhiều bằng chứng hơn.
:::
:::figure v1-12-2-h3
Một lời khẳng định cần phạm vi rõ, nguồn đúng và ví dụ kiểm được.
:::

## Quy trình áp dụng

:::strategy Làm theo thứ tự này
1. Viết một câu về điều chính nhóm muốn giải thích.
2. Chọn các phần nói và người phụ trách; bỏ chữ không giúp người nghe hiểu ví dụ.
3. Tập chạy từ đầu với dữ liệu làm lộ điểm cần so.
4. Ghi câu hỏi và kiểm lại bằng nguồn hoặc mã thay vì đoán cho xong.
5. Sửa báo cáo, hoàn thiện nguồn/khai báo rồi dùng cách phân công ấy cho dự án.
:::
:::figure v1-12-2-h4
Câu hỏi hữu ích dẫn tới một sửa đổi trong báo cáo hoặc ca thử, không chỉ một slide dài thêm.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Chia khoảng 5 phút thành các phần nhỏ {level=1 dang=D1}
Nhóm cần có thời gian giới thiệu, đối chiếu, chạy mã và trả lời.

```text
0:00–0:40 bối cảnh
0:40–1:30 phân loại
1:30–2:50 mapping
2:50–4:00 demo
4:00–5:00 tổng hợp + Q&A
```

:::solution
**Cùng đọc mã.** Cộng thời gian của từng phần để biết kế hoạch có vừa không.

1. 40 giây nói bối cảnh, 50 giây nói phân loại.
2. 80 giây cho đối chiếu và 70 giây cho chạy mã.
3. 60 giây cuối để tổng hợp và hỏi đáp.
4. Tổng là 300 giây, tức 5 phút; tập với đồng hồ vì chuyển slide cũng mất thời gian.

**Tự đối chiếu.** Đây là cách tự tập, không thay lịch giảng viên. Kiểm lại tổng trước khi nhận kịch bản là vừa.

**Đáp số.** Kịch bản 300 giây gồm cả tổng hợp/hỏi đáp.
:::

:::
:::example Ví dụ 2 — Cho người nghe biết kết quả cần có trước {level=1 dang=D2}
Ta dùng tổng 1..4 để minh họa một ý tưởng chung.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int total = 0;

for (int i = 1; i <= 4; i++) total += i;

System.out.print(total);
```

:::solution
**Cùng đọc mã.** Đừng chỉ chạy rồi coi số đang hiện là đáp án đúng.

1. Cộng tay 1+2+3+4 để có kết quả dự kiến 10.
2. Java duyệt đủ bốn số và tích lũy tổng.
3. Nếu dùng Python, range(1,5) phải cho cùng những số ấy.

**Tự đối chiếu.** Đặt số chạy ra cạnh số 10 đã tính trước; người nghe thấy được bạn đang kiểm gì.

**Đáp số.** `10`.
:::

:::
:::example Ví dụ 3 — Trả lời về phép chia âm {level=2 dang=D3}
Người nghe hỏi -8/3 và -8%3 trong Java cho gì.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(-8 / 3);

System.out.print(-8 % 3);
```

:::solution
**Cùng đọc mã.** Lần theo quy tắc chia int về 0, rồi tìm phần dư.

1. Thương là -2, không phải -3.
2. Lấy -8 trừ (-2)*3 được dư -2.
3. Kiểm ngược: (-2)*3+(-2)=-8.

**Tự đối chiếu.** Đẳng thức khôi phục số ban đầu giúp bạn giải thích thay vì chỉ nhớ kết quả in ra.

**Đáp số.** Thương `-2`, dư `-2`.
:::

:::
:::example Ví dụ 4 — Sửa một câu nói quá tuyệt đối {level=2 dang=D4}
Slide đang ghi “Python không biên dịch, Java chỉ biên dịch”. Cần sửa thế nào?

```text
Claim cũ: Python không có compiler.
Claim sửa: pipeline phụ thuộc implementation; CPython có bước dịch bytecode.
Giới hạn: bytecode CPython không là hợp đồng ổn định giữa mọi phiên bản.
```

:::solution
**Cùng đọc mã.** Phân biệt tên ngôn ngữ với phần mềm đang thực hiện nó.

1. Tra CPython: nó có bước dịch sang bytecode nội bộ.
2. Tra Java: javac tạo bytecode, JVM có thể thông dịch/JIT.
3. Sửa câu nói thành mô tả quy trình thường gặp, kèm tên bản cài đặt và giới hạn.

**Tự đối chiếu.** Nguồn của Python dis còn nói bytecode là chi tiết cài đặt, không bảo đảm cố định qua mọi phiên bản.

**Đáp số.** “CPython thường dịch sang bytecode nội bộ rồi thực thi; javac tạo bytecode cho JVM, có thể thông dịch/JIT.”
:::

:::
:::example Ví dụ 5 — Chọn ngôn ngữ theo bối cảnh {level=2 dang=D5}
Nhóm làm một đoạn xử lý dữ liệu nhỏ, chạy nội bộ. Cần cân nhắc gì?

```text
Bối cảnh: xử lý dữ liệu nhỏ, chạy nội bộ.
Ưu tiên: phát triển nhanh, người dùng biết Python.
Chọn thử: Python; đo lại nếu thời gian chạy thành ràng buộc.
Không kết luận: Python luôn nhanh hơn / luôn tốt hơn Java.
```

:::solution
**Cùng đọc mã.** Bắt đầu từ người dùng và yêu cầu thật, không bắt đầu từ một bảng xếp hạng.

1. Hỏi nhóm biết công cụ nào, cần thư viện gì và triển khai ở đâu.
2. Python có thể thuận tiện để thử nhanh; Java có thể phù hợp hơn với nền tảng và môi trường thực thi sẵn có của nhóm.
3. Nếu chưa đo tốc độ thì không bịa số benchmark.

**Tự đối chiếu.** Quyết định tốt có lý do liên quan bài toán và nói rõ điều chưa kiểm.

**Đáp số.** Quyết định có tiêu chí và giới hạn, không tuyên bố một ngôn ngữ thắng mọi tác vụ.
:::

:::
:::example Ví dụ 6 — Góp ý để nhóm khác sửa được {level=2 dang=D6}
Một nhóm chỉ nói ưu điểm của ngôn ngữ mà chưa nói điều gì có thể làm code sai.

```text
FB01: thiếu giới hạn về số nguyên/kiểu động.
Đề nghị: thêm case -7 chia3 và lỗi int+str.
FB02: chưa nêu implementation; đổi Python thành CPython khi nói bytecode.
```

:::solution
**Cùng đọc mã.** Hỏi bằng một dữ liệu nhỏ sẽ hữu ích hơn nhận xét mơ hồ.

1. Đề nghị thêm ví dụ chia số âm hoặc lỗi cộng số với chuỗi.
2. Hỏi list có alias thì sửa qua tên này có được nhìn thấy qua tên kia không.
3. Nhóm nhận góp ý chạy lại và sửa bảng kết luận.

**Tự đối chiếu.** Xem báo cáo cuối có ví dụ và nguồn được bổ sung thật, không chỉ có câu “đã tiếp thu”.

**Đáp số.** góp ý chuyển thành mục sửa rõ ràng.
:::

:::
:::example Ví dụ 7 — Chuyển từ workshop sang dự án {level=2 dang=D7}
Nhóm đã có bảng đối chiếu, giờ phải viết ứng dụng Java.

```text
Model: phiên học (topic, minutes).
Service: thêm, tìm, tổng phút.
UI: đọc lệnh và in kết quả.
Mỗi mốc: source biên dịch + test + người chịu trách nhiệm.
```

:::solution
**Cùng đọc mã.** Dùng lại cách chia việc có đầu ra nhìn được.

1. Giữ thói quen chốt đầu vào, đầu ra và các ca thử.
2. Chọn lớp dữ liệu phiên học, lớp quản lý và phần đọc/in console.
3. Mỗi mốc có mã biên dịch, ca thử và một người giải thích được phần mình.

**Tự đối chiếu.** Đối chiếu với [[v1-9-3]] và [[v1-13-3]]; không tự thêm phần trăm điểm workshop vào bảng chấm.

**Đáp số.** Kế hoạch dự án có trách nhiệm và giao thức, không chỉ phân công slide.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Dễ nhầm ở đâu?
- **Cách dễ sai:** Một ví dụ chạy nhanh là bằng chứng ngôn ngữ luôn nhanh.
  **Cách nên làm:** Nêu phạm vi, dữ liệu và cách đo; muốn so tốc độ cần thiết kế kiểm riêng.
- **Cách dễ sai:** Đọc hết slide mà không giải thích đoạn mã.
  **Cách nên làm:** Cho người nghe đoán, chạy và lần theo kết quả.
- **Cách dễ sai:** Gặp câu hỏi chưa biết thì đoán chắc.
  **Cách nên làm:** Ghi lại điều cần kiểm, tra nguồn hoặc thử mã rồi trả lời có căn cứ.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| điều khẳng định / bằng chứng | Điều khẳng định / căn cứ kiểm được. |
| Nguyên lý / ký pháp | IPO, phân rã, hợp đồng / từ khóa, dấu và thụt lề. |
| So sánh / xếp hạng | Khác theo tiêu chí / tốt nhất phụ thuộc bối cảnh. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-1]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thành phần báo cáo | Cửa kiểm |
|---|---|
| Lịch sử/mục đích | Nguồn chính thức |
| Phân loại | Các trục độc lập, nêu bản cài đặt |
| Mapping | Đủ hàng, đoạn mã ngắn chạy thật |
| Demo | dữ liệu đầu vào + kết quả dự kiến + kết quả thực tế + phiên bản |
| Tổng hợp | Phần chuyển được và phần phải kiểm lại |
| Bàn giao | Sources, khai báo việc dùng AI, đóng góp và việc tiếp theo |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| presentation | thuyết trình |
| synthesis | tổng hợp |
| central điều khẳng định | thông điệp chính |
| bằng chứng | bằng chứng |
| benchmark | đo so sánh hiệu năng |
| peer góp ý | phản hồi chéo |

## Tự kiểm tra

:::quiz Câu 1
40+50+80+70+60 giây có vừa 5 phút không?
:::answer Có, 300 giây
Có: tổng 300 giây và 300/60=5 phút. Vẫn phải tập vì thao tác chuyển phần cũng tốn thời gian.
:::
:::
:::quiz Câu 2
C và Java đều kiểm kiểu tĩnh thì có quản lý bộ nhớ giống nhau không?
:::answer Không
Không. Đây là hai câu hỏi khác nhau; mô hình C cơ bản quản lý cấp phát động thủ công, còn Java có GC.
:::
:::
:::quiz Câu 3
Có thể nói JavaScript chỉ dùng trong trình duyệt không?
:::answer Không
Không. Có môi trường chạy ngoài trình duyệt; mô tả ứng dụng phải đúng phạm vi chứ không tuyệt đối hóa.
:::
:::
:::quiz Câu 4
Máy lỗi khi demo: có được dùng kết quả dự phòng không?
:::answer Có
Có nếu nói rõ đó là kết quả đã chuẩn bị. Bạn vẫn cần giải thích mã và dữ liệu, không giả đó là lần chạy trực tiếp.
:::
:::
:::quiz Câu 5
Điều gì thường dùng lại được khi học ngôn ngữ mới?
:::answer IPO, phân rã, hợp đồng và kiểm thử
Cách chốt đầu vào/đầu ra, chia việc, viết hợp đồng và kiểm kết quả. Cú pháp hay quy tắc kiểu vẫn phải học lại cho đúng.
:::
:::
:::quiz Câu 6
Dùng AI hỗ trợ slide trong hoạt động được phép có cần khai báo không?
:::answer Có nếu đã dùng trong hoạt động được phép
Có. Việc hỗ trợ không chỉ tính ở phần mã; nguồn dẫn và trách nhiệm giải thích vẫn thuộc nhóm.
:::
:::

## Nguồn đối chiếu

- [Python FAQ](https://docs.python.org/3/faq/general.html) — Đã mở mục Python là gì và mục đích sử dụng.
- [Python History and License](https://docs.python.org/3/license.html) — Đã mở lịch sử và giấy phép.
- [Python dis](https://docs.python.org/3/library/dis.html) — Đã mở chú thích bytecode là chi tiết cài đặt CPython.
- [Python Execution Model](https://docs.python.org/3/reference/executionmodel.html) — Đã mở name binding và execution frame.
- [Oracle 21 HotSpot](https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html) — Đã mở giải thích tối ưu môi trường thực thi/tiered compilation.
- [GCC: Overall Options](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html) — Đã mở các bước tiền xử lý, biên dịch, assembly và liên kết.
- [MDN: JavaScript Introduction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction) — Đã mở giới thiệu JavaScript: kiểu động, thông dịch/JIT, mô hình lập trình.
- [MDN: Memory Management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) — Đã mở quản lý bộ nhớ tự động và khái niệm reachable.
