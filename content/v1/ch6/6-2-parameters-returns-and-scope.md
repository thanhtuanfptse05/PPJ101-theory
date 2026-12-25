---
id: v1-6-2
section: "6.2"
vol: 1
chapter: 6
title: Parameters Returns and Scope
titleVi: Tham số, trả về và phạm vi
sessions: [27]
clo: [CLO3, CLO7]
exams: [PT2, PE]
tag: core
prereq: [v1-6-1]
next: [v1-6-3]
---

# 6.2 Tham số, trả về và phạm vi (Parameters Returns and Scope)

## Thử ngay · Hàm cộng một có sửa số táo ban đầu không?

Bạn có 3 quả táo, gọi addOne để tính số sau khi thêm một quả. Hãy đoán apples có tự thành 4 không hay chỉ biến after nhận 4.

```java
public class Main {

    public static void main(String[] args) {
        int apples = 3;
        int after = addOne(apples);
        System.out.println("Ban dau: " + apples);
        System.out.println("Ket qua: " + after);
    }

    static int addOne(int x) {
        x++;
        return x;
    }
}
```

```text
Ban dau: 3
Ket qua: 4
```

1. main giữ apples=3 và gửi giá trị 3 vào lời gọi.
2. addOne có biến riêng tên x, nhận bản sao 3. Nó tăng x thành 4 và return 4.
3. main gán 4 vào after. Không có dòng nào gán lại apples nên apples vẫn 3.
4. Hai biến apples và x không phải cùng một chỗ chứa, dù lúc đầu cùng mang số 3.

**Thử sửa.** Đổi `int apples = 3;` thành `int apples = 0;`. Hai dòng bây giờ là 0 và 0 hay 0 và 1?

```text
Ban dau: 0
Ket qua: 1
```

Gửi 0 thì x tăng từ 0 lên 1; after nhận 1 còn apples giữ 0. Java luôn sao chép **giá trị** khi truyền vào tham số. Cần theo dõi chỗ chứa nào đang bị sửa, không chỉ nhìn tên hàm.

:::summary Tóm tắt 1 phút
Mỗi lần gọi phương thức, các tham số và biến cục bộ của lần đó là riêng. Sửa một tham số số nguyên không tự sửa biến của main. Với đối tượng, bản sao tham chiếu có thể vẫn trỏ chung dữ liệu; bài này giúp bạn phân biệt sửa dữ liệu chung với chỉ đổi một biến cục bộ.
:::

:::goals Học xong làm được
- Vẽ được các biến riêng của main và phương thức được gọi.
- Giải thích return khác với tự sửa biến nơi gọi.
- Phân biệt đổi tham chiếu và sửa đối tượng được trỏ tới.
:::

:::intuition Bức tranh lớn
Bạn đưa cho người khác một bản sao địa chỉ nhà. Họ có thể tới đúng căn nhà và sửa đồ bên trong. Nhưng nếu họ đổi địa chỉ ghi trên bản sao của họ, tờ địa chỉ bạn giữ không tự đổi. Tham chiếu tới đối tượng cũng cần đọc theo hai việc khác nhau như thế.
:::

## 1. Tham số là bản sao

Khi gọi `f(n)`, máy lấy **giá trị** của `n`, chép vào hộp tham số của `f`. Từ đó hai hộp không liên quan nhau.

```java run
public class Main {

    static void addOne(int x) {
        x = x + 1;
        System.out.println("  trong ham: x = " + x);
    }

    public static void main(String[] args) {
        int n = 5;
        addOne(n);
        System.out.println("ngoai ham: n = " + n);
    }
}
```

```text
  trong ham: x = 6
ngoai ham: n = 5
```

Kể cả đặt trùng tên `n` cho tham số thì vẫn là hai hộp khác nhau, nằm trên hai khung khác nhau.

Cơ chế này là **truyền theo giá trị** (pass by value). Java chỉ có đúng một kiểu truyền này.

:::figure v1-6-2-h1
n ở main và x ở inc là hai chỗ chứa; x tăng không tự làm n tăng.
:::

## 2. Muốn nhận thay đổi thì phải trả về và gán lại

```java run
public class Main {

    static int addOne(int x) {
        return x + 1;
    }

    public static void main(String[] args) {
        int n = 5;
        addOne(n);
        System.out.println("Goi khong nhan : " + n);
        n = addOne(n);
        System.out.println("Goi va gan lai : " + n);
    }
}
```

```text
Goi khong nhan : 5
Goi va gan lai : 6
```

Dòng đầu tiên gọi xong thì số 6 bị vứt đi. Đây là lỗi rất khó thấy vì máy không báo gì. Kết quả trả về chỉ có tác dụng khi bạn **làm gì đó với nó**: gán, in, hoặc dùng trong phép tính.

## 3. Phạm vi: biến sống ở đâu

Phạm vi (scope) là vùng code nhìn thấy được một biến. Quy tắc: từ chỗ khai báo tới dấu `}` đóng khối chứa nó.

```java bad
public class Main {

    static void work() {
        int secret = 42;
    }

    public static void main(String[] args) {
        work();
        System.out.println(secret);
    }
}
```

```text
Main.java:9: error: cannot find symbol
        System.out.println(secret);
                           ^
  symbol:   variable secret
  location: class Main
1 error
```

`secret` chỉ tồn tại trong `work`. Phương thức này không thấy biến của phương thức kia. Muốn đưa dữ liệu qua lại thì dùng **tham số** (vào) và **return** (ra).

Khối `if`, `for` cũng có phạm vi riêng:

```java bad
public class Main {

    public static void main(String[] args) {
        int score = 8;
        if (score >= 5) {
            String msg = "Dat";
        }
        System.out.println(msg);
    }
}
```

```text
Main.java:8: error: cannot find symbol
        System.out.println(msg);
                           ^
  symbol:   variable msg
  location: class Main
1 error
```

Cần dùng `msg` sau `if` thì khai báo trước `if`.

:::figure v1-6-2-h2
Tên x xuất hiện ở hai khung không biến chúng thành một biến chung.
:::

## 4. Biến chung của lớp

Biến khai báo ngoài mọi phương thức, có `static`, được mọi phương thức trong lớp nhìn thấy:

```java run
public class Main {

    static int counter = 0;

    static void click() {
        counter++;
    }

    public static void main(String[] args) {
        click();
        click();
        int counter = 100;
        System.out.println("bien rieng: " + counter);
        System.out.println("bien chung: " + Main.counter);
    }
}
```

```text
bien rieng: 100
bien chung: 2
```

Khi biến riêng trùng tên, nó **che** biến chung (shadowing). Viết `Main.counter` để chỉ rõ biến chung.

Đừng lạm dụng biến chung. Phương thức lén đọc và sửa biến chung thì rất khó đoán kết quả. Đa số trường hợp, tham số và `return` là đủ.

## 5. Mảng: hàm sửa được bên trong

Với mảng, thứ được chép là **mũi tên**, nên hàm đi tới đúng mảng thật:

```java run
import java.util.Arrays;

public class Main {

    static void doubleAll(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            arr[i] = arr[i] * 2;
        }
    }

    static void replace(int[] arr) {
        arr = new int[] { 0, 0, 0 };
    }

    public static void main(String[] args) {
        int[] data = { 1, 2, 3 };
        doubleAll(data);
        System.out.println("Sau doubleAll: " + Arrays.toString(data));
        replace(data);
        System.out.println("Sau replace  : " + Arrays.toString(data));
    }
}
```

```text
Sau doubleAll: [2, 4, 6]
Sau replace  : [2, 4, 6]
```

- `arr[i] = ...` sửa **nội dung** mảng chung → `data` đổi.
- `arr = new ...` chỉ xoay mũi tên riêng của hàm → `data` không đổi.

`doubleAll` là `void` mà vẫn có tác dụng ra bên ngoài. Thay đổi kiểu này gọi là **tác dụng phụ** (side effect), nên ghi rõ trong chú thích để người gọi biết.

:::figure v1-6-2-h3
Sửa p[0] làm mảng chung đổi, nên a cũng đọc được số 9.
:::

`String` cũng là mũi tên, nhưng chuỗi không sửa được nội dung, nên hàm không bao giờ làm đổi được chuỗi của nơi gọi. Muốn đổi thì phải trả về chuỗi mới.

:::figure v1-6-2-h4
Gán p sang mảng mới chỉ chuyển mũi tên p; a còn chỉ vào mảng cũ.
:::

| Đưa vào hàm | Hàm có làm đổi được dữ liệu bên ngoài? |
|---|---|
| `int`, `double`, `boolean`, `char` | không |
| `String` | không |
| mảng, đổi `arr[i]` | **có** |
| mảng, gán `arr = ...` | không |

## 6. Return sớm: loại trường hợp xấu trước

`return` thoát ngay, nên có thể xử lý các trường hợp đặc biệt ở đầu hàm, phần chính khỏi phải lồng sâu:

```java run
public class Main {

    static String ticket(int age) {
        if (age < 0) {
            return "Tuoi sai";
        }
        if (age < 6) {
            return "Mien phi";
        }
        if (age < 18) {
            return "Nua gia";
        }
        return "Nguyen gia";
    }

    public static void main(String[] args) {
        System.out.println(ticket(-1));
        System.out.println(ticket(4));
        System.out.println(ticket(17));
        System.out.println(ticket(30));
    }
}
```

```text
Tuoi sai
Mien phi
Nua gia
Nguyen gia
```

Trong phương thức `void`, viết `return;` không kèm giá trị để thoát sớm.

## Chỗ dễ nhầm

:::warning Cách sai và cách đúng
- **Dễ viết nhầm:** Nói truyền mảng là Java truyền theo tham chiếu. **Nên viết:** Nói Java sao chép giá trị tham chiếu; hai biến có thể cùng trỏ một mảng.
- **Dễ viết nhầm:** Cho rằng gán tham số sang new sẽ kéo biến caller sang theo. **Nên viết:** Tách rõ đổi biến tham số với sửa ô dữ liệu của đối tượng chung.
- **Dễ viết nhầm:** Thấy hai biến cùng tên thì coi là cùng biến. **Nên viết:** Vẽ mỗi lời gọi một khung riêng và đặt biến đúng khung.
:::

| Dễ nhầm | Cách phân biệt |
|---|---|
| Rebind / mutate | Gán lại tham chiếu cục bộ / sửa nội dung đối tượng. |
| Scope / lifetime frame | Vùng mã thấy tên / khoảng thời gian lời gọi hoạt động. |
| Return / gán ở caller | Tạo giá trị lời gọi / ghi giá trị vào biến caller. |

## Đọc thêm code có lời giải

Đoán kết quả trước, rồi mở lời giải hoặc bấm **Chạy từng dòng** để kiểm.

:::example Ví dụ 1 — Tăng bản sao {level=1 dang=D1}
Gọi inc(n) rồi in n ở main. Có dòng nào gán lại n không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void inc(int x) {
        x++;
    }

    public static void main(String[] args) {
        int n = 4;
        inc(n);
        System.out.print(n);
    }
}
```

:::solution
```text
4
```

**Đọc từng bước.**

1. n=4 được sao chép vào x của inc. x++ thành 5 trong khung inc.
2. inc không trả kết quả và main không gán lại n, nên lệnh in thấy n vẫn 4.

**Đáp số.** 4.
:::

:::

:::example Ví dụ 2 — Gán kết quả trả về {level=2 dang=D2}
Lần này main gán lại n bằng kết quả inc(n).

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int inc(int x) {
        return x + 1;
    }

    public static void main(String[] args) {
        int n = 4;
        n = inc(n);
        System.out.print(n);
    }
}
```

:::solution
```text
5
```

**Đọc từng bước.**

1. inc nhận 4 và return 5.
2. Lệnh n=... đang ở main ghi 5 vào chính n của main, nên kết quả khác ví dụ trước.

**Đáp số.** 5.
:::

:::

:::example Ví dụ 3 — Vết lời gọi lồng {level=2 dang=D3}
Đọc từ trong ra ngoài với f(g(3)).

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int g(int x) {
        return x + 2;
    }

    static int f(int x) {
        return 2 * x;
    }

    public static void main(String[] args) {
        System.out.print(f(g(3)));
    }
}
```

:::solution
```text
10
```

**Đọc từng bước.**

1. Muốn gọi f, trước hết phải có đối số: g(3) trả 5.
2. Sau đó f nhận 5 và nhân 2, trả 10 để in. Hai lần gọi có khung riêng.

**Đáp số.** 10.
:::

:::

:::example Ví dụ 4 — Local che field {level=2 dang=D4}
Có field n=9 nhưng main lại khai báo local n=3.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int n = 9;

    static int readField() {
        return n;
    }

    public static void main(String[] args) {
        int n = 3;
        System.out.print(n + "," + readField());
    }
}
```

:::solution
```text
3,9
```

**Đọc từng bước.**

1. Tên n trong main trỏ tới local 3 nên phần đầu in 3.
2. readField không có local n, nên nó đọc field 9 và trả 9.

**Đáp số.** 3,9.
:::

:::

:::example Ví dụ 5 — Sửa mảng rồi gán lại {level=2 dang=D5}
Truyền mảng có một ô 2 vào change. Theo dõi hai kiểu gán trong đó.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void change(int[] p) {
        p[0] = 9;
        p = new int[] { 5 };
    }

    public static void main(String[] args) {
        int[] a = { 2 };
        change(a);
        System.out.print(a[0]);
    }
}
```

:::solution
```text
9
```

**Đọc từng bước.**

1. p nhận bản sao tham chiếu đang trỏ cùng mảng với a. p[0]=9 sửa mảng đó.
2. p=new int[]{5} chỉ đổi p sang mảng mới; a vẫn trỏ mảng đã chứa 9 nên in 9.

**Đáp số.** 9.
:::

:::

:::example Ví dụ 6 — Early return {level=2 dang=D6}
Hàm abs trả sớm khi gặp số âm.

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static int abs(int x) {
        if (x < 0) return -x;
        return x;
    }

    public static void main(String[] args) {
        System.out.println(abs(-6));
        System.out.print(abs(4));
    }
}
```

:::solution
```text
6
4
```

**Đọc từng bước.**

1. Với −6, nhánh x<0 đúng và return−x gửi 6 về; dòng returnx phía sau không chạy trong lần này.
2. Với 4, máy bỏ nhánh đầu và tới returnx, gửi 4 về.

**Đáp số.** 6 rồi 4.
:::

:::

:::example Ví dụ 7 — String bất biến qua tham số {level=2 dang=D7}
Đổi tên chuỗi qua tham số có làm biến s của main đổi chữ không?

Đặt phương thức sau bên trong lớp `Demo`, ở bên ngoài `main`:

```java run
public class Main {

    static void rename(String text) {
        text = "changed";
    }

    public static void main(String[] args) {
        String s = "ok";
        rename(s);
        System.out.print(s);
    }
}
```

:::solution
```text
ok
```

**Đọc từng bước.**

1. text ban đầu giữ cùng tham chiếu với s, nhưng text="changed" chỉ gán lại text.
2. s của main còn trỏ tới chuỗi ok. Không có thao tác nào sửa nội dung đối tượng String cũ.

**Đáp số.** ok.
:::

:::

## Gặp bài mới thì bắt đầu từ đâu?

:::strategy Các bước
1. Ghi giá trị ở main trước lời gọi.
2. Tạo một khung mới và chép giá trị từng đối số sang tham số.
3. Mỗi dòng gán: hỏi nó sửa biến riêng hay đi theo tham chiếu sửa dữ liệu?
4. Khi gặp return, đưa kết quả về đúng chỗ lời gọi ở main.
5. Kiểm riêng biến caller, dữ liệu chung và biến nhận kết quả.
:::

## Bài tập tự viết code

Tự gõ và chạy trên máy trước. Bí thì mở gợi ý, cuối cùng mới xem lời giải.

:::exercise Bài 1. Đoán kết quả {level=1}
Không chạy máy, cho biết in ra gì:

```java
static int f(int a) {
    a = a * 2;
    return a + 1;
}

// trong main
int a = 3;

int b = f(a);

System.out.println(a + " " + b);
```

:::solution
```java run
public class Main {

    static int f(int a) {
        a = a * 2;
        return a + 1;
    }

    public static void main(String[] args) {
        int a = 3;
        int b = f(a);
        System.out.println(a + " " + b);
    }
}
```

```text
3 7
```

`a` trong `f` là bản sao. Nó thành 6, trả về 7. `a` trong `main` vẫn là 3.
:::
:::

:::exercise Bài 2. Chuẩn hóa tên {level=2}
Viết `static String fixName(String s)`: bỏ khoảng trắng hai đầu, chữ đầu viết hoa, còn lại viết thường. `"  tUAN "` thành `"Tuan"`. Chuỗi rỗng thì trả lại chuỗi rỗng.

:::hint
Chuỗi không tự đổi, nên mỗi bước phải gán lại. Kiểm rỗng trước khi gọi `charAt(0)` hay `substring`.
:::

:::solution
```java run
public class Main {

    static String fixName(String s) {
        s = s.trim();
        if (s.isEmpty()) {
            return s;
        }
        return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();
    }

    public static void main(String[] args) {
        System.out.println("[" + fixName("  tUAN ") + "]");
        System.out.println("[" + fixName("   ") + "]");
    }
}
```

```text
[Tuan]
[]
```
:::
:::

:::exercise Bài 3. Hai cách tăng điểm {level=3}
Viết `addBonus(int[] scores, int bonus)` **sửa trực tiếp** mảng, tối đa 10 điểm. Viết `withBonus(...)` **trả về mảng mới**, giữ nguyên mảng cũ. In để chứng minh sự khác nhau.

:::hint
Bản thứ hai tạo `int[] result = new int[scores.length];` rồi ghi vào `result`. `Math.min(x, 10)` cho số nhỏ hơn trong hai số.
:::

:::solution
```java run
import java.util.Arrays;

public class Main {

    static void addBonus(int[] scores, int bonus) {
        for (int i = 0; i < scores.length; i++) {
            scores[i] = Math.min(scores[i] + bonus, 10);
        }
    }

    static int[] withBonus(int[] scores, int bonus) {
        int[] result = new int[scores.length];
        for (int i = 0; i < scores.length; i++) {
            result[i] = Math.min(scores[i] + bonus, 10);
        }
        return result;
    }

    public static void main(String[] args) {
        int[] a = { 5, 9, 7 };
        int[] b = withBonus(a, 2);
        System.out.println("a " + Arrays.toString(a) + ", b " + Arrays.toString(b));
        addBonus(a, 2);
        System.out.println("a " + Arrays.toString(a));
    }
}
```

```text
a [5, 9, 7], b [7, 10, 9]
a [7, 10, 9]
```
:::
:::

## Tự kiểm tra

:::quiz Câu 1
x ở main bằng 7, f chỉ gán tham số p=0. Sau đó in x được gì?
:::answer 7
7. f sửa biến p của nó, không có dòng nào gán vào x của main.
:::

:::

:::quiz Câu 2
a={1}; f nhận p và gán p[0]=8. main đọc a[0] được gì?
:::answer 8
8. a và p cùng trỏ mảng đó, nên sửa ô qua p được a nhìn thấy.
:::

:::

:::quiz Câu 3
a={1}; f chỉ gán p sang một mảng mới{8}. main đọc a[0] được gì?
:::answer 1
1. Mũi tên p đã chuyển nhưng a chưa chuyển sang mảng mới.
:::

:::

:::quiz Câu 4
Gọi f(2) trả 3 nhưng bỏ kết quả, sau đó in end. Có tự in 3 không?
:::answer Không; chỉ lệnh in end chạy
Không. Return đưa giá trị về biểu thức gọi chứ không viết chữ ra console. Chỉ lệnh in end tạo output.
:::

:::

:::quiz Câu 5
f(x)=2*x; f(3)+f(4) bằng mấy?
:::answer 14
14. Hai lần gọi trả 6 và 8, rồi caller mới cộng chúng.
:::

:::

:::quiz Câu 6
Đã return ở nhánh số âm thì có chạy tiếp dòng return còn lại không?
:::answer Không
Không trong lời gọi ấy. Caller nhận kết quả rồi mới tiếp tục phần việc của caller.
:::

:::

## Bảng tra nhanh

:::formulas Tra nhanh
| Hành động | Ảnh hưởng |
|---|---|
| p=x; gọi f(p) | Sao chép giá trị đối số |
| parameter=newObj | Chỉ đổi biến callee |
| parameter[index]=v | Có thể sửa đối tượng chung |
| caller=f(caller) | Caller chủ động nhận kết quả |
| return | Kết thúc một lời gọi hiện tại |
:::

## Thuật ngữ Anh–Việt

| English | Tiếng Việt |
|---|---|
| pass-by-value | truyền theo giá trị |
| stack frame | khung lời gọi |
| scope | phạm vi tên |
| local variable | biến cục bộ |
| aliasing | nhiều tham chiếu chung đích |
| early return | trả về sớm |

## Tìm hiểu thêm

:::deep Giải thích chặt chẽ hơn, đọc khi đã làm được bài tập
:::theorem Gán lại tham số không gán lại biến của main
**Cần thỏa những gì?** Đang xét phép gán vào tham số riêng của lời gọi, không phải sửa đối tượng chung; caller không tự gán kết quả và không có thao tác khác đổi biến ấy.

**Khi đó điều gì xảy ra?** Biến của caller giữ giá trị cũ sau lời gọi. Tham số có thể đã đổi trong khung của nó, nhưng đó là chỗ chứa khác.

**Nếu viết khác đi.** p[0]=9 đi theo tham chiếu để sửa mảng chung nên caller có thể thấy thay đổi. Đó không phải cùng hành động với p=new int[]{9}.
:::

:::proof Giải thích quy tắc
Hai chỗ chứa có thể ban đầu giữ cùng một con số hoặc cùng một tham chiếu. Ghi vào chỗ chứa thứ hai không ghi vào chỗ thứ nhất. Nếu cả hai giữ địa chỉ của cùng đối tượng, đi theo địa chỉ để sửa dữ liệu lại là câu chuyện khác.
:::
:::

:::recall Dùng lại kiến thức
Ôn mô hình máy ở [[v1-3-5]] và cách khai báo/gọi phương thức ở [[v1-6-1]].
:::

## Nguồn đối chiếu

- [Oracle · Passing Information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) — Đã mở: tham số, đối số và truyền theo giá trị.
- [Javanotes 9 §4.3](https://math.hws.edu/javanotes/c4/s3.html) — Đã mở: tham số, phạm vi và nạp chồng.
