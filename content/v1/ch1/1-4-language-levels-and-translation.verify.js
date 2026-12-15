module.exports = require("../../../scripts/java-checks.cjs")("v1-1-4", [
  {
    "name": "VD1: Tách token khai báo",
    "code": "int score=18;System.out.print(score);",
    "members": "",
    "expect": "18",
    "compileError": false
  },
  {
    "name": "VD2: Cây cú pháp và ưu tiên",
    "code": "System.out.print(2+3*4);",
    "members": "",
    "expect": "14",
    "compileError": false
  },
  {
    "name": "VD3: Literal chưa kết thúc",
    "code": "String s = \"oops;",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "unclosed string literal"
  },
  {
    "name": "VD4: Lỗi cú pháp",
    "code": "int n = 2 + );",
    "members": "",
    "expect": "",
    "compileError": true
  },
  {
    "name": "VD5: Lỗi ngữ nghĩa tĩnh",
    "code": "int n=\"7\";",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "incompatible types"
  },
  {
    "name": "VD6: Runtime sau compile",
    "code": "int x=8,y=0;System.out.print(x/y);",
    "members": "",
    "expect": "!Exception:ArithmeticException",
    "compileError": false
  },
  {
    "name": "VD7: Lỗi logic qua kiểm compile",
    "code": "int a=4,b=7;System.out.println(a*b);System.out.print(2*(a+b));",
    "members": "",
    "expect": "28\n22",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print((2+3)*4);",
    "members": "",
    "expect": "20",
    "compileError": false
  }
]);
