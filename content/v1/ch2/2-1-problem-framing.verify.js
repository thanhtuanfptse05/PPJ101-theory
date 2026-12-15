module.exports = require("../../../scripts/java-checks.cjs")("v1-2-1", [
  {
    "name": "VD1: Diện tích có đơn vị",
    "code": "double width=40/100.0;System.out.printf(Locale.ROOT,\"%.1f\",3*width);",
    "members": "",
    "expect": "1.2",
    "compileError": false
  },
  {
    "name": "VD2: Tiền vé và biên 0",
    "code": "System.out.println(35*0);System.out.print(35*4);",
    "members": "",
    "expect": "0\n140",
    "compileError": false
  },
  {
    "name": "VD3: Đổi phút thành giờ và phút",
    "code": "int t=137;System.out.print(t/60+\" \"+t%60);",
    "members": "",
    "expect": "2 17",
    "compileError": false
  },
  {
    "name": "VD4: Trung bình phải giữ phần lẻ",
    "code": "System.out.printf(Locale.ROOT,\"%.2f\",(6+7+9)/3.0);",
    "members": "",
    "expect": "7.33",
    "compileError": false
  },
  {
    "name": "VD5: Báo input không hợp lệ",
    "code": "int score=-1;System.out.print(score<0||score>10?\"INVALID\":\"VALID\");",
    "members": "",
    "expect": "INVALID",
    "compileError": false
  },
  {
    "name": "VD6: Đặc tả làm tròn",
    "code": "System.out.printf(Locale.ROOT,\"%.1f\",125*(1-.12));",
    "members": "",
    "expect": "110.0",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(125/60+\" \"+125%60);",
    "members": "",
    "expect": "2 5",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print((2+3)/2.0);",
    "members": "",
    "expect": "2.5",
    "compileError": false
  }
]);
