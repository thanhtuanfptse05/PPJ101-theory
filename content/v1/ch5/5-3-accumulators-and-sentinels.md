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

:::summary Tóm tắt 1 phút
Bộ đếm đo số phần tử, biến tích lũy tổng hợp giá trị, còn sentinel báo kết thúc mà không thuộc dữ liệu. Kết hợp ba mẫu giúp xử lý luồng nhập không biết trước độ dài. Bài học chỉ rõ khởi tạo, thứ tự kiểm sentinel, quy ước đầu vào rỗng và trung bình số thực.
:::
:::goals Học xong làm được
- Chọn counter, accumulator và sentinel cho luồng nhập.
- Giữ bất biến tổng và số lượng sau mỗi lần xử lý.
- Không tính sentinel vào kết quả và xử lý không có dữ liệu.
:::
:::recall Dùng lại kiến thức
while, for ở [[v1-5-1]], [[v1-5-2]]; Scanner ở [[v1-3-2]].
:::
:::intuition Bức tranh lớn
Người thu tiền có hai sổ: một sổ đếm số khách và một sổ cộng tiền. Dấu “đóng quầy” không phải một khách có tiềnâm. Khi dùng−1 làm sentinel, phải nhận ra nó trước khi cộng hay đếm.
:::
:::figure v1-5-3-h1
Một biến khó thay cả ba vai trò mà vẫn giữ nghĩa rõ.
:::

## 1. Counter và accumulator

:::definition Counter và accumulator
Counter khởi tạo 0, tăng 1 cho mỗi mục thỏa tiêu chí. Sum accumulator khởi tạo 0 vì 0 là phần tử trung hòa của phép cộng; product khởi tạo 1 vì 1 là trung hòa nhân. Biến phải khai báo ngoài vòng để giữ trạng thái giữa các lượt. Tổng có thể cần long khi nhiều giá trị int; vẫn phải giới hạn miền để tránh tràn long.
:::
:::figure v1-5-3-h2
Điểm kiểm sentinel nằm trước cả hai cập nhật.
:::

## 2. Sentinel và điều kiện kết thúc

:::definition Sentinel và điều kiện kết thúc
Sentinel là giá trị đặc biệt được quy ước kết thúc nhập, không là dữ liệu cần thống kê. Chọn sentinel ngoài miền hợp lệ nếu có thể, ví dụ−1 khi dữ liệu không âm. Luồng cho phép mọi số nguyên nên không thể dùng một số nguyên vừa là dữ liệu vừa là sentinel mà không thêm quy tắc phân biệt; có thể dùng token end hoặc EOF.
:::

## 3. Thứ tự đọc–kiểm–xử lý

:::definition Thứ tự đọc–kiểm–xử lý
Mẫu `while(sc.hasNextInt()){int x=sc.nextInt();if(x==-1)break;...process...;}` đọc rồi kiểm sentinel trước cộng/đếm. hasNextInt là kiểm token, không thay thế quy định miền. Với token invalid, phải quyết định báo lỗi hoặc bỏ token; không lặp mãi mà không tiêu thụ token. EOF là cách dừng khác sentinel.
:::

## 4. Trung bình và dữ liệu rỗng

:::definition Trung bình và dữ liệu rỗng
Nếu count>0 thì average=(double)sum/count. Nếu count=0, không thực hiện phép chia; báo “không có dữ liệu”. Sum=0 không đồng nghĩa count=0: dữ liệu có thể là 0 hoặc các số triệt tiêu nhau. Trung bình của dữ liệu không âm phải nằm giữa min vàmax khi có dữ liệu.
:::

## 5. Mẫu kết hợp và lọc

:::definition Mẫu kết hợp và lọc
Có thể vừa đếm tất cả, đếm mục đạt điều kiện, cộng mục được chọn và thống kê khác. Ghi rõ mẫu số trung bình là số mục nào. Nếu bỏ số âm bằng continue, chỉ tăng bộ đếm dữ liệu hợp lệ sau khi lọc; nếu tăng trước rồi chia sẽ sai mẫu số.
:::

## Quy tắc và vì sao đúng

:::theorem Bất biến tổng và số lượng của luồng
**Điều kiện.** sum=count=0 ban đầu; sentinel được kiểm trước xử lý; mỗi dữ liệu hợp lệ được cộng đúng 1 lần và count tăng 1; phép tính không tràn.

**Kết luận.** Sau k dữ liệu hợp lệ, count=k và sum là tổng đúng k giá trị ấy; sentinel không ảnh hưởng kết quả.

**Nếu bỏ điều kiện.** Tăng count trước kiểm sentinel khiến count thừa 1; khởi tích bằng 0 làm mọi tích bằng 0.
:::
:::proof Giải thích quy tắc
Ban đầu tổng rỗng 0 và số mục 0 đúng. Mỗi bước thêm giá trịx biến tổng k mục thành tổng k+1 mục; count+1 đồng bộ. Sentinel kết thúc trước bước thêm nên giữ nguyên bất biến.
:::
:::figure v1-5-3-h3
Mẫu số là số dữ liệu đã thực sự cộng.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định miền dữ liệu và chọn cách kết thúc không nhập nhằng.
2. Chọn biến trạng thái, kiểu và phần tử trung hòa.
3. Đọc → kiểm sentinel → kiểm hợp lệ → cập nhật.
4. Chỉ tính trung bình khi count>0, ép kiểu trước chia.
5. Test sentinel đầu tiên, một dữ liệu 0 và nhiều dữ liệu; kiểm không tính sentinel.
:::
:::figure v1-5-3-h4
Hai trạng thái cùng sum 0 nhưng khác ý nghĩa tồn tại dữ liệu.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đếm số đạt {level=1 dang=D1}
Đếm số dương trong danh sách input.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Counter có điều kiện, không cần lưu toàn bộ.

**Giải.**

1. 3,7 dương nên mỗi số tăng 1.
2. −2,0 không tăng.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 2.

**Đáp số.** 2.
:::

:::
:::example Ví dụ 2 — Tổng bằng accumulator {level=1 dang=D2}
Cộng luồng 4,6,2.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Scanner sc = new Scanner("4 6 2");

long sum = 0;

while (sc.hasNextInt()) sum += sc.nextInt();

System.out.print(sum);
```

:::solution 
**Nhận dạng.** Tổng online, mỗi mục đọc 1 lần.

**Giải.**

1. sum 0→4→10→12.
2. EOF kết thúc không thêm dữ liệu.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 12.

**Đáp số.** 12.
:::

:::
:::example Ví dụ 3 — Sentinel không là dữ liệu {level=2 dang=D3}
Cộng các số không âm đến−1.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Kiểm kết thúc trước xử lý.

**Giải.**

1. Đọc 4,6: sum 10, count 2.
2. −1 dừng,99 sau sentinel không xử lý.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: sum 10, count 2.

**Đáp số.** sum 10, count 2.
:::

:::
:::example Ví dụ 4 — Sentinel ngay đầu {level=2 dang=D4}
Không có dữ liệu để tính avg.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Luồng rỗng nghiệp vụ.

**Giải.**

1. Không mục nào qua kiểm sentinel.
2. count 0 nên dùng nhánh no-data, không chia 0.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: no-data.

**Đáp số.** no-data.
:::

:::
:::example Ví dụ 5 — Tổng 0 vẫn có dữ liệu {level=2 dang=D5}
Trung bình của hai số 0.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Phân biệt tổng 0 với không có mục.

**Giải.**

1. Hai số 0 được tính, count 2.
2. 0/2.0=0.0.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 0.0, không phải no-data.

**Đáp số.** 0.0, không phải no-data.
:::

:::
:::example Ví dụ 6 — Trung bình không bị chia nguyên {level=2 dang=D6}
Tính avg cho 2 và 5.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int sum = 2 + 5,
    count = 2;

System.out.println(sum / count);

System.out.print((double) sum / count);
```

:::solution 
**Nhận dạng.** Ép kiểu phải trước phép chia.

**Giải.**

1. 7/2 kiểu int cắt về 3.
2. 7.0/2 cho 3.5.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: Bản chia nguyên 3; bản đúng 3.5.

**Đáp số.** Bản chia nguyên 3; bản đúng 3.5.
:::

:::
:::example Ví dụ 7 — Tích và bộ lọc {level=3 dang=D7}
Nhân các số dương, bỏ 0/âm; dữ liệu−9 kết thúc.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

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
**Nhận dạng.** Tích khởi 1 và count sau lọc.

**Giải.**

1. 2,3 là hai số được nhân.
2. 0 và−4 bị bỏ;−9 sentinel không tính.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: product 6, count 2.

**Đáp số.** product 6, count 2.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Cộng sentinel rồi mới kiểm. **Đúng:** Kiểm kết thúc trước mọi cập nhật.
- **Sai:** Dùng sum==0 để kết luận không có dữ liệu. **Đúng:** Dùng count==0.
- **Sai:** Ép (double)(sum/count). **Đúng:** Ép (double)sum/count trước khi mất phần lẻ.
- **Sai:** Khởi tích 0. **Đúng:** Khởi tích 1; quyết định riêng đầu vào rỗng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Counter / sum | Đếm mục / cộng giá trị mục. |
| Sentinel / dữ liệu invalid | Quy ước kết thúc / vi phạm miền; không tự đồng nhất. |
| EOF / sentinel | Hết nguồn nhập / token kết thúc nghiệp vụ. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-5-4]].
:::

## Bảng quy tắc và công thức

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
Dữ liệu 3,4, −1 với sentinel−1: tổng?

:::answer 7
Không cộng−1.
:::

:::
:::quiz Câu 2
Tổng 0, count 1 có tính avg được không?

:::answer Được,0.0
Count dương dù tổng 0.
:::

:::
:::quiz Câu 3
Tích 2,5 bắt đầu 1?

:::answer 10
1 không làm thay đổi tích.
:::

:::
:::quiz Câu 4
Ép sau 7/2 cho bao nhiêu?

:::answer 3.0
Chia int đã mất 0.5 trước ép.
:::

:::
:::quiz Câu 5
Đếm số không âm trong−2,0,4?

:::answer 2
0 thỏa>=0, không thỏa>0.
:::

:::
:::quiz Câu 6
Input−1 đầu tiên với count 0: nhánh nào?

:::answer no-data
Không có dữ liệu hợp lệ; không chia.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.2](https://java-programming.mooc.fi/part-2/2-repeating/) — Đã mở: sentinel, đếm, tổng và trung bình.
