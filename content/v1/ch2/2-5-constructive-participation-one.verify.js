module.exports = require("../../../scripts/java-checks.cjs")("v1-2-5", [
  {
    "name": "VD1: IPO cho tiền vé",
    "code": "System.out.print(20*3);",
    "members": "",
    "expect": "60",
    "compileError": false
  },
  {
    "name": "VD2: Test biên bằng 0",
    "code": "System.out.print(20*0);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD3: Test ngoài miền",
    "code": "int n=-2;System.out.print(n<0||n>50?\"INVALID\":Integer.toString(20*n));",
    "members": "",
    "expect": "INVALID",
    "compileError": false
  },
  {
    "name": "VD4: Review thiếu bước lưu giá trị",
    "code": "int a=1,b=7;a=b;b=a;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "7 7",
    "compileError": false
  },
  {
    "name": "VD5: Sửa và kiểm lại",
    "code": "int a=1,b=7;int t=a;a=b;b=t;System.out.println(a+\" \"+b);a=4;b=4;t=a;a=b;b=t;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "7 1\n4 4",
    "compileError": false
  },
  {
    "name": "VD6: Review lỗi đơn vị",
    "code": "System.out.print((250/100.0)*4);",
    "members": "",
    "expect": "10.0",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(20*0);",
    "members": "",
    "expect": "0",
    "compileError": false
  }
]);
