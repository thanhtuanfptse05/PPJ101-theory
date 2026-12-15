module.exports = require("../../../scripts/java-checks.cjs")("v1-5-2", [
  {
    "name": "VD1: For nửa kín",
    "code": "for(int i=0;i<4;i++)System.out.print(i+\" \");",
    "members": "",
    "expect": "0 1 2 3",
    "compileError": false
  },
  {
    "name": "VD2: Đếm lùi",
    "code": "for(int i=5;i>0;i-=2)System.out.print(i+\" \");",
    "members": "",
    "expect": "5 3 1",
    "compileError": false
  },
  {
    "name": "VD3: Đếm điều kiện",
    "code": "int count=0;for(int i=1;i<=10;i++)if(i%3==0)count++;System.out.print(count);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "VD4: Continue bỏ số chẵn",
    "code": "for(int i=0;i<6;i++){if(i%2==0)continue;System.out.print(i+\" \");}",
    "members": "",
    "expect": "1 3 5",
    "compileError": false
  },
  {
    "name": "VD5: Break khi tìm thấy",
    "code": "for(int i=11;i<=30;i++){if(i%7==0){System.out.print(i);break;}}",
    "members": "",
    "expect": "14",
    "compileError": false
  },
  {
    "name": "VD6: Phân biệt < và <=",
    "code": "int a=0,b=0;for(int i=0;i<0;i++)a++;for(int i=0;i<=0;i++)b++;System.out.print(a+\",\"+b);",
    "members": "",
    "expect": "0,1",
    "compileError": false
  },
  {
    "name": "VD7: Vết kiểm và cập nhật",
    "code": "int i=0,tests=0,updates=0;for(; ++tests>0 && i<3; i++,updates++){}System.out.print(tests+\",\"+updates+\",\"+i);",
    "members": "",
    "expect": "4,3,3",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "for(int i=2;i<5;i++)System.out.print(i+\" \");",
    "members": "",
    "expect": "2 3 4",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int c=0;for(int i=3;i>=1;i--)c++;System.out.print(c);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "for(int i=0;i<3;i++){if(i==1)continue;System.out.print(i+\" \");}",
    "members": "",
    "expect": "0 2",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "for(int i=0;i<5;i++){if(i==2)break;System.out.print(i+\" \");}",
    "members": "",
    "expect": "0 1",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int c=0;for(int i=1;i<=7;i++)if(i%2==0)c++;System.out.print(c);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int c=0;for(int i=0;i<0;i++)c++;System.out.print(c);",
    "members": "",
    "expect": "0",
    "compileError": false
  }
]);
