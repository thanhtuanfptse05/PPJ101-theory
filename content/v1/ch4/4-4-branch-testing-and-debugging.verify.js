module.exports = require("../../../scripts/java-checks.cjs")("v1-4-4", [
  {
    "name": "VD1: Test biên đủ tuổi",
    "code": "for(int age:new int[]{17,18,19})System.out.println(age+\":\"+(age>=18));",
    "members": "",
    "expect": "17:false\n18:true\n19:true",
    "compileError": false
  },
  {
    "name": "VD2: Tái hiện lỗi > thay >=",
    "code": "int age=18;boolean actual=age>18,expected=true;System.out.print(actual==expected?\"PASS\":\"FAIL\");",
    "members": "",
    "expect": "FAIL",
    "compileError": false
  },
  {
    "name": "VD3: Sửa và hồi quy",
    "code": "int[] input={17,18,19};boolean[] expected={false,true,true};int passed=0;for(int i=0;i<input.length;i++){boolean actual=input[i]>=18;if(actual==expected[i])passed++;}System.out.print(passed);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "VD4: Dữ liệu ngoài miền",
    "code": "for(int age:new int[]{-1,0,120,121})System.out.println(age+\":\"+(age<0||age>120?\"invalid\":\"valid\"));",
    "members": "",
    "expect": "-1:invalid\n0:valid\n120:valid\n121:invalid",
    "compileError": false
  },
  {
    "name": "VD5: Phủ nhánh vẫn bỏ sót biên",
    "code": "int[] input={17,19};for(int age:input)System.out.println(age>18?\"adult\":\"minor\");System.out.print(18>18);",
    "members": "",
    "expect": "minor\nadult\nfalse",
    "compileError": false
  },
  {
    "name": "VD6: Kiểm lỗi chuỗi ở nhánh",
    "code": "String action=new String(\"save\");System.out.println(action==\"save\");System.out.print(action.equals(\"save\"));",
    "members": "",
    "expect": "false\ntrue",
    "compileError": false
  },
  {
    "name": "VD7: Tách lỗi nhập liệu",
    "code": "Scanner sc=new Scanner(\"abc\");if(sc.hasNextInt()){System.out.print(sc.nextInt());}else{System.out.print(\"invalid-number\");}",
    "members": "",
    "expect": "invalid-number",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int t=10;System.out.print((t-1)+\",\"+t+\",\"+(t+1));",
    "members": "",
    "expect": "9,10,11",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int n=5;System.out.print(n>5);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print((17>18)+\",\"+(19>18)+\",\"+(18>18));",
    "members": "",
    "expect": "false,true,false",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int x=0;System.out.print(x>=0&&x<=100);",
    "members": "",
    "expect": "true",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int expected=25,actual=24;System.out.print(expected==actual?\"PASS\":\"FAIL\");",
    "members": "",
    "expect": "FAIL",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "Scanner sc=new Scanner(\"12x\");System.out.print(sc.hasNextInt());",
    "members": "",
    "expect": "false",
    "compileError": false
  }
]);
