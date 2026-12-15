module.exports = require("../../../scripts/java-checks.cjs")("v1-3-2", [
  {
    "name": "VD1: Ưu tiên và dấu ngoặc",
    "code": "System.out.println(2+5*3);System.out.print((2+5)*3);",
    "members": "",
    "expect": "17\n21",
    "compileError": false
  },
  {
    "name": "VD2: Chia nguyên và chia thực",
    "code": "System.out.println(17/4);System.out.printf(Locale.ROOT,\"%.2f\",17/4.0);",
    "members": "",
    "expect": "4\n4.25",
    "compileError": false
  },
  {
    "name": "VD3: Chia và dư với số âm",
    "code": "System.out.print(-17/5+\" \"+(-17%5));",
    "members": "",
    "expect": "-3 -2",
    "compileError": false
  },
  {
    "name": "VD4: Đọc số rồi tên ở dòng sau",
    "code": "Scanner in=new Scanner(\"18\"+System.lineSeparator()+\"Lan\");int age=in.nextInt();in.nextLine();String name=in.nextLine();System.out.print(age+\" \"+name);",
    "members": "",
    "expect": "18 Lan",
    "compileError": false
  },
  {
    "name": "VD5: Định dạng tiền và phần trăm",
    "code": "System.out.printf(Locale.ROOT,\"%4d %.2f %d%%\",12,7.5,10);",
    "members": "",
    "expect": "  12 7.50 10%",
    "compileError": false
  },
  {
    "name": "VD6: Token sai kiểu",
    "code": "Scanner in=new Scanner(\"abc\");System.out.print(in.hasNextInt()?Integer.toString(in.nextInt()):\"INVALID\");",
    "members": "",
    "expect": "INVALID",
    "compileError": false
  },
  {
    "name": "VD7: Tính tổng từ input hợp lệ",
    "code": "Scanner in=new Scanner(\"3 12.5\").useLocale(Locale.ROOT);int n=in.nextInt();double p=in.nextDouble();System.out.printf(Locale.ROOT,\"%.2f\",n*p);",
    "members": "",
    "expect": "37.50",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(9/4);",
    "members": "",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(-9%4);",
    "members": "",
    "expect": "-1",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.printf(Locale.ROOT,\"%.2f\",2*8.25);",
    "members": "",
    "expect": "16.50",
    "compileError": false
  }
]);

module.exports.push({name:"Chương trình console hoàn chỉnh: 8 ca thường/biên/sai", check:require("../../../scripts/check-console.cjs")});
