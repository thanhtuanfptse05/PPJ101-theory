module.exports = require("../../../scripts/java-checks.cjs")("v1-13-7", [
  {
    "name": "VD1: Bài 1: luồng thường trộn dấu",
    "code": "solve(new Scanner(\"4 -2 5 5 0\"));",
    "members": "static String summarize(int[] a){\n    if(a==null)throw new IllegalArgumentException(\"null array\");\n    if(a.length==0)return \"EMPTY\";\n    long sum=0;int min=a[0],positive=0;\n    for(int x:a){sum+=x;if(x<min)min=x;if(x>0)positive++;}\n    return String.format(Locale.ROOT,\"sum=%d;avg=%.2f;min=%d;positive=%d\",sum,(double)sum/a.length,min,positive);\n}\nstatic void solve(Scanner sc){\n    if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n    int n=sc.nextInt();if(n<0||n>1000){System.out.print(\"ERROR\");return;}\n    int[] a=new int[n];\n    for(int i=0;i<n;i++){\n        if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n        a[i]=sc.nextInt();\n        if(a[i]<-1000||a[i]>1000){System.out.print(\"ERROR\");return;}\n    }\n    if(sc.hasNext()){System.out.print(\"ERROR\");return;}\n    System.out.print(summarize(a));\n}",
    "expect": "sum=8;avg=2.00;min=-2;positive=2",
    "compileError": false
  },
  {
    "name": "VD2: Bài 1: biên rỗng và một phần tử",
    "code": "solve(new Scanner(\"0\"));System.out.println();solve(new Scanner(\"1 -7\"));",
    "members": "static String summarize(int[] a){\n    if(a==null)throw new IllegalArgumentException(\"null array\");\n    if(a.length==0)return \"EMPTY\";\n    long sum=0;int min=a[0],positive=0;\n    for(int x:a){sum+=x;if(x<min)min=x;if(x>0)positive++;}\n    return String.format(Locale.ROOT,\"sum=%d;avg=%.2f;min=%d;positive=%d\",sum,(double)sum/a.length,min,positive);\n}\nstatic void solve(Scanner sc){\n    if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n    int n=sc.nextInt();if(n<0||n>1000){System.out.print(\"ERROR\");return;}\n    int[] a=new int[n];\n    for(int i=0;i<n;i++){\n        if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n        a[i]=sc.nextInt();\n        if(a[i]<-1000||a[i]>1000){System.out.print(\"ERROR\");return;}\n    }\n    if(sc.hasNext()){System.out.print(\"ERROR\");return;}\n    System.out.print(summarize(a));\n}",
    "expect": "EMPTY\nsum=-7;avg=-7.00;min=-7;positive=0",
    "compileError": false
  },
  {
    "name": "VD3: Bài 1: invalid thiếu hoặc thừa",
    "code": "solve(new Scanner(\"2 9\"));System.out.println();solve(new Scanner(\"1 9 8\"));",
    "members": "static String summarize(int[] a){\n    if(a==null)throw new IllegalArgumentException(\"null array\");\n    if(a.length==0)return \"EMPTY\";\n    long sum=0;int min=a[0],positive=0;\n    for(int x:a){sum+=x;if(x<min)min=x;if(x>0)positive++;}\n    return String.format(Locale.ROOT,\"sum=%d;avg=%.2f;min=%d;positive=%d\",sum,(double)sum/a.length,min,positive);\n}\nstatic void solve(Scanner sc){\n    if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n    int n=sc.nextInt();if(n<0||n>1000){System.out.print(\"ERROR\");return;}\n    int[] a=new int[n];\n    for(int i=0;i<n;i++){\n        if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n        a[i]=sc.nextInt();\n        if(a[i]<-1000||a[i]>1000){System.out.print(\"ERROR\");return;}\n    }\n    if(sc.hasNext()){System.out.print(\"ERROR\");return;}\n    System.out.print(summarize(a));\n}",
    "expect": "ERROR\nERROR",
    "compileError": false
  },
  {
    "name": "VD4: Bài 1: bắt lỗi khởi tạo min=0",
    "code": "solve(new Scanner(\"2 4 7\"));",
    "members": "static String summarize(int[] a){\n    if(a==null)throw new IllegalArgumentException(\"null array\");\n    if(a.length==0)return \"EMPTY\";\n    long sum=0;int min=a[0],positive=0;\n    for(int x:a){sum+=x;if(x<min)min=x;if(x>0)positive++;}\n    return String.format(Locale.ROOT,\"sum=%d;avg=%.2f;min=%d;positive=%d\",sum,(double)sum/a.length,min,positive);\n}\nstatic void solve(Scanner sc){\n    if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n    int n=sc.nextInt();if(n<0||n>1000){System.out.print(\"ERROR\");return;}\n    int[] a=new int[n];\n    for(int i=0;i<n;i++){\n        if(!sc.hasNextInt()){System.out.print(\"ERROR\");return;}\n        a[i]=sc.nextInt();\n        if(a[i]<-1000||a[i]>1000){System.out.print(\"ERROR\");return;}\n    }\n    if(sc.hasNext()){System.out.print(\"ERROR\");return;}\n    System.out.print(summarize(a));\n}",
    "expect": "sum=11;avg=5.50;min=4;positive=2",
    "compileError": false
  },
  {
    "name": "VD5: Bài 2: chuỗi mới nhưng cùng nội dung",
    "code": "String[] a={null,\"Java\",\"Java\"};System.out.print(indexOf(a,new String(\"Java\")));",
    "members": "static int indexOf(String[] a,String target){\n    if(a==null||target==null)throw new IllegalArgumentException();\n    for(int i=0;i<a.length;i++)if(target.equals(a[i]))return i;\n    return -1;\n}",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "VD6: Bài 2: cuối mảng và không thấy",
    "code": "String[] a={\"A\",\"B\",\"C\"};System.out.println(indexOf(a,\"C\"));System.out.print(indexOf(a,\"Z\"));",
    "members": "static int indexOf(String[] a,String target){\n    if(a==null||target==null)throw new IllegalArgumentException();\n    for(int i=0;i<a.length;i++)if(target.equals(a[i]))return i;\n    return -1;\n}",
    "expect": "2\n-1",
    "compileError": false
  },
  {
    "name": "VD7: Bài sửa lỗi: giữ phần lẻ",
    "code": "int sum=3+4,n=2;System.out.println((double)(sum/n));System.out.print((double)sum/n);",
    "members": "",
    "expect": "3.0\n3.5",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print((2+3)/2.0);",
    "members": "",
    "expect": "2.5",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(10+10+50+15);",
    "members": "",
    "expect": "85",
    "compileError": false
  }
]);

module.exports.push(...require('../../../scripts/ch11-13-extra-checks.cjs').artifactChecks('PracticePE',[
  {
    "name": "Full PracticePE: normal stdin",
    "input": "4 -2 5 5 0",
    "expect": "sum=8;avg=2.00;min=-2;positive=2"
  },
  {
    "name": "Full PracticePE: input ngoài miền",
    "input": "1 1001",
    "expect": "ERROR"
  },
  {
    "name": "Full PracticePE: input không phải số",
    "input": "2 3 x",
    "expect": "ERROR"
  }
]));
