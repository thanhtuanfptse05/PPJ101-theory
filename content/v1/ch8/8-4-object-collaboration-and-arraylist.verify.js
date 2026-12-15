module.exports = require("../../../scripts/java-checks.cjs")("v1-8-4", [
  {
    "name": "VD1: Thêm và đọc",
    "code": "ArrayList<String> a=new ArrayList<>();a.add(\"Lan\");a.add(\"Minh\");System.out.println(a.size());System.out.print(a.get(1));",
    "members": "",
    "expect": "2\nMinh",
    "compileError": false
  },
  {
    "name": "VD2: Thay khác chèn",
    "code": "ArrayList<String> a=new ArrayList<>(List.of(\"A\",\"C\"));a.add(1,\"B\");String old=a.set(0,\"X\");System.out.println(old);System.out.print(a);",
    "members": "",
    "expect": "A\n[X, B, C]",
    "compileError": false
  },
  {
    "name": "VD3: Remove theo chỉ số",
    "code": "ArrayList<Integer> a=new ArrayList<>(List.of(7,1,9));System.out.println(a.remove(1));System.out.print(a);",
    "members": "",
    "expect": "1\n[7, 9]",
    "compileError": false
  },
  {
    "name": "VD4: Remove theo giá trị",
    "code": "ArrayList<Integer> a=new ArrayList<>(List.of(7,1,9));System.out.println(a.remove(Integer.valueOf(7)));System.out.print(a);",
    "members": "",
    "expect": "true\n[1, 9]",
    "compileError": false
  },
  {
    "name": "VD5: Sửa đối tượng đã thêm",
    "code": "Book b=new Book(10);ArrayList<Book> a=new ArrayList<>();a.add(b);b.price=20;System.out.print(a.get(0).price);",
    "members": "static class Book{int price;Book(int p){price=p;}}",
    "expect": "20",
    "compileError": false
  },
  {
    "name": "VD6: Xóa nhiều từ cuối",
    "code": "ArrayList<Integer> a=new ArrayList<>(List.of(2,2,3,2));for(int i=a.size()-1;i>=0;i--)if(a.get(i)==2)a.remove(i);System.out.print(a);",
    "members": "",
    "expect": "[3]",
    "compileError": false
  },
  {
    "name": "VD7: Tìm đối tượng theo id",
    "code": "ArrayList<Book> a=new ArrayList<>();a.add(new Book(\"B1\"));a.add(new Book(\"B2\"));Book found=null;for(Book b:a)if(b.id.equals(\"B2\")){found=b;break;}System.out.print(found==null?\"missing\":found.id);",
    "members": "static class Book{String id;Book(String id){this.id=id;}}",
    "expect": "B2",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(new ArrayList<Integer>().size());",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "ArrayList<Integer>a=new ArrayList<>(List.of(5,7,9));System.out.print(a.remove(1));",
    "members": "",
    "expect": "7",
    "compileError": false
  }
]);
