module.exports = require("../../../scripts/java-checks.cjs")("v1-5-1", [
  {
    "name": "VD1: Đếm ba vòng",
    "code": "int i=0;while(i<3){System.out.print(i+\" \");i++;}System.out.print(\"end=\"+i);",
    "members": "",
    "expect": "0 1 2 end=3",
    "compileError": false
  },
  {
    "name": "VD2: Không chạy lần nào",
    "code": "int i=0,count=0;while(i<0){count++;}System.out.print(count);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD3: Do chạy một lần",
    "code": "int i=5,count=0;do{count++;i++;}while(i<3);System.out.print(count+\",\"+i);",
    "members": "",
    "expect": "1,6",
    "compileError": false
  },
  {
    "name": "VD4: Tổng bằng while",
    "code": "int i=1,sum=0;while(i<=4){sum+=i;i++;}System.out.print(sum+\",\"+i);",
    "members": "",
    "expect": "10,5",
    "compileError": false
  },
  {
    "name": "VD5: Kiểm ở đầu vòng",
    "code": "int x=1;while(x<2){x=2;System.out.print(\"A\");}System.out.print(\"B\");",
    "members": "",
    "expect": "AB",
    "compileError": false
  },
  {
    "name": "VD6: Chia đôi đến 0",
    "code": "int n=20,count=0;while(n>0){n/=2;count++;}System.out.print(count);",
    "members": "",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "VD7: Sửa bước nhảy bỏ đích",
    "code": "int i=0;while(i<5){System.out.print(i+\" \");i+=2;}System.out.print(\"end=\"+i);",
    "members": "",
    "expect": "0 2 4 end=6",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int c=0;while(c<0)c++;System.out.print(c);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int c=0;do{c++;}while(false);System.out.print(c);",
    "members": "",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int i=0;while(i<2)i++;System.out.print(i);",
    "members": "",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int n=8,c=0;while(n>0){n/=2;c++;}System.out.print(c);",
    "members": "",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int i=1,s=0;while(i<=3){s+=i;i++;}System.out.print(s);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int i=0,c=0;while(i<6){c++;i+=2;}System.out.print(c);",
    "members": "",
    "expect": "3",
    "compileError": false
  }
]);
