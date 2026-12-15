---
id: v1-5-3
section: "5.3"
vol: 1
chapter: 5
title: Accumulators and Sentinels
titleVi: Tích lũy và giá trị đánh dấu
sessions: [24]
clo: [CLO5, CLO6, CLO10]
exams: [PT2, PE]
tag: core
prereq: [v1-5-2]
next: [v1-5-4]
---

# 5.3 Tích lũy và giá trị đánh dấu (Accumulators and Sentinels)

## Thử ngay · Ghi tiền ủng hộ, số 0 báo hết

Bạn ghi một khoản 4 nghìn, sau đó dùng 0 để báo không còn khoản nào. Máy có lỡ cộng hoặc đếm số 0 như một khoản tiền không?

```java
public class Main {

    public static void main(String[] args) {
        int amount = 4;
        int sum = 0;
        int count = 0;
        while (amount != 0) {
            sum += amount;
            count++;
            amount = 0;
        }
        System.out.println("Tong: " + sum);
        System.out.println("So khoan: " + count);
    }
}
```

```text
Tong: 4
So khoan: 1
```

1. `sum` giữ tổng tiền, `count` giữ số khoản; cả hai bắt đầu 0.
2. amount=4 chưa phải dấu kết thúc 0 nên máy cộng 4 và tăng count lên 1.
3. Dòng amount=0 mô phỏng tín hiệu “đã hết khoản tiếp theo”; chương trình này không yêu cầu bạn nhập tay.
4. Lần kiểm sau thấy 0 nên dừng, không cộng và không đếm số 0.

**Thử sửa.** Đổi `int amount = 4;` thành `int amount = 0;`. Nếu ngay từ đầu đã báo hết, tổng và số khoản là bao nhiêu?

```text
Tong: 0
So khoan: 0
```

amount=0 làm điều kiện sai ngay đầu. Tổng rỗng là 0, số khoản cũng 0. Một giá trị dành riêng để báo kết thúc như vậy gọi là giá trị đánh dấu (sentinel).

:::summary Tóm tắt 1 phút
Khi xử lý nhiều số, bạn thường cần nhớ đã có bao nhiêu số và tổng của chúng là bao nhiêu. Hai biến ấy có nhiệm vụ khác nhau. Bài này giúp bạn đặt đúng giá trị ban đầu, không cộng nhầm số báo kết thúc và chỉ tính trung bình khi thực sự có dữ liệu.
:::

:::goals Học xong làm được
- Dùng biến riêng cho số lượng và tổng.
- Kiểm dấu kết thúc trước khi cộng/đếm.
- Tính trung bình có phần lẻ và xử lý trường hợp chưa có dữ liệu.
:::

:::recall Dùng lại kiến thức
Ôn cách vòng lặp hoạt động ở [[v1-5-1]], [[v1-5-2]]. Các ví dụ đọc số dùng Scanner đã có ở [[v1-3-2]].
:::

:::intuition Bức tranh lớn
Người thu tiền cần một dòng ghi “đã có mấy người” và một dòng ghi “đã thu bao nhiêu”. Một người đóng 0 đồng vẫn là một người nếu 0 được phép là dữ liệu. Còn nếu bạn đã quy định −1 là dấu kết thúc thì −1 không được tính như một khoản.
:::

:::figure v1-5-3-h1
Count trả lời “mấy mục?”, sum/product trả lời “tổng hoặc tích bao nhiêu?”, sentinel chỉ trả lời “dừng chưa?”.
:::

## 1. Counter và accumulator

:::definition Counter và accumulator
Muốn đếm, bắt đầu count=0 rồi tăng 1 cho mỗi mục được nhận. Muốn cộng, bắt đầu sum=0 rồi cộng giá trị của mục. Đây lần lượt là bộ đếm (counter) và biến tích lũy (accumulator). Nếu cần nhân nhiều số, bắt đầu product=1 vì nhân với 1 không làm đổi tích. Khai báo biến ngoài vòng để nó nhớ kết quả qua nhiều lượt. Tổng nhiều int có thể cần long, nhưng long cũng có giới hạn.
:::

:::figure v1-5-3-h2
Phải nhận ra dấu dừng trước khi cộng hoặc tăng count.
:::

## 2. Sentinel và điều kiện kết thúc

:::definition Sentinel và điều kiện kết thúc
Một giá trị dành riêng để nói “dừng nhập” gọi là sentinel. Ví dụ dữ liệu chỉ không âm thì có thể chọn −1 để dừng. Nếu mọi số nguyên đều có thể là dữ liệu, không nên lấy một số vừa làm dữ liệu vừa làm dấu dừng mà không có quy tắc thêm. Bạn có thể dùng chữend hoặc dựa vào việc hết nguồn nhập.
:::

## 3. Thứ tự đọc–kiểm–xử lý

:::definition Thứ tự đọc–kiểm–xử lý
Một lượt thường đi theo thứ tự: đọc số, kiểm có phải dấu dừng không, kiểm số có hợp lệ không, rồi mới cộng/đếm. `hasNextInt()` hỏi token tiếp theo có đọc được thành int không; nó chưa nói số ấy có thuộc miền bài toán. Nếu gặp token sai, phải báo lỗi hoặc tiêu thụ nó trước khi thử lại, nếu không máy có thể hỏi mãi cùng một token. Hết nguồn nhập là một cách dừng khác với gặp sentinel.
:::

## 4. Trung bình và dữ liệu rỗng

:::definition Trung bình và dữ liệu rỗng
Tổng 7 và số lượng 2 có trung bình 3.5, nên viết `(double)sum/count` để chia số thực. Chỉ chia khi count>0. Nếu count=0, hãy báo chưa có dữ liệu thay vì chia. Đừng kiểm sum==0 để kết luận rỗng: một số 0 hợp lệ, hoặc hai số cộng triệt tiêu nhau, vẫn tạo tổng 0 nhưng có dữ liệu.
:::

## 5. Mẫu kết hợp và lọc

:::definition Mẫu kết hợp và lọc
Bạn có thể vừa đếm tất cả số hợp lệ, vừa đếm số đạt điều kiện, vừa cộng một nhóm được chọn. Khi tính trung bình, mẫu số phải đếm đúng nhóm đã cộng. Nếu bỏ số âm bằng continue, đừng tăng count trước khi bỏ rồi lấy count đó chia cho tổng chỉ có số dương.
:::

## Điều cần nhớ khi viết mã

:::theorem Tổng và số lượng phải đi cùng dữ liệu được nhận
**Cần thỏa những gì?** sum và count bắt đầu 0; kiểm sentinel trước khi cập nhật; mỗi dữ liệu hợp lệ được cộng một lần và đếm một lần; phép tính không tràn.

**Khi đó điều gì xảy ra?** Sau k dữ liệu được nhận, count=k và sum bằng tổng đúng k dữ liệu đó. Sentinel không làm thay đổi hai kết quả.

**Nếu viết khác đi.** Tăng count trước khi kiểm dấu dừng sẽ đếm thừa một mục. Còn tích bắt đầu 0 thì nhân bao nhiêu lần vẫn 0.
:::

:::proof Giải thích quy tắc
Trước khi có dữ liệu, tổng 0 và số lượng 0 đều đúng. Nhận thêm x thì tổng cũ cộngx là tổng mới, số lượng cũ cộng 1 là số lượng mới. Dừng trước bước ấy thì không vô tình thêm sentinel vào thống kê.
:::

:::figure v1-5-3-h3
Cộng 4 và 6 cho tổng 10; đếm hai mục làm mẫu số nên trung bình 5.0.
:::

## Bắt tay vào bài mới

:::strategy Các bước
1. Chốt số nào là dữ liệu hợp lệ và cách nào báo kết thúc.
2. Chọn riêng biến đếm, tổng hoặc tích và kiểu đủ lớn.
3. Mỗi lượt đọc rồi kiểm dừng trước; sau đó mới xử lý dữ liệu.
4. Chỉ tính trung bình nếu đếm được ít nhất một mục, ép sang double trước chia.
5. Thử dấu dừng ngay đầu, một số 0 hợp lệ và nhiều số bình thường.
:::

:::figure v1-5-3-h4
Không có mục và có một mục 0 đều có sum 0, nhưng count khác nhau.
:::

## Cùng đọc và chạy thêm ví dụ

:::example Ví dụ 1 — Đếm số đạt {level=1 dang=D1}
Đếm các số dương trong 3,−2,0,7.

Các đoạn lệnh rời trong bài đặt bên trong `main`. Nếu cần `Scanner` hoặc `Objects`, thêm `import java.util.*;` trước dòng khai báo lớp.

```java
Scanner sc = new Scanner("3 -2 0 7");

int count = 0;

while (sc.hasNextInt()) {
    int x = sc.nextInt();
    if (x > 0) count++;
}

System.out.print(count);
```
:::solution
**Đọc từng bước.**

1. 3 và 7 lớn hơn 0 nên mỗi số làm count tăng 1.
2. −2 và 0 không đạt câu hỏi x>0, vì vậy không tăng. Đếm được 2 số.

**Đáp số.** 2.
:::

:::

:::example Ví dụ 2 — Tổng bằng accumulator {level=1 dang=D2}
Cộng 4,6,2 mà không cần lưu lại mọi số.

```java
Scanner sc = new Scanner("4 6 2");

long sum = 0;

while (sc.hasNextInt()) sum += sc.nextInt();

System.out.print(sum);
```
:::solution
**Đọc từng bước.**

1. sum bắt đầu 0, đọc 4 thành 4, đọc 6 thành 10, đọc 2 thành 12.
2. Khi hết số để đọc, vòng dừng và in 12.

**Đáp số.** 12.
:::

:::

:::example Ví dụ 3 — Sentinel không là dữ liệu {level=2 dang=D3}
Dùng −1 báo kết thúc, phía sau nó vẫn còn 99.

```java
Scanner sc = new Scanner("4 6 -1 99");

long sum = 0;

int count = 0;

while (sc.hasNextInt()) {
    int x = sc.nextInt();
    if (x == -1) break;
    sum += x;
    count++;
}

System.out.print(sum + "," + count);
```
:::solution
**Đọc từng bước.**

1. 4 và 6 được cộng: sum 10, count 2.
2. Đọc −1 thì break trước các cập nhật, nên −1 không được tính và 99 phía sau cũng không được xử lý.

**Đáp số.** sum 10, count 2.
:::

:::

:::example Ví dụ 4 — Sentinel ngay đầu {level=2 dang=D4}
Nếu token đầu đã là −1, có được tính trung bình không?

```java
Scanner sc = new Scanner("-1");

int count = 0;

long sum = 0;

while (sc.hasNextInt()) {
    int x = sc.nextInt();
    if (x == -1) break;
    sum += x;
    count++;
}

System.out.print(count == 0 ? "no-data" : Double.toString((double) sum / count));
```
:::solution
**Đọc từng bước.**

1. Không số nào đi qua được bước kiểm sentinel nên count vẫn 0.
2. Nhánh count==0 in no-data. Nhờ vậy không làm phép chia với mẫu số 0.

**Đáp số.** no-data.
:::

:::

:::example Ví dụ 5 — Tổng 0 vẫn có dữ liệu {level=2 dang=D5}
Hai số 0 có phải là không có dữ liệu không?

```java
Scanner sc = new Scanner("0 0 -1");

int count = 0,
    sum = 0;

while (sc.hasNextInt()) {
    int x = sc.nextInt();
    if (x == -1) break;
    sum += x;
    count++;
}

System.out.print(count == 0 ? "no-data" : Double.toString((double) sum / count));
```
:::solution
**Đọc từng bước.**

1. Ở bài này sentinel là −1, nên cả hai số 0 đều là dữ liệu được nhận. count thành 2 dù sum vẫn 0.
2. Vì count>0, trung bình là 0/2.0=0.0, không phải no-data.

**Đáp số.** 0.0, không phải no-data.
:::

:::

:::example Ví dụ 6 — Trung bình không bị chia nguyên {level=2 dang=D6}
So cách chia 7 cho 2 khi dùng int và khi đổi sang double.

```java
int sum = 2 + 5,
    count = 2;

System.out.println(sum / count);

System.out.print((double) sum / count);
```
:::solution
**Đọc từng bước.**

1. sum/count đều là int nên 7/2 cho 3.
2. Đổi sum thành 7.0 trước khi chia cho 2 thì được 3.5. Ép sau khi đã chia sẽ quá muộn để lấy lại phần lẻ.

**Đáp số.** Bản chia nguyên 3; bản đúng 3.5.
:::

:::

:::example Ví dụ 7 — Tích và bộ lọc {level=3 dang=D7}
Chỉ nhân số dương, dùng −9 làm dấu dừng.

```java
Scanner sc = new Scanner("2 0 3 -4 -9");

long product = 1;

int count = 0;

while (sc.hasNextInt()) {
    int x = sc.nextInt();
    if (x == -9) break;
    if (x <= 0) continue;
    product *= x;
    count++;
}

System.out.print(product + "," + count);
```
:::solution
**Đọc từng bước.**

1. Tích bắt đầu 1. Gặp 2 thì thành 2; 0 bị bỏ bằng continue.
2. Gặp 3 thì tích thành 6;−4 bị bỏ. Count chỉ tăng với 2 và 3 nên là 2.
3. −9 kết thúc trước mọi cập nhật; nó không được nhân hoặc đếm.

**Đáp số.** product 6, count 2.
:::

:::

## Những chỗ dễ viết sai

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Cộng số rồi mới hỏi nó có phải sentinel không. **Nên viết:** Kiểm dấu dừng trước mọi lần cộng và đếm.
- **Dễ viết nhầm:** Thấy sum=0 thì báo không có dữ liệu. **Nên viết:** Dùng count==0 để biết có dữ liệu hay chưa.
- **Dễ viết nhầm:** Viết (double)(sum/count). **Nên viết:** Viết (double)sum/count để không mất phần lẻ trước khi ép.
- **Dễ viết nhầm:** Cho product bắt đầu 0 giống sum. **Nên viết:** Dùng 1 cho tích; quyết định riêng cần báo gì khi chưa có dữ liệu.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Counter / sum | Đếm mục / cộng giá trị mục. |
| Sentinel / dữ liệu invalid | Quy ước kết thúc / vi phạm miền; không tự đồng nhất. |
| EOF / sentinel | Hết nguồn nhập / token kết thúc nghiệp vụ. |

:::note Nhìn trước
Với tổng và số lượng đã rõ, bạn có thể thêm cách giữ số nhỏ nhất/lớn nhất ở [[v1-5-4]].
:::

## Bảng nhớ nhanh

:::formulas Tra nhanh
| Mẫu | Khởi tạo / cập nhật |
|---|---|
| Count | 0; count++ sau khi chấp nhận mục |
| Sum | 0; sum+=x |
| Product | 1; product*=x |
| Average | count>0: (double)sum/count |
| Sentinel | Đọc→kiểm dừng→xử lý |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| accumulator | biến tích lũy |
| sentinel | giá trị đánh dấu kết thúc |
| running total | tổng đang có |
| stream | luồng dữ liệu |
| empty input | đầu vào rỗng |
| neutral element | phần tử trung hòa |

## Tự kiểm tra

:::quiz Câu 1
Dữ liệu 3,4,−1 và −1 dùng để dừng: tổng bao nhiêu?
:::answer 7
7. −1 chỉ báo dừng nên không nằm trong phép cộng.
:::

:::

:::quiz Câu 2
sum=0, count=1 có tính trung bình được không?
:::answer Được,0.0
Có, được 0.0. Bạn đã có một mục; tổng 0 không có nghĩa là danh sách rỗng.
:::

:::

:::quiz Câu 3
Nhân 2 rồi 5, product bắt đầu 1: kết quả?
:::answer 10
10. Nhân với 1 ban đầu giữ nguyên giá trị tích cần tính.
:::

:::

:::quiz Câu 4
(double)(7/2) có ra 3.5 không?
:::answer 3.0
Không, ra 3.0. Phép chia int đã cho 3 rồi mới đổi 3 thành double.
:::

:::

:::quiz Câu 5
Trong −2,0,4 có bao nhiêu số không âm?
:::answer 2
2. “Không âm” dùng>=0 nên nhận cả 0 và 4.
:::

:::

:::quiz Câu 6
Count vẫn 0 khi kết thúc thì nên đi nhánh nào?
:::answer no-data
Báo no-data hoặc thông báo chưa có dữ liệu theo yêu cầu, không chia cho count 0.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.2](https://java-programming.mooc.fi/part-2/2-repeating/) — Đã mở: sentinel, đếm, tổng và trung bình.
