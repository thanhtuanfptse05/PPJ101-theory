---
id: v1-5-1
section: "5.1"
vol: 1
chapter: 5
title: While and Do While
titleVi: While, do-while và tính dừng
sessions: [22]
clo: [CLO5, CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-4-4]
next: [v1-5-2]
---

# 5.1 While, do-while và tính dừng (While and Do While)

:::summary Tóm tắt 1 phút
Vòng lặp thực hiện lại một nhóm lệnh khi điều kiện còn đúng. while kiểm trước nên có thể chạy 0 lần; do-while kiểm sau nên thân chạy ít nhất 1 lần nếu vào cấu trúc và hoàn tất bình thường. Bạn sẽ lập vết, chọn mô hình lặp và giải thích tính dừng bằng đại lượng tiến về điểm kết thúc.
:::
:::goals Học xong làm được
- Chọn while hay do-while theo yêu cầu 0 lần/ít nhất 1 lần.
- Vết điều kiện, thân và cập nhật ở từng vòng.
- Nêu bất biến, đại lượng giảm và phát hiện vòng không dừng.
:::
:::recall Dùng lại kiến thức
Điều kiện Boolean [[v1-4-1]], bảng vết [[v1-2-4]].
:::
:::intuition Bức tranh lớn
while giống kiểm tra “còn tiền không?” trước mỗi lần mua. do-while giống nhập mật khẩu ít nhất một lần rồi mới quyết định yêu cầu nhập lại. Thay đổi biến trong thân không làm điều kiện được kiểm ngay giữa thân: chỉ kiểm lại khi tới vị trí kiểm theo cấu trúc.
:::
:::figure v1-5-1-h1
Mũi tên true đi xuống thân; sau cập nhật, đường vòng bên trái trở lại phép kiểm. Đường false đi sang lệnh sau vòng, không qua thân.
:::

## 1. while: kiểm trước

:::definition while: kiểm trước
Cú pháp `while(P){body;}` đánh giá P trước mỗi vòng. P sai ngay lần đầu thì thân không chạy. Nếu thân hoàn tất bình thường, máy quay lại kiểm P. Đọc thành lời: “chừng nào P còn đúng, thực hiện thân rồi kiểm lại”. Một thay đổi làm P sai giữa thân không tự bỏ các lệnh còn lại.
:::
:::figure v1-5-1-h2
Dấu khác biệt là vị trí lần kiểm đầu.
:::

## 2. do-while: kiểm sau

:::definition do-while: kiểm sau
Cú pháp `do{body;}while(P);` có dấu; cuối. Thân chạy trước lần kiểm đầu nên ít nhất một lần khi đi vào cấu trúc (trừ khi không thể hoàn tất do ngoại lệ/thoát sớm). Phù hợp đọc lần đầu rồi kiểm có cần lặp; không phù hợp yêu cầu xử lý 0 phần tử mà chưa có guard.
:::

## 3. Trạng thái, bất biến và biến thể

:::definition Trạng thái, bất biến và biến thể
Bất biến (loop invariant) là mệnh đề đúng ở mỗi điểm kiểm được chọn, như sau k số đầu sum là tổng các số đã xử lý. Phải xác nhận khởi tạo và duy trì. Biến thể (variant) là đại lượng nguyên không âm giảm nghiêm ngặt mỗi vòng khi điều kiện đúng, ví dụ n−i. Bất biến hỗ trợ tính đúng; biến thể hỗ trợ tính dừng; hai nhiệm vụ khác nhau.
:::

## 4. Lỗi lặp và điều kiện tiến triển

:::definition Lỗi lặp và điều kiện tiến triển
Quên cập nhật, cập nhật sai chiều hoặc continue bỏ cập nhật có thể không dừng. Dùng != với bước nhảy có thể bỏ qua đích: i tăng 2 từ 0 sẽ không bằng 5. Với int hữu hạn, overflow có thể phá lập luận giảm/tăng. Chứng minh tính dừng phải giả thiết phép tính nằm trong miền không tràn; không chạy đoạn vô hạn chỉ để “kiểm”.
:::

## Quy tắc và vì sao đúng

:::theorem Tính đúng và dừng của lặp đếm
**Điều kiện.** n nguyên,0≤n và đủ nhỏ để int không tràn; i khởi tạo 0, mỗi vòng i<n xử lý đúng một mục rồi tăng i đúng 1; thân dừng.

**Kết luận.** Thân chạy đúng n lần, kiểm điều kiện n+1 lần khi không có break/exception, kết thúc với i=n.

**Nếu bỏ điều kiện.** Tăng i theo 2 với điều kiện i!=n có thể bỏ qua n lẻ. Không tăng i làm vòng không dừng khi n>0.
:::
:::proof Giải thích quy tắc
Sau k vòng i=k là bất biến. Khi i<n, n−i là số nguyên dương và giảm 1 mỗi vòng. Nó về 0 sau n bước, điều kiện sai.
:::
:::figure v1-5-1-h3
Bất biến cho ý nghĩa trạng thái; biến thể cho tiến triển về dừng.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Xác định có thể cần 0 lần hay ít nhất 1 lần.
2. Viết trạng thái ban đầu và điều kiện tiếp tục.
3. Đảm bảo mọi đường đi có cập nhật tiến về dừng.
4. Lập bảng i/P/body/update, gồm hàng kiểm cuối.
5. Test 0 lần,1 lần, nhiều lần và mốc tràn theo miền đã chọn.
:::
:::figure v1-5-1-h4
Đừng đếm chỉ các lần kiểm đúng và quên lần kiểm kết thúc.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Đếm ba vòng {level=1 dang=D1}
Vết i và số lần chạy.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 0;

while (i < 3) {
    System.out.print(i + " ");
    i++;
}

System.out.print("end=" + i);
```

:::solution 
**Nhận dạng.** Lặp đếm kiểm trước.

**Giải.**

1. i=0,1,2 thỏa i<3 và được in.
2. Sau tăng từ 2 lên 3, kiểm false và in end=3.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 0 1 2 end=3.

**Đáp số.** 0 1 2 end=3.
:::

:::
:::example Ví dụ 2 — Không chạy lần nào {level=1 dang=D2}
Khi i đã bằng n.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 0,
    count = 0;

while (i < 0) {
    count++;
}

System.out.print(count);
```

:::solution 
**Nhận dạng.** Điều kiện sai trước thân.

**Giải.**

1. 0<0 sai ngay.
2. count giữ 0.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 0 lần.

**Đáp số.** 0 lần.
:::

:::
:::example Ví dụ 3 — Do chạy một lần {level=2 dang=D3}
Điều kiện ban đầu không thỏa vẫn chạy thân.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 5,
    count = 0;

do {
    count++;
    i++;
} while (i < 3);

System.out.print(count + "," + i);
```

:::solution 
**Nhận dạng.** Kiểm sau thân.

**Giải.**

1. Tăng count thành 1, i thành 6.
2. 6<3 sai, dừng.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: count 1, i 6.

**Đáp số.** count 1, i 6.
:::

:::
:::example Ví dụ 4 — Tổng bằng while {level=2 dang=D4}
Tính 1+2+3+4 với trạng thái tích lũy.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 1,
    sum = 0;

while (i <= 4) {
    sum += i;
    i++;
}

System.out.print(sum + "," + i);
```

:::solution 
**Nhận dạng.** Invariant sum là tổng 1..i−1.

**Giải.**

1. Sau mỗi vòng sum lần lượt 1,3,6,10.
2. i tăng 5, điều kiện sai.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: sum 10, i 5.

**Đáp số.** sum 10, i 5.
:::

:::
:::example Ví dụ 5 — Kiểm ở đầu vòng {level=2 dang=D5}
Điều kiện có sai giữa thân thì lệnh còn lại có chạy?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int x = 1;

while (x < 2) {
    x = 2;
    System.out.print("A");
}

System.out.print("B");
```

:::solution 
**Nhận dạng.** Thân không tự dừng khi biến thay đổi.

**Giải.**

1. Gán x=2 nhưng còn lệnh inA trong thân.
2. Đầu vòng sau x<2 false rồi inB.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: AB.

**Đáp số.** AB.
:::

:::
:::example Ví dụ 6 — Chia đôi đến 0 {level=2 dang=D6}
Đếm số phép chia nguyên của 20.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int n = 20,
    count = 0;

while (n > 0) {
    n /= 2;
    count++;
}

System.out.print(count);
```

:::solution 
**Nhận dạng.** Biến thể n giảm với n>0.

**Giải.**

1. 20→10→5→2→1→0.
2. Có 5 phép chia, khi 0 điều kiện sai.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 5 vòng.

**Đáp số.** 5 vòng.
:::

:::
:::example Ví dụ 7 — Sửa bước nhảy bỏ đích {level=3 dang=D7}
Dùng < thay != khi bước tăng 2 và chỉ xử lý dưới 5.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 0;

while (i < 5) {
    System.out.print(i + " ");
    i += 2;
}

System.out.print("end=" + i);
```

:::solution 
**Nhận dạng.** Bước nhảy không đi qua 5.

**Giải.**

1. Các giá trị xử lý 0,2,4.
2. Tăng thành 6 rồi 6<5 sai; i!=5 sẽ không chặn tại 6.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 0 2 4 end=6.

**Đáp số.** 0 2 4 end=6.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Cho rằng while luôn chạy 1 lần. **Đúng:** while có thể 0 lần; do-while mới kiểm sau.
- **Sai:** P sai giữa thân thì tự thoát. **Đúng:** Chỉ kiểm P khi đến vị trí kiểm; cần break nếu muốn thoát sớm.
- **Sai:** Chỉ có bất biến là đủ chứng minh dừng. **Đúng:** Cần đại lượng giảm về cận và giả thiết không tràn.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| while / do-while | Kiểm trước, có thể 0 lần / kiểm sau, ít nhất 1 lần. |
| Invariant / variant | Điều luôn được giữ / đại lượng giảm bảo đảm tiến triển. |
| Điều kiện tiếp tục / điều kiện dừng | P / !P khi thoát bình thường. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-5-2]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Mẫu | Quy tắc |
|---|---|
| while(P){B;} | Kiểm P trước mỗi B |
| do{B;}while(P); | Thực hiện B trước kiểm đầu |
| i=0; i<n; i++ | n lần thân, n+1 lần kiểm nếu n≥0 và không thoát sớm |
| Tính dừng | Variant nguyên không âm giảm mỗi vòng, không tràn |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| iteration | một lượt lặp |
| pre-test loop | lặp kiểm trước |
| post-test loop | lặp kiểm sau |
| loop invariant | bất biến vòng lặp |
| loop variant | đại lượng giảm |
| termination | tính dừng |

## Tự kiểm tra

:::quiz Câu 1
while(false) chạy thân mấy lần?

:::answer 0
Điều kiện sai trước vòng đầu.
:::

:::
:::quiz Câu 2
do{c++;}while(false) từ c=0?

:::answer 1
Thân chạy trước kiểm.
:::

:::
:::quiz Câu 3
i từ 0, while(i<2)i++; kết thúc i?

:::answer 2
Chạy với i 0,1; kiểm cuối với 2.
:::

:::
:::quiz Câu 4
n=8 chia 2 nguyên đến 0 có mấy vòng?

:::answer 4
8→4→2→1→0.
:::

:::
:::quiz Câu 5
i từ 1 đến 3 gồm cả hai đầu, tổng?

:::answer 6
1+2+3=6, khởi sum 0.
:::

:::
:::quiz Câu 6
i=0 tăng 2 dưới 6: bao nhiêu giá trị xử lý?

:::answer 3
Các giá trị 0,2,4;6 bị loại bởi<.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.3](https://math.hws.edu/javanotes/c3/s3.html) — Đã mở: while, do-while, break, continue và mẫu đọc dữ liệu.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
