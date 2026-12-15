module.exports = require("../../../scripts/java-checks.cjs")("v1-4-3", [
  {
    "name": "VD1: Switch dấu hai chấm",
    "code": "int code=2;switch(code){case 1:System.out.print(\"add\");break;case 2:System.out.print(\"list\");break;default:System.out.print(\"invalid\");}",
    "members": "",
    "expect": "list",
    "compileError": false
  },
  {
    "name": "VD2: Fall-through có chủ ý",
    "code": "int code=1;switch(code){case 1:System.out.print(\"A\");case 2:System.out.print(\"B\");break;default:System.out.print(\"X\");}",
    "members": "",
    "expect": "AB",
    "compileError": false
  },
  {
    "name": "VD3: Gộp nhiều case arrow",
    "code": "int code=2;switch(code){case 1,2 -> System.out.print(\"basic\");case 3 -> System.out.print(\"premium\");default -> System.out.print(\"invalid\");}",
    "members": "",
    "expect": "basic",
    "compileError": false
  },
  {
    "name": "VD4: Switch expression",
    "code": "int code=3;int fee=switch(code){case 1 -> 12;case 3 -> 25;default -> 0;};System.out.print(fee+2);",
    "members": "",
    "expect": "27",
    "compileError": false
  },
  {
    "name": "VD5: Block và yield",
    "code": "int code=1;int fee=switch(code){case 1 -> {int base=10;yield base+4;}default -> 0;};System.out.print(fee);",
    "members": "",
    "expect": "14",
    "compileError": false
  },
  {
    "name": "VD6: Hai String cùng chữ",
    "code": "String a=new String(\"GO\"),b=new String(\"GO\");System.out.println(a==b);System.out.print(a.equals(b));",
    "members": "",
    "expect": "false\ntrue",
    "compileError": false
  },
  {
    "name": "VD7: So chuỗi null an toàn",
    "code": "String s=null;System.out.println(\"GO\".equals(s));System.out.print(Objects.equals(s,null));",
    "members": "",
    "expect": "false\ntrue",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(new String(\"A\")==new String(\"A\"));",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(\"A\".equals(new String(\"A\")));",
    "members": "",
    "expect": "true",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "switch(1){case 1:System.out.print(\"A\");case 2:System.out.print(\"B\");}",
    "members": "",
    "expect": "AB",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "switch(1){case 1 -> System.out.print(\"A\");case 2 -> System.out.print(\"B\");}",
    "members": "",
    "expect": "A",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(Objects.equals(null,null));",
    "members": "",
    "expect": "true",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "String s=null;switch(s){default -> System.out.print(\"D\");}",
    "members": "",
    "expect": "!Exception:NullPointerException",
    "compileError": false
  }
]);
