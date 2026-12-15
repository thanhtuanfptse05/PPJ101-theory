---
id: v1-4-4
section: "4.4"
vol: 1
chapter: 4
title: Branch Testing and Debugging
titleVi: Kiểm thử biên và sửa lỗi rẽ nhánh
sessions: [21]
clo: [CLO4, CLO10]
exams: [PT2, PE]
tag: core
prereq: [v1-4-3]
next: [v1-5-1]
---

# 4.4 Kiểm thử biên và sửa lỗi rẽ nhánh (Branch Testing and Debugging)

## Thử ngay · Vì sao đủ 18 tuổi mà vẫn bị từ chối?

Quy định cho vào cửa từ 18 tuổi. Một bạn viết dấu> thay vì>=. Đoạn kiểm nhỏ dưới đây có bắt được lỗi đó không?

```java
public class Main {

    public static void main(String[] args) {
        int age = 18;
        boolean expected = age >= 18;
        boolean actual = age > 18;
        System.out.println("Mong doi: " + expected);
        System.out.println("Thuc te: " + actual);
        System.out.println("Khop: " + (expected == actual));
    }
}
```

```text
Mong doi: true
Thuc te: false
Khop: false
```

1. `expected` là câu trả lời đúng theo quy định: 18>=18 cho true.
2. `actual` dùng dòng đang viết sai: 18>18 cho false.
3. So hai kết quả cho false, nên ta thấy có lỗi.
4. Lỗi này chỉ nằm ở mốc 18; không phải chương trình luôn sai với mọi tuổi.

**Thử sửa.** Đổi `int age = 18;` thành `int age = 19;`. Ở tuổi 19, lỗi có còn hiện ra không?

```text
Mong doi: true
Thuc te: true
Khop: true
```

Ở tuổi 19, cả>18 lẫn>=18 đều đúng nên test không còn chỉ ra lỗi. Đây là lý do chỉ thử một số “bình thường” chưa đủ; cần thử ngay mốc đổi hành vi.

:::summary Tóm tắt 1 phút
Kiểm thử bắt đầu bằng câu hỏi: “Với dữ liệu này, đúng ra phải được gì?”. Sau đó mới chạy chương trình và so với kết quả thật. Bài này giúp bạn chọn dữ liệu thường, dữ liệu sai và dữ liệu ngay sát mốc; từ một test trượt, bạn tìm nguyên nhân rồi kiểm lại sau sửa.
:::

:::goals Học xong làm được
- Viết được một ca kiểm có input, kết quả đúng và kết quả thật.
- Chọn được các số nằm dưới, đúng tại và trên mốc.
- Ghi lại lỗi, cách sửa và kết quả chạy lại để người khác kiểm được.
:::

:::recall Dùng lại kiến thức
Bạn đã biết if ở [[v1-4-2]] và switch ở [[v1-4-3]]. Bây giờ ta kiểm xem các nhánh ấy làm đúng yêu cầu hay chưa.
:::

:::intuition Bức tranh lớn
Nếu cửa mở từ 18 tuổi, thử 25 tuổi thấy vào được chưa nói nhiều về dấu>=. Tuổi 17,18,19 mới dễ phân biệt “lớn hơn 18” với “từ 18 trở lên”. Hãy viết câu trả lời đúng từ quy định trước, đừng lấy output của mã đang nghi sai làm đáp án.
:::

:::figure v1-4-4-h1
Quy định là nguồn của expected; chương trình chỉ cung cấp actual.
:::

## 1. Ca kiểm thử và oracle

:::definition Ca kiểm thử và oracle
Một ca kiểm thử (test case) ghi rõ dữ liệu vào, điều kiện sử dụng, kết quả mong đợi, kết quả thực tế và đạt/trượt. Ví dụ: tuổi 18, mong được vào, thực tế bị từ chối, nên trượt. Căn cứ chọn đáp án đúng gọi là test oracle: có thể là quy định, phép tính tay hoặc cách tính đối chiếu độc lập. Chép actual sang expected sẽ làm test mất tác dụng.
:::

:::figure v1-4-4-h2
Ba nhóm khác nhau: dữ liệu sai, chưa đủ tuổi, đủ tuổi.
:::

## 2. Phân hoạch tương đương và biên

:::definition Phân hoạch tương đương và biên
Hãy nhóm tuổi thành các vùng cần xử lý: âm; 0..17; 18..120; trên 120. Chọn một số đại diện mỗi vùng rồi thử sát các mốc. Cách nhóm các dữ liệu dự kiến xử lý giống nhau gọi là phân hoạch tương đương (equivalence partitioning). Với mốc 18 nguyên, thử 17,18,19. Nếu nhập chữ thay số, còn phải kiểm ở bước đọc input; hàm nhận int không tự thấy lỗi chữ ấy.
:::

## 3. Phủ nhánh và điều kiện

:::definition Phủ nhánh và điều kiện
Bạn có thể thử 17 và 19 để đi qua cả nhánh từ chối lẫn cho vào. Như vậy đã phủ hai nhánh, nhưng vẫn bỏ sót lỗi tại 18. Độ phủ nhánh (branch coverage) cho biết đường nào đã chạy, không cho biết đáp án có đúng không. Với a&&b, đi qua true/false của if cũng chưa chắc đã thử từng phần a, b và đủ cách ghép chúng.
:::

## 4. Debug bằng giả thuyết và hồi quy

:::definition Debug bằng giả thuyết và hồi quy
Khi test trượt, hãy giữ lại dữ liệu gây lỗi. Chạy lại để chắc chắn tái hiện được, xem biến và đường đi, rồi đoán một nguyên nhân cụ thể như “dùng> thay>=”. Sửa đúng chỗ đó, chạy lại test lỗi rồi các test cũ. Việc chạy lại các hành vi đã đúng gọi là kiểm thử hồi quy (regression testing). Nhật ký nên có phiên bản mã, input, expected, actual, giả thuyết, sửa gì và kết quả sau sửa.
:::

## Điều cần nhớ khi viết mã

:::theorem Một test sai đã đủ chỉ ra điều cần sửa
**Cần thỏa những gì?** Đáp án mong đợi được lấy đúng từ yêu cầu; dữ liệu test thuộc phần mà chương trình cam kết xử lý.

**Khi đó điều gì xảy ra?** Nếu actual khác expected, bản mã hiện tại chưa làm đúng yêu cầu đó. Nhiều test đạt là bằng chứng hữu ích, nhưng chưa chứng minh mọi dữ liệu đều đúng.

**Nếu viết khác đi.** Nếu bạn tự viết expected sai hoặc đưa dữ liệu ngoài hợp đồng mà không nói rõ, chưa thể kết luận mã sai chỉ từ sự khác nhau ấy.
:::

:::proof Giải thích quy tắc
Lời hứa của chương trình là “dữ liệu hợp lệ nào cũng được xử lý đúng”. Một dữ liệu hợp lệ bị xử lý sai đã bác bỏ lời hứa ấy. Ngược lại, vài dữ liệu đúng không thay cho mọi dữ liệu chưa thử.
:::

:::figure v1-4-4-h3
Test tuổi 18 nối trực tiếp tới lỗi dấu>; bản sửa phải giữ tuổi 17 vẫn bị từ chối.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Viết yêu cầu ngắn gọn và tự tính expected trước khi chạy.
2. Chia dữ liệu thành các nhóm và ghi những mốc cần thử.
3. Chạy từng ca, lưu actual cùng expected.
4. Với ca trượt, theo dõi biến và nêu một nguyên nhân có thể kiểm tra.
5. Sửa rồi chạy lại ca trượt và toàn bộ các ca cũ; lưu cả kết quả trước/sau.
:::

:::figure v1-4-4-h4
Đã đi qua mọi nhánh vẫn cần xem kết quả và các mốc bị bỏ sót.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Test biên đủ tuổi {level=1 dang=D1}
Thử ngay dưới, tại và trên tuổi 18.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

```java
for (int age : new int[] { 17, 18, 19 }) System.out.println(age + ":" + (age >= 18));
```
:::solution
**Đọc từng bước.**

1. 17>=18 sai nên false.
2. 18>=18 đúng nhờ dấu bằng; 19 cũng đúng. Ba dòng cho thấy hành vi quanh mốc.

**Đáp số.** 17: false,18: true,19: true.
:::

:::

:::example Ví dụ 2 — Tái hiện lỗi > thay >= {level=2 dang=D2}
Giữ tuổi 18 để bắt lỗi dùng dấu> trong mã.

```java
int age = 18;

boolean actual = age > 18,
    expected = true;

System.out.print(actual == expected ? "PASS" : "FAIL");
```
:::solution
**Đọc từng bước.**

1. expected=true theo quy định “từ 18”. actual là 18>18, nên false.
2. Hai phía khác nhau nên test phải báo FAIL. Không sửa expected thành false để che lỗi.

**Đáp số.** FAIL.
:::

:::

:::example Ví dụ 3 — Sửa và hồi quy {level=2 dang=D3}
Sau sửa, chạy lại cả ba tuổi 17,18,19.

```java
int[] input = { 17, 18, 19 };

boolean[] expected = { false, true, true };

int passed = 0;

for (int i = 0; i < input.length; i++) {
    boolean actual = input[i] >= 18;
    if (actual == expected[i]) passed++;
}

System.out.print(passed);
```
:::solution
**Đọc từng bước.**

1. Danh sách expected được viết sẵn là false, true, true.
2. Bản>=18 khớp lần lượt cả ba, nên số ca đạt là 3. Đây là lần kiểm lại chứ không chỉ nhìn mỗi tuổi 18.

**Đáp số.** 3/3 đạt.
:::

:::

:::example Ví dụ 4 — Dữ liệu ngoài miền {level=2 dang=D4}
Tuổi hợp lệ từ 0 đến 120. Phân biệt lỗi dữ liệu với chưa đủ tuổi.

```java
for (int age : new int[] { -1, 0, 120, 121 })
    System.out.println(age + ":" + (age < 0 || age > 120 ? "invalid" : "valid"));
```
:::solution
**Đọc từng bước.**

1. −1 và 121 ở ngoài phạm vi nên invalid.
2. 0 và 120 vẫn nằm trong phạm vi nên valid; việc đủ 18 hay chưa là câu hỏi khác.

**Đáp số.** Hai invalid ngoài miền; 0,120 valid.
:::

:::

:::example Ví dụ 5 — Phủ nhánh vẫn bỏ sót biên {level=2 dang=D5}
Thử 17 và 19 có đủ bắt lỗi>18 không?

```java
int[] input = { 17, 19 };

for (int age : input) System.out.println(age > 18 ? "adult" : "minor");

System.out.print(18 > 18);
```
:::solution
**Đọc từng bước.**

1. 17 đi nhánh minor,19 đi nhánh adult nên ta đã nhìn thấy cả hai đường.
2. Nhưng với 18, bản>18 vẫn trả false. Vì vậy cần thêm test tại mốc, không chỉ đếm số nhánh đã chạy.

**Đáp số.** Cả hai nhánh được chạy nhưng tại 18 trả false.
:::

:::

:::example Ví dụ 6 — Kiểm lỗi chuỗi ở nhánh {level=2 dang=D6}
Tạo một chuỗi save riêng để kiểm cách so lệnh.

```java
String action = new String("save");

System.out.println(action == "save");

System.out.print(action.equals("save"));
```
:::solution
**Đọc từng bước.**

1. Chuỗi mới có cùng chữ nhưng không cùng đối tượng với literal save;== trả false.
2. equals trả true vì nội dung khớp. Đây là test giúp bắt lỗi vốn dễ bị che khi dùng literal.

**Đáp số.** Bản==false; bản equals true.
:::

:::

:::example Ví dụ 7 — Tách lỗi nhập liệu {level=3 dang=D7}
Thay số nhập bằng chữabc. Chương trình nên từ chối rõ ràng.

```java
Scanner sc = new Scanner("abc");

if (sc.hasNextInt()) {
    System.out.print(sc.nextInt());
} else {
    System.out.print("invalid-number");
}
```
:::solution
**Đọc từng bước.**

1. hasNextInt cho biết tokenabc không đọc thành int được.
2. Máy chạy nhánh invalid-number và không gọi nextInt gây lỗi.

**Đáp số.** invalid-number.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Chỉ thử vài số ngẫu nhiên rồi gọi là đủ. **Nên viết:** Chọn nhóm và mốc có lý do; ghi chúng vào test plan.
- **Dễ viết nhầm:** Đổi expected theo actual cho test xanh. **Nên viết:** Giữ expected theo yêu cầu và tìm xem mã đang sai ở đâu.
- **Dễ viết nhầm:** Sau sửa chỉ thử lại đúng một ca. **Nên viết:** Chạy cả các ca từng đúng để chắc sửa mới không làm hỏng chúng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Valid / invalid | Trong miền cam kết / cần từ chối hoặc xử lý theo hợp đồng. |
| Testing / debugging | Tìm chênh lệch / xác định nguyên nhân và sửa. |
| Coverage / correctness | Phần đã thực thi / đáp ứng đặc tả. |

:::note Nhìn trước
Ở chương sau, chương trình sẽ lặp một việc nhiều lần. Cách chọn test 0 lần,1 lần và nhiều lần ở [[v1-5-1]] sẽ giúp bạn bắt lỗi tương tự.
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Trường test | Nội dung |
|---|---|
| ID, input | Mã và dữ liệu tái hiện |
| Expected | Tính từ đặc tả trước chạy |
| Actual, status | Output thực và PASS/FAIL |
| Ngưỡng nguyên t | t −1, t, t+1 |
| Debug log | Giả thuyết→bằng chứng→fix→regression |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| test case | ca kiểm thử |
| test oracle | căn cứ đáp án |
| equivalence partition | phân hoạch tương đương |
| boundary value | giá trị biên |
| branch coverage | độ phủ nhánh |
| regression test | kiểm thử hồi quy |

## Tự kiểm tra

:::quiz Câu 1
Mốc nguyên 10: chọn ba số nào để thử sát mốc?
:::answer 9,10,11
9,10,11 là dưới, tại và trên mốc. Ba số này giúp phân biệt dấu> và>=.
:::

:::

:::quiz Câu 2
Với n=5, câu n>5 có đúng không?
:::answer false
Sai. Nếu yêu cầu cần nhận cả 5 thì mã này đang thiếu dấu bằng; Java vẫn tính false đúng theo điều đã viết.
:::

:::

:::quiz Câu 3
Mã đã chạy qua cả hai nhánh có chắc đúng mọi số không?
:::answer Không
Không. Thử 17 và 19 đã qua cả hai nhánh nhưng vẫn bỏ lỗi tuổi 18. Phải kiểm kết quả và mốc.
:::

:::

:::quiz Câu 4
Miền 0..100 có nhận 0 không?
:::answer Có
Có. Hai đầu được tính vào miền này; dữ liệu 0 không cùng nhóm lỗi với −1.
:::

:::

:::quiz Câu 5
Expected 25 nhưng actual 24 thì ghi PASS hay FAIL?
:::answer FAIL
FAIL. Hai kết quả khác nhau; hãy xem yêu cầu và phép tính để tìm nguyên nhân.
:::

:::

:::quiz Câu 6
Scanner nhìn token 12x có coi là int hợp lệ không?
:::answer Không
Không. Token còn chữx nên không phải số nguyên đúng dạng. Cần đi nhánh xử lý nhập sai.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test, stack trace và quy trình xử lý lỗi.
- [MOOC.fi Part 3.1](https://java-programming.mooc.fi/part-3/1-discovering-errors/) — Đã mở: print-debugging, đặt tên và phát hiện lỗi.
- [Javanotes 9 §3.5](https://math.hws.edu/javanotes/c3/s5.html) — Đã mở: if, đa nhánh, dangling else và câu lệnh rỗng.
