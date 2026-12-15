module.exports = require("../../../scripts/java-checks.cjs")("v1-11-2", [
  {
    "name": "VD1: Đổi tên có đơn vị",
    "code": "int h=4; int totalMinutes=h*60; System.out.print(totalMinutes);",
    "members": "",
    "expect": "240",
    "compileError": false
  },
  {
    "name": "VD2: Đặt tên cho biểu thức lặp",
    "code": "for(int n:new int[]{0,1,3})System.out.println(oldPrice(n)+\":\"+newPrice(n));",
    "members": "static int oldPrice(int n){return n*1200+n*1200/10;}static int newPrice(int n){int base=n*1200; return base+base/10;}",
    "expect": "0:0\n1320:1320\n3960:3960",
    "compileError": false
  },
  {
    "name": "VD3: Extract method có kết quả",
    "code": "int count=0; for(int x:new int[]{-1,0,7,10,11})if(validScore(x))count++; System.out.print(count);",
    "members": "static boolean validScore(int x){return x>=0&&x<=10;}",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "VD4: Bỏ lặp mà giữ quy tắc biên",
    "code": "System.out.println(validScore(0)); System.out.print(validScore(10));",
    "members": "static boolean validScore(int x){return x>=0&&x<=10;}",
    "expect": "true\ntrue",
    "compileError": false
  },
  {
    "name": "VD5: Không gom lần đọc input",
    "code": "Scanner a=new Scanner(\"2 9\"); int original=a.nextInt()+a.nextInt(); Scanner b=new Scanner(\"2 9\"); int first=b.nextInt(); int changed=first+first; System.out.println(original); System.out.println(changed); System.out.print(b.nextInt());",
    "members": "",
    "expect": "11\n4\n9",
    "compileError": false
  },
  {
    "name": "VD6: Kiểm tác dụng phụ khi tách",
    "code": "int[] a={2,4}; incrementAll(a); System.out.print(Arrays.toString(a));",
    "members": "static void incrementAll(int[] a){for(int i=0;i<a.length;i++)a[i]++;}",
    "expect": "[3, 5]",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "System.out.print(11>=0&&11<=10);",
    "members": "",
    "expect": "false",
    "compileError": false
  }
]);
