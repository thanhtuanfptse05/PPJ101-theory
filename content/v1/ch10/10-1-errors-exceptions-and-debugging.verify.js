module.exports = require("../../../scripts/java-checks.cjs")("v1-10-1", [
  {
    "name": "VD1: Chuỗi chưa đóng",
    "code": "String s=\"abc;",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "unclosed string literal"
  },
  {
    "name": "VD2: Thiếu biểu thức",
    "code": "int x = ;",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "illegal start of expression"
  },
  {
    "name": "VD3: Sai kiểu tĩnh",
    "code": "int x = \"12\";",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "incompatible types"
  },
  {
    "name": "VD4: Chia nguyên cho0",
    "code": "int d=0;System.out.print(8/d);",
    "members": "",
    "expect": "!Exception:ArithmeticException",
    "compileError": false
  },
  {
    "name": "VD5: Đọc hai frame của trace",
    "code": "try{caller();}catch(ArithmeticException e){System.out.println(e.getStackTrace()[0].getMethodName());System.out.print(e.getStackTrace()[1].getMethodName());}",
    "members": "static int divide(int d){return 8/d;}static void caller(){divide(0);}",
    "expect": "divide\ncaller",
    "compileError": false
  },
  {
    "name": "VD6: Bắt lỗi parse và finally",
    "code": "try{System.out.print(Integer.parseInt(\"x\"));System.out.print(\"after parse\");}catch(NumberFormatException e){System.out.print(\"INVALID\");}finally{System.out.print(\"|DONE\");}",
    "members": "",
    "expect": "INVALID|DONE",
    "compileError": false
  },
  {
    "name": "VD7: Tiêu thụ token sai để tiếp tục",
    "code": "Scanner sc=new Scanner(\"x 7\");while(sc.hasNext()){if(sc.hasNextInt()){System.out.print(sc.nextInt());break;}System.out.print(\"skip \"+sc.next()+\"|\");}",
    "members": "",
    "expect": "skip x|7",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(7/2);",
    "members": "",
    "expect": "3",
    "compileError": false
  }
]);
