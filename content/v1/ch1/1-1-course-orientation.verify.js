module.exports = require("../../../scripts/java-checks.cjs")("v1-1-1", [
  {
    "name": "VD1: Tính thời lượng tiếp xúc",
    "code": "System.out.print(60*45/60);",
    "members": "",
    "expect": "45",
    "compileError": false
  },
  {
    "name": "VD2: Ngưỡng tham dự",
    "code": "System.out.print((int)Math.ceil(60*0.8));",
    "members": "",
    "expect": "48",
    "compileError": false
  },
  {
    "name": "VD3: Tính tổng từ điểm nhóm",
    "code": "System.out.printf(Locale.ROOT,\"%.1f\",.5*6+.1*8+.1*7+.2*7+.1*5);",
    "members": "",
    "expect": "6.4",
    "compileError": false
  },
  {
    "name": "VD4: Tổng cao nhưng PE thấp",
    "code": "double total=.5*3+.1*10+.1*10+.2*10+.1*10;System.out.println(total);System.out.print(3>=4);",
    "members": "",
    "expect": "6.5\nfalse",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(60*80/100);",
    "members": "",
    "expect": "48",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "System.out.printf(Locale.ROOT,\"%.1f\",.5*4+.5*6);",
    "members": "",
    "expect": "5.0",
    "compileError": false
  }
]);
