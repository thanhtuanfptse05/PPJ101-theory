module.exports = require("../../../scripts/java-checks.cjs")("v1-11-3", [
  {
    "name": "VD2: Đọc vết trước phản biện",
    "code": "int[] a={3,5,7}; int sum=0; for(int i=0;i<a.length-1;i++)sum+=a[i]; System.out.print(sum);",
    "members": "",
    "expect": "8",
    "compileError": false
  },
  {
    "name": "VD3: Sửa đúng biên rồi kiểm lại",
    "code": "int[] a={3,5,7}; int sum=0; for(int i=0;i<a.length;i++)sum+=a[i]; System.out.print(sum);",
    "members": "",
    "expect": "15",
    "compileError": false
  },
  {
    "name": "VD4: Thêm hồi quy mảng rỗng",
    "code": "int[] a={}; int sum=0; for(int x:a)sum+=x; System.out.print(sum);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD7: Đối chiếu ca đơn phần tử",
    "code": "int[] a={6}; int s=0; for(int x:a)s+=x; System.out.print(s);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int s=0;for(int x:new int[]{2,9})s+=x;System.out.print(s);",
    "members": "",
    "expect": "11",
    "compileError": false
  }
]);
