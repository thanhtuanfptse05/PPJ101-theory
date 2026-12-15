module.exports = require("../../../scripts/java-checks.cjs")("v1-9-2", [
  {
    "name": "VD1: Tên đầy đủ thư viện",
    "code": "java.util.ArrayList<String> a=new java.util.ArrayList<>();a.add(\"x\");System.out.print(a.size());",
    "members": "",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "VD3: Hai kiểu cùng tên ngắn",
    "code": "java.util.Date utilDate=new java.util.Date(0);java.sql.Date sqlDate=new java.sql.Date(0);System.out.println(utilDate.getClass().getName());System.out.print(sqlDate.getClass().getName());",
    "members": "",
    "expect": "java.util.Date\njava.sql.Date",
    "compileError": false
  },
  {
    "name": "VD4: Composition tính tổng dòng",
    "code": "Product p=new Product(14);Line l=new Line(p,3);System.out.print(l.total());",
    "members": "static class Product{private int price;Product(int p){price=p;}int price(){return price;}}static class Line{private Product p;private int q;Line(Product p,int q){this.p=p;this.q=q;}int total(){return p.price()*q;}}",
    "expect": "42",
    "compileError": false
  },
  {
    "name": "VD5: Giỏ cộng tác với dòng",
    "code": "Cart c=new Cart();c.add(new Line(12,2));c.add(new Line(5,3));System.out.print(c.total());",
    "members": "static class Line{int p,q;Line(int p,int q){this.p=p;this.q=q;}int total(){return p*q;}}static class Cart{private ArrayList<Line> lines=new ArrayList<>();void add(Line l){lines.add(l);}int total(){int s=0;for(Line l:lines)s+=l.total();return s;}}",
    "expect": "39",
    "compileError": false
  },
  {
    "name": "VD7: Không cần lộ thành phần",
    "code": "Order o=new Order(6,4);System.out.print(o.total());",
    "members": "static class Line{private int p,q;Line(int p,int q){this.p=p;this.q=q;}int total(){return p*q;}}static class Order{private Line line;Order(int p,int q){line=new Line(p,q);}int total(){return line.total();}}",
    "expect": "24",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(8*5);",
    "members": "",
    "expect": "40",
    "compileError": false
  }
]);
module.exports.push(...require('../../../scripts/check-ch9-packages.cjs'));
