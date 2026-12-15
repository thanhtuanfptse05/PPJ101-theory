module.exports = require("../../../scripts/java-checks.cjs")("v1-6-3", [
  {
    "name": "VD1: Hàm tính không nhập/xuất",
    "code": "System.out.print(subtotal(3,1200));",
    "members": "static long subtotal(int quantity,int unitPrice){if(quantity<0||unitPrice<0)throw new IllegalArgumentException(\"negative\");return (long)quantity*unitPrice;}",
    "expect": "3600",
    "compileError": false
  },
  {
    "name": "VD2: Tiền điều kiện được kiểm",
    "code": "System.out.print(subtotal(-1,1200));",
    "members": "static long subtotal(int q,int price){if(q<0||price<0)throw new IllegalArgumentException();return (long)q*price;}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD3: Tách chiết khấu",
    "code": "long subtotal=12000;System.out.print(payable(subtotal));",
    "members": "static long payable(long s){if(s<0)throw new IllegalArgumentException();return s>=10000?s-s/10:s;}",
    "expect": "10800",
    "compileError": false
  },
  {
    "name": "VD4: Javadoc đầy đủ",
    "code": "System.out.print(area(4,7));",
    "members": "/** Returns the rectangle area. Preconditions: sides are nonnegative.\n * @param width nonnegative width\n * @param height nonnegative height\n * @return product of the two sides\n * @throws IllegalArgumentException if a side is negative\n */\npublic static long area(int width,int height){if(width<0||height<0)throw new IllegalArgumentException();return (long)width*height;}",
    "expect": "28",
    "compileError": false
  },
  {
    "name": "VD5: Hợp đồng count>0",
    "code": "System.out.print(average(9,2));",
    "members": "static double average(long sum,int count){if(count<=0)throw new IllegalArgumentException();return (double)sum/count;}",
    "expect": "4.5",
    "compileError": false
  },
  {
    "name": "VD6: Ghép hai phương thức",
    "code": "System.out.print(payable(subtotal(3,4000)));",
    "members": "static long subtotal(int q,int p){if(q<0||p<0)throw new IllegalArgumentException();return (long)q*p;}static long payable(long s){if(s<0)throw new IllegalArgumentException();return s>=10000?s-s/10:s;}",
    "expect": "10800",
    "compileError": false
  },
  {
    "name": "VD7: Refactor và test giữ nguyên",
    "code": "for(int n:new int[]{0,1,5}){int old=n*n+2*n;int ref=squarePlusTwice(n);System.out.println(old==ref);}",
    "members": "static int squarePlusTwice(int n){return n*(n+2);}",
    "expect": "true\ntrue\ntrue",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(subtotal(0,500));",
    "members": "static long subtotal(int q,int p){return (long)q*p;}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(average(7,2));",
    "members": "static double average(long s,int c){if(c<=0)throw new IllegalArgumentException();return (double)s/c;}",
    "expect": "3.5",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "average(0,0);",
    "members": "static double average(long s,int c){if(c<=0)throw new IllegalArgumentException();return (double)s/c;}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "System.out.print(area(0,8));",
    "members": "static long area(int w,int h){return (long)w*h;}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(1.0/0);",
    "members": "",
    "expect": "Infinity",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(square(3)+\",\"+square(3));",
    "members": "static int square(int x){return x*x;}",
    "expect": "9,9",
    "compileError": false
  }
]);
