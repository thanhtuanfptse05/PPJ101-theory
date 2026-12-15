---
id: v1-2-4
section: "2.4"
vol: 1
chapter: 2
title: Trace Tables
titleVi: Bảng vết và trạng thái
sessions: [8]
clo: [CLO5]
exams: [PT1, PE]
tag: core
prereq: [v1-2-3]
next: [v1-2-5]
---

# 2.4 Bảng vết và trạng thái (Trace Tables)

## Thử ngay · Ví còn bao nhiêu sau khi mua đồ?

Bạn có 80 nghìn, mua đồ hết 25 nghìn rồi được hoàn lại 5 nghìn. Dòng in đầu có tự đổi theo số tiền cuối không?

```java
public class Main {

    public static void main(String[] args) {
        int wallet = 80;
        wallet = wallet - 25;
        System.out.println(wallet);
        wallet = wallet + 5;
        System.out.println(wallet);
    }
}
```

```text
55
60
```

| Sau việc nào? | `wallet` | Dòng vừa in |
|---|---:|---|
| Mở ví | 80 | Chưa in |
| Mua đồ | 55 | Chưa in |
| In lần đầu | 55 | 55 |
| Hoàn tiền | 60 | Chưa in thêm |
| In lần hai | 60 | 60 |

**Thử sửa.** Đổi `wallet + 5` thành `wallet + 10`. Bạn đoán màn hình sẽ in gì?

```text
55
65
```

Lần hoàn tiền đến sau lần in đầu. Vì vậy chỉ dòng thứ hai thay đổi. Bảng trên giữ lại các thời điểm mà khi chạy xong bạn không thể nhìn thấy chỉ bằng cách đọc giá trị cuối.

:::summary Tóm tắt 1 phút
Mỗi lần máy đi qua một lệnh, hãy ghi số mới vào đúng cột. Giữ nguyên các cột chưa thay đổi. Bạn vừa lập bảng theo dõi quá trình chạy, còn gọi là bảng vết.
:::
:::goals Học xong làm được
- Tính vế phải trước khi thay số cũ.
- Theo dõi cả dòng đã in lẫn số còn trong biến.
- Đếm số lần kiểm tra kể cả lần dừng vòng.
:::
:::recall Dùng lại kiến thức
Mã giả và luồng ở [[v1-2-3]].
:::
:::intuition Bức tranh lớn
Bảng vết giống ảnh chụp sau mỗi nước cờ. Ghi đúng thời điểm giúp bạn thấy biến nào đã đổi và biến nào vẫn giữ giá trị cũ; trộn ảnh trước và sau một lệnh sẽ dẫn đến dự đoán sai.
:::
:::figure v1-2-4-h1
Chỉ x đổi; y không bị tính lại từ quan hệ nào khác.
:::

## 1. Chụp lại từng thời điểm

:::definition Chụp lại từng thời điểm
Số tiền hiện có và những gì đã in cho biết **trạng thái** (state) tại một thời điểm. Ghi những ảnh chụp ấy thành các hàng liên tiếp, ta được **bảng vết** (trace table).

Thống nhất ngay từ đầu mỗi hàng ghi **sau** một lệnh. Ghi tên lệnh ở cột đầu để bạn khác có thể làm lại.
:::
:::figure v1-2-4-h2
Không ghi kết quả vế trái trước khi đánh giá xong vế phải.
:::

## 2. Cùng một tên ở hai phía của dấu bằng

:::definition Cùng một tên ở hai phía của dấu bằng
`wallet = wallet - 25` là lệnh gán (assignment). Dùng số 80 hiện có để tính 80 trừ 25. Tính xong mới ghi 55 thay cho 80. Dấu bằng trong câu lệnh này có nghĩa là lưu kết quả.

Cẩn thận với `i++`. Biểu thức cho ra giá trị cũ, đồng thời tăng `i` lên một. Với `++i`, giá trị dùng được là giá trị đã tăng.
:::

## 3. Khi nào cần thêm hàng?

:::definition Khi nào cần thêm hàng?
Gặp `if`, ghi câu trả lời đúng hay sai và đi theo đúng nhánh đó. Gặp `while`, thêm một hàng cho mỗi lần kiểm tra, kể cả lần cuối khi điều kiện sai.

Khi in, ghi riêng chữ thực sự xuất hiện ở cột kết quả. Đổi biến về sau không sửa được chữ đã in lúc trước.
:::

## 4. Dùng bảng để tìm lỗi

:::definition Dùng bảng để tìm lỗi
Nếu bạn dự đoán ví còn 60 nhưng máy in khác, hãy so từ hàng đầu tiên. Hàng đầu lệch nhau giúp khoanh vùng lệnh cần xem lại.

Một bảng chỉ cho biết chuyện xảy ra với những số đã chọn. Muốn kết luận cho mọi đầu vào, cần giải thích điều gì luôn đúng ở mỗi bước và khi nào chương trình dừng.
:::

## Quy tắc và vì sao đúng

:::theorem Khi nào chỉ cần đổi một ô?
**Điều kiện.** Trong lệnh gán `x = E`, phần E chỉ đọc dữ liệu, không làm thay đổi biến nào và tính xong bình thường.

**Kết luận.** Ô x nhận kết quả tính bằng số liệu ở hàng trước. Các ô biến khác giữ nguyên.

**Nếu bỏ điều kiện.** Với `x = i++`, chính biểu thức bên phải còn làm tăng i. Bạn phải cập nhật cả hai cột.
:::
:::proof Giải thích quy tắc
Máy cần có kết quả trước khi lưu. Trong lúc tính, nếu các biến không bị thay đổi thì mọi giá trị cần dùng đều có sẵn ở hàng trước.
:::
:::figure v1-2-4-h3
Có 3 lượt thân nhưng 4 lần kiểm, nếu thân kết thúc bình thường.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết tên biến ở đầu từng cột.
2. Ghi các giá trị ban đầu.
3. Làm đúng một lệnh rồi ghi hàng mới.
4. Thêm hàng khi kiểm tra điều kiện và ghi riêng phần đã in.
5. So với màn hình, tìm hàng đầu tiên bị lệch.
:::
:::figure v1-2-4-h4
Sửa ở nguồn gây sai, không chỉ thay output cuối cho giống ca mẫu.
:::

## Ví dụ giải mẫu theo dạng

Với đoạn Java chỉ có các lệnh rời, thay phần nằm trong `main` của chương trình đầu bài. Nếu dùng `Scanner` hoặc `Locale`, thêm `import java.util.*;` trước dòng `public class Main`.

:::example Ví dụ 1 — Gán và cập nhật {level=2 dang=D1}
Theo dõi hai biến qua ba lần gán sau.

```java
int a = 4;

int b = a + 3;

a = b - 2;

System.out.print(a + " " + b);
```

:::solution
**Nhận dạng.** Cập nhật lần lượt theo hàng.

**Giải.**

1. `a` nhận 4, nên `b` nhận 4 + 3 = 7.
2. Lấy số 7 đang có ở `b` trừ 2 để ghi lại vào `a`.

**Kiểm tra.** Lệnh cuối chỉ đổi `a`, còn `b` vẫn là 7.

**Đáp số.** `5 7`
:::

:::
:::example Ví dụ 2 — Sai khi đổi chỗ {level=2 dang=D2}
Hai lệnh gán có đổi được chỗ của 2 và 9 không?

```java
int a = 2,
    b = 9;

a = b;

b = a;

System.out.print(a + " " + b);
```

:::solution
**Nhận dạng.** Có một lần ghi đè quá sớm.

**Giải.**

1. `a = b` chép 9 vào `a`, làm mất số 2.
2. `b = a` đọc chính số 9 vừa ghi rồi chép ngược lại.

**Kiểm tra.** Không còn biến nào lưu số 2.

**Đáp số.** `9 9`, chưa đổi chỗ thành công.
:::

:::
:::example Ví dụ 3 — Swap có biến tạm {level=2 dang=D3}
Dùng temp để đổi 2 và 9.

```java
int a = 2,
    b = 9;

int temp = a;

a = b;

b = temp;

System.out.print(a + " " + b);
```

:::solution
**Nhận dạng.** Cần chỗ cất số sắp bị ghi đè.

**Giải.**

1. `temp` giữ 2 trước khi `a` nhận 9.
2. `b` nhận lại 2 từ `temp`.

**Kiểm tra.** So với ban đầu, mỗi số đã sang đúng ô bên kia.

**Đáp số.** `9 2`
:::

:::
:::example Ví dụ 4 — Vết nhánh ở biên {level=2 dang=D4}
Điểm đúng bằng 5. Chương trình sẽ chọn 1 hay 0?

```java
int x = 5;

int y = x >= 5 ? 1 : 0;

System.out.print(y);
```

:::solution
**Nhận dạng.** Số cần xét bằng đúng ngưỡng.

**Giải.**

1. Dấu `>=` chấp nhận cả trường hợp bằng 5.
2. Điều kiện đúng nên dùng số ngay sau dấu hỏi.

**Kiểm tra.** Nếu bỏ dấu bằng thì cùng dữ liệu lại chọn 0.

**Đáp số.** `y = 1`
:::

:::
:::example Ví dụ 5 — Vết tổng lặp {level=2 dang=D5}
Tính tổng từ 1 đến 3. Điều kiện được kiểm tra mấy lần?

```java
int sum = 0,
    i = 1,
    checks = 0;

while (true) {
    checks++;
    if (!(i <= 3)) break;
    sum += i;
    i++;
}

System.out.print(sum + " " + checks);
```

| Sau bước | i | sum |
|---|---:|---:|
| Khởi tạo |1|0|
| Lượt 1 |2|1|
| Lượt 2 |3|3|
| Lượt 3 |4|6|
| Kiểm cuối |4|6|

:::solution
**Nhận dạng.** Mỗi lần vào kiểm tra, `checks` tăng trước khi biết có cộng tiếp hay không.

**Giải.**

1. Với `i` bằng 1, 2, 3, tổng lần lượt là 1, 3, 6.
2. Với `i` bằng 4, máy đã tăng `checks` lên 4 rồi mới thoát bằng `break`.

**Kiểm tra.** Bảng có ba hàng làm phép cộng và thêm một hàng kiểm cuối.

**Đáp số.** In `6 4`. Có 3 lượt cộng và 4 lần kiểm.
:::

:::
:::example Ví dụ 6 — Output không đổi theo biến {level=2 dang=D6}
Dự đoán hai dòng được in.

```java
int x = 3;

System.out.println(x);

x = 8;

System.out.print(x);
```

:::solution
**Nhận dạng.** Hai lệnh in ở hai thời điểm khác nhau.

**Giải.**

1. Lần đầu `x` là 3 nên máy in 3 rồi xuống hàng.
2. Đổi `x` thành 8. Lần in sau đọc số mới.

**Kiểm tra.** Dòng đầu không bị ghi đè.

**Đáp số.** Hai dòng 3 và 8.
:::

:::
:::example Ví dụ 7 — Hiệu ứng hậu tố {level=3 dang=D7}
Dấu tăng đứng sau tên biến. Hai số in ra có bằng nhau không?

```java
int i = 2;

int x = i++;

System.out.print(x + " " + i);
```

:::solution
**Nhận dạng.** Dấu tăng nằm sau tên biến.

**Giải.**

1. `i++` cho giá trị cũ là 2 để gán vào `x`.
2. Kết thúc lệnh, `i` đã tăng lên 3.

**Kiểm tra.** Đừng chép số mới của `i` vào cả hai cột.

**Đáp số.** `2 3`
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Biến chưa gán mặc định 0. **Đúng:** Biến cục bộ cần gán trước khi đọc trong Java.
- **Sai:** Một hàng ghi lẫn trước/sau. **Đúng:** Ghi rõ thời điểm và giữ nhất quán.
- **Sai:** Chỉ ghi những lần điều kiện đúng. **Đúng:** Ghi thêm lần điều kiện sai khiến máy thoát vòng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Biến / output | Giá trị hiện tại / lịch sử đãin. |
| Số lượt / số lần kiểm | Có thể khác 1 với while hoàn tất bình thường. |
| Vết / chứng minh | Một đầu vào cụ thể / lập luận toàn miền. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-2-5]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Cách vết |
|---|---|
| x←E | Tính E cũ rồi cập nhập x |
| IF | GhiBoolean, chỉ theo nhánh được chọn |
| WHILE | Ghi cả kiểm cuối false |
| OUTPUT | Nối kết quả in tại thời điểm lệnh |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| state | trạng thái |
| trace table | bảng vết |
| assignment | phép gán |
| dry run | chạy tay |
| side effect | hiệu ứng phụ |

## Tự kiểm tra

:::quiz Câu 1
Ban đầu `a` là 3. Sau `a = a + 4`, giá trị mới là gì?

:::answer 7
Lấy số 3 ở hàng trước cộng 4.
:::

:::
:::quiz Câu 2
Chép số 3 từ `a` sang `b`, rồi đổi `a` thành 9. `b` bằng mấy?

:::answer 3
`b` đã giữ bản sao của số 3.
:::

:::
:::quiz Câu 3
Vòng `while` chạy ba lượt rồi dừng vì điều kiện sai. Có mấy lần kiểm?

:::answer 4
Ba lần đúng và một lần sai. Nếu thoát sớm bằng `break` thì cách đếm có thể khác.
:::

:::
:::quiz Câu 4
Đổi biến có sửa được dòng đã in không?

:::answer Không
Dòng đã in ghi lại số ở thời điểm cũ.
:::

:::
:::quiz Câu 5
`i` đang bằng 4. Sau `x = ++i`, hai biến bằng mấy?

:::answer Cả hai bằng 5
Dấu tăng đứng trước nên máy tăng lên 5 rồi dùng số đó để gán.
:::

:::
:::quiz Câu 6
Một bảng vết đủ chứng minh đúng cho mọi dữ liệu không?

:::answer Không
Bạn mới lần theo một lần chạy cụ thể.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §3.2 Algorithm Development](https://math.hws.edu/javanotes/c3/s2.html) — Đã mở: mã giả, tinh chỉnh từng bước, coding/testing/debugging.
- [Principled Programming Ch3–4](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.pdf#page=48) — Đã mở PDF phần Specifications/Implementations và Sequential Refinement; lời giải tự đặt.
