module.exports = require("../../../scripts/java-checks.cjs")("v1-2-3", [
  {
    "name": "VD1: Tuần tự đổi nhiệt độ",
    "code": "System.out.print(9.0*20/5+32);",
    "members": "",
    "expect": "68.0",
    "compileError": false
  },
  {
    "name": "VD2: Lựa chọn trị tuyệt đối",
    "code": "int x=-6;int y;if(x<0)y=-x;else y=x;System.out.print(y);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "VD3: Lặp đếm xuống",
    "code": "int n=3;while(n>0){System.out.println(n);n=n-1;}",
    "members": "",
    "expect": "3\n2\n1",
    "compileError": false
  },
  {
    "name": "VD4: Tổng theo số lượt",
    "code": "int i=1,sum=0;while(i<=4){sum+=i;i++;}System.out.print(sum);",
    "members": "",
    "expect": "10",
    "compileError": false
  },
  {
    "name": "VD5: Sentinel không là dữ liệu",
    "code": "int[] a={5,2,-1};int sum=0;for(int x:a){if(x==-1)break;sum+=x;}System.out.print(sum);",
    "members": "",
    "expect": "7",
    "compileError": false
  },
  {
    "name": "VD6: Nhánh báo sai miền",
    "code": "int x=11;System.out.print(x>=0&&x<=10?\"VALID\":\"INVALID\");",
    "members": "",
    "expect": "INVALID",
    "compileError": false
  },
  {
    "name": "VD7: Tìm thiếu bước cập nhật",
    "code": "int n=2;while(n>0){System.out.println(n);n--;}",
    "members": "",
    "expect": "2\n1",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int s=0;for(int i=1;i<=3;i++)s+=i;System.out.print(s);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int i=0,count=0;while(i<0){count++;i++;}System.out.print(count);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.println(1.0);System.out.println(1.0/2);System.out.print(1.0/4);",
    "members": "",
    "expect": "1.0\n0.5\n0.25",
    "compileError": false
  }
]);
