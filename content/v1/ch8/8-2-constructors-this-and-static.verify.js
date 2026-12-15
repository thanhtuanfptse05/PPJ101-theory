module.exports = require("../../../scripts/java-checks.cjs")("v1-8-2", [
  {
    "name": "VD1: Tham số constructor",
    "code": "Box b=new Box(5);System.out.print(b.size);",
    "members": "static class Box{int size;Box(int size){this.size=size;}}",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "VD2: Che khuất gây tự gán",
    "code": "Box b=new Box(5);System.out.print(b.size);",
    "members": "static class Box{int size;Box(int size){size=size;}}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD3: Constructor mặc định",
    "code": "Box b=new Box();System.out.print(b.size);",
    "members": "static class Box{int size;}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD4: Ủy quyền constructor",
    "code": "Box a=new Box(),b=new Box(7);System.out.println(a.size);System.out.print(b.size);",
    "members": "static class Box{int size;Box(){this(1);}Box(int size){this.size=size;}}",
    "expect": "1\n7",
    "compileError": false
  },
  {
    "name": "VD5: Static đếm thể hiện",
    "code": "Ticket a=new Ticket(10),b=new Ticket(20);System.out.println(a.price+\":\"+b.price);System.out.print(Ticket.created);",
    "members": "static class Ticket{static int created;int price;Ticket(int p){price=p;created++;}}",
    "expect": "10:20\n2",
    "compileError": false
  },
  {
    "name": "VD6: Field initializer trước thân",
    "code": "Box b=new Box();System.out.print(b.size);",
    "members": "static class Box{int size=2;Box(){size+=3;}}",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "VD7: Cập nhật thể hiện không đổi hàng xóm",
    "code": "Box a=new Box(4),b=new Box(9);a.grow();System.out.println(a.size);System.out.print(b.size);",
    "members": "static class Box{int size;Box(int n){size=n;}void grow(){this.size++;}}",
    "expect": "5\n9",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(new B().x);",
    "members": "static class B{int x;}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(new B().x);",
    "members": "static class B{int x;B(){this(6);}B(int n){x=n;}}",
    "expect": "6",
    "compileError": false
  }
]);
