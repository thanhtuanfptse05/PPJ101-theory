module.exports = require("../../../scripts/java-checks.cjs")("v1-3-1", [
  {
    "name": "VD1: Chọn kiểu và literal",
    "code": "int count=12;long total=3000000000L;double temp=23.5;boolean done=true;System.out.print(count+\" \"+total+\" \"+temp+\" \"+done);",
    "members": "",
    "expect": "12 3000000000 23.5 true",
    "compileError": false
  },
  {
    "name": "VD2: Khai báo rồi cập nhật",
    "code": "int count=4;count=count+3;count--;System.out.print(count);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "VD3: Hai biến nguyên thủy",
    "code": "int a=6,b=a;a=10;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "10 6",
    "compileError": false
  },
  {
    "name": "VD4: Đọc biến cục bộ chưa gán",
    "code": "int n;System.out.print(n);",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "might not have been initialized"
  },
  {
    "name": "VD5: Gán lại final",
    "code": "final int limit=5;limit=6;",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "cannot assign a value to final variable"
  },
  {
    "name": "VD6: Tràn tại cực đại int",
    "code": "int x=Integer.MAX_VALUE;System.out.print(x+1);",
    "members": "",
    "expect": "-2147483648",
    "compileError": false
  },
  {
    "name": "VD7: Nâng kiểu trước phép nhân",
    "code": "long a=50000*50000;long b=50000L*50000;System.out.println(a);System.out.print(b);",
    "members": "",
    "expect": "-1794967296\n2500000000",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(Byte.MAX_VALUE);",
    "members": "",
    "expect": "127",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int a=2,b=a;a++;System.out.print(b);",
    "members": "",
    "expect": "2",
    "compileError": false
  }
]);
