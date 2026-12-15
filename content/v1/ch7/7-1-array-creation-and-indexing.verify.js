module.exports = require("../../../scripts/java-checks.cjs")("v1-7-1", [
  {
    "name": "VD1: Mảng số mặc định",
    "code": "int[] a=new int[3]; System.out.println(Arrays.toString(a)); System.out.println(a.length);",
    "members": "",
    "expect": "[0, 0, 0]\n3",
    "compileError": false
  },
  {
    "name": "VD2: Danh sách và cập nhật",
    "code": "int[] a={8,3,6}; a[1]=a[0]-2; System.out.print(Arrays.toString(a));",
    "members": "",
    "expect": "[8, 6, 6]",
    "compileError": false
  },
  {
    "name": "VD3: Phần tử tham chiếu",
    "code": "String[] a=new String[2]; boolean[] b=new boolean[2]; System.out.println(Arrays.toString(a)); System.out.print(Arrays.toString(b));",
    "members": "",
    "expect": "[null, null]\n[false, false]",
    "compileError": false
  },
  {
    "name": "VD4: Mảng rỗng",
    "code": "int[] a={}; int count=0; for(int x:a) count++; System.out.println(a.length);System.out.print(count);",
    "members": "",
    "expect": "0\n0",
    "compileError": false
  },
  {
    "name": "VD5: Lỗi biên phải",
    "code": "int[] a={4,7}; System.out.print(a[2]);",
    "members": "",
    "expect": "!Exception:ArrayIndexOutOfBoundsException",
    "compileError": false
  },
  {
    "name": "VD6: Không có đối tượng",
    "code": "int[] a=null; System.out.print(a.length);",
    "members": "",
    "expect": "!Exception:NullPointerException",
    "compileError": false
  },
  {
    "name": "VD7: Cấp phát âm",
    "code": "int n=-2; int[] a=new int[n]; System.out.print(a.length);",
    "members": "",
    "expect": "!Exception:NegativeArraySizeException",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(new int[4].length-1);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print((new boolean[1])[0]);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(new int[0].length);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "System.out.print((new String[1])[0]==null);",
    "members": "",
    "expect": "true",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int[] a={2,5};a[0]=a[1];System.out.print(a.length);",
    "members": "",
    "expect": "2",
    "compileError": false
  }
]);
