module.exports = require("../../../scripts/java-checks.cjs")("v1-4-2", [
  {
    "name": "VD1: if một nhánh",
    "code": "int x=-4;if(x<0){x=-x;}System.out.print(x);",
    "members": "",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "VD2: Hai lựa chọn",
    "code": "int n=9;if(n%2==0){System.out.print(\"even\");}else{System.out.print(\"odd\");}",
    "members": "",
    "expect": "odd",
    "compileError": false
  },
  {
    "name": "VD3: Xếp loại có miền",
    "code": "double score=8.0;if(score<0||score>10){System.out.print(\"invalid\");}else if(score>=8){System.out.print(\"A\");}else if(score>=5){System.out.print(\"B\");}else{System.out.print(\"C\");}",
    "members": "",
    "expect": "A",
    "compileError": false
  },
  {
    "name": "VD4: if độc lập khác else-if",
    "code": "int x=9;if(x>=5)System.out.print(\"B\");if(x>=8)System.out.print(\"A\");System.out.print(\"/\");if(x>=8)System.out.print(\"A\");else if(x>=5)System.out.print(\"B\");",
    "members": "",
    "expect": "BA/A",
    "compileError": false
  },
  {
    "name": "VD5: Lồng kiểm tra giấy tờ",
    "code": "int age=20;boolean hasId=false;if(age>=18){if(hasId){System.out.print(\"allow\");}else{System.out.print(\"need-id\");}}else{System.out.print(\"too-young\");}",
    "members": "",
    "expect": "need-id",
    "compileError": false
  },
  {
    "name": "VD6: Dangling else",
    "code": "int x=1,y=-2;if(x>0) if(y>0) System.out.print(\"both\"); else System.out.print(\"inner\");",
    "members": "",
    "expect": "inner",
    "compileError": false
  },
  {
    "name": "VD7: Dấu chấm phẩy thừa",
    "code": "int x=-1;if(x>0);{System.out.print(\"runs\");}",
    "members": "",
    "expect": "runs",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int n=0;System.out.print(n%2==0);",
    "members": "",
    "expect": "true",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int s=7;if(s>=8)System.out.print(\"A\");else if(s>=5)System.out.print(\"B\");else System.out.print(\"C\");",
    "members": "",
    "expect": "B",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int x=4,k=0;if(x>0)k++;if(x<10)k++;System.out.print(k);",
    "members": "",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "if(false);{System.out.print(1);}",
    "members": "",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int x=1,y=0;if(x>0)if(y>0)System.out.print(\"T\");else System.out.print(\"F\");",
    "members": "",
    "expect": "F",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int s=-1;System.out.print(s<0||s>10?\"invalid\":\"valid\");",
    "members": "",
    "expect": "invalid",
    "compileError": false
  }
]);
