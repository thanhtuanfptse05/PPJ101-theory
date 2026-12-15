module.exports = require("../../../scripts/java-checks.cjs")("v1-6-5", [
  {
    "name": "VD1: So hai bản factorial",
    "code": "System.out.println(fact(5));System.out.print(factLoop(5));",
    "members": "static long fact(int n){if(n<0||n>20)throw new IllegalArgumentException();if(n==0)return 1;return n*fact(n-1);}static long factLoop(int n){if(n<0||n>20)throw new IllegalArgumentException();long r=1;for(int i=1;i<=n;i++)r*=i;return r;}",
    "expect": "120\n120",
    "compileError": false
  },
  {
    "name": "VD2: Test cơ sở đồng nhất",
    "code": "for(int n:new int[]{0,1})System.out.println(fact(n)==factLoop(n));",
    "members": "static long fact(int n){if(n<0||n>20)throw new IllegalArgumentException();if(n==0)return 1;return n*fact(n-1);}static long factLoop(int n){if(n<0||n>20)throw new IllegalArgumentException();long r=1;for(int i=1;i<=n;i++)r*=i;return r;}",
    "expect": "true\ntrue",
    "compileError": false
  },
  {
    "name": "VD3: Đếm factorial",
    "code": "long a=factCount(4);int mult=0;long b=1;for(int i=1;i<=4;i++){b*=i;mult++;}System.out.print(a+\",\"+b+\",\"+calls+\",\"+mult);",
    "members": "static int calls=0;static long factCount(int n){calls++;if(n==0)return 1;return n*factCount(n-1);}",
    "expect": "24,24,5,4",
    "compileError": false
  },
  {
    "name": "VD4: Fibonacci ngây thơ",
    "code": "int result=fib(5);System.out.print(result+\",\"+calls);",
    "members": "static int calls=0;static int fib(int n){calls++;if(n<=1)return n;return fib(n-1)+fib(n-2);}",
    "expect": "5,15",
    "compileError": false
  },
  {
    "name": "VD5: Fibonacci lặp",
    "code": "System.out.print(fibLoop(6));",
    "members": "static int fibLoop(int n){if(n<0)throw new IllegalArgumentException();int a=0,b=1;for(int i=0;i<n;i++){int next=a+b;a=b;b=next;}return a;}",
    "expect": "8",
    "compileError": false
  },
  {
    "name": "VD6: Đo độ sâu riêng",
    "code": "fib(5,1);System.out.print(calls+\",\"+maxDepth);",
    "members": "static int calls=0,maxDepth=0;static int fib(int n,int depth){calls++;maxDepth=Math.max(maxDepth,depth);if(n<=1)return n;return fib(n-1,depth+1)+fib(n-2,depth+1);}",
    "expect": "15,5",
    "compileError": false
  },
  {
    "name": "VD7: Tác dụng phụ làm khác output",
    "code": "rec(3);System.out.print(\"/\");for(int i=3;i>=1;i--)System.out.print(i+\" \");",
    "members": "static void rec(int n){if(n==0)return;rec(n-1);System.out.print(n+\" \");}",
    "expect": "1 2 3 /3 2 1",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(factLoop(0));",
    "members": "static long factLoop(int n){if(n<0||n>20)throw new IllegalArgumentException();long r=1;for(int i=1;i<=n;i++)r*=i;return r;}",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "fact(2);System.out.print(c);",
    "members": "static int c=0;static int fact(int n){c++;if(n==0)return 1;return n*fact(n-1);}",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(fib(4));",
    "members": "static int fib(int n){return n<=1?n:fib(n-1)+fib(n-2);}",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "fib(4);System.out.print(c);",
    "members": "static int c=0;static int fib(int n){c++;return n<=1?n:fib(n-1)+fib(n-2);}",
    "expect": "9",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int c=0;for(int i=1;i<=3;i++)c++;System.out.print(c);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int s=0;for(int i=1;i<=4;i++)s+=i;System.out.print(s==sum(4));",
    "members": "static int sum(int n){return n==0?0:n+sum(n-1);}",
    "expect": "true",
    "compileError": false
  }
]);
