module.exports = require("../../../scripts/java-checks.cjs")("v1-3-4", [
  {
    "name": "VD1: Nới int sang double",
    "code": "int n=9;double x=n;System.out.print(x);",
    "members": "",
    "expect": "9.0",
    "compileError": false
  },
  {
    "name": "VD2: Thu hẹp double âm",
    "code": "System.out.print((int)-6.9);",
    "members": "",
    "expect": "-6",
    "compileError": false
  },
  {
    "name": "VD3: Thu hẹp sang byte",
    "code": "System.out.print((byte)130);",
    "members": "",
    "expect": "-126",
    "compileError": false
  },
  {
    "name": "VD4: Đặt cast trước hoặc sau phép chia",
    "code": "System.out.println((double)(9/4));System.out.print((double)9/4);",
    "members": "",
    "expect": "2.0\n2.25",
    "compileError": false
  },
  {
    "name": "VD5: char và trị số chữ số ASCII",
    "code": "System.out.println((int)'B');System.out.print('8'-'0');",
    "members": "",
    "expect": "66\n8",
    "compileError": false
  },
  {
    "name": "VD6: Parse rồi đổi ngược về chuỗi",
    "code": "int x=Integer.parseInt(\"42\");String s=String.valueOf(x+3);System.out.print(s);",
    "members": "",
    "expect": "45",
    "compileError": false
  },
  {
    "name": "VD7: Parse văn bản không hợp lệ",
    "code": "System.out.print(Integer.parseInt(\"4.2\"));",
    "members": "",
    "expect": "!Exception:NumberFormatException",
    "compileError": false
  },
  {
    "name": "VD8: Mất chính xác khi nới rộng",
    "code": "long n=9007199254740993L;double d=n;System.out.print((long)d);",
    "members": "",
    "expect": "9007199254740992",
    "compileError": false
  },
  {
    "name": "VD9: var vẫn có kiểu tĩnh",
    "code": "var n=3;n=\"x\";",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "incompatible types"
  },
  {
    "name": "Câu1",
    "code": "System.out.print((int)5.9);",
    "members": "",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print((double)(5/2));",
    "members": "",
    "expect": "2.0",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print((byte)255);",
    "members": "",
    "expect": "-1",
    "compileError": false
  }
]);
