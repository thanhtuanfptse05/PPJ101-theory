module.exports = require("../../../scripts/java-checks.cjs")("v1-6-1", [
  {
    "name": "VD1: Gọi phương thức void",
    "code": "greet(\"Lan\");",
    "members": "static void greet(String name){System.out.print(\"Hello \"+name);}",
    "expect": "Hello Lan",
    "compileError": false
  },
  {
    "name": "VD2: Giá trị trả về dùng tiếp",
    "code": "int result=square(4)+1;System.out.print(result);",
    "members": "static int square(int x){return x*x;}",
    "expect": "17",
    "compileError": false
  },
  {
    "name": "VD3: Hai tham số",
    "code": "System.out.print(min(9,4));",
    "members": "static int min(int a,int b){return a<b?a:b;}",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "VD4: Khớp chính xác",
    "code": "show(3);System.out.print(\",\");show(3.0);",
    "members": "static void show(int x){System.out.print(\"int\");} static void show(double x){System.out.print(\"double\");}",
    "expect": "int,double",
    "compileError": false
  },
  {
    "name": "VD5: Mở rộng kiểu cơ bản",
    "code": "show(3);",
    "members": "static void show(long x){System.out.print(\"long\");}static void show(double x){System.out.print(\"double\");}",
    "expect": "long",
    "compileError": false
  },
  {
    "name": "VD6: Khác số tham số",
    "code": "System.out.println(add(2,5));System.out.print(add(2,5,4));",
    "members": "static int add(int a,int b){return a+b;}static int add(int a,int b,int c){return a+b+c;}",
    "expect": "7\n11",
    "compileError": false
  },
  {
    "name": "VD7: Return type không đủ",
    "code": "System.out.print(f(1));",
    "members": "static int f(int x){return x;} static double f(int x){return x;}",
    "expect": "",
    "compileError": true,
    "diagnostic": "already defined"
  },
  {
    "name": "Câu1",
    "code": "System.out.print(square(5));",
    "members": "static int square(int x){return x*x;}",
    "expect": "25",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(f(2.0));",
    "members": "static String f(int x){return \"int\";}static String f(double x){return \"double\";}",
    "expect": "double",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(add(1,2,3));",
    "members": "static int add(int a,int b,int c){return a+b+c;}",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "g();",
    "members": "static void g(){System.out.print(\"ok\");}",
    "expect": "ok",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(doubleIt(4));",
    "members": "static int doubleIt(int a){return 2*a;}",
    "expect": "8",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(f(1));",
    "members": "static String f(long x){return \"L\";}static String f(double x){return \"D\";}",
    "expect": "L",
    "compileError": false
  }
]);
