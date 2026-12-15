---
id: v1-13-2
section: "13.2"
vol: 1
chapter: 13
title: Lab Two and Repair
titleVi: Lab 2: phương thức, mảng và lớp
sessions: [37, 38]
clo: [CLO7, CLO8, CLO10]
exams: [LAB2]
tag: core
prereq: [v1-7-4, v1-8-4]
next: [v1-13-3]
---

# 13.2 Lab 2: phương thức, mảng và lớp (Lab Two and Repair)

:::note Phạm vi và lưu ý
Lab 2 ở S37 làm cá nhân, không AI; review S38 là sửa học tập, không chấm lại. Syllabus xếp Lab 2 trước chương 8(S39–42) dù bài cần lớp/ArrayList: đọc trước §8.1–8.4. Mẫu dưới đây tự đặt, không thay task sheet chính thức.
:::
:::summary Tóm tắt 1 phút
Lab 2 kết hợp phương thức, mảng và lớp đóng gói để xử lý một tập dữ liệu. Mẫu quản lý kết quả học tập dùng Result giữ tên/điểm, các phương thức tính trung bình và tìm tên. Bạn phải kiểm mảng rỗng, một phần tử, phần tử null, tên không thấy và các trạng thái không hợp lệ.
:::
:::goals Học xong làm được
- Thiết kế lớp nhỏ có constructor và field private bảo vệ miền điểm.
- Viết phương thức tổng hợp/tìm kiếm trên mảng đối tượng.
- Giải thích alias, truyền giá trị tham chiếu và ảnh hưởng mutation.
- Nộp source/test và sửa theo ca không đạt sau Lab 2.
:::
:::recall Dùng lại kiến thức
Mảng/thuật toán [[v1-7-3]], alias [[v1-7-4]], lớp và encapsulation [[v1-8-1]]–[[v1-8-4]].
:::
:::intuition Bức tranh lớn
Thay vì giữ hai mảng tên và điểm dễ lệch hàng, một Result gom dữ liệu thuộc cùng người. Mảng Result [] vẫn chỉ giữ các tham chiếu: có thể rỗng hoặc chứa null, nên code tổng hợp cần hợp đồng rõ trước khi gọi phương thức trên từng phần tử.
:::
:::figure v1-13-2-h1
Đừng để mỗi getter tự đọc bàn phím; dữ liệu, xử lý và giao diện có nhiệm vụ khác nhau.
:::

## 1. Mô hình lớp từ đặc tả

:::definition Mô hình lớp từ đặc tả
Lớp Result có name không null/blank, score nguyên trong [0, 10], field private final. Constructor từ chối trạng thái sai; getter cho đọc. Đọc thành lời: một đối tượng đã tạo thành công luôn đại diện một kết quả hợp lệ. Không cần setter nếu bài không yêu cầu sửa điểm; thêm setter phải giữ cùng bất biến.
:::
:::figure v1-13-2-h2
Tạo mảng chỉ tạo các ô tham chiếu; bỏ khởi tạo phần tử dẫn đến null khi duyệt.
:::

## 2. Mảng đối tượng và ArrayList

:::definition Mảng đối tượng và ArrayList
`new Result[n]` tạo mảng n ô ban đầu null, chưa tạo n đối tượng Result. Khởi tạo từng ô hoặc dùng array literal. ArrayList<Result> thêm phần tử bằng add, đọc bằng get, số phần tử là size(); vẫn có thể chứa null nếu không tự kiểm. Chọn một cấu trúc theo đề, không đổi sang thư viện ngoài để né thuật toán cần học.
:::

## 3. Hợp đồng trung bình và tìm kiếm

:::definition Hợp đồng trung bình và tìm kiếm
average yêu cầu mảng khác null, không rỗng và không chứa null; trả trung bình double. Tổng score rồi ép sang double trước chia. find yêu cầu mảng/target khác null; trả chỉ số khớp đầu bằng equals hoặc -1. Mẫu kiểm null khi duyệt; nếu cần bảo đảm toàn bộ mảng không chứa null kể cả sau một kết quả tìm sớm, phải kiểm mảng trước hoặc quy định tiền điều kiện rõ.
:::

## 4. Phân rã trách nhiệm và stack/heap

:::definition Phân rã trách nhiệm và stack/heap
Constructor chịu trách nhiệm kiểm từng Result; phương thức quản lý chịu trách nhiệm cấu trúc tập và quy tắc aggregate/search; UI đọc/in và báo lỗi. Mỗi lời gọi có tham số local là bản sao giá trị tham chiếu. Thay một ô qua tham số mảng tác động mảng chung, còn gán tham số sang mảng mới không gán lại biến người gọi.
:::

## 5. Chứng cứ Lab và review

:::definition Chứng cứ Lab và review
Test gồm nhiều phần tử, một phần tử, không thấy, điểm 0/10, tên rỗng, điểm ngoài miền, mảng rỗng/null/phần tử null. Ghi actual và trạng thái trước/sau. Khi sửa lỗi chia nguyên hoặc thiếu ô cuối, giữ test ấy làm hồi quy. Không nhận đề trên site là đề Lab chính thức; chuẩn bị kỹ trước lúc đánh giá không AI.
:::

## Quy tắc và vì sao đúng

:::theorem Trung bình số học trên mảng kết quả hợp lệ
**Điều kiện.** Mảng khác null, có n>0 phần tử hợp lệ; tổng không tràn kiểu tích lũy trong miền bài và chia bằng số thực.

**Kết luận.** average=sum(score)/n; giá trị nằm giữa điểm nhỏ nhất và lớn nhất; với một phần tử bằng chính điểm đó.

**Nếu bỏ điều kiện.** Mảng rỗng không có trung bình theo hợp đồng; nếu sum/n bằng int trước ép double, kết quả 7.5 có thể bị cắt thành 7.
:::
:::proof Giải thích quy tắc
Tổng của n số trong [m, M] nằm trong [nm, nM]. Chia n dương cho kết quả trong [m, M]. Lập luận cần n>0; dùng double trước chia giữ phần lẻ có nghĩa.
:::
:::figure v1-13-2-h3
Xử lý mảng rỗng trước chia; dùng ca đơn để bắt lỗi bỏ phần tử cuối.
:::

## Quy trình áp dụng

:::strategy Các bước
1. Từ đề rút ra field, invariant, trách nhiệm và giao diện phương thức.
2. Viết test expected cho mảng thường, đơn, rỗng và dữ liệu sai.
3. Cài model/constructor trước rồi aggregate/search độc lập UI.
4. Chạy từng phương thức với dữ liệu cố định, vẽ alias khi có thay đổi mảng.
5. Ghép UI và nộp source/test; sau review ghi repair có hồi quy.
:::
:::figure v1-13-2-h4
Phân biệt thay nội dung đối tượng được trỏ với thay giá trị tham chiếu local.
:::

## Ví dụ giải mẫu theo dạng

:::example Ví dụ 1 — Tạo đối tượng hợp lệ {level=1 dang=D1}
Tạo một Result và đọc trạng thái qua getter.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result r = new Result("An", 8);

System.out.print(r.getName() + ":" + r.getScore());
```

:::solution 
**Nhận dạng.** Tạo một Result và đọc trạng thái qua getter.

**Giải.**

1. Constructor kiểm tên và điểm trước khi gán field.
2. Getter đọc 8 của đúng đối tượng r.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `An:8`.
:::

:::
:::example Ví dụ 2 — Mảng hai đối tượng có phần lẻ {level=2 dang=D2}
Tính trung bình 8 và 7.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 8), new Result("Binh", 7) };

System.out.print(average(a));
```

:::solution 
**Nhận dạng.** Tính trung bình 8 và 7.

**Giải.**

1. Tổng 8+7=15, n=2.
2. Ép tổng sang double trước chia cho 2 nên 7.5.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `7.5`.
:::

:::
:::example Ví dụ 3 — Tìm thấy và không thấy {level=2 dang=D3}
Tìm tên bằng nội dung chuỗi.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 8), new Result("Binh", 7) };

System.out.println(find(a, new String("Binh")));

System.out.print(find(a, "Chi"));
```

:::solution 
**Nhận dạng.** Tìm tên bằng nội dung chuỗi.

**Giải.**

1. Binh khớp ở ô 1 dù chuỗi target là đối tượng mới.
2. Chi không khớp bất kỳ ô nào nên trả-1.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `1`, `-1`.
:::

:::
:::example Ví dụ 4 — Một phần tử ở biên điểm {level=1 dang=D4}
Điểm 0 vẫn là dữ liệu hợp lệ.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 0) };

System.out.print(average(a));
```

:::solution 
**Nhận dạng.** Điểm 0 vẫn là dữ liệu hợp lệ.

**Giải.**

1. n=1, sum=0.
2. 0.0/1=0.0; không nhầm 0 với dữ liệu thiếu.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `0.0`.
:::

:::
:::example Ví dụ 5 — Không tự bịa trung bình mảng rỗng {level=2 dang=D5}
Kiểm hợp đồng empty.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
System.out.print(average(new Result[] {}));
```

:::solution 
**Nhận dạng.** Kiểm hợp đồng empty.

**Giải.**

1. Không có n dương để chia.
2. Phương thức từ chối rõ thay vì NaN hoặc 0 khó phân biệt.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `IllegalArgumentException`.
:::

:::
:::example Ví dụ 6 — Constructor chặn sai miền {level=2 dang=D6}
Điểm 11 không được tạo thành Result.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
new Result("An", 11);
```

:::solution 
**Nhận dạng.** Điểm 11 không được tạo thành Result.

**Giải.**

1. 11 lớn hơn 10.
2. Constructor ném ngoại lệ trước khi đối tượng hợp lệ được đưa vào tập.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `IllegalArgumentException`.
:::

:::
:::example Ví dụ 7 — Alias của mảng đối tượng {level=3 dang=D7}
Thay ô qua alias rồi kiểm cả hai biến.

Thành viên đặt trong lớp `Demo`, ngoài `main`:

```java
static class Result {

    private final String name;
    private final int score;

    Result(String name, int score) {
        if (
            name == null || name.isBlank() || score < 0 || score > 10
        ) throw new IllegalArgumentException("invalid result");
        this.name = name;
        this.score = score;
    }

    String getName() {
        return name;
    }

    int getScore() {
        return score;
    }
}

static double average(Result[] values) {
    if (values == null || values.length == 0) throw new IllegalArgumentException(
        "empty results"
    );
    int sum = 0;
    for (Result value : values) {
        if (value == null) throw new IllegalArgumentException("null result");
        sum += value.getScore();
    }
    return (double) sum / values.length;
}

static int find(Result[] values, String target) {
    if (values == null || target == null) throw new IllegalArgumentException(
        "null input"
    );
    for (int i = 0; i < values.length; i++) {
        if (values[i] == null) throw new IllegalArgumentException("null result");
        if (values[i].getName().equals(target)) return i;
    }
    return -1;
}
```

Đặt các lệnh sau trong `main` (có `import java.util.*;` nếu dùng tiện ích):

```java
Result[] a = { new Result("An", 8) };

Result[] b = a;

b[0] = new Result("Chi", 9);

System.out.println(a[0].getName());

b = new Result[] { new Result("Dung", 5) };

System.out.print(a[0].getName());
```

:::solution 
**Nhận dạng.** Thay ô qua alias rồi kiểm cả hai biến.

**Giải.**

1. a vàb cùng trỏ mảng đầu nên thay b [0] được nhìn qua a.
2. Gán b sang mảng khác không đổi a.

**Kiểm tra.** Chạy Java 21 với input cố định và so kết quả với phép tính/đặc tả độc lập; ca lỗi được giữ lại làm hồi quy.

**Đáp số.** `Chi`, `Chi`.
:::

:::

## Bẫy thường gặp và đối chiếu

:::warning Cách sai và cách đúng
- **Sai:** new Result [3] đã tạo 3 học viên. **Đúng:** Mới có 3 ô null; tạo từng Result.
- **Sai:** (double)(sum/n) giữ phần lẻ. **Đúng:** Ép sum trước chia: (double)sum/n.
- **Sai:** Tìm tên bằng ==. **Đúng:** Dùng equals cho nội dung.
- **Sai:** Mảng rỗng trung bình luôn bằng 0. **Đúng:** Theo hợp đồng này rỗng bị từ chối; 0 là điểm thật có nghĩa.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Result / Result [] | Một kết quả / tập tham chiếu tới kết quả. |
| length / size() | Mảng / ArrayList. |
| Không thấy / đầu vào sai | Trả-1 / ném lỗi theo hợp đồng. |

:::note Nhìn trước
Dùng kiến thức này ở [[v1-13-3]].
:::

## Bảng quy tắc và công thức

:::formulas Tra nhanh
| Tác vụ | Hợp đồng |
|---|---|
| Constructor | name không null/blank; 0≤score≤10 |
| average | n>0; (double)sum/n |
| find | equals, trả chỉ số khớp đầu hoặc -1 |
| Duyệt | 0≤i<length |
| Alias | Sao chép tham chiếu không sao chép đối tượng |
| Nộp Lab 2 | Source + test evidence; cá nhân, không AI |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| array of objects | mảng đối tượng |
| invariant | bất biến |
| constructor | hàm tạo |
| aggregation | tổng hợp |
| aliasing | nhiều biến cùng trỏ |
| encapsulation | đóng gói |

## Tự kiểm tra

:::quiz Câu 1
new Result [1] có a [0] bằng gì?

:::answer null
Tạo mảng tham chiếu chưa gọi constructor từng Result.
:::

:::
:::quiz Câu 2
Trung bình 6 và 9 là bao nhiêu?

:::answer 7.5
Tổng 15 chia 2 bằng 7.5 với phép chia thực.
:::

:::
:::quiz Câu 3
Vì sao cần đọc chương 8 trước Lab 2 dù lịch xếp sau?

:::answer Đề Lab 2 yêu cầu lớp/ArrayList
Đó là bất thường lịch syllabus; đường đọc trước giúp có kiến thức cần dùng.
:::

:::
:::quiz Câu 4
Có thể bỏ lỗi mảng rỗng vì test thường đã PASS không?

:::answer Không
Empty là biên quan trọng; cần hành vi rõ theo hợp đồng.
:::

:::
:::quiz Câu 5
find không có tên trả gì trong mẫu?

:::answer -1
Đây là sentinel vì chỉ số hợp lệ không âm.
:::

:::
:::quiz Câu 6
Lab 2 có cho AI khi có khai báo không?

:::answer Không
Syllabus cấm AI trong Lab 1 vàLab 2; khai báo không đổi quy tắc đó.
:::

:::

## Nguồn đối chiếu

- [MOOC.fi Part 4.1](https://java-programming.mooc.fi/part-4/1-introduction-to-object-oriented-programming/) — Đã mở lớp, đối tượng, state/behavior và constructor.
- [MOOC.fi Part 3.3](https://java-programming.mooc.fi/part-3/3-arrays/) — Đã mở mảng, chỉ số, duyệt và tham số mảng.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở tham số, mảng, overload và phạm vi.
- [Javanotes 9 §8.2](https://math.hws.edu/javanotes/c8/s2.html) — Đã mở tiền/hậu điều kiện, trạng thái và bất biến.
