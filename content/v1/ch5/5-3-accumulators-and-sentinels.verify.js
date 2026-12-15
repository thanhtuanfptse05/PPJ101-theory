module.exports = require("../../../scripts/java-checks.cjs")("v1-5-3", [
  {
    "name": "VD1: Đếm số đạt",
    "code": "Scanner sc=new Scanner(\"3 -2 0 7\");int count=0;while(sc.hasNextInt()){int x=sc.nextInt();if(x>0)count++;}System.out.print(count);",
    "members": "",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "VD2: Tổng bằng accumulator",
    "code": "Scanner sc=new Scanner(\"4 6 2\");long sum=0;while(sc.hasNextInt())sum+=sc.nextInt();System.out.print(sum);",
    "members": "",
    "expect": "12",
    "compileError": false
  },
  {
    "name": "VD3: Sentinel không là dữ liệu",
    "code": "Scanner sc=new Scanner(\"4 6 -1 99\");long sum=0;int count=0;while(sc.hasNextInt()){int x=sc.nextInt();if(x==-1)break;sum+=x;count++;}System.out.print(sum+\",\"+count);",
    "members": "",
    "expect": "10,2",
    "compileError": false
  },
  {
    "name": "VD4: Sentinel ngay đầu",
    "code": "Scanner sc=new Scanner(\"-1\");int count=0;long sum=0;while(sc.hasNextInt()){int x=sc.nextInt();if(x==-1)break;sum+=x;count++;}System.out.print(count==0?\"no-data\":Double.toString((double)sum/count));",
    "members": "",
    "expect": "no-data",
    "compileError": false
  },
  {
    "name": "VD5: Tổng 0 vẫn có dữ liệu",
    "code": "Scanner sc=new Scanner(\"0 0 -1\");int count=0,sum=0;while(sc.hasNextInt()){int x=sc.nextInt();if(x==-1)break;sum+=x;count++;}System.out.print(count==0?\"no-data\":Double.toString((double)sum/count));",
    "members": "",
    "expect": "0.0",
    "compileError": false
  },
  {
    "name": "VD6: Trung bình không bị chia nguyên",
    "code": "int sum=2+5,count=2;System.out.println(sum/count);System.out.print((double)sum/count);",
    "members": "",
    "expect": "3\n3.5",
    "compileError": false
  },
  {
    "name": "VD7: Tích và bộ lọc",
    "code": "Scanner sc=new Scanner(\"2 0 3 -4 -9\");long product=1;int count=0;while(sc.hasNextInt()){int x=sc.nextInt();if(x==-9)break;if(x<=0)continue;product*=x;count++;}System.out.print(product+\",\"+count);",
    "members": "",
    "expect": "6,2",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "Scanner sc=new Scanner(\"3 4 -1\");int s=0;while(sc.hasNextInt()){int x=sc.nextInt();if(x==-1)break;s+=x;}System.out.print(s);",
    "members": "",
    "expect": "7",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int sum=0,count=1;System.out.print((double)sum/count);",
    "members": "",
    "expect": "0.0",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "long p=1;p*=2;p*=5;System.out.print(p);",
    "members": "",
    "expect": "10",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "System.out.print((double)(7/2));",
    "members": "",
    "expect": "3.0",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int c=0;for(int x:new int[]{-2,0,4})if(x>=0)c++;System.out.print(c);",
    "members": "",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int count=0;System.out.print(count==0?\"no-data\":\"average\");",
    "members": "",
    "expect": "no-data",
    "compileError": false
  }
]);
