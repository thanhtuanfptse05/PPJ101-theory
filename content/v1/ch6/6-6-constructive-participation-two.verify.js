module.exports = require("../../../scripts/java-checks.cjs")("v1-6-6", [
  {
    "name": "VD1: Phân rã nhiệm vụ tính điểm",
    "code": "System.out.println(isValid(0));System.out.println(isValid(10));System.out.print(isValid(11));",
    "members": "static boolean isValid(int score){return score>=0&&score<=10;}",
    "expect": "true\ntrue\nfalse",
    "compileError": false
  },
  {
    "name": "VD2: Rà hàm có lỗi tham số",
    "code": "int x=9;reset(x);System.out.print(x);",
    "members": "static void reset(int n){n=0;}",
    "expect": "9",
    "compileError": false
  },
  {
    "name": "VD3: Sửa bằng giá trị trả về",
    "code": "int x=9;x=reset(x);System.out.print(x);",
    "members": "static int reset(int n){return 0;}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD4: Rà cơ sở factorial sai",
    "code": "System.out.println(bad(0));System.out.println(good(0));System.out.print(good(4));",
    "members": "static long bad(int n){if(n==0)return 0;return n*bad(n-1);}static long good(int n){if(n==0)return 1;return n*good(n-1);}",
    "expect": "0\n1\n24",
    "compileError": false
  },
  {
    "name": "VD5: Test bảng expected độc lập",
    "code": "int[][] input={{-5,-2},{4,4},{9,3}};int[] expected={-2,4,9};int pass=0;for(int i=0;i<input.length;i++)if(max2(input[i][0],input[i][1])==expected[i])pass++;System.out.print(pass);",
    "members": "static int max2(int a,int b){return a>b?a:b;}",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "VD6: Kiểm đường ghép",
    "code": "int[] a={2,5,8};System.out.print(average(sum(a),a.length));",
    "members": "static long sum(int[] a){long s=0;for(int x:a)s+=x;return s;}static double average(long s,int count){if(count<=0)throw new IllegalArgumentException();return (double)s/count;}",
    "expect": "5.0",
    "compileError": false
  },
  {
    "name": "VD7: Regression gồm invalid",
    "code": "average(0,0);",
    "members": "static double average(long s,int count){if(count<=0)throw new IllegalArgumentException();return (double)s/count;}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(isValid(-1));",
    "members": "static boolean isValid(int x){return x>=0&&x<=10;}",
    "expect": "false",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int n=4;reset(n);System.out.print(n);",
    "members": "static void reset(int x){x=0;}",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(fact(4));",
    "members": "static long fact(int n){if(n<0||n>20)throw new IllegalArgumentException();if(n==0)return 1;return n*fact(n-1);}",
    "expect": "24",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int c=0;if(sum(new int[]{2,3})==5)c++;if(sum(new int[]{})==0)c++;System.out.print(c);",
    "members": "static int sum(int[] a){int s=0;for(int x:a)s+=x;return s;}",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(7==8?\"PASS\":\"FAIL\");",
    "members": "",
    "expect": "FAIL",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(average(6,2));",
    "members": "static double average(long s,int c){if(c<=0)throw new IllegalArgumentException();return (double)s/c;}",
    "expect": "3.0",
    "compileError": false
  }
]);
