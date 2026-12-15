---
id: v1-3-3
section: "3.3"
vol: 1
chapter: 3
title: Strings and Characters
titleVi: Chuỗi và ký tự
sessions: [12]
clo: [CLO1, CLO3, CLO6]
exams: [PT1, PE]
tag: core
prereq: [v1-3-2]
next: [v1-3-4]
---

# 3.3 Chuỗi và ký tự (Strings and Characters)

:::summary Tóm tắt 1 phút
Chuỗi (String) lưu một dãy đơn vị mã UTF-16; ký tự char lưu một đơn vị mã. Bạn sẽ tách, tìm, ghép chuỗi và kiểm tra chỉ số trước khi truy cập. Chuỗi bất biến: phương thức tạo giá trị mới chứ không sửa đối tượng cũ. Nắm miền chỉ số giúp tránh lỗi ở chuỗi rỗng và cuối chuỗi.
:::
:::goals Học xong làm được
- Phân biệt char, String, độ dài và chỉ số theo UTF-16.
- Dùng length, charAt, substring, indexOf và phép nối để giải bài tách dữ liệu.
- Dự đoán kết quả khi tìm không thấy, chuỗi rỗng và chỉ số sai.
- Giải thích tính bất biến và so sánh nội dung với equals.
:::
:::recall Dùng lại kiến thức
Biến có kiểu và chứa giá trị ([[v1-3-1]]). Phép cộng và thứ tự tính biểu thức ở [[v1-3-2]] sẽ ảnh hưởng phép nối chuỗi.
:::
:::intuition Bức tranh lớn
Hãy coi chuỗi là dãy ô đánh số từ 0. Với "JAVA", ô đầu là J ở chỉ số 0, ô cuối A ở chỉ số 3. Vạch sau ô cuối có vị trí 4: vạch này dùng được làm điểm kết thúc substring nhưng không phải chỉ số charAt hợp lệ.
:::
:::figure v1-3-3-h1
Đọc chỉ số ô ở giữa: 4 là độ dài và vạch cuối, không phải ô có thể đọc bằng charAt.
:::

## 1. char, literal và String

:::definition char, literal và String
**char** là kiểu nguyên thủy 16 bit không dấu biểu diễn một đơn vị mã UTF-16; viết literal bằng nháy đơn, như `'Q'`. **String** là lớp biểu diễn dãy đơn vị mã, viết literal bằng nháy kép, như `"Q"`. Đọc thành lời: một char là một ô mã, một String là dãy ô mã. Chuỗi `""` tồn tại và có độ dài 0; nó khác tham chiếu `null`, vốn không trỏ tới đối tượng String nào. Escape `\n` là xuống dòng, `\t` là tab, `\"` là nháy kép trong chuỗi.
:::
:::figure v1-3-3-h2
Mốc end đứng sau ô cuối cần lấy: không lấy ký tự A ở chỉ số3.
:::

## 2. Độ dài và truy cập theo chỉ số

:::definition Độ dài và truy cập theo chỉ số
`s.length()` trả số đơn vị mã UTF-16. Nếu độ dài là n, `s.charAt(i)` chỉ dùng khi `0 <= i && i < n`. Với ký tự ngoài BMP, một ký tự có thể chiếm hai char: emoji "😀" có length bằng 2 nhưng một code point. Không dùng length để đếm ký tự người đọc trong mọi văn bản Unicode; `codePointCount` đếm code point, vẫn có thể khác cụm ký tự hiển thị (grapheme cluster).
:::

## 3. Trích đoạn substring

:::definition Trích đoạn substring
`s.substring(begin,end)` lấy các đơn vị mã từ begin đến trước end. Điều kiện `0 <= begin <= end <= s.length()`. Độ dài đoạn là `end-begin`; hai mốc bằng nhau cho chuỗi rỗng. `substring(begin)` lấy đến cuối. Quy ước nửa kín giúp nối hai đoạn `substring(0,k)` và `substring(k,n)` mà không mất hoặc lặp ô.
:::

## 4. Tìm bằng indexOf

:::definition Tìm bằng indexOf
`s.indexOf(t)` trả vị trí đầu của t trong s, hoặc -1 nếu không có. Không đưa -1 thẳng vào substring/charAt. Với chuỗi tìm rỗng, indexOf("") trả 0; đó là vạch trước ô đầu. Muốn tách `key=value`, tìm dấu bằng trước, kiểm p>=0, rồi lấy substring(0,p) và substring(p+1).
:::

## 5. Nối chuỗi, bất biến và tham chiếu

:::definition Nối chuỗi, bất biến và tham chiếu
Khi có toán hạng String, `+` nối biểu diễn văn bản. Các phép cộng cùng mức được nhóm từ trái sang phải: `"K="+2+5` cho `K=25`, còn `"K="+(2+5)` cho `K=7`. String bất biến (immutable): `s.toUpperCase()` trả giá trị mới; phải gán nếu muốn đổi biến s. Gán t=s sao chép giá trị tham chiếu, không sao chép đối tượng. Phép gán s vào chuỗi mới không đổi t.
:::

## 6. So sánh nội dung

:::definition So sánh nội dung
`a.equals(b)` kiểm nội dung khi a không null. `a==b` kiểm cùng tham chiếu, không dùng để kết luận hai chuỗi cùng chữ. String literal có thể được chia sẻ qua intern nên vài ví dụ == trả true tình cờ; điều đó không đổi ý nghĩa toán tử. Khi một phía có thể null, dùng `"OK".equals(value)` hoặc `Objects.equals(a,b)`. Xem thêm [[v1-4-3]].
:::

## Quy tắc và vì sao đúng

:::theorem Miền chỉ số và phép cắt nửa kín
**Điều kiện.** s khác null; n=s.length(); các mốc nguyên thỏa 0≤a≤b≤n.

**Kết luận.** substring(a,b) có b−a đơn vị mã và substring(0,a)+substring(a,n) cùng nội dung s. charAt(i) chỉ hợp lệ với 0≤i<n.

**Nếu bỏ điều kiện.** Với s="CAT", charAt(3) ném StringIndexOutOfBoundsException; substring(0,3) lại hợp lệ. Với s=null, ngay length() đã ném NullPointerException.
:::
:::proof Giải thích quy tắc
Các ô được đánh số 0 đến n−1, còn vạch chia được đánh số 0 đến n. Đoạn [a,b) gồm b−a ô liên tiếp. Hai đoạn [0,a) và [a,n) kề nhau, không giao nhau và bao phủ toàn bộ dãy.
:::
:::figure v1-3-3-h3
Theo dõi biến s đổi tham chiếu; đối tượng t đang trỏ đến giữ nguyên nội dung.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Viết dữ liệu mẫu và đánh số mọi ô từ0.
2. Xác định thao tác: đo độ dài, đọc ô, cắt đoạn, tìm vị trí hay nối.
3. Kiểm null, miền chỉ số và kết quả -1 trước truy cập.
4. Tách các biểu thức con; khi nối số dùng ngoặc nếu muốn tính toán trước.
5. Ghi output dự kiến rồi chạy trên chuỗi thường, rỗng, một ô và tìm không thấy.
:::
:::figure v1-3-3-h4
Mỗi nhánh là một lựa chọn theo yêu cầu. Kiểm null và miền trước khi truy cập; indexOf trả−1 cần được xử lý riêng.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Ký tự và chuỗi một ô {level=1 dang=D1}
Dự đoán hai giá trị sau.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
char c = 'Q';

String s = "Q";

System.out.println((int) c);

System.out.println(s.length());
```

:::solution 
**Nhận dạng.** Phân biệt đơn vị mã với số đơn vị mã của chuỗi.

**Giải.**

1. Q có mã UTF-16 số81 trong miền ASCII. Ép char sang int lấy giá trị mã.
2. Chuỗi "Q" chứa đúng1 đơn vị mã nên length()=1.

**Kiểm tra.** Chạy Java cho hai dòng81 và1; không nhầm mã ký tự với độ dài.

**Đáp số.** Hai dòng `81` và `1`.
:::

:::
:::example Ví dụ 2 — Đọc ô đầu và ô cuối {level=1 dang=D2}
Với chuỗi dưới đây, đọc ký tự đầu/cuối.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "CODE";

System.out.println(s.charAt(0));

System.out.println(s.charAt(s.length() - 1));
```

:::solution 
**Nhận dạng.** Chỉ số hợp lệ từ0 đến length−1.

**Giải.**

1. length=4 nên ô cuối là3.
2. charAt(0) là C; charAt(3) là E.

**Kiểm tra.** Bốn ô C,O,D,E đánh số0,1,2,3 khớp output.

**Đáp số.** `C`, rồi `E`.
:::

:::
:::example Ví dụ 3 — Tách đoạn ở giữa {level=2 dang=D3}
Lấy substring trong chuỗi năm ô.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "ROBOT";

System.out.println(s.substring(1, 4));

System.out.println(s.substring(4));
```

:::solution 
**Nhận dạng.** Điểm kết thúc substring được loại khỏi đoạn.

**Giải.**

1. Đánh số R0,O1,B2,O3,T4.
2. [1,4) gồm O,B,O; từ4 đến cuối chỉ còn T.

**Kiểm tra.** Đoạn đầu dài4−1=3, đoạn sau dài5−4=1.

**Đáp số.** Hai dòng `OBO`, `T`.
:::

:::
:::example Ví dụ 4 — Tách dữ liệu theo dấu bằng {level=2 dang=D4}
Tách một cặp key=value.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "age=19";

int p = s.indexOf("=");

System.out.println(p);

System.out.println(s.substring(0, p));

System.out.println(s.substring(p + 1));
```

:::solution 
**Nhận dạng.** Tìm mốc rồi dùng hai đoạn không bao gồm dấu phân cách.

**Giải.**

1. Dấu = ở ô3, p=3.
2. [0,3) là age, [4,6) là19.

**Kiểm tra.** Ghép key+"="+value khôi phục age=19; p đã được xác nhận tồn tại.

**Đáp số.** `3`, `age`, `19` trên ba dòng.
:::

:::
:::example Ví dụ 5 — Xử lý tìm không thấy {level=2 dang=D5}
Tìm dấu phân cách không có và xử lý an toàn.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "name";

int p = s.indexOf("=");

System.out.println(p);

System.out.println(p < 0 ? "missing" : s.substring(p + 1));
```

:::solution 
**Nhận dạng.** Giá trị -1 báo không tìm thấy.

**Giải.**

1. Không có = nên indexOf trả-1.
2. Điều kiện p<0 đúng, chỉ nhánh missing được dùng; không cắt với chỉ số sai.

**Kiểm tra.** Test âm không ném ngoại lệ và giữ thông báo missing.

**Đáp số.** `-1` rồi `missing`.
:::

:::
:::example Ví dụ 6 — Nối số hay cộng số {level=2 dang=D6}
So sánh hai biểu thức nối.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.println("N=" + 3 + 8);

System.out.println("N=" + (3 + 8));
```

:::solution 
**Nhận dạng.** + vừa cộng vừa nối, tùy kiểu các toán hạng.

**Giải.**

1. Dòng1 tính "N="+3 thành "N=3", sau đó nối8.
2. Dòng2 tính3+8=11 trước nhờ ngoặc.

**Kiểm tra.** Hai output khác nhau chứng minh vị trí ngoặc ảnh hưởng ý nghĩa.

**Đáp số.** `N=38` và `N=11`.
:::

:::
:::example Ví dụ 7 — Chuỗi rỗng và mốc bằng nhau {level=2 dang=D7}
Kiểm hai cách tạo đoạn rỗng.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "DOG";

System.out.println("[" + s.substring(2, 2) + "]");

System.out.println("".length());

System.out.println("".indexOf(""));
```

:::solution 
**Nhận dạng.** Đoạn [a,a) không chứa ô nào; chuỗi tìm rỗng bắt đầu tại vạch0.

**Giải.**

1. 2−2=0, vì vậy giữa ngoặc vuông không có ký tự.
2. Chuỗi rỗng dài0 và chứa chuỗi rỗng ở vị trí0.

**Kiểm tra.** Dấu [] làm output rỗng nhìn thấy được; các số0 được Java xác nhận.

**Đáp số.** `[]`, `0`, `0`.
:::

:::
:::example Ví dụ 8 — Bất biến và phép gán {level=2 dang=D8}
Theo dõi s,t qua hai lần gọi phương thức.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "java";

String t = s;

s.toUpperCase();

System.out.println(s);

s = s.toUpperCase();

System.out.println(s);

System.out.println(t);
```

:::solution 
**Nhận dạng.** Phương thức trả chuỗi mới; biến chỉ đổi khi được gán.

**Giải.**

1. Lần gọi đầu bỏ kết quả nên s còn java.
2. Gán kết quả ở lần sau khiến s trỏ tới JAVA.
3. t vẫn giữ tham chiếu giá trị cũ java.

**Kiểm tra.** Output chứng tỏ không sửa nội dung đối tượng cũ.

**Đáp số.** `java`, `JAVA`, `java`.
:::

:::
:::example Ví dụ 9 — Ngoại lệ ở biên phải {level=2 dang=D9}
Chương trình gặp điều gì khi đọc ô cuối sai?

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "CAT";

System.out.print(s.charAt(3));
```

:::solution 
**Nhận dạng.** Đề dùng length làm chỉ số nên vi phạm i<n.

**Giải.**

1. length=3 nhưng chỉ số lớn nhất là2.
2. charAt(3) phát sinh StringIndexOutOfBoundsException trước khi in ký tự.

**Kiểm tra.** Bộ kiểm bắt đúng loại ngoại lệ, không giả rằng chương trình in chữ.

**Đáp số.** Ném `StringIndexOutOfBoundsException`; không có ký tự được in.
:::

:::
:::example Ví dụ 10 — Unicode không luôn một char {level=3 dang=D10}
Đếm đơn vị mã và code point của emoji.

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
String s = "A😀";

System.out.println(s.length());

System.out.println(s.codePointCount(0, s.length()));
```

:::solution 
**Nhận dạng.** Emoji ngoài BMP được biểu diễn bằng cặp surrogate.

**Giải.**

1. A dùng1 đơn vị mã; 😀 dùng2 đơn vị mã nên length=3.
2. Có2 code point là A và 😀 nên codePointCount=2.

**Kiểm tra.** Không tách bằng charAt để suy số ký tự nhìn thấy; chạy API cho3 và2.

**Đáp số.** `3` đơn vị mã UTF-16; `2` code point.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** Dùng charAt(s.length()). **Đúng:** Dùng charAt(s.length()-1) khi s không rỗng.
- **Sai:** Cho rằng substring(a,b) lấy cả ôb. **Đúng:** Dùng miền [a,b), độ dài b−a.
- **Sai:** Gọi toUpperCase rồi nghĩ s đã đổi. **Đúng:** Gán giá trị trả về; String bất biến.
- **Sai:** Dùng == để so chữ. **Đúng:** Dùng equals hoặc Objects.equals, xử lý null.
- **Sai:** Coi một char luôn là một ký tự người đọc. **Đúng:** Phân biệt đơn vị UTF-16, code point và grapheme.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| char / String | Một đơn vị mã / dãy đơn vị mã; nháy đơn / nháy kép. |
| length / chỉ số cuối | n / n−1 với n>0. |
| substring / charAt | Mốc kết thúc có thể=n / chỉ số bắt buộc<n. |
| "" / null | Đối tượng rỗng / không trỏ đối tượng. |
| == / equals | Đồng nhất tham chiếu / bằng nội dung. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-3-4]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Thao tác | Quy tắc |
|---|---|
| length | Số đơn vị mã UTF-16 |
| charAt(i) | s khác null, 0≤i<n |
| substring(a,b) | 0≤a≤b≤n; độ dài b−a |
| indexOf(t) | Vị trí đầu hoặc −1 |
| Nối + | Tính trái sang phải ở cùng mức ưu tiên |
| So nội dung | a.equals(b) khi a khác null; Objects.equals cho null |
| Bất biến | Gán kết quả nếu muốn biến trỏ tới chuỗi đã biến đổi |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| character / code unit | ký tự / đơn vị mã |
| String | chuỗi |
| index | chỉ số |
| substring | chuỗi con |
| immutable | bất biến |
| concatenation | phép nối |
| code point | điểm mã |
| reference | tham chiếu |

## Tự kiểm tra

:::quiz Câu 1
"BOOK".charAt(3) là gì? A: O; B: K; C: lỗi.

:::answer B: K
K ở ô3; O ở ô1 và2. Chỉ số3 vẫn nhỏ hơn độ dài4 nên C sai.
:::

:::
:::quiz Câu 2
"STONE".substring(1,4) cho gì?

:::answer TON
Lấy ô1,2,3; không lấy ô4 E. Độ dài4−1=3.
:::

:::
:::quiz Câu 3
"abc".indexOf("z") có trả0 không?

:::answer Không, trả −1
0 nghĩa tìm thấy tại đầu, còn −1 báo không có. Không dùng kết quả làm chỉ số trước kiểm tra.
:::

:::
:::quiz Câu 4
String s="ok"; s.toUpperCase(); thì s là gì?

:::answer ok
String bất biến và kết quả bị bỏ. Muốn s thành OK phải gán s=s.toUpperCase().
:::

:::
:::quiz Câu 5
"S="+4+6 khác "S="+(4+6) thế nào?

:::answer S=46 và S=10
Dòng đầu nối từ trái; dòng sau cộng số trước. Không thể đổi chỗ ngoặc mà giữ hành vi.
:::

:::
:::quiz Câu 6
Nếu s="", charAt(0) hay substring(0,0) hợp lệ?

:::answer Chỉ substring(0,0)
Chuỗi rỗng không có ô0, nhưng có vạch0. Miền cắt cho phép hai mốc bằng nhau.
:::

:::

## Nguồn đối chiếu

- [Javanotes9 §2.3](https://math.hws.edu/javanotes/c2/s3.html) — Đã mở: String, thao tác chuỗi và mô hình đối tượng.
- [MOOC.fi Part3.4](https://java-programming.mooc.fi/part-3/4-using-strings/) — Đối chiếu thao tác chuỗi, so sánh và bài tập.
- [JLS21 §3.1](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.1) — Đã mở: Unicode và UTF-16.
- [Java21 String API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) — Đối chiếu điều kiện và ngoại lệ của API.
