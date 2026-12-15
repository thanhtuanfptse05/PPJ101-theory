module.exports = require("../../../scripts/java-checks.cjs")("v1-8-1", [
  {
    "name": "VD1: Tạo một đối tượng",
    "code": "Counter c=new Counter();c.inc();System.out.print(c.value);",
    "members": "static class Counter{int value;void inc(){value++;}}",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "VD2: Hai đối tượng riêng",
    "code": "Counter a=new Counter(),b=new Counter();a.inc();a.inc();System.out.println(a.value);System.out.print(b.value);",
    "members": "static class Counter{int value;void inc(){value++;}}",
    "expect": "2\n0",
    "compileError": false
  },
  {
    "name": "VD3: Alias không tạo bản sao",
    "code": "Counter a=new Counter();Counter b=a;b.inc();System.out.print(a.value);",
    "members": "static class Counter{int value;void inc(){value++;}}",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "VD4: Lệnh và truy vấn",
    "code": "Meter m=new Meter();m.add(4);m.add(3);System.out.print(m.read());",
    "members": "static class Meter{int total;void add(int x){total+=x;}int read(){return total;}}",
    "expect": "7",
    "compileError": false
  },
  {
    "name": "VD5: Chọn đối tượng nhận",
    "code": "Lamp a=new Lamp(),b=new Lamp();b.on();System.out.println(a.lit);System.out.print(b.lit);",
    "members": "static class Lamp{boolean lit;void on(){lit=true;}}",
    "expect": "false\ntrue",
    "compileError": false
  },
  {
    "name": "VD6: Receiver null",
    "code": "Counter c=null;c.inc();",
    "members": "static class Counter{int value;void inc(){value++;}}",
    "expect": "!Exception:NullPointerException",
    "compileError": false
  },
  {
    "name": "VD7: Mô hình hàng hóa",
    "code": "Item i=new Item();i.unitPrice=12;i.quantity=3;System.out.print(i.total());",
    "members": "static class Item{int unitPrice,quantity;int total(){return unitPrice*quantity;}}",
    "expect": "36",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(new C().n);",
    "members": "static class C{int n;}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(9*4);",
    "members": "",
    "expect": "36",
    "compileError": false
  }
]);
