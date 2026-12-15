module.exports = require("../../../scripts/java-checks.cjs")("v1-10-4", [
  {
    "name": "VD1: Khởi tạo max không theo miền",
    "code": "int[] a={-9,-4};int before=0;for(int x:a)before=Math.max(before,x);int after=a[0];for(int x:a)after=Math.max(after,x);System.out.println(before);System.out.print(after);",
    "members": "",
    "expect": "0\n-4",
    "compileError": false
  },
  {
    "name": "VD2: Lệch biên vòng lặp",
    "code": "int[] a={2,5};try{int s=0;for(int i=0;i<=a.length;i++)s+=a[i];System.out.print(s);}catch(ArrayIndexOutOfBoundsException e){System.out.println(\"BAD_BOUND\");}int fixed=0;for(int i=0;i<a.length;i++)fixed+=a[i];System.out.print(fixed);",
    "members": "",
    "expect": "BAD_BOUND\n7",
    "compileError": false
  },
  {
    "name": "VD3: Sentinel bị cộng nhầm",
    "code": "int[] in={3,1,-1};int before=0,after=0;for(int x:in){before+=x;if(x==-1)break;}for(int x:in){if(x==-1)break;after+=x;}System.out.println(before);System.out.print(after);",
    "members": "",
    "expect": "3\n4",
    "compileError": false
  },
  {
    "name": "VD4: So chuỗi theo tham chiếu",
    "code": "String x=new String(\"yes\");System.out.println(x==\"yes\");System.out.print(x.equals(\"yes\"));",
    "members": "",
    "expect": "false\ntrue",
    "compileError": false
  },
  {
    "name": "VD5: Chia nguyên sai thứ tự ép",
    "code": "int s=9,n=2;System.out.println((double)(s/n));System.out.print((double)s/n);",
    "members": "",
    "expect": "4.0\n4.5",
    "compileError": false
  },
  {
    "name": "VD6: Clone để ngăn tác dụng phụ",
    "code": "int[] original={4,8};int[] alias=original;alias[0]=0;System.out.println(Arrays.toString(original));int[] source={4,8};int[] copy=source.clone();copy[0]=0;System.out.print(Arrays.toString(source));",
    "members": "",
    "expect": "[0, 8]\n[4, 8]",
    "compileError": false
  },
  {
    "name": "VD7: Bộ hồi quy sau sửa ngưỡng",
    "code": "int[] ages={17,18,19};String[] expected={\"MINOR\",\"ADULT\",\"ADULT\"};for(int i=0;i<ages.length;i++){String got=ages[i]>=18?\"ADULT\":\"MINOR\";if(!got.equals(expected[i]))throw new AssertionError();System.out.println(ages[i]+\":\"+got);}",
    "members": "",
    "expect": "17:MINOR\n18:ADULT\n19:ADULT",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(3+1);",
    "members": "",
    "expect": "4",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "System.out.print((double)(9/2));",
    "members": "",
    "expect": "4.0",
    "compileError": false
  }
]);
