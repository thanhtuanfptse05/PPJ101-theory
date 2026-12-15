module.exports = require("../../../scripts/java-checks.cjs")("v1-1-2", [
  {
    "name": "VD1: Kiểm phiên bản chính",
    "code": "System.out.print(System.getProperty(\"java.specification.version\"));",
    "members": "",
    "expect": "21",
    "compileError": false
  },
  {
    "name": "VD3: Biên dịch và chạy",
    "code": "System.out.print(\"READY\");",
    "members": "",
    "expect": "READY",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(System.getProperty(\"java.specification.version\").equals(\"21\"));",
    "members": "",
    "expect": "true",
    "compileError": false
  }
]);
