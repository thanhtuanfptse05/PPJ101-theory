module.exports = require("../../../scripts/java-checks.cjs")("v1-6-4", [
  {
    "name": "VD1: Giai thừa 4",
    "code": "System.out.print(fact(4));",
    "members": "static long fact(int n){if(n<0||n>20)throw new IllegalArgumentException();if(n==0)return 1;return n*fact(n-1);}",
    "expect": "24",
    "compileError": false
  },
  {
    "name": "VD2: Trường hợp cơ sở 0",
    "code": "System.out.print(fact(0));",
    "members": "static long fact(int n){if(n<0||n>20)throw new IllegalArgumentException();if(n==0)return 1;return n*fact(n-1);}",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "VD3: Vết trước và sau lời gọi",
    "code": "trace(2);",
    "members": "static void trace(int n){System.out.print(\"B\"+n+\" \");if(n>0)trace(n-1);System.out.print(\"A\"+n+\" \");}",
    "expect": "B2 B1 B0 A0 A1 A2",
    "compileError": false
  },
  {
    "name": "VD4: Đếm lời gọi",
    "code": "long result=factCount(4);System.out.print(result+\",\"+calls);",
    "members": "static int calls=0;static long factCount(int n){calls++;if(n==0)return 1;return n*factCount(n-1);}",
    "expect": "24,5",
    "compileError": false
  },
  {
    "name": "VD5: Tổng 1 đến n",
    "code": "System.out.print(sum(4));",
    "members": "static int sum(int n){if(n<0)throw new IllegalArgumentException();if(n==0)return 0;return n+sum(n-1);}",
    "expect": "10",
    "compileError": false
  },
  {
    "name": "VD6: Đếm chữ số",
    "code": "System.out.println(digits(507));System.out.print(digits(0));",
    "members": "static int digits(int n){if(n<0)throw new IllegalArgumentException();if(n<10)return 1;return 1+digits(n/10);}",
    "expect": "3\n1",
    "compileError": false
  },
  {
    "name": "VD7: Từ chối miềnâm",
    "code": "System.out.print(fact(-1));",
    "members": "static long fact(int n){if(n<0||n>20)throw new IllegalArgumentException();if(n==0)return 1;return n*fact(n-1);}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(fact(3));",
    "members": "static long fact(int n){if(n<0||n>20)throw new IllegalArgumentException();if(n==0)return 1;return n*fact(n-1);}",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "fact(3);System.out.print(calls);",
    "members": "static int calls=0;static long fact(int n){calls++;if(n==0)return 1;return n*fact(n-1);}",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(sum(0));",
    "members": "static int sum(int n){if(n==0)return 0;return n+sum(n-1);}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "f(2);",
    "members": "static void f(int n){System.out.print(n+\" \");if(n>0)f(n-1);}",
    "expect": "2 1 0",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "f(2);",
    "members": "static void f(int n){if(n>0)f(n-1);System.out.print(n+\" \");}",
    "expect": "0 1 2",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(digits(10));",
    "members": "static int digits(int n){if(n<10)return 1;return 1+digits(n/10);}",
    "expect": "2",
    "compileError": false
  }
]);
