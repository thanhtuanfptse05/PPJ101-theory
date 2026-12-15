module.exports = require("../../../scripts/java-checks.cjs")("v1-3-3", [
  {
    "name": "VD1: Ký tự và chuỗi một ô",
    "code": "char c = 'Q'; String s = \"Q\"; System.out.println((int)c); System.out.println(s.length());",
    "members": "",
    "expect": "81\n1",
    "compileError": false
  },
  {
    "name": "VD2: Đọc ô đầu và ô cuối",
    "code": "String s=\"CODE\"; System.out.println(s.charAt(0)); System.out.println(s.charAt(s.length()-1));",
    "members": "",
    "expect": "C\nE",
    "compileError": false
  },
  {
    "name": "VD3: Tách đoạn ở giữa",
    "code": "String s=\"ROBOT\"; System.out.println(s.substring(1,4)); System.out.println(s.substring(4));",
    "members": "",
    "expect": "OBO\nT",
    "compileError": false
  },
  {
    "name": "VD4: Tách dữ liệu theo dấu bằng",
    "code": "String s=\"age=19\"; int p=s.indexOf(\"=\"); System.out.println(p); System.out.println(s.substring(0,p)); System.out.println(s.substring(p+1));",
    "members": "",
    "expect": "3\nage\n19",
    "compileError": false
  },
  {
    "name": "VD5: Xử lý tìm không thấy",
    "code": "String s=\"name\"; int p=s.indexOf(\"=\"); System.out.println(p); System.out.println(p<0?\"missing\":s.substring(p+1));",
    "members": "",
    "expect": "-1\nmissing",
    "compileError": false
  },
  {
    "name": "VD6: Nối số hay cộng số",
    "code": "System.out.println(\"N=\"+3+8); System.out.println(\"N=\"+(3+8));",
    "members": "",
    "expect": "N=38\nN=11",
    "compileError": false
  },
  {
    "name": "VD7: Chuỗi rỗng và mốc bằng nhau",
    "code": "String s=\"DOG\"; System.out.println(\"[\"+s.substring(2,2)+\"]\"); System.out.println(\"\".length()); System.out.println(\"\".indexOf(\"\"));",
    "members": "",
    "expect": "[]\n0\n0",
    "compileError": false
  },
  {
    "name": "VD8: Bất biến và phép gán",
    "code": "String s=\"java\"; String t=s; s.toUpperCase(); System.out.println(s); s=s.toUpperCase(); System.out.println(s); System.out.println(t);",
    "members": "",
    "expect": "java\nJAVA\njava",
    "compileError": false
  },
  {
    "name": "VD9: Ngoại lệ ở biên phải",
    "code": "String s=\"CAT\"; System.out.print(s.charAt(3));",
    "members": "",
    "expect": "!Exception:StringIndexOutOfBoundsException",
    "compileError": false
  },
  {
    "name": "VD10: Unicode không luôn một char",
    "code": "String s=\"A😀\"; System.out.println(s.length()); System.out.println(s.codePointCount(0,s.length()));",
    "members": "",
    "expect": "3\n2",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(\"BOOK\".charAt(3));",
    "members": "",
    "expect": "K",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(\"STONE\".substring(1,4));",
    "members": "",
    "expect": "TON",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(\"abc\".indexOf(\"z\"));",
    "members": "",
    "expect": "-1",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "String s=\"ok\"; s.toUpperCase(); System.out.print(s);",
    "members": "",
    "expect": "ok",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.println(\"S=\"+4+6);System.out.print(\"S=\"+(4+6));",
    "members": "",
    "expect": "S=46\nS=10",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(\"[\"+\"\".substring(0,0)+\"]\");",
    "members": "",
    "expect": "[]",
    "compileError": false
  }
]);
