module.exports = require("../../../scripts/java-checks.cjs")("v1-2-4", [
  {
    "name": "VD1: Gán và cập nhật",
    "code": "int a=4;int b=a+3;a=b-2;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "5 7",
    "compileError": false
  },
  {
    "name": "VD2: Sai khi đổi chỗ",
    "code": "int a=2,b=9;a=b;b=a;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "9 9",
    "compileError": false
  },
  {
    "name": "VD3: Swap có biến tạm",
    "code": "int a=2,b=9;int temp=a;a=b;b=temp;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "9 2",
    "compileError": false
  },
  {
    "name": "VD4: Vết nhánh ở biên",
    "code": "int x=5;int y=x>=5?1:0;System.out.print(y);",
    "members": "",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "VD5: Vết tổng lặp",
    "code": "int sum=0,i=1,checks=0;while(true){checks++;if(!(i<=3))break;sum+=i;i++;}System.out.print(sum+\" \"+checks);",
    "members": "",
    "expect": "6 4",
    "compileError": false
  },
  {
    "name": "VD6: Output không đổi theo biến",
    "code": "int x=3;System.out.println(x);x=8;System.out.print(x);",
    "members": "",
    "expect": "3\n8",
    "compileError": false
  },
  {
    "name": "VD7: Hiệu ứng hậu tố",
    "code": "int i=2;int x=i++;System.out.print(x+\" \"+i);",
    "members": "",
    "expect": "2 3",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int a=3;a=a+4;System.out.print(a);",
    "members": "",
    "expect": "7",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int a=3,b=a;a=9;System.out.print(b);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int i=1,checks=0;while((++checks>0)&&(i<=3))i++;System.out.print(checks);",
    "members": "",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int i=4;int x=++i;System.out.print(x+\" \"+i);",
    "members": "",
    "expect": "5 5",
    "compileError": false
  }
]);
