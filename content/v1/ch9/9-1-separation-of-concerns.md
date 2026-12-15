---
id: v1-9-1
section: "9.1"
vol: 1
chapter: 9
title: Separation of Concerns
titleVi: Tách giao diện và logic nghiệp vụ
sessions: [43]
clo: [CLO4]
exams: [PT3]
tag: core
prereq: [v1-8-4]
next: [v1-9-2]
---

# 9.1 Tách giao diện và logic nghiệp vụ (Separation of Concerns)

## Thử ngay · Tính tiền ở một nơi, in kết quả ở một nơi

Bạn bán vé 12 nghìn một chiếc. Ta để phần tính tiền trong một lớp nhỏ, còn main chỉ đưa dữ liệu vào và in. Nếu đổi câu thông báo, phép tính có cần đổi theo không?

```java
public class Main {

    public static void main(String[] args) {
        class PriceCalculator {

            int total(int price, int count) {
                return price * count;
            }
        }
        int quantity = 3;
        PriceCalculator calculator = new PriceCalculator();
        int money = calculator.total(12, quantity);
        System.out.println("Tiền vé: " + money);
    }
}
```

```text
Tiền vé: 36
```

calculator.total nhận giá 12 và số vé 3. Nó trả 12 * 3 = 36, không tự in hay hỏi người dùng.

main giữ số trả về trong money rồi in cùng nhãn Tiền vé. Nhờ tách hai việc, bạn có thể thử riêng phép tính mà không cần gõ đầu vào.

**Thử sửa.** Đổi `int quantity = 3;` thành `int quantity = 0;`. Không mua vé thì phép tính trả gì và ai chịu trách nhiệm in?

```text
Tiền vé: 0
```

Số vé 0 làm phép nhân trả 0. Phần in vẫn hoạt động như trước. Bài này hướng dẫn tách dữ liệu vào, quy tắc tính và cách trình bày để mỗi phần dễ kiểm hơn.

:::summary Bài này giúp bạn làm gì?
Một chương trình dễ sửa khi việc nhập/in không bị trộn với quy tắc tính toán. Bạn sẽ tách hai phần, nối chúng bằng tham số và kết quả rõ ràng. Sau đó thử riêng từng phần rồi thử cả luồng.
:::
:::goals Học xong, bạn tự làm được
- Nhận ra dòng nào nhập/in và dòng nào làm việc của bài toán.
- Tách một phép tính thành phương thức tự kiểm được.
- Giữ việc kiểm dữ liệu đúng nơi, không bỏ sót quy tắc.
:::
:::recall Dùng lại kiến thức
Ôn [[v1-8-4]].
:::
:::intuition Hình dung trước khi đọc tên gọi
Đổi chữ trên nút của máy bán vé không nên đổi giá vé. Tương tự, sửa câu nhắc nhập không nên làm bạn phải sửa công thức tính. Hãy chia mã theo lý do khiến mỗi phần cần thay đổi.
:::
:::figure v1-9-1-h1
Chỉ UI biết câu nhắc; logic biết quy tắc tính.
:::

## 1. Tách mối quan tâm

:::definition Tách mối quan tâm
Trong bài vé, dòng đọc số lượng và in tiền thuộc giao diện người dùng (user interface, UI). Phép tính giá và quy tắc vé thuộc phần xử lý bài toán (program logic). Tách hai việc ấy gọi là tách mối quan tâm (separation of concerns). Các phần vẫn gọi nhau, nhưng dùng phương thức và dữ liệu được cho phép, không sửa tùy tiện trường bên trong nhau.
:::
:::figure v1-9-1-h2
Cùng service có thể được gọi từ UI và test mà không chờ nhập.
:::

## 2. Hợp đồng giữa UI và logic

:::definition Hợp đồng giữa UI và logic
PriceService.total nhận unitPrice và quantity đã có kiểu số, rồi trả tổng. Nó không tự tạo Scanner hoặc in câu nhắc. UI lo chuyển chuỗi thành số và trình bày kết quả. Nhưng service vẫn phải kiểm điều kiện của bài toán, như số lượng không âm: một nơi gọi khác có thể không đi qua UI. Bạn hãy ghi rõ tham số nhận gì, kết quả là gì và dữ liệu sai thì xử lý thế nào.
:::

## 3. Độ kết dính và phụ thuộc

:::definition Độ kết dính và phụ thuộc
Một lớp dễ hiểu khi các phương thức cùng phục vụ một trách nhiệm: đó là độ kết dính (cohesion). Hai lớp dễ thay khi chỉ cần biết đúng những phương thức cần gọi: đó là giảm ghép nối (coupling). Không phải càng chia nhiều lớp càng tốt. Một lớp mới cần có việc rõ; khi chương trình đã lớn, main chủ yếu tạo và nối các đối tượng rồi bắt đầu ứng dụng.
:::

## 4. Kiểm thử độc lập và phụ thuộc đầu vào

:::definition Kiểm thử độc lập và phụ thuộc đầu vào
Một hàm trả cùng kết quả cho cùng đối số và không làm đổi thứ khác được gọi là hàm thuần (pure function). Bạn dễ thử nó bằng các lời gọi trực tiếp. Nếu lớp giữ dữ liệu thay đổi, hãy tạo dữ liệu mới cho mỗi ca độc lập để ca trước không ảnh hưởng ca sau. UI nhận Scanner hoặc dữ liệu từ ngoài cũng dễ thử bằng một chuỗi cố định, không cần người ngồi gõ.
:::

## 5. Tổ chức mã và lỗi ở biên

:::definition Tổ chức mã và lỗi ở biên
Chuỗi abc không đổi được thành int là lỗi ở bước đọc/chuyển dữ liệu. Số -1 đổi được thành int nhưng có thể sai quy tắc số lượng, nên logic vẫn cần từ chối. UI có thể bắt NumberFormatException; service có thể báo IllegalArgumentException theo hợp đồng. Đừng bắt mọi Exception rồi trả 0, vì 0 có thể là kết quả đúng và làm người dùng không biết đã có lỗi.
:::

## Cách làm này đúng khi nào?

:::theorem Cùng kiểm lại cách làm
**Khi nào dùng được?** Phần tính không tự đọc/in hay dựa vào dữ liệu ẩn ngoài hợp đồng; UI đưa vào cùng dữ liệu hợp lệ.

**Điều bạn có thể tin vào.** Đổi câu nhắc hay định dạng không tự đổi giá trị tính toán trả về.

**Nếu làm sai điều kiện.** Nếu service lại tự gọi nextInt hoặc lén lấy phụ phí từ một biến UI, cùng lời gọi có thể cho hành vi khó tái hiện.
:::
:::proof Giải thích bằng những bước bạn vừa làm
Công thức chỉ dùng các đối số đã nêu. Khi bạn chỉ đổi câu thông báo mà giữ nguyên các số đưa vào, không có dữ liệu hoặc quy tắc tính nào thay đổi, nên kết quả vẫn như cũ.
:::
:::figure v1-9-1-h3
Phân biệt sai biểu diễn với sai ràng buộc nghiệp vụ.
:::

## Khi tự làm bài, bắt đầu ở đâu?

:::strategy Làm lần lượt, đừng đoán
1. Đánh dấu riêng những dòng đọc/in và những dòng xử lý bài toán.
2. Đưa phần xử lý vào phương thức hoặc lớp với tham số và kết quả rõ.
3. Để UI lo đọc và định dạng; logic tự giữ quy tắc đầu vào của nó.
4. Thử logic bằng lời gọi trực tiếp, rồi thử thêm luồng qua UI.
5. Sửa một câu hiển thị và chạy lại để thấy giá trị tính vẫn giữ.
:::
:::figure v1-9-1-h4
Tách theo trách nhiệm rồi dùng cùng dữ liệu kiểm thay đổi.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Logic tính độc lập {level=1 dang=D1}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static long total(int price, int qty) {
    if (price < 0 || qty < 0) throw new IllegalArgumentException();
    return (long) price * qty;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.print(total(12, 3));
```

:::solution
total nhận 12 và 3 rồi nhân được 36. Phương thức chỉ trả số; lệnh in nằm bên gọi. Bạn có thể kiểm phép tính mà không nhập từ bàn phím.

**Kết quả để đối chiếu.** Chương trình in: `36`.
:::

:::
:::example Ví dụ 2 — Parse rồi gọi logic {level=2 dang=D2}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static long total(int p, int q) {
    if (p < 0 || q < 0) throw new IllegalArgumentException();
    return (long) p * q;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Scanner sc = new Scanner("12 3");

int p = sc.nextInt(),
    q = sc.nextInt();

System.out.print(total(p, q));
```

:::solution
Scanner đọc 12 và 3 từ chuỗi mẫu. UI chuyển chúng thành hai số rồi gọi total như ví dụ trước. Cùng dữ liệu nên cùng kết quả 36.

**Kết quả để đối chiếu.** Chương trình in: `36`.
:::

:::
:::example Ví dụ 3 — Dữ liệu sai biểu diễn {level=2 dang=D3}
Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
String raw = "abc";

try {
    int q = Integer.parseInt(raw);
    System.out.print(q);
}

catch(NumberFormatException e) {
    System.out.print("INVALID NUMBER");
}
```

:::solution
abc không biểu diễn một số nguyên nên parseInt báo NumberFormatException. catch nhận đúng lỗi ấy và in INVALID NUMBER. Bạn không nên gán giả thành 0 để tiếp tục tính như dữ liệu hợp lệ.

**Kết quả để đối chiếu.** Chương trình in: `INVALID NUMBER`.
:::

:::
:::example Ví dụ 4 — Dữ liệu sai nghiệp vụ {level=2 dang=D4}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static long total(int p, int q) {
    if (p < 0 || q < 0) throw new IllegalArgumentException();
    return (long) p * q;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
System.out.print(total(12, -1));
```

:::solution
-1 vẫn là một số int, nên vấn đề không nằm ở bước đọc chữ. Nhưng số lượng âm trái hợp đồng của total. Service tự kiểm và từ chối trước khi tạo một tổng âm.

**Kết quả để đối chiếu.** Phát sinh `IllegalArgumentException` trước khi hoàn tất thao tác.
:::

:::
:::example Ví dụ 5 — Thay định dạng không đổi giá trị {level=2 dang=D5}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static long total(int p, int q) {
    return (long) p * q;
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
long value = total(9, 4);

System.out.println(value);

System.out.printf(Locale.ROOT, "Total: %d units", value);
```

:::solution
Phép tính chỉ chạy một lần và cho value bằng 36. Hai lệnh in dùng cùng số ấy, một dòng không nhãn, một dòng có nhãn. Cách trình bày đổi nhưng giá trị không đổi.

**Kết quả để đối chiếu.** Chương trình in: `36` rồi `Total: 36 units`.
:::

:::
:::example Ví dụ 6 — Tạo state test độc lập {level=2 dang=D6}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Counter {

    private int n;

    void add(int x) {
        n += x;
    }

    int value() {
        return n;
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Counter a = new Counter();

a.add(2);

Counter b = new Counter();

b.add(5);

System.out.println(a.value());

System.out.print(b.value());
```

:::solution
a và b được tạo riêng. a.add(2) giữ số 2 trong a; b bắt đầu từ 0 rồi thêm 5. Dữ liệu của ca a không bị dùng làm điểm bắt đầu cho b.

**Kết quả để đối chiếu.** Chương trình in: `2` rồi `5`.
:::

:::
:::example Ví dụ 7 — UI nhận logic qua constructor {level=3 dang=D7}
Đặt phần lớp hoặc phương thức phụ này trong lớp `Demo`, bên ngoài phương thức `main`.

```java
static class Service {

    int multiply(int a, int b) {
        return a * b;
    }
}

static class UI {

    private Scanner in;
    private Service s;

    UI(Scanner in, Service s) {
        this.in = in;
        this.s = s;
    }

    void run() {
        System.out.print(s.multiply(in.nextInt(), in.nextInt()));
    }
}
```

Các lệnh dưới đây đặt trong `main`. Nếu dùng Scanner, ArrayList, List hoặc Arrays, thêm `import java.util.*;` ở đầu file.

```java
Service service = new Service();

UI ui = new UI(new Scanner("6 7"), service);

ui.run();
```

:::solution
UI được đưa một Scanner và một Service qua hàm tạo. run đọc 6 và 7, gọi service nhân thành 42 rồi in. UI không tự viết lại công thức, nên mỗi lớp giữ đúng việc của mình.

**Kết quả để đối chiếu.** Chương trình in: `42`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Những chỗ người mới hay vấp
- **Dễ viết nhầm:** Để phương thức tính tự hỏi người dùng và in. **Hãy sửa thế này:** Đưa dữ liệu vào bằng tham số, lấy kết quả trả về; UI lo đọc/in.
- **Dễ viết nhầm:** Chỉ UI kiểm miền nên service tin mọi đối số. **Hãy sửa thế này:** Service còn có thể được gọi từ nơi khác; hãy tự kiểm quy tắc của nó.
- **Dễ viết nhầm:** Có lỗi là trả 0 cho xong. **Hãy sửa thế này:** Chọn cách báo lỗi rõ, không trộn lỗi với kết quả hợp lệ.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| UI / logic | Đọc-parse-format / quy tắc và state miền. |
| Sai cú pháp đầu vào / sai miền | abc không phải int / -1 là int nhưng không hợp lệ. |
| Pure / stateful | Không side effect / kết quả phụ thuộc state được hợp đồng hóa. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-9-2]].
:::

## Mở lại khi quên cú pháp

:::formulas Mở lại khi bạn quên cú pháp
| Việc | Đặt ở đâu? |
|---|---|
| Đọc, chuyển chuỗi, định dạng | UI |
| Công thức và điều kiện bài toán | Lớp xử lý hoặc đối tượng miền |
| Tạo và nối các đối tượng | main hoặc nơi khởi động |
| Test logic độc lập | Gọi phương thức với dữ liệu cố định |
| Test cả luồng | Đầu vào qua UI, xử lý, rồi so kết quả in |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| separation of concerns | tách mối quan tâm |
| user interface | giao diện người dùng |
| program logic | logic chương trình |
| cohesion | độ kết dính |
| coupling | mức ghép nối |
| pure function | hàm thuần |

## Tự kiểm tra

:::quiz Câu 1
Scanner nên ở UI hay nằm trong công thức giá vé?

:::answer UI
Ở UI, vì nó lo giao tiếp đầu vào chứ không phải quy tắc giá.
:::
:::
:::quiz Câu 2
Service nhận số lượng âm thì có cần tự kiểm không?

:::answer Có
Có. Nơi gọi khác có thể bỏ qua UI, nên logic phải giữ điều kiện riêng của mình.
:::
:::
:::quiz Câu 3
Giá 7, số lượng 5 thì total trả gì?

:::answer 35
Trả 35. Đổi nhãn hiển thị không thay phép nhân này.
:::
:::
:::quiz Câu 4
Đổi chữ Total thành Tổng có cần sửa thuật toán không?

:::answer Không
Không, nếu chỉ là cách trình bày và hai phần đã được tách đúng.
:::
:::
:::quiz Câu 5
Hai test dùng chung một đối tượng đã bị sửa có thể gặp gì?

:::answer Test phụ thuộc thứ tự
Test sau có thể bị dữ liệu do test trước để lại làm ảnh hưởng, nên phụ thuộc thứ tự chạy.
:::
:::
:::quiz Câu 6
Tách mỗi dòng thành một lớp có chắc dễ đọc hơn không?

:::answer Không
Không. Mỗi lớp phải có trách nhiệm có ý nghĩa, không chỉ chia cho nhiều.
:::
:::

## Nguồn đối chiếu

- [MOOC.fi Part6.2](https://java-programming.mooc.fi/part-6/2-separating-user-interface-from-program-logic/) — Đã tìm và đọc trang đúng URL: tách UI và logic, truyền Scanner và logic cho UI.
- [MOOC.fi Part6.4](https://java-programming.mooc.fi/part-6/4-complex-programs/) — Đã mở: tách mối quan tâm và trách nhiệm; phần này là tổng hợp ngắn.
