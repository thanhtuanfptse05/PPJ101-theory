module.exports = require("../../../scripts/java-checks.cjs")("v1-7-2", [
  {
    "name": "VD1: Duyệt xuôi",
    "code": "int[] a={7,2,5}; for(int i=0;i<a.length;i++)System.out.print(i+\":\"+a[i]+\" \");",
    "members": "",
    "expect": "0:7 1:2 2:5",
    "compileError": false
  },
  {
    "name": "VD2: Duyệt ngược",
    "code": "int[] a={7,2,5};for(int i=a.length-1;i>=0;i--)System.out.print(a[i]+\" \");",
    "members": "",
    "expect": "5 2 7",
    "compileError": false
  },
  {
    "name": "VD3: Khóa ở đầu và trùng",
    "code": "System.out.print(first(new int[]{6,3,6},6));",
    "members": "static int first(int[] a,int k){for(int i=0;i<a.length;i++)if(a[i]==k)return i;return -1;}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD4: Không có và mảng rỗng",
    "code": "System.out.println(first(new int[]{2,8,4},9));System.out.print(first(new int[]{},9));",
    "members": "static int first(int[] a,int k){for(int i=0;i<a.length;i++)if(a[i]==k)return i;return -1;}",
    "expect": "-1\n-1",
    "compileError": false
  },
  {
    "name": "VD5: Đếm mọi lần trùng",
    "code": "int[] a={2,5,2,2};int c=0;for(int x:a)if(x==2)c++;System.out.print(c);",
    "members": "",
    "expect": "3",
    "compileError": false
  },
  {
    "name": "VD6: Phát hiện lỗi return sớm",
    "code": "int[] a={1,7};int bad=-1;for(int i=0;i<a.length;i++){if(a[i]==7)bad=i;break;}System.out.print(bad);",
    "members": "",
    "expect": "-1",
    "compileError": false
  },
  {
    "name": "VD7: Đếm phép so sánh",
    "code": "int[] a={4,1,9,2};int c=0,p=-1;for(int i=0;i<a.length;i++){c++;if(a[i]==9){p=i;break;}}System.out.println(p);System.out.print(c);",
    "members": "",
    "expect": "2\n3",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int[] a={8,3,3};for(int i=0;i<a.length;i++)if(a[i]==3){System.out.print(i);break;}",
    "members": "",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int c=0;for(int x:new int[]{1,2,3,4,5})if(++c>0&&x==9)break;System.out.print(c);",
    "members": "",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int[] a={5};for(int x:a)x=8;System.out.print(a[0]);",
    "members": "",
    "expect": "5",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(new int[]{6,7}.length-1);",
    "members": "",
    "expect": "1",
    "compileError": false
  }
]);
