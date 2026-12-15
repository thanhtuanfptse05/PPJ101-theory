module.exports = require("../../../scripts/java-checks.cjs")("v1-1-3", [
  {
    "name": "VD1: Lời chào",
    "code": "System.out.println(\"Chao PPJ\");",
    "members": "",
    "expect": "Chao PPJ",
    "compileError": false
  },
  {
    "name": "VD2: Hai lệnh cùng dòng",
    "code": "System.out.print(\"A\"); System.out.println(\"B\"); System.out.print(\"C\");",
    "members": "",
    "expect": "AB\nC",
    "compileError": false
  },
  {
    "name": "VD3: Dấu cách có chủ ý",
    "code": "System.out.print(\"Java \"); System.out.print(\"21\");",
    "members": "",
    "expect": "Java 21",
    "compileError": false
  },
  {
    "name": "VD4: In nháy kép và gạch ngược",
    "code": "System.out.println(\"\\\"Hi\\\"\"); System.out.print(\"C:\\\\Java\");",
    "members": "",
    "expect": "\"Hi\"\nC:\\Java",
    "compileError": false
  },
  {
    "name": "VD5: Một chuỗi có xuống dòng",
    "code": "System.out.print(\"A\\n2\");",
    "members": "",
    "expect": "A\n2",
    "compileError": false
  },
  {
    "name": "VD6: Thiếu dấu chấm phẩy",
    "code": "System.out.println(\"X\")",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "';' expected"
  },
  {
    "name": "VD7: Chú thích không phải output",
    "code": "// System.out.print(\"0\");\nSystem.out.print(\"1\"); /* ghi chu */ System.out.print(\"2\");",
    "members": "",
    "expect": "12",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(\"x\");System.out.print(\"y\");",
    "members": "",
    "expect": "xy",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.println(2);System.out.println(3);",
    "members": "",
    "expect": "2\n3",
    "compileError": false
  }
]);
