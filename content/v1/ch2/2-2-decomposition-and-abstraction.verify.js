module.exports = require("../../../scripts/java-checks.cjs")("v1-2-2", [
  {
    "name": "VD1: Hóa đơn có giảm giá",
    "code": "double subtotal=3*40;double discount=subtotal*.1;System.out.print(subtotal-discount);",
    "members": "",
    "expect": "108.0",
    "compileError": false
  },
  {
    "name": "VD2: Đổi đơn vị trước tính",
    "code": "double meters=150/100.0;System.out.print(meters*2);",
    "members": "",
    "expect": "3.0",
    "compileError": false
  },
  {
    "name": "VD3: Tách thời gian",
    "code": "int t=3671;int h=t/3600;int rest=t%3600;System.out.print(h+\":\"+rest/60+\":\"+rest%60);",
    "members": "",
    "expect": "1:1:11",
    "compileError": false
  },
  {
    "name": "VD4: Giữ input cũ khi đổi chỗ",
    "code": "int a=4,b=9;int temp=a;a=b;b=temp;System.out.print(a+\" \"+b);",
    "members": "",
    "expect": "9 4",
    "compileError": false
  },
  {
    "name": "VD5: Trừu tượng vừa đủ",
    "code": "System.out.print((8+6)/2.0);",
    "members": "",
    "expect": "7.0",
    "compileError": false
  },
  {
    "name": "VD6: Hai implementation cùng hợp đồng",
    "code": "int sum=0;for(int i=1;i<=5;i++)sum+=i;System.out.println(sum);System.out.print(5*6/2);",
    "members": "",
    "expect": "15\n15",
    "compileError": false
  },
  {
    "name": "VD7: Chẩn đoán giao tiếp sai",
    "code": "System.out.println(200*10);System.out.print(200*(10/100.0));",
    "members": "",
    "expect": "2000\n20.0",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(250/100.0);",
    "members": "",
    "expect": "2.5",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "System.out.print(80*.15);",
    "members": "",
    "expect": "12.0",
    "compileError": false
  }
]);
