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
Buổi 53: trình bày workshop khoảng 5 phút, có thể theo sân khấu hoặc gallery-walk. Bài hướng dẫn tự luyện; lịch, rubric và phản hồi chính thức do giảng viên cung cấp. Không suy workshop có đầu điểm riêng từ việc có bài trên website.
:::
:::summary Tóm tắt 1 phút
Thuyết trình workshop cần biến bảng ánh xạ thành lập luận có thể kiểm chứng. Chọn một thông điệp chính, chạy một ví dụ làm lộ khác biệt rồi tổng hợp những nguyên lý chuyển được giữa các ngôn ngữ. Báo cáo cuối gồm phân loại, mapping, nguồn, khai báo AI và trả lời được câu hỏi về snippet của nhóm.
:::
:::goals Học xong làm được
- Tổ chức bài nói khoảng 5 phút có demo và thời gian hỏi đáp.
- Xây bảng so sánh liên ngôn ngữ theo cùng tiêu chí, có giới hạn implementation.
- Giải thích phần bất biến của thuật toán và khác biệt kiểu/dịch/bộ nhớ.
- Dùng phản hồi chéo để sửa báo cáo và chuẩn bị chuyển sang dự án nhóm.
:::
:::recall Dùng lại kiến thức
Bảng Java–Python đầy đủ ở [[v1-12-1]]; IPO và mã giả ở [[v1-2-1]]/[[v1-2-3]].
:::
:::intuition Bức tranh lớn
Một slide nhiều cú pháp không tự chứng minh bạn hiểu ngôn ngữ. Một input âm làm hai phép chia ra khác nhau có thể truyền đạt rõ hơn: khán giả thấy dự đoán, output và nguyên nhân thay vì chỉ nghe nhãn phân loại.
:::
:::figure v1-12-2-h1
Mỗi phần phải đóng góp vào một thông điệp chính; không đọc lại toàn bộ bảng cú pháp.
:::

## 1. Thông điệp và cấu trúc trình bày

:::definition Thông điệp và cấu trúc trình bày
**Thông điệp chính (central claim)** là điều người nghe nên nhớ, ví dụ “nguyên lý giải bài toán chuyển được, ngữ nghĩa toán tử phải kiểm lại”. Bài khoảng 5 phút nên dành phần ngắn cho lịch sử/mục đích, phân loại, một mapping tiêu biểu, demo và kết luận/trao đổi. Mỗi thành viên nắm phần của mình và hiểu luồng chung. Kịch bản là công cụ luyện, không thay lịch của giảng viên.
:::
:::figure v1-12-2-h2
Đặc tả và test là cầu nối; cùng tên toán tử không đủ bảo đảm tương đương.
:::

## 2. Bảng tổng hợp dùng cùng trục

:::definition Bảng tổng hợp dùng cùng trục
So sánh theo trục độc lập: hệ kiểu, quy trình dịch thường gặp, paradigm và quản lý bộ nhớ. Chỉ so implementation cụ thể khi nói về JIT hoặc giấy phép; không gọi tên ngôn ngữ là một chương trình mã nguồn mở/đóng duy nhất.
:::
| Ngôn ngữ / implementation thường gặp | Hệ kiểu | Thực thi thường gặp | Bộ nhớ động |
|---|---|---|---|
| Java 21 / HotSpot | Tĩnh | javac→bytecode, JVM thông dịch/JIT | GC |
| Python 3 / CPython | Động | Source→bytecode nội bộ, runtime thực thi | Tự động; chi tiết theo implementation |
| C / GCC, mô hình native thường gặp | Tĩnh | Compile/assemble/link→native | Người viết quản lý cấp phát động thủ công |
| JavaScript / engine hiện đại | Động | Engine thông dịch và/hoặc JIT | GC |

JavaScript và Python hỗ trợ nhiều mô hình; C chủ yếu thủ tục/cấu trúc; Java tổ chức mã qua lớp cùng các cấu trúc mệnh lệnh. Bảng là mức khái niệm của workshop, không thêm C/JS vào phạm vi coding PE.

## 3. Những gì chuyển được và những gì phải kiểm

:::definition Những gì chuyển được và những gì phải kiểm
IPO, phân rã, lựa chọn, lặp, bất biến và hợp đồng vẫn là cách suy nghĩ chung. Cú pháp block, miền số, ép kiểu, truthiness, phép chia, so sánh, index âm, truyền giá trị và vòng đời bộ nhớ có thể khác. Không dịch từng dòng trước khi chốt cùng đặc tả. Trace table theo trạng thái khái niệm giúp tách thuật toán khỏi ký pháp.
:::

## 4. Demo và nguồn đáng tin

:::definition Demo và nguồn đáng tin
Demo nhỏ phải chạy sạch từ đầu, ghi phiên bản/lệnh, input/expected/actual. Chuẩn bị output văn bản dự phòng để vẫn giải thích được nếu máy gặp sự cố, nhưng không giả ảnh dự phòng là kết quả chạy trực tiếp. Nguồn nên trỏ trang đúng khái niệm; kiểm chéo phát biểu lớn, không dẫn một blog cho toàn bộ ngôn ngữ. AI có thể giúp gợi ý nhưng nguồn chính thức và chạy mã mới là căn cứ.
:::

## 5. Phản hồi, tổng hợp và bàn giao dự án

:::definition Phản hồi, tổng hợp và bàn giao dự án
Phiếu phản hồi nêu claim nào chưa rõ, ví dụ nào cần biên, source nào chưa đúng và câu hỏi tiếp theo. Nhóm cập nhật bảng tổng hợp và báo cáo sau hỏi đáp. Hồ sơ cuối gồm lịch sử/mục đích, phân loại, mapping đủ hàng, snippet có test, danh sách nguồn, AI declaration và đóng góp cá nhân. Chuyển sang Project: chốt trách nhiệm lớp, giao thức và milestones thay vì chỉ chia slide.
:::

## Quy tắc và vì sao đúng

:::theorem So sánh công bằng cần cùng tác vụ và cùng tiêu chí
**Điều kiện.** Các phía dùng cùng đặc tả, dữ liệu và tiêu chí; khi nói hiệu năng nêu môi trường, implementation và cách đo.

**Kết luận.** Có thể diễn giải khác biệt quan sát trong phạm vi thử nghiệm; không suy ra ngôn ngữ luôn tốt hơn chỉ từ một demo nhỏ.

**Nếu bỏ điều kiện.** So một vòng lặp Python với thư viện Java tối ưu trên input khác không chứng minh Java luôn nhanh hơn Python. Một snippet được tối ưu hết cũng không đo công việc đã tuyên bố.
:::
:::proof Giải thích quy tắc
Kết quả chịu tác động của thuật toán, cài đặt và điều kiện chạy. Giữ tiêu chí và dữ liệu giúp cô lập khác biệt đang nghiên cứu; còn tổng quát hóa cần bằng chứng rộng hơn.
:::
:::figure v1-12-2-h3
Ba phần hỗ trợ lẫn nhau: source cho quy tắc, chạy mã cho ví dụ và claim có giới hạn.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Chọn một claim và các tiêu chí mà nhóm sẽ bảo vệ.
2. Viết kịch bản ngắn có phân vai; bỏ chữ không phục vụ claim.
3. Tập demo từ đầu với input có thể làm lộ khác biệt.
4. Thu câu hỏi/phản hồi, ghi điều cần sửa thay vì tranh luận thiếu bằng chứng.
5. Nộp báo cáo cuối có nguồn/AI/test và lập kế hoạch dự án tiếp theo.
:::
:::figure v1-12-2-h4
Dùng câu hỏi để sửa artifact, không chỉ thêm slide dài hơn.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Phân bổ bài nói khoảng 5 phút {level=1 dang=D1}
Nhóm cần kịch bản có chỗ cho demo và câu hỏi.

```text
0:00–0:40 bối cảnh
0:40–1:30 phân loại
1:30–2:50 mapping
2:50–4:00 demo
4:00–5:00 tổng hợp + Q&A
```

:::solution 
**Nhận dạng.** Nhóm cần kịch bản có chỗ cho demo và câu hỏi.

**Giải.**

1. Dành 40 giây cho mục đích/lịch sử, 50 giây cho phân loại.
2. Dành 80 giây cho mapping, 70 giây demo, 60 giây tổng hợp và Q&A.
3. Tổng 300 giây là 5 phút; tập nói để bảo đảm phần chuyển slide không nuốt demo.

**Kiểm tra.** Kiểm tổng thời lượng bằng Java; đây là gợi ý luyện, giảng viên có thể đổi lịch.

**Đáp số.** Kịch bản 300 giây gồm cả tổng hợp/Q&A.
:::

:::
:::example Ví dụ 2 — Demo có oracle trước {level=1 dang=D2}
Chọn tổng 1..4 làm ví dụ nguyên lý chung.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int total = 0;

for (int i = 1; i <= 4; i++) total += i;

System.out.print(total);
```

:::solution 
**Nhận dạng.** Chọn tổng 1..4 làm ví dụ nguyên lý chung.

**Giải.**

1. Expected 10 được tính độc lập từ 1+2+3+4.
2. Chạy Java; nhóm Python dùng range(1, 5) để cùng tác vụ.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** `10`.
:::

:::
:::example Ví dụ 3 — Trả lời câu hỏi về input âm {level=2 dang=D3}
Giải thích vì sao Java không cho floor khi chia int.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println(-8 / 3);

System.out.print(-8 % 3);
```

:::solution 
**Nhận dạng.** Giải thích vì sao Java không cho floor khi chia int.

**Giải.**

1. Java cắt thương về 0 nên q=-2.
2. r=-8−(-2×3)=-2; q×3+r khôi phục-8.

**Kiểm tra.** Đã đặt expected từ phân tích trước; bộ kiểm chạy Java 21 và Python 3 riêng rồi đối chiếu output.

**Đáp số.** Thương `-2`, dư `-2`.
:::

:::
:::example Ví dụ 4 — Sửa claim quá mức {level=2 dang=D4}
Một slide ghi “Python không biên dịch, Java chỉ biên dịch”.

```text
Claim cũ: Python không có compiler.
Claim sửa: pipeline phụ thuộc implementation; CPython có bước dịch bytecode.
Giới hạn: bytecode CPython không là hợp đồng ổn định giữa mọi phiên bản.
```

:::solution 
**Nhận dạng.** Một slide ghi “Python không biên dịch, Java chỉ biên dịch”.

**Giải.**

1. Đối chiếu tài liệu CPython bytecode và Java JVM/JIT.
2. Tách ngôn ngữ khỏi implementation.
3. Sửa slide để mô tả quy trình thường gặp thay vì mệnh đề tuyệt đối.

**Kiểm tra.** Kiểm nguồn Python dis và tài liệu JVM/HotSpot, không dựa vào tên file .py/.class.

**Đáp số.** “CPython thường dịch sang bytecode nội bộ rồi thực thi; javac tạo bytecode cho JVM, có thể thông dịch/JIT.”
:::

:::
:::example Ví dụ 5 — Đánh giá điểm mạnh cho một bối cảnh {level=2 dang=D5}
Chọn công cụ cho script xử lý dữ liệu lớp học.

```text
Bối cảnh: xử lý dữ liệu nhỏ, chạy nội bộ.
Ưu tiên: phát triển nhanh, người dùng biết Python.
Chọn thử: Python; đo lại nếu thời gian chạy thành ràng buộc.
Không kết luận: Python luôn nhanh hơn / luôn tốt hơn Java.
```

:::solution 
**Nhận dạng.** Chọn công cụ cho script xử lý dữ liệu lớp học.

**Giải.**

1. Tiêu chí: thời gian làm mẫu, thư viện có sẵn, dữ liệu và môi trường triển khai.
2. Python thuận tiện script và hệ thư viện; Java phù hợp khi nhóm có nền tảng Java/runtime ổn định.
3. Nếu chưa có benchmark thì không đưa con số tốc độ giả.

**Kiểm tra.** Người nghe kiểm xem các tiêu chí có liên quan yêu cầu và claim có source hoặc evidence.

**Đáp số.** Quyết định có tiêu chí và giới hạn, không tuyên bố một ngôn ngữ thắng mọi tác vụ.
:::

:::
:::example Ví dụ 6 — Phản hồi chéo có ích {level=2 dang=D6}
Nhận xét một nhóm chỉ trình bày ưu điểm.

```text
FB01: thiếu giới hạn về số nguyên/kiểu động.
Đề nghị: thêm case -7 chia3 và lỗi int+str.
FB02: chưa nêu implementation; đổi Python thành CPython khi nói bytecode.
```

:::solution 
**Nhận dạng.** Nhận xét một nhóm chỉ trình bày ưu điểm.

**Giải.**

1. Ghi thiếu trục memory/typing và yêu cầu bổ sung ví dụ biên.
2. Nêu câu hỏi cụ thể: list có alias thì mutation lan thế nào?
3. Nhóm chạy phản ví dụ rồi cập nhật bảng nguồn và giới hạn.

**Kiểm tra.** Kiểm báo cáo cuối có hàng bổ sung và test minh họa, không chỉ ghi “đã tiếp thu”.

**Đáp số.** Feedback chuyển thành mục sửa rõ ràng.
:::

:::
:::example Ví dụ 7 — Bàn giao workshop sang dự án {level=2 dang=D7}
Nhóm đã có mapping nhưng cần bắt đầu app Java nhiều lớp.

```text
Model: phiên học (topic, minutes).
Service: thêm, tìm, tổng phút.
UI: đọc lệnh và in kết quả.
Mỗi mốc: source biên dịch + test + người chịu trách nhiệm.
```

:::solution 
**Nhận dạng.** Nhóm đã có mapping nhưng cần bắt đầu app Java nhiều lớp.

**Giải.**

1. Giữ IPO/test chung như nguyên lý đã học.
2. Chọn miền dữ liệu, lớp model, lớp quản lý và consoleUI.
3. Chia milestone theo chức năng chạy được, mỗi thành viên có evidence mã/test.

**Kiểm tra.** Đối chiếu yêu cầu nhóm với [[v1-9-3]] và [[v1-13-3]]; không tự gán workshop thành phần trăm mới.

**Đáp số.** Kế hoạch dự án có trách nhiệm và giao thức, không chỉ phân công slide.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Một demo nhanh chứng minh ngôn ngữ luôn nhanh. **Đúng:** Nêu workload/implementation và giới hạn; benchmark cần thiết kế riêng.
- **Sai:** Đọc slide thay chạy và giải thích snippet. **Đúng:** Cho khán giả dự đoán, chạy, đối chiếu.
- **Sai:** Không hiểu câu hỏi thì bịa ngay. **Đúng:** Ghi lại điều cần kiểm và trả lời có nguồn sau.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Claim / evidence | Điều khẳng định / căn cứ kiểm được. |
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
| Phân loại | Các trục độc lập, nêu implementation |
| Mapping | Đủ hàng, snippet chạy thật |
| Demo | Input + expected + actual + phiên bản |
| Tổng hợp | Phần chuyển được và phần phải kiểm lại |
| Bàn giao | Sources, AI declaration, đóng góp và việc tiếp theo |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| presentation | thuyết trình |
| synthesis | tổng hợp |
| central claim | thông điệp chính |
| evidence | bằng chứng |
| benchmark | đo so sánh hiệu năng |
| peer feedback | phản hồi chéo |

## Tự kiểm tra

:::quiz Câu 1
Kịch bản 40+50+80+70+60 giây có đúng 5 phút không?

:::answer Có, 300 giây
Cộng các phần rồi chia 60; không bỏ thời gian demo.
:::

:::
:::quiz Câu 2
C và Java đều kiểu tĩnh thì có cùng mô hình bộ nhớ không?

:::answer Không
Kiểm kiểu và quản lý bộ nhớ là hai trục; C cấp phát động thủ công trong mô hình cơ bản, Java có GC.
:::

:::
:::quiz Câu 3
JavaScript chỉ dùng trên trình duyệt có phải claim đủ chính xác không?

:::answer Không
Có runtime ngoài trình duyệt; mô tả ứng dụng phải nêu bối cảnh, tránh giới hạn tuyệt đối.
:::

:::
:::quiz Câu 4
Nếu demo trực tiếp lỗi môi trường, có thể dùng output dự phòng và nói rõ không?

:::answer Có
Minh bạch đây là kết quả chuẩn bị trước và vẫn giải thích input/output; không giả là live run.
:::

:::
:::quiz Câu 5
Điều gì chuyển được tốt giữa ngôn ngữ?

:::answer IPO, phân rã, hợp đồng và kiểm thử
Cú pháp và chi tiết kiểu có thể đổi, nhưng phương pháp giải quyết vấn đề vẫn áp dụng.
:::

:::
:::quiz Câu 6
Báo cáo cuối có cần ghi AI dùng cho slide không?

:::answer Có nếu đã dùng trong hoạt động được phép
Khai báo không chỉ dành cho source code; nguồn và trách nhiệm vẫn thuộc nhóm.
:::

:::

## Nguồn đối chiếu

- [Python FAQ](https://docs.python.org/3/faq/general.html) — Đã mở mục Python là gì và mục đích sử dụng.
- [Python History and License](https://docs.python.org/3/license.html) — Đã mở lịch sử và giấy phép.
- [Python dis](https://docs.python.org/3/library/dis.html) — Đã mở chú thích bytecode là chi tiết cài đặt CPython.
- [Python Execution Model](https://docs.python.org/3/reference/executionmodel.html) — Đã mở name binding và execution frame.
- [Oracle 21 HotSpot](https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html) — Đã mở giải thích tối ưu runtime/tiered compilation.
- [GCC: Overall Options](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html) — Đã mở các bước tiền xử lý, biên dịch, assembly và liên kết.
- [MDN: JavaScript Introduction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction) — Đã mở giới thiệu JavaScript: kiểu động, thông dịch/JIT, mô hình lập trình.
- [MDN: Memory Management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) — Đã mở quản lý bộ nhớ tự động và khái niệm reachable.
