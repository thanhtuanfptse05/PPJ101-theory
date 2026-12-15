---
id: v1-10-4
section: "10.4"
vol: 1
chapter: 10
title: Debugging Clinic
titleVi: Giả thuyết, sửa lỗi và hồi quy
sessions: [48]
clo: [CLO9, CLO10]
exams: [PT3]
tag: core
prereq: [v1-10-3]
next: [v1-11-1]
---

# 10.4 Giả thuyết, sửa lỗi và hồi quy (Debugging Clinic)

## Thử ngay · Tìm vì sao số lớn nhất lại không có trong dãy

Hai điểm là -5 và -2. Bạn biết số lớn hơn là -2, nhưng thử xem đoạn mã đang chọn gì. Đừng sửa nhiều dòng một lúc; hãy tìm giá trị khởi đầu đáng nghi.

```java
public class Main {

    public static void main(String[] args) {
        int[] scores = { -5, -2 };
        int max = 0;
        for (int value : scores) {
            if (value > max) max = value;
        }
        System.out.println("Lớn nhất: " + max);
    }
}
```

```text
Lớn nhất: 0
```

Với max bằng 0, cả -5 và -2 đều không lớn hơn max. Vì vậy không lần nào gán lại và kết quả giữ 0, dù dãy không có số 0.

Đây là một giả thuyết cụ thể: chương trình ngầm nghĩ max có thể bắt đầu từ 0. Dữ liệu toàn âm giúp bạn thử và bác bỏ giả thuyết ấy.

**Thử sửa.** Đổi `int max = 0;` thành `int max = scores[0];`. Vì sao dùng số đầu thật trong dãy lại sửa được ví dụ này?

```text
Lớn nhất: -2
```

Bắt đầu từ -5 thì giá trị -2 lớn hơn nó và được chọn. Cách sửa này cần mảng không rỗng vì có đọc scores[0]. Một lần sửa đúng phải nói cả lý do lẫn điều kiện, rồi thử lại các ca cũ.

:::summary Bài này giúp bạn làm gì?
Gỡ lỗi là tìm nguyên nhân từ dữ liệu và từng bước chạy. Bạn sẽ giữ ca làm sai, đặt giả thuyết có thể kiểm, sửa một nguyên nhân rồi chạy lại. Nhật ký ngắn nhưng cụ thể có ích hơn việc đổi mã ngẫu nhiên cho tới khi một input chạy được.
:::
:::goals Học xong, bạn tự làm được
- Ghi rõ expected, actual, giả thuyết và kết quả thử.
- Dùng bảng vết hoặc công cụ để tìm bước đầu đi lệch.
- Giữ ca hồi quy và giải thích được bản sửa, kể cả mã được AI gợi ý.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-10-3]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Một thiết bị có nhiều bộ phận. Nếu đổi hết cùng lúc, bạn khó biết cái gì gây lỗi. Với mã cũng vậy: chọn một nguyên nhân có lý do, thử một ca phân biệt rồi mới sửa.
:::
:::figure v1-10-4-h1
Mỗi bước tạo thông tin giúp quyết định bước sau, không sửa ngẫu nhiên.
:::

## 1. Quy trình gỡ lỗi theo giả thuyết

:::definition Quy trình gỡ lỗi theo giả thuyết
Bắt đầu bằng tái hiện (reproduce): giữ input và lệnh làm sai. Tiếp theo thu nhỏ dữ liệu, tìm bước đầu khác với dự đoán. Viết giả thuyết (hypothesis), rồi chọn quan sát hoặc input có thể xác nhận hay bác nó. Sau đó sửa và kiểm lại. Đừng bỏ bước thử để gọi một phỏng đoán là nguyên nhân chắc chắn.
:::
:::figure v1-10-4-h2
Trạng thái đầu tiên sai là cho phép i=n đi vào thân.
:::

## 2. Chọn công cụ quan sát

:::definition Chọn công cụ quan sát
Bạn có thể in tên biến, chỉ số và thời điểm để theo dõi. Khi stdout phải đúng định dạng bài, dùng stderr cho log tạm. Debugger cho đặt điểm dừng (breakpoint), đi từng bước và nhìn biến/stack; visualizer giúp nhìn tham chiếu hoặc đệ quy. Chọn vài chỗ trước và sau cập nhật nghi ngờ, thay vì in tràn lan thiếu nhãn. Nhớ dọn log tạm trước nộp.
:::

## 3. Từ triệu chứng đến nguyên nhân

:::definition Từ triệu chứng đến nguyên nhân
ArrayIndexOutOfBoundsException cho biết chỗ đọc sai, nhưng nguyên nhân có thể là i <= n hoặc dùng i + 1 lúc đã ở ô cuối. Tổng sai có thể do cộng cả sentinel, đặt lại sum trong vòng hoặc tràn kiểu. Hãy dùng dữ liệu nhỏ để tìm trạng thái đầu tiên sai. Dòng println chỉ bộc lộ kết quả; không phải cứ in sai là sửa nó.
:::

## 4. Debugging log và bằng chứng sửa

:::definition Debugging log và bằng chứng sửa
Nhật ký gỡ lỗi (debugging log) nên có ca thử, expected, actual, giả thuyết, quan sát, thay đổi và kết quả trước/sau. Ví dụ tuổi 18 mong ADULT nhưng nhận MINOR; thấy điều kiện > thay >=; sửa rồi thử 17, 18, 19. Giữ expected theo đề, không sửa nó chỉ để test trông như đạt.
:::

## 5. Repair mã AI và phản biện

:::definition Repair mã AI và phản biện
Mã AI cũng cần cách kiểm như mã tự viết: đọc theo yêu cầu, tra API và dependencies, compile rồi thử thường/sai/biên. Có thể bác gợi ý không phù hợp thay vì làm theo mọi lời sửa. Trong hoạt động được phép, khai báo phần gợi ý, ca thất bại và phần bạn sửa được giải thích. Các quy định không AI trong Lab/PT/PE/viva vẫn giữ nguyên.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Có ca tái hiện trước sửa, expected từ đề, thay đổi có lý do và giữ các test cũ.

**Điều bạn có thể tin vào.** Bạn có bằng chứng rằng bản sửa xử lý ca lỗi đã biết và chưa phá các ca hồi quy đã chạy.

**Nếu làm sai điều kiện.** Đổi thuật toán lẫn expected rồi chỉ thử input mới không cho biết bug cũ đã được sửa hay bị che.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Ca cố định giúp so hai phiên bản trên cùng điều kiện. Ca cũ giúp phát hiện một phần tác dụng ngoài ý muốn. Kết luận vẫn theo những gì đã kiểm, không biến một bản sửa thành cam kết không còn bug nào.
:::
:::figure v1-10-4-h3
Đổi expected theo code sai sẽ làm mất khả năng phát hiện bug.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Ghi input nhỏ nhất làm sai và kết quả mong/nhận.
2. Dừng hoặc vết ở trạng thái đầu tiên đáng nghi.
3. Nêu một giả thuyết, chọn quan sát hoặc ca có thể phân biệt nó.
4. Sửa nguyên nhân, không sửa expected hay xóa test.
5. Chạy ca lỗi và ca cũ, ghi lý do rồi dọn log tạm.
:::
:::figure v1-10-4-h4
Ghi rõ điều được giữ, điều bị bác và test chứng minh thay đổi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Khởi tạo max không theo miền {level=1 dang=D1}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { -9, -4 };

int before = 0;

for (int x : a) before = Math.max(before, x);

int after = a[0];

for (int x : a) after = Math.max(after, x);

System.out.println(before);

System.out.print(after);
```

:::solution
Với [-9, -4], max đúng phải là -4. before giữ 0 vì không số âm nào lớn hơn 0. after bắt đầu bằng -9, một phần tử thật, rồi cập nhật -4. Cần nói rõ mảng không rỗng trước khi lấy a[0].

**Kết quả để đối chiếu.** Chương trình in: `0` rồi `-4`.
:::

:::
:::example Ví dụ 2 — Lệch biên vòng lặp {level=2 dang=D2}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] a = { 2, 5 };

try {
    int s = 0;
    for (int i = 0; i <= a.length; i++) s += a[i];
    System.out.print(s);
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("BAD_BOUND");
}

int fixed = 0;

for (int i = 0; i < a.length; i++) fixed += a[i];

System.out.print(fixed);
```

:::solution
Vòng cũ vẫn chạy khi i bằng length là 2, nhưng không có ô a[2]. Catch cho bạn thấy BAD_BOUND. Sửa <= thành < chỉ đọc ô 0 và 1, cộng 2 + 5 = 7.

**Kết quả để đối chiếu.** Chương trình in: `BAD_BOUND` rồi `7`.
:::

:::
:::example Ví dụ 3 — Sentinel bị cộng nhầm {level=2 dang=D3}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] in = { 3, 1, -1 };

int before = 0,
    after = 0;

for (int x : in) {
    before += x;
    if (x == -1) break;
}

for (int x : in) {
    if (x == -1) break;
    after += x;
}

System.out.println(before);

System.out.print(after);
```

:::solution
Bản đầu cộng x rồi mới kiểm -1, nên tổng thành 3 + 1 - 1 = 3. Bản sau kiểm sentinel trước, chỉ cộng dữ liệu 3 và 1, được 4. Thứ tự kiểm và cập nhật chính là nguyên nhân.

**Kết quả để đối chiếu.** Chương trình in: `3` rồi `4`.
:::

:::
:::example Ví dụ 4 — So chuỗi theo tham chiếu {level=2 dang=D4}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
String x = new String("yes");

System.out.println(x == "yes");

System.out.print(x.equals("yes"));
```

:::solution
new String("yes") tạo đối tượng khác literal dù cùng chữ. == hỏi có cùng tham chiếu nên false; equals hỏi cùng nội dung nên true. Sửa theo câu hỏi của đề, không theo việc một ví dụ literal tình cờ cho == đúng.

**Kết quả để đối chiếu.** Chương trình in: `false` rồi `true`.
:::

:::
:::example Ví dụ 5 — Chia nguyên sai thứ tự ép {level=2 dang=D5}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int s = 9,
    n = 2;

System.out.println((double) (s / n));

System.out.print((double) s / n);
```

:::solution
s / n thực hiện với hai int trước nên được 4; cast sau đó chỉ cho 4.0. Ép s sang double trước chia thì 9.0 / 2 cho 4.5. Phải sửa vị trí chọn phép chia, không thêm chữ vào dòng in.

**Kết quả để đối chiếu.** Chương trình in: `4.0` rồi `4.5`.
:::

:::
:::example Ví dụ 6 — Clone để ngăn tác dụng phụ {level=2 dang=D6}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] original = { 4, 8 };

int[] alias = original;

alias[0] = 0;

System.out.println(Arrays.toString(original));

int[] source = { 4, 8 };

int[] copy = source.clone();

copy[0] = 0;

System.out.print(Arrays.toString(source));
```

:::solution
alias trỏ cùng mảng original nên sửa alias[0] làm bản gốc thành [0, 8]. copy là clone của source nên sửa ô bản sao không đổi source, vẫn [4, 8]. Dùng ca này khi yêu cầu nói không được làm đổi đầu vào.

**Kết quả để đối chiếu.** Chương trình in: `[0, 8]` rồi `[4, 8]`.
:::

:::
:::example Ví dụ 7 — Bộ hồi quy sau sửa ngưỡng {level=3 dang=D7}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
int[] ages = { 17, 18, 19 };

String[] expected = { "MINOR", "ADULT", "ADULT" };

for (int i = 0; i < ages.length; i++) {
    String got = ages[i] >= 18 ? "ADULT" : "MINOR";
    if (!got.equals(expected[i])) throw new AssertionError();
    System.out.println(ages[i] + ":" + got);
}
```

:::solution
Giữ expected là MINOR, ADULT, ADULT cho 17, 18, 19 theo quy định. Mỗi lượt so got trước rồi mới in. Ca 18 bắt lỗi ngưỡng; hai ca lân cận giúp tránh một cách sửa quá tay làm hỏng phía khác.

**Kết quả để đối chiếu.** Chương trình in: `17:MINOR` rồi `18:ADULT` rồi `19:ADULT`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Đổi nhiều chỗ rồi chỉ nói hết lỗi. **Hãy sửa thế này:** Thử một giả thuyết bằng chứng cứ rõ và thay đổi nhỏ.
- **Dễ viết nhầm:** Sửa expected cho khớp mã. **Hãy sửa thế này:** Expected theo đề; implementation mới là phần cần xem lại.
- **Dễ viết nhầm:** Để log tạm chen vào stdout lúc nộp. **Hãy sửa thế này:** Chọn stderr khi cần và dọn log trước bàn giao.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Triệu chứng / nguyên nhân | Nơi thấy sai / quy tắc làm state sai. |
| Fix / workaround | Sửa nguyên nhân / né ca mà có thể còn lỗi. |
| Retest / regression | Chạy ca lỗi lại / chạy hành vi cũ liên quan. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-11-1]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Bước | Ghi hoặc làm gì? |
|---|---|
| Tái hiện | Lệnh, input, expected, actual |
| Giả thuyết | Một nguyên nhân có thể kiểm |
| Thử | Quan sát biến, vết hoặc ca phân biệt |
| Sửa | Thay đổi nhỏ và lý do |
| Kiểm lại | Ca lỗi và các ca cũ liên quan |
| Kết luận | Nêu phạm vi đã kiểm và giới hạn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| debugging | gỡ lỗi |
| hypothesis | giả thuyết |
| breakpoint | điểm dừng |
| root cause | nguyên nhân gốc |
| regression | hồi quy |
| debugging log | nhật ký gỡ lỗi |

## Tự kiểm tra

:::quiz Câu 1
Thấy output sai có phải luôn sửa println không?

:::answer Không
Không. Dữ liệu có thể sai từ trước; hãy tìm bước đầu nó lệch khỏi dự đoán.
:::
:::
:::quiz Câu 2
Muốn bắt lỗi max = 0 thì chọn dãy nào nhạy nhất?

:::answer Toàn âm không rỗng
Dãy toàn âm và không rỗng: nó làm lộ việc 0 không thuộc dữ liệu mà vẫn bị giữ.
:::
:::
:::quiz Câu 3
Dữ liệu 3, 1 kết thúc bằng sentinel -1 có tổng bao nhiêu?

:::answer 4
Là 4. Sentinel là dấu điều khiển, không phải số đưa vào tổng.
:::
:::
:::quiz Câu 4
(double) (9 / 2) có cho 4.5 không?

:::answer Không,4.0
Không. Chia nguyên đã cho 4 trước, rồi mới thành 4.0.
:::
:::
:::quiz Câu 5
Chạy lại ca lỗi đã qua thì còn cần ca cũ không?

:::answer Có
Có. Một sửa đổi có thể làm hỏng hành vi từng đúng ở nơi khác.
:::
:::
:::quiz Câu 6
Nhật ký chỉ viết đã sửa có đủ không?

:::answer Chưa
Chưa. Người đọc cần input, expected/actual, nguyên nhân, thay đổi và kết quả kiểm để hiểu bản sửa.
:::
:::

## Nguồn đối chiếu

- [MOOC.fi Part3.1](https://java-programming.mooc.fi/part-3/1-discovering-errors/) — Đã mở: print debugging, đọc mã và tránh chỉ nhìn phần tưởng là lỗi.
- [MOOC.fi Part6.3](https://java-programming.mooc.fi/part-6/3-introduction-to-testing/) — Đã mở: test độc lập, Scanner với chuỗi và giải quyết lỗi từng bước.
- [Javanotes9 §8.1](https://math.hws.edu/javanotes/c8/s1.html) — Đã mở: tính đúng theo đặc tả và tính vững trước dữ liệu sai.
