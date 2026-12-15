module.exports = require("../../../scripts/java-checks.cjs")("v1-7-4", [
  {
    "name": "VD1: Bí danh sửa cùng ô",
    "code": "int[] a={3,7};int[] b=a;b[0]=8;System.out.println(a[0]);System.out.print(a==b);",
    "members": "",
    "expect": "8\ntrue",
    "compileError": false
  },
  {
    "name": "VD2: Sửa qua tham số",
    "code": "int[] a={3};change(a);System.out.print(a[0]);",
    "members": "static void change(int[] p){p[0]=12;}",
    "expect": "12",
    "compileError": false
  },
  {
    "name": "VD3: Gán lại tham số",
    "code": "int[] a={3};reset(a);System.out.print(a[0]);",
    "members": "static void reset(int[] p){p=new int[]{12};}",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "VD4: Sao chép int[]",
    "code": "int[] a={2,5};int[] b=a.clone();b[0]=9;System.out.println(Arrays.toString(a));System.out.print(Arrays.toString(b));",
    "members": "",
    "expect": "[2, 5]\n[9, 5]",
    "compileError": false
  },
  {
    "name": "VD5: Trả mảng mới",
    "code": "int[] a={2,5};int[] b=doubled(a);System.out.println(Arrays.toString(a));System.out.print(Arrays.toString(b));",
    "members": "static int[] doubled(int[] a){int[] r=new int[a.length];for(int i=0;i<a.length;i++)r[i]=2*a[i];return r;}",
    "expect": "[2, 5]\n[4, 10]",
    "compileError": false
  },
  {
    "name": "VD6: Đảo tại chỗ",
    "code": "int[] a={2,6,8,9};reverse(a);System.out.print(Arrays.toString(a));",
    "members": "static void reverse(int[] a){for(int l=0,r=a.length-1;l<r;l++,r--){int t=a[l];a[l]=a[r];a[r]=t;}}",
    "expect": "[9, 8, 6, 2]",
    "compileError": false
  },
  {
    "name": "VD7: Mảng rỗng và một ô",
    "code": "int[] a={},b={7};reverse(a);reverse(b);System.out.println(Arrays.toString(a));System.out.print(Arrays.toString(b));",
    "members": "static void reverse(int[] a){for(int l=0,r=a.length-1;l<r;l++,r--){int t=a[l];a[l]=a[r];a[r]=t;}}",
    "expect": "[]\n[7]",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int[] a={1},b=a;b[0]=6;System.out.print(a[0]);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int[] a={1};System.out.print(a.clone()==a);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int[] a={1,2,3};int t=a[0];a[0]=a[2];a[2]=t;System.out.print(Arrays.toString(a));",
    "members": "",
    "expect": "[3, 2, 1]",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int[] a={1,2},b={1,2};System.out.println(Arrays.equals(a,b));System.out.print(a==b);",
    "members": "",
    "expect": "true\nfalse",
    "compileError": false
  }
]);
