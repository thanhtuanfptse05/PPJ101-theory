---
id: v1-5-2
section: "5.2"
vol: 1
chapter: 5
title: For Loops and Counters
titleVi: For, bộ đếm và chuyển điều khiển
sessions: [23]
clo: [CLO6]
exams: [PT2, PE]
tag: core
prereq: [v1-5-1]
next: [v1-5-3]
---

# 5.2 For, bộ đếm và chuyển điều khiển (For Loops and Counters)

:::summary Tóm tắt 1 phút
for đặt khởi tạo, điều kiện và cập nhật vào một đầu vòng rõ ràng. Bài này luyện bộ đếm, bước tăng/giảm, break và continue, cùng sự khác nhau giữa số vòng và số lần kiểm. Mỗi cận được kiểm trên trường hợp rỗng và một phần tử để tránh lệch một đơn vị.
:::
:::goals Học xong làm được
- Viết for phù hợp miền nửa kín hoặc đóng.
- Dự đoán thứ tự init→test→body→update.
- Sử dụng break/continue và giải thích phạm vi biến đếm.
:::
:::recall Dùng lại kiến thức
while và tính dừng [[v1-5-1]]; điều kiện [[v1-4-1]].
:::
:::intuition Bức tranh lớn
for giống một lịch công việc có chỗ ghi điểm bắt đầu, tiêu chuẩn còn việc và cách chuyển mục. continue bỏ phần thân còn lại nhưng vẫn đến bước cập nhật của for; break rời vòng nên không cập nhật tiếp.
:::
:::figure v1-5-2-h1
Lần kiểm đầu có thể khiến thân không chạy.
:::

## 1. For cơ bản

:::definition For cơ bản
`for(init;condition;update){body;}`: init chạy 1 lần; condition kiểm trước mỗi vòng; thân chạy nếu đúng; update chạy sau thân hoàn tất bình thường hoặc continue nhằm vòng này. Thiếu condition được hiểu true. Hai dấu; trong đầu for vẫn cần. Không đặt ; sau đầu for nếu muốn khối ngay sau là thân.
:::
:::figure v1-5-2-h2
Phân biệt giá trị dừng 4 với chỉ số cuối 3.
:::

## 2. Bộ đếm và miền

:::definition Bộ đếm và miền
`for(int i=0;i<n;i++)` duyệt [0, n), phù hợp chỉ số mảng/chuỗi. `for(int i=1;i<=n;i++)` duyệt [1, n] nếu miền và phép tăng không tràn. Bước có thể lớn hơn 1 hoặc giảm, nhưng điều kiện phải tương ứng; số lần xử lý không luôn bằng giá trị cuối của biến.
:::

## 3. break và continue

:::definition break và continue
break không nhãn thoát vòng lặp hoặc switch gần nhất có thể nhận nó. continue không nhãn chuyển đến lượt tiếp của vòng gần nhất: với for là update rồi condition; với while là condition, nên cập nhật ở cuối thân có thể bị bỏ qua. Tránh labels nâng cao trong bài cơ bản.
:::

## 4. Phạm vi và lặp duyệt

:::definition Phạm vi và lặp duyệt
Biến i khai báo trong init chỉ tồn tại trong for; muốn đọc i sau vòng thì khai báo trước. Enhanced for `for(int value:array)` duyệt giá trị theo thứ tự; không cung cấp chỉ số và gán value không đổi phần tử mảng. Chi tiết mảng ở [[v1-7-1]].
:::

## Quy tắc và vì sao đúng

:::theorem Đếm vòng trên miền nửa kín
**Điều kiện.** a, b là số nguyên, a≤b; i=a, điều kiện i<b, cập nhật i++; không có break/exception và không tràn.

**Kết luận.** Có b−a lần thân với i=a..b−1, b−a lần cập nhật và b−a+1 lần kiểm điều kiện.

**Nếu bỏ điều kiện.** Dùng i<=b cho thêm giá trịb; với a=b, phiên bản< chạy 0 nhưng<= chạy 1. break làm số lần thực hiện thay đổi.
:::
:::proof Giải thích quy tắc
Mỗi số nguyên trong[a, b) xuất hiện đúng 1 lần. Sau b−a cập nhật, i=b, điều kiện cuối false.
:::
:::figure v1-5-2-h3
continue không bỏ cập nhật ở đầu for.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Ghi miền cần duyệt trước khi viết cận.
2. Chọn start, test, step và tính số vòng bằng tay.
3. Nếu lọc phần tử dùng continue; nếu xong toàn bộ tìm kiếm dùng break.
4. Kiểm cập nhật vẫn chạy trên continue.
5. Test n=0, n=1 và điểm cuối; đọc phạm vi biến.
:::
:::figure v1-5-2-h4
Chọn theo thông tin cần dùng, không theo cú pháp ngắn nhất.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — For nửa kín {level=1 dang=D1}
In các số nguyên từ 0 nhỏ hơn 4.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int i = 0; i < 4; i++) System.out.print(i + " ");
```

:::solution 
**Nhận dạng.** Miền[0,4).

**Giải.**

1. init 0; kiểm 0<4 đúng và in 0.
2. Lặp đến 3; i=4 làm điều kiện sai.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 0 1 2 3.

**Đáp số.** 0 1 2 3.
:::

:::
:::example Ví dụ 2 — Đếm lùi {level=1 dang=D2}
In 5,3,1 bằng bước−2.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int i = 5; i > 0; i -= 2) System.out.print(i + " ");
```

:::solution 
**Nhận dạng.** Bước giảm phải đi cùng điều kiện cận dưới.

**Giải.**

1. Các giá trị 5,3,1 đều>0.
2. Sau cập nhật−1, test false.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 5 3 1.

**Đáp số.** 5 3 1.
:::

:::
:::example Ví dụ 3 — Đếm điều kiện {level=2 dang=D3}
Đếm số chia hết 3 trong 1..10.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int count = 0;

for (int i = 1; i <= 10; i++) if (i % 3 == 0) count++;

System.out.print(count);
```

:::solution 
**Nhận dạng.** Bộ đếm tăng khi mệnh đề đúng.

**Giải.**

1. Các giá trị đạt 3,6,9.
2. Mỗi giá trị tăng count 1 lần.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 3.

**Đáp số.** 3.
:::

:::
:::example Ví dụ 4 — Continue bỏ số chẵn {level=2 dang=D4}
In số lẻ dưới 6.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int i = 0; i < 6; i++) {
    if (i % 2 == 0) continue;
    System.out.print(i + " ");
}
```

:::solution 
**Nhận dạng.** Continue lọc dữ liệu nhưng for vẫn cập nhật.

**Giải.**

1. 0,2,4 bị bỏ trước lệnh in.
2. Sau continue, i++ vẫn chạy.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 1 3 5.

**Đáp số.** 1 3 5.
:::

:::
:::example Ví dụ 5 — Break khi tìm thấy {level=2 dang=D5}
Tìm bội 7 đầu tiên lớn hơn 10.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
for (int i = 11; i <= 30; i++) {
    if (i % 7 == 0) {
        System.out.print(i);
        break;
    }
}
```

:::solution 
**Nhận dạng.** Tìm kết quả đầu rồi kết thúc.

**Giải.**

1. 11,12,13 không chia hết 7.
2. 14 thỏa và break, không in 21,28.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 14.

**Đáp số.** 14.
:::

:::
:::example Ví dụ 6 — Phân biệt < và <= {level=2 dang=D6}
Đếm số vòng khi n=0.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int a = 0,
    b = 0;

for (int i = 0; i < 0; i++) a++;

for (int i = 0; i <= 0; i++) b++;

System.out.print(a + "," + b);
```

:::solution 
**Nhận dạng.** Test rỗng phơi bày lệch cận.

**Giải.**

1. <0 false ngay, a 0.
2. <=0 true ởi 0, b 1.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: 0,1.

**Đáp số.** 0,1.
:::

:::
:::example Ví dụ 7 — Vết kiểm và cập nhật {level=3 dang=D7}
Đếm số lần gọi điều kiện bằng biểu thức có tác dụng phụ.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
int i = 0,
    tests = 0,
    updates = 0;

for (; ++tests > 0 && i < 3; i++, updates++) {}

System.out.print(tests + "," + updates + "," + i);
```

:::solution 
**Nhận dạng.** Điều kiện được kiểm thêm 1 lần cuối.

**Giải.**

1. Thân rỗng vẫn có 3 cập nhật.
2. Kiểm ởi 0,1,2,3 nên tests 4.

**Kiểm tra.** Chạy Java 21, kiểm kết quả và miền đầu vào: tests 4, updates 3, i 3.

**Đáp số.** tests 4, updates 3, i 3.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng<=length khi duyệt chỉ số. **Đúng:** Dùng<length; length là vạch sau ôcuối.
- **Sai:** Nghĩ continue bỏ luôn update củafor. **Đúng:** Update vẫn chạy; khác while có cập nhật trong thân.
- **Sai:** Đọc i sau for(int i=...). **Đúng:** Khai báo i trước nếu cần dùng sau vòng.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| break / continue | Rời cấu trúc gần nhất / sang lượt tiếp. |
| for / enhanced for | Duyệt chỉ số/cập nhật tùy ý / duyệt giá trị. |
| <n / <=n | Loại n / gồm n. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-5-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Cấu trúc | Thứ tự |
|---|---|
| for(init;P;U) | init→P→body→U→P |
| continue trong for | U rồi P |
| break | Ra sau vòng/switch gần nhất |
| [a, b), bước 1 | b−a lần, nếu a≤b, không tràn/thoát sớm |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| counter | bộ đếm |
| initialization | khởi tạo |
| update | cập nhật |
| off-by-one error | lỗi lệch một đơn vị |
| break | thoát cấu trúc |
| continue | sang lượt tiếp |

## Tự kiểm tra

:::quiz Câu 1
for i=2;i<5;i++ in gì?

:::answer 2 3 4
5 bị loại bởi<.
:::

:::
:::quiz Câu 2
for i=3;i>=1;i-- chạy mấy lần?

:::answer 3
i 3,2,1 đều thỏa.
:::

:::
:::quiz Câu 3
Continue ởi 1 với for 0..2 còn in gì?

:::answer 0 2
i vẫn cập nhật sau continue nên không mắc tại 1.
:::

:::
:::quiz Câu 4
Break ởi 2 trước in với for 0..4?

:::answer 0 1
Vòng kết thúc trước lệnh in ởi 2.
:::

:::
:::quiz Câu 5
Đếm số chẵn 1..7?

:::answer 3
2,4,6.
:::

:::
:::quiz Câu 6
For từ 0 nhỏ hơn 0 chạy 0 hay 1?

:::answer 0
Condition được kiểm trước vòng đầu.
:::

:::

## Nguồn đối chiếu

- [Javanotes 9 §3.4](https://math.hws.edu/javanotes/c3/s4.html) — Đã mở: for, đếm ước và nested loops.
- [MOOC.fi Part 2.3](https://java-programming.mooc.fi/part-2/3-more-loops/) — Đã mở: for, điều kiện kiểm lại và thực hành vòng lặp.
