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

:::intuition Bức tranh lớn
Nếu cửa mở từ 18 tuổi, thử 25 tuổi thấy vào được chưa nói nhiều về dấu>=. Tuổi 17,18,19 mới dễ phân biệt “lớn hơn 18” với “từ 18 trở lên”. Hãy viết câu trả lời đúng từ quy định trước, đừng lấy output của mã đang nghi sai làm đáp án.
:::

## 1. Lỗi thích nấp ở mốc

Yêu cầu: từ 18 tuổi trở lên được vào. Bạn viết `age > 18`, thử 10 tuổi (bị chặn, đúng), 30 tuổi (được vào, đúng) và yên tâm nộp bài. Nhưng:

```java run
public class Main {

    static boolean canEnter(int age) {
        return age > 18;
    }

    public static void main(String[] args) {
        System.out.println("10 tuoi: " + canEnter(10));
        System.out.println("30 tuoi: " + canEnter(30));
        System.out.println("18 tuoi: " + canEnter(18));
    }
}
```

```text
10 tuoi: false
30 tuoi: true
18 tuoi: false
```

Đúng 18 tuổi lại bị từ chối. Hai lần thử đầu không phát hiện được vì `>` và `>=` **chỉ khác nhau tại đúng con số 18**. Vì vậy, mỗi mốc trong đề cần thử **ba giá trị: ngay dưới, đúng mốc, ngay trên**. Với mốc 18 là 17, 18, 19. Cách này gọi là kiểm thử biên (boundary testing).

:::figure v1-4-4-h3
Test tuổi 18 nối trực tiếp tới lỗi dấu>; bản sửa phải giữ tuổi 17 vẫn bị từ chối.
:::

## 2. Một ca kiểm thử gồm những gì

Ca kiểm thử (test case) phải ghi **kết quả mong đợi trước khi chạy**:

| Ca | Đầu vào | Mong đợi | Thực tế | Đạt? |
|---|---|---|---|---|
| Dưới mốc | 17 | false | false | đạt |
| Đúng mốc | 18 | true | **false** | **trượt** |
| Trên mốc | 19 | true | true | đạt |

“Mong đợi” lấy từ **đề bài** hoặc tính tay, không bao giờ lấy từ kết quả chương trình in ra. Nếu chép kết quả máy vào cột mong đợi thì ca nào cũng đạt, và bảng trở nên vô dụng.

:::figure v1-4-4-h1
Quy định là nguồn của expected; chương trình chỉ cung cấp actual.
:::

## 3. Chia dữ liệu thành nhóm rồi chọn đại diện

Không thể thử mọi tuổi. Hãy chia thành các **nhóm được xử lý giống nhau**, mỗi nhóm thử một giá trị, cộng với các giá trị tại mốc.

Với yêu cầu “tuổi hợp lệ từ 0 đến 120, từ 18 được vào”:

| Nhóm | Đại diện | Giá trị tại mốc |
|---|---|---|
| Âm, không hợp lệ | −5 | −1 |
| 0 đến 17, chưa đủ | 10 | 0, 17 |
| 18 đến 120, đủ tuổi | 40 | 18, 120 |
| Trên 120, không hợp lệ | 200 | 121 |

Để khỏi gõ tay từng số, viết luôn chương trình tự so kết quả:

```java run
public class Main {
    static String check(int age) {
        if (age < 0 || age > 120) {
            return "sai du lieu";
        }
        return age >= 18 ? "vao" : "chan";
    }
    public static void main(String[] args) {
        int[] inputs = {
            - 1, 0, 17, 18, 120, 121
        };
        String[] expected = {
            "sai du lieu", "chan", "chan", "vao", "vao", "sai du lieu"
        };
        for (int i = 0; i < inputs.length; i++) {
            String actual = check(inputs[i]);
            String mark = actual.equals(expected[i]) ? "DAT  " : "TRUOT";
            System.out.println(mark + " " + inputs[i] + " -> " + actual);
        }
    }
}
```

```text
DAT   -1 -> sai du lieu
DAT   0 -> chan
DAT   17 -> chan
DAT   18 -> vao
DAT   120 -> vao
DAT   121 -> sai du lieu
```

Lần sau sửa code, chỉ cần chạy lại là biết có làm hỏng gì không.

`điều kiện ? a : b` là cách viết gọn của `if-else`: đúng thì lấy `a`, sai thì lấy `b`.

:::figure v1-4-4-h2
Ba nhóm khác nhau: dữ liệu sai, chưa đủ tuổi, đủ tuổi.
:::

## 4. Đi qua mọi nhánh vẫn chưa đủ

**Độ phủ nhánh** (branch coverage) cho biết các ca thử đã đi qua bao nhiêu nhánh của `if`. Thử 10 và 30 tuổi đã đi qua **cả hai nhánh** (100%) mà vẫn bỏ sót lỗi ở số 18.

Độ phủ trả lời “dòng này đã từng chạy chưa?”, không trả lời “kết quả có đúng không?”. Hãy dùng nó để tìm nhánh **chưa ai thử**, không dùng để kết luận code đúng.

:::figure v1-4-4-h4
Đã đi qua mọi nhánh vẫn cần xem kết quả và các mốc bị bỏ sót.
:::

## 5. Quy trình sửa lỗi: đừng sửa mò

Khi một ca trượt, đi theo thứ tự này:

1. **Tái hiện.** Chạy lại đúng dữ liệu đó, chắc chắn lỗi vẫn xảy ra.
2. **Quan sát.** In giá trị biến ngay trước chỗ rẽ nhánh.
3. **Đoán một nguyên nhân cụ thể.** Ví dụ “dấu `>` bỏ sót trường hợp bằng”.
4. **Sửa đúng một chỗ.**
5. **Chạy lại tất cả ca**, cả ca vừa trượt lẫn các ca từng đạt. Bước này gọi là kiểm thử hồi quy (regression testing).

Ví dụ: đơn từ 200 được giảm 20, nhưng khách mua đúng 200 không được giảm.

```java run
public class Main {

    static int pay(int total) {
        System.out.println(
            "  [xem] total=" + total + ", total > 200 la " + (total > 200)
        );
        if (total > 200) {
            return total - 20;
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println("199 -> " + pay(199));
        System.out.println("200 -> " + pay(200));
        System.out.println("201 -> " + pay(201));
    }
}
```

```text
  [xem] total=199, total > 200 la false
199 -> 199
  [xem] total=200, total > 200 la false
200 -> 200
  [xem] total=201, total > 200 la true
201 -> 181
```

Dòng `[xem]` cho thấy tại 200, điều kiện là `false`. Vậy lỗi nằm ở phép so sánh, không phải ở phép trừ 20. Sửa `>` thành `>=`, chạy lại cả ba, rồi **xóa dòng in tạm**.

:::remember Danh sách ca thử cho mọi bài if
- Mỗi mốc: dưới, đúng, trên.
- Mỗi nhánh ít nhất một ca.
- Dữ liệu ngoài miền: số âm, số quá lớn.
- Số 0.
:::

## Chỗ dễ nhầm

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

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Test biên đủ tuổi {level=1 dang=D1}
Thử ngay dưới, tại và trên tuổi 18.

```java run
public class Main {

    public static void main(String[] args) {
        for (int age : new int[] { 17, 18, 19 })
            System.out.println(age + ":" + (age >= 18));
    }
}
```

:::solution
```text
17:false
18:true
19:true
```

**Đọc từng bước.**

1. 17>=18 sai nên false.
2. 18>=18 đúng nhờ dấu bằng; 19 cũng đúng. Ba dòng cho thấy hành vi quanh mốc.

**Đáp số.** 17: false,18: true,19: true.
:::

:::

:::example Ví dụ 2 — Tái hiện lỗi > thay >= {level=2 dang=D2}
Giữ tuổi 18 để bắt lỗi dùng dấu> trong mã.

```java run
public class Main {

    public static void main(String[] args) {
        int age = 18;
        boolean actual = age > 18,
            expected = true;
        System.out.print(actual == expected ? "PASS" : "FAIL");
    }
}
```

:::solution
```text
FAIL
```

**Đọc từng bước.**

1. expected=true theo quy định “từ 18”. actual là 18>18, nên false.
2. Hai phía khác nhau nên test phải báo FAIL. Không sửa expected thành false để che lỗi.

**Đáp số.** FAIL.
:::

:::

:::example Ví dụ 3 — Sửa và hồi quy {level=2 dang=D3}
Sau sửa, chạy lại cả ba tuổi 17,18,19.

```java run
public class Main {

    public static void main(String[] args) {
        int[] input = { 17, 18, 19 };
        boolean[] expected = { false, true, true };
        int passed = 0;
        for (int i = 0; i < input.length; i++) {
            boolean actual = input[i] >= 18;
            if (actual == expected[i]) passed++;
        }
        System.out.print(passed);
    }
}
```

:::solution
```text
3
```

**Đọc từng bước.**

1. Danh sách expected được viết sẵn là false, true, true.
2. Bản>=18 khớp lần lượt cả ba, nên số ca đạt là 3. Đây là lần kiểm lại chứ không chỉ nhìn mỗi tuổi 18.

**Đáp số.** 3/3 đạt.
:::

:::

:::example Ví dụ 4 — Dữ liệu ngoài miền {level=2 dang=D4}
Tuổi hợp lệ từ 0 đến 120. Phân biệt lỗi dữ liệu với chưa đủ tuổi.

```java run
public class Main {

    public static void main(String[] args) {
        for (int age : new int[] { -1, 0, 120, 121 })
            System.out.println(
                age + ":" + (age < 0 || age > 120 ? "invalid" : "valid")
            );
    }
}
```

:::solution
```text
-1:invalid
0:valid
120:valid
121:invalid
```

**Đọc từng bước.**

1. −1 và 121 ở ngoài phạm vi nên invalid.
2. 0 và 120 vẫn nằm trong phạm vi nên valid; việc đủ 18 hay chưa là câu hỏi khác.

**Đáp số.** Hai invalid ngoài miền; 0,120 valid.
:::

:::

:::example Ví dụ 5 — Phủ nhánh vẫn bỏ sót biên {level=2 dang=D5}
Thử 17 và 19 có đủ bắt lỗi>18 không?

```java run
public class Main {

    public static void main(String[] args) {
        int[] input = { 17, 19 };
        for (int age : input) System.out.println(age > 18 ? "adult" : "minor");
        System.out.print(18 > 18);
    }
}
```

:::solution
```text
minor
adult
false
```

**Đọc từng bước.**

1. 17 đi nhánh minor,19 đi nhánh adult nên ta đã nhìn thấy cả hai đường.
2. Nhưng với 18, bản>18 vẫn trả false. Vì vậy cần thêm test tại mốc, không chỉ đếm số nhánh đã chạy.

**Đáp số.** Cả hai nhánh được chạy nhưng tại 18 trả false.
:::

:::

:::example Ví dụ 6 — Kiểm lỗi chuỗi ở nhánh {level=2 dang=D6}
Tạo một chuỗi save riêng để kiểm cách so lệnh.

```java run
public class Main {

    public static void main(String[] args) {
        String action = new String("save");
        System.out.println(action == "save");
        System.out.print(action.equals("save"));
    }
}
```

:::solution
```text
false
true
```

**Đọc từng bước.**

1. Chuỗi mới có cùng chữ nhưng không cùng đối tượng với literal save;== trả false.
2. equals trả true vì nội dung khớp. Đây là test giúp bắt lỗi vốn dễ bị che khi dùng literal.

**Đáp số.** Bản ==false; bản equals true.
:::

:::

:::example Ví dụ 7 — Tách lỗi nhập liệu {level=3 dang=D7}
Thay số nhập bằng chữ abc. Chương trình nên từ chối rõ ràng.

```java run
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner("abc");
        if (sc.hasNextInt()) {
            System.out.print(sc.nextInt());
        } else {
            System.out.print("invalid-number");
        }
    }
}
```

:::solution
```text
invalid-number
```

**Đọc từng bước.**

1. hasNextInt cho biết tokenabc không đọc thành int được.
2. Máy chạy nhánh invalid-number và không gọi nextInt gây lỗi.

**Đáp số.** invalid-number.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Viết yêu cầu ngắn gọn và tự tính expected trước khi chạy.
2. Chia dữ liệu thành các nhóm và ghi những mốc cần thử.
3. Chạy từng ca, lưu actual cùng expected.
4. Với ca trượt, theo dõi biến và nêu một nguyên nhân có thể kiểm tra.
5. Sửa rồi chạy lại ca trượt và toàn bộ các ca cũ; lưu cả kết quả trước/sau.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Chọn ca thử {level=1}
Đề: “Phí giao 20, miễn phí nếu đơn **từ 300 trở lên**.” Chọn ba đơn hàng để thử và ghi phí mong đợi.

:::solution
Mốc là 300, vậy thử **299 → 20**, **300 → 0**, **301 → 0**. Nên thêm đơn 0 để xem chương trình xử lý giỏ rỗng thế nào, và ghi rõ đề không nói gì về trường hợp đó.
:::
:::

:::exercise Bài 2. Tìm lỗi qua ca thử {level=2}
Hàm này xếp hạng: từ 90 là A, từ 70 đến 89 là B, dưới 70 là C. Tìm **hai** giá trị cho kết quả sai, rồi sửa.

```java
static char grade(int s) {
    if (s > 90) return 'A';
    if (s > 70) return 'B';
    return 'C';
}
```

:::hint
Có hai mốc trong đề. Thử đúng vào mốc.
:::

:::solution
90 cho ra B (phải là A), 70 cho ra C (phải là B). Sửa cả hai dấu:

```java run
public class Main {

    static char grade(int s) {
        if (s >= 90) return 'A';
        if (s >= 70) return 'B';
        return 'C';
    }

    public static void main(String[] args) {
        int[] tests = { 69, 70, 89, 90, 91 };
        for (int s : tests) {
            System.out.println(s + " " + grade(s));
        }
    }
}
```

```text
69 C
70 B
89 B
90 A
91 A
```
:::
:::

:::exercise Bài 3. Tự viết bảng kiểm {level=3}
Viết `static int fee(int km)`: từ 0 đến 2 km giá 12, mỗi km thêm sau đó giá 4, km âm trả về −1. Viết `main` tự so kết quả với các ca bạn chọn và in số ca đạt.

:::solution
```java run
public class Main {

    static int fee(int km) {
        if (km < 0) return -1;
        if (km <= 2) return 12;
        return 12 + (km - 2) * 4;
    }

    public static void main(String[] args) {
        int[] km = { -1, 0, 2, 3, 10 };
        int[] expected = { -1, 12, 12, 16, 44 };
        int pass = 0;
        for (int i = 0; i < km.length; i++) {
            int actual = fee(km[i]);
            if (actual == expected[i]) {
                pass++;
            } else {
                System.out.println(
                    "TRUOT " + km[i] + ": mong " + expected[i] + ", nhan " + actual
                );
            }
        }
        System.out.println("Dat " + pass + "/" + km.length);
    }
}
```

```text
Dat 5/5
```

Ca 10 km tính tay: 12 + 8 × 4 = 44.
:::
:::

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

## Bảng tra nhanh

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

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Một test sai đã đủ chỉ ra điều cần sửa
**Cần thỏa những gì?** Đáp án mong đợi được lấy đúng từ yêu cầu; dữ liệu test thuộc phần mà chương trình cam kết xử lý.

**Khi đó điều gì xảy ra?** Nếu actual khác expected, bản mã hiện tại chưa làm đúng yêu cầu đó. Nhiều test đạt là bằng chứng hữu ích, nhưng chưa chứng minh mọi dữ liệu đều đúng.

**Nếu viết khác đi.** Nếu bạn tự viết expected sai hoặc đưa dữ liệu ngoài hợp đồng mà không nói rõ, chưa thể kết luận mã sai chỉ từ sự khác nhau ấy.
:::

:::proof Giải thích quy tắc
Lời hứa của chương trình là “dữ liệu hợp lệ nào cũng được xử lý đúng”. Một dữ liệu hợp lệ bị xử lý sai đã bác bỏ lời hứa ấy. Ngược lại, vài dữ liệu đúng không thay cho mọi dữ liệu chưa thử.
:::
:::

:::recall Dùng lại kiến thức
Bạn đã biết if ở [[v1-4-2]] và switch ở [[v1-4-3]]. Bây giờ ta kiểm xem các nhánh ấy làm đúng yêu cầu hay chưa.
:::

## Nguồn đối chiếu

- [MOOC.fi Part 6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test, stack trace và quy trình xử lý lỗi.
- [MOOC.fi Part 3.1](https://java-programming.mooc.fi/part-3/1-discovering-errors/) — Đã mở: print-debugging, đặt tên và phát hiện lỗi.
- [Javanotes 9 §3.5](https://math.hws.edu/javanotes/c3/s5.html) — Đã mở: if, đa nhánh, dangling else và câu lệnh rỗng.
