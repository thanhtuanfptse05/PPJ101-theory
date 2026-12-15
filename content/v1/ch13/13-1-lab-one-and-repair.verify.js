module.exports = require("../../../scripts/java-checks.cjs")("v1-13-1", [
  {
    "name": "VD1: Hóa đơn bình thường",
    "code": "System.out.print(fare(2,3));",
    "members": "static long fare(int adults,int children) {\n    if(adults<0||children<0)throw new IllegalArgumentException(\"negative count\");\n    return adults*45000L+children*25000L;\n}",
    "expect": "165000",
    "compileError": false
  },
  {
    "name": "VD2: Không có khách",
    "code": "System.out.print(fare(0,0));",
    "members": "static long fare(int adults,int children) {\n    if(adults<0||children<0)throw new IllegalArgumentException(\"negative count\");\n    return adults*45000L+children*25000L;\n}",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "VD3: Thành tiền lớn và kiểu long",
    "code": "System.out.print(fare(50000,0));",
    "members": "static long fare(int adults,int children) {\n    if(adults<0||children<0)throw new IllegalArgumentException(\"negative count\");\n    return adults*45000L+children*25000L;\n}",
    "expect": "2250000000",
    "compileError": false
  },
  {
    "name": "VD4: Dữ liệu số nhưng không hợp lệ",
    "code": "System.out.print(fare(-1,2));",
    "members": "static long fare(int adults,int children) {\n    if(adults<0||children<0)throw new IllegalArgumentException(\"negative count\");\n    return adults*45000L+children*25000L;\n}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD5: Tách thời gian có phần dư",
    "code": "long t=3674; long h=t/3600,r=t%3600,m=r/60,s=r%60; System.out.printf(Locale.ROOT,\"%d:%02d:%02d\",h,m,s);",
    "members": "",
    "expect": "1:01:14",
    "compileError": false
  },
  {
    "name": "VD6: Test sát mốc đổi giờ",
    "code": "for(long t:new long[]{3599,3600})System.out.printf(Locale.ROOT,\"%d:%02d:%02d%n\",t/3600,(t%3600)/60,t%60);",
    "members": "",
    "expect": "0:59:59\n1:00:00",
    "compileError": false
  },
  {
    "name": "VD7: Nhập, tính và in có xử lý lỗi",
    "code": "Scanner sc=new Scanner(\"2 3\"); try {int a=sc.nextInt(),c=sc.nextInt();System.out.print(fare(a,c));}catch(InputMismatchException|IllegalArgumentException ex){System.out.print(\"ERROR\");}",
    "members": "static long fare(int adults,int children) {\n    if(adults<0||children<0)throw new IllegalArgumentException(\"negative count\");\n    return adults*45000L+children*25000L;\n}",
    "expect": "165000",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(fare(1,1));",
    "members": "static long fare(int adults,int children) {\n    if(adults<0||children<0)throw new IllegalArgumentException(\"negative count\");\n    return adults*45000L+children*25000L;\n}",
    "expect": "70000",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(60%60);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "long t=0;System.out.printf(Locale.ROOT,\"%d:%02d:%02d\",t/3600,(t%3600)/60,t%60);",
    "members": "",
    "expect": "0:00:00",
    "compileError": false
  }
]);
