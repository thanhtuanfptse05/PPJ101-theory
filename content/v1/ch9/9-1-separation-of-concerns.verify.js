module.exports = require("../../../scripts/java-checks.cjs")("v1-9-1", [
  {
    "name": "VD1: Logic tính độc lập",
    "code": "System.out.print(total(12,3));",
    "members": "static long total(int price,int qty){if(price<0||qty<0)throw new IllegalArgumentException();return (long)price*qty;}",
    "expect": "36",
    "compileError": false
  },
  {
    "name": "VD2: Parse rồi gọi logic",
    "code": "Scanner sc=new Scanner(\"12 3\");int p=sc.nextInt(),q=sc.nextInt();System.out.print(total(p,q));",
    "members": "static long total(int p,int q){if(p<0||q<0)throw new IllegalArgumentException();return (long)p*q;}",
    "expect": "36",
    "compileError": false
  },
  {
    "name": "VD3: Dữ liệu sai biểu diễn",
    "code": "String raw=\"abc\";try{int q=Integer.parseInt(raw);System.out.print(q);}catch(NumberFormatException e){System.out.print(\"INVALID NUMBER\");}",
    "members": "",
    "expect": "INVALID NUMBER",
    "compileError": false
  },
  {
    "name": "VD4: Dữ liệu sai nghiệp vụ",
    "code": "System.out.print(total(12,-1));",
    "members": "static long total(int p,int q){if(p<0||q<0)throw new IllegalArgumentException();return (long)p*q;}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD5: Thay định dạng không đổi giá trị",
    "code": "long value=total(9,4);System.out.println(value);System.out.printf(Locale.ROOT,\"Total: %d units\",value);",
    "members": "static long total(int p,int q){return (long)p*q;}",
    "expect": "36\nTotal: 36 units",
    "compileError": false
  },
  {
    "name": "VD6: Tạo state test độc lập",
    "code": "Counter a=new Counter();a.add(2);Counter b=new Counter();b.add(5);System.out.println(a.value());System.out.print(b.value());",
    "members": "static class Counter{private int n;void add(int x){n+=x;}int value(){return n;}}",
    "expect": "2\n5",
    "compileError": false
  },
  {
    "name": "VD7: UI nhận logic qua constructor",
    "code": "Service service=new Service();UI ui=new UI(new Scanner(\"6 7\"),service);ui.run();",
    "members": "static class Service{int multiply(int a,int b){return a*b;}}static class UI{private Scanner in;private Service s;UI(Scanner in,Service s){this.in=in;this.s=s;}void run(){System.out.print(s.multiply(in.nextInt(),in.nextInt()));}}",
    "expect": "42",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(7L*5);",
    "members": "",
    "expect": "35",
    "compileError": false
  }
]);
