module.exports = require("../../../scripts/java-checks.cjs")("v1-4-1", [
  {
    "name": "VD1: Đọc so sánh",
    "code": "int x=7; System.out.println(x>=7);System.out.println(x<7);System.out.print(x!=4);",
    "members": "",
    "expect": "true\nfalse\ntrue",
    "compileError": false
  },
  {
    "name": "VD2: Lập bảng AND/OR",
    "code": "for(boolean p:new boolean[]{false,true}) for(boolean q:new boolean[]{false,true}) System.out.println(p+\" \"+q+\" \"+(p&&q)+\" \"+(p||q));",
    "members": "",
    "expect": "false false false false\nfalse true false true\ntrue false false true\ntrue true true true",
    "compileError": false
  },
  {
    "name": "VD3: Kiểm miền",
    "code": "int x=8;System.out.println(x>=2&&x<=8);System.out.print(x<2||x>8);",
    "members": "",
    "expect": "true\nfalse",
    "compileError": false
  },
  {
    "name": "VD4: Bảo vệ phép chia",
    "code": "int n=12,d=0;System.out.print(d!=0&&n/d>2);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "VD5: Đếm tác dụng phụ",
    "code": "int k=0;boolean a=false&&++k>0;boolean b=true||++k>0;System.out.print(k);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD6: Phủ định De Morgan",
    "code": "int x=1;System.out.println(!(x>=2&&x<=8));System.out.print(x<2||x>8);",
    "members": "",
    "expect": "true\ntrue",
    "compileError": false
  },
  {
    "name": "VD7: Guard chuỗi null",
    "code": "String s=null;System.out.print(s!=null&&!s.isEmpty());",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(!true);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(false||true&&false);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int x=5;System.out.print(x<5||x>5);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int k=0;boolean b=true||++k>0;System.out.print(k);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int d=0;System.out.print(d!=0&&10/d>1);",
    "members": "",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int x=3;System.out.print(!(x<3));",
    "members": "",
    "expect": "true",
    "compileError": false
  }
]);
