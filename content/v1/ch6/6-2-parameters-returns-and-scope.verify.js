module.exports = require("../../../scripts/java-checks.cjs")("v1-6-2", [
  {
    "name": "VD1: Tăng bản sao",
    "code": "int n=4;inc(n);System.out.print(n);",
    "members": "static void inc(int x){x++;}",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "VD2: Gán kết quả trả về",
    "code": "int n=4;n=inc(n);System.out.print(n);",
    "members": "static int inc(int x){return x+1;}",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "VD3: Vết lời gọi lồng",
    "code": "System.out.print(f(g(3)));",
    "members": "static int g(int x){return x+2;}static int f(int x){return 2*x;}",
    "expect": "10",
    "compileError": false
  },
  {
    "name": "VD4: Local che field",
    "code": "int n=3;System.out.print(n+\",\"+readField());",
    "members": "static int n=9;static int readField(){return n;}",
    "expect": "3,9",
    "compileError": false
  },
  {
    "name": "VD5: Sửa mảng rồi gán lại",
    "code": "int[] a={2};change(a);System.out.print(a[0]);",
    "members": "static void change(int[] p){p[0]=9;p=new int[]{5};}",
    "expect": "9",
    "compileError": false
  },
  {
    "name": "VD6: Early return",
    "code": "System.out.println(abs(-6));System.out.print(abs(4));",
    "members": "static int abs(int x){if(x<0)return -x;return x;}",
    "expect": "6\n4",
    "compileError": false
  },
  {
    "name": "VD7: String bất biến qua tham số",
    "code": "String s=\"ok\";rename(s);System.out.print(s);",
    "members": "static void rename(String text){text=\"changed\";}",
    "expect": "ok",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int x=7;f(x);System.out.print(x);",
    "members": "static void f(int p){p=0;}",
    "expect": "7",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int[] a={1};f(a);System.out.print(a[0]);",
    "members": "static void f(int[] p){p[0]=8;}",
    "expect": "8",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int[] a={1};f(a);System.out.print(a[0]);",
    "members": "static void f(int[] p){p=new int[]{8};}",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "f(2);System.out.print(\"end\");",
    "members": "static int f(int x){return x+1;}",
    "expect": "end",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(f(3)+f(4));",
    "members": "static int f(int x){return 2*x;}",
    "expect": "14",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(f(-1));",
    "members": "static String f(int x){if(x<0)return \"negative\";return \"other\";}",
    "expect": "negative",
    "compileError": false
  }
]);
