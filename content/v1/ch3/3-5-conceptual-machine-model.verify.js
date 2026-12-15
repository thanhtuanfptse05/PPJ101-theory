module.exports = require("../../../scripts/java-checks.cjs")("v1-3-5", [
  {
    "name": "VD1: Bản sao số nguyên",
    "code": "int a=4,b=a;b=9;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "4 9",
    "compileError": false
  },
  {
    "name": "VD2: Hai alias của một mảng",
    "code": "int[] a={2,6};int[] b=a;b[0]=7;System.out.print(a[0]+\" \"+b[0]);",
    "members": "",
    "expect": "7 7",
    "compileError": false
  },
  {
    "name": "VD3: Gán lại tham chiếu",
    "code": "int[] a={3};int[] b=a;b=new int[]{8};System.out.print(a[0]+\" \"+b[0]);",
    "members": "",
    "expect": "3 8",
    "compileError": false
  },
  {
    "name": "VD4: Tham số int",
    "code": "int n=5;change(n);System.out.print(n);",
    "members": "static void change(int x){x=99;}",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "VD5: Tham số mảng: sửa rồi gán lại",
    "code": "int[] a={1};change(a);System.out.print(a[0]);",
    "members": "static void change(int[] p){p[0]=9;p=new int[]{4};}",
    "expect": "9",
    "compileError": false
  },
  {
    "name": "VD6: Đặt một alias thành null",
    "code": "int[] a={6};int[] b=a;a=null;System.out.print(b[0]);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "VD7: Mỗi lời gọi có frame riêng",
    "code": "System.out.print(f(3));",
    "members": "static int g(int y){return y*2;} static int f(int x){return g(x)+1;}",
    "expect": "7",
    "compileError": false
  },
  {
    "name": "VD8: Gọi phương thức qua null",
    "code": "String s=null;System.out.print(s.length());",
    "members": "",
    "expect": "!Exception:NullPointerException",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int[] a={2};int[] b=a;b[0]++;System.out.print(a[0]);",
    "members": "",
    "expect": "3",
    "compileError": false
  }
]);
