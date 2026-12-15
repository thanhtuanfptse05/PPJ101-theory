module.exports = require("../../../scripts/java-checks.cjs")("v1-11-1", [
  {
    "name": "VD1: Đọc size và get",
    "code": "ArrayList<String> a=new ArrayList<>(); a.add(\"Lua\"); a.add(\"Java\"); System.out.println(a.size()); System.out.print(a.get(1));",
    "members": "",
    "expect": "2\nJava",
    "compileError": false
  },
  {
    "name": "VD2: Nhận diện ngoại lệ",
    "code": "ArrayList<String> a=new ArrayList<>(); a.add(\"Java\"); System.out.print(a.get(a.size()));",
    "members": "",
    "expect": "!Exception:IndexOutOfBoundsException",
    "compileError": false
  },
  {
    "name": "VD3: Chọn overload remove",
    "code": "ArrayList<Integer> a=new ArrayList<>(Arrays.asList(8,1,9)); System.out.println(a.remove(1)); System.out.println(a.remove(Integer.valueOf(8))); System.out.print(a);",
    "members": "",
    "expect": "1\ntrue\n[9]",
    "compileError": false
  },
  {
    "name": "VD4: Static và giá trị trả về",
    "code": "int a=7,b=12; int result=Math.max(a,b); System.out.print(result);",
    "members": "",
    "expect": "12",
    "compileError": false
  },
  {
    "name": "VD5: Viết hợp đồng có đầu vào hợp lệ",
    "code": "System.out.println(toMinutes(0)); System.out.print(toMinutes(3));",
    "members": "/**\n * Tính số phút của một số giờ nguyên không âm.\n * @param hours số giờ, phải không âm\n * @return số phút tương ứng\n * @throws IllegalArgumentException nếu hours âm\n */\npublic static long toMinutes(int hours) {\n    if (hours < 0) throw new IllegalArgumentException(\"hours < 0\");\n    return 60L * hours;\n}",
    "expect": "0\n180",
    "compileError": false
  },
  {
    "name": "VD6: Đối chiếu @throws",
    "code": "System.out.print(toMinutes(-1));",
    "members": "/**\n * Tính số phút của một số giờ nguyên không âm.\n * @param hours số giờ, phải không âm\n * @return số phút tương ứng\n * @throws IllegalArgumentException nếu hours âm\n */\npublic static long toMinutes(int hours) {\n    if (hours < 0) throw new IllegalArgumentException(\"hours < 0\");\n    return 60L * hours;\n}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(Math.max(4,9));",
    "members": "",
    "expect": "9",
    "compileError": false
  }
]);

module.exports.push(...require('../../../scripts/ch11-13-extra-checks.cjs').docCheck());
