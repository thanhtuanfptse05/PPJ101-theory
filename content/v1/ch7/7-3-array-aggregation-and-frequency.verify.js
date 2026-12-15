module.exports = require("../../../scripts/java-checks.cjs")("v1-7-3", [
  {
    "name": "VD1: Đếm phần tử dương",
    "code": "int c=0;for(int x:new int[]{-2,4,0,7})if(x>0)c++;System.out.print(c);",
    "members": "",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "VD2: Tổng và trung bình",
    "code": "int[] a={4,7,2};long sum=0;for(int x:a)sum+=x;System.out.println(sum);System.out.printf(Locale.ROOT,\"%.2f\",(double)sum/a.length);",
    "members": "",
    "expect": "13\n4.33",
    "compileError": false
  },
  {
    "name": "VD3: Không có trung bình",
    "code": "int[] a={};long sum=0;for(int x:a)sum+=x;System.out.print(a.length==0?\"EMPTY\":Double.toString((double)sum/a.length));",
    "members": "",
    "expect": "EMPTY",
    "compileError": false
  },
  {
    "name": "VD4: Cực trị toàn âm",
    "code": "int[] a={-8,-3,-5};int min=a[0],max=a[0];for(int i=1;i<a.length;i++){min=Math.min(min,a[i]);max=Math.max(max,a[i]);}System.out.println(min);System.out.print(max);",
    "members": "",
    "expect": "-8\n-3",
    "compileError": false
  },
  {
    "name": "VD5: Vị trí cực đại đầu",
    "code": "int[] a={2,9,9,1};int p=0;for(int i=1;i<a.length;i++)if(a[i]>a[p])p=i;System.out.print(p);",
    "members": "",
    "expect": "1",
    "compileError": false
  },
  {
    "name": "VD6: Tần suất",
    "code": "int[] f=new int[4];for(int x:new int[]{3,1,3,0,1})f[x]++;System.out.print(Arrays.toString(f));",
    "members": "",
    "expect": "[1, 2, 0, 2]",
    "compileError": false
  },
  {
    "name": "VD7: Tránh tràn tổng int",
    "code": "int[] a={2000000000,2000000000};long sum=0;for(int x:a)sum+=x;System.out.print(sum);",
    "members": "",
    "expect": "4000000000",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(Math.max(-3,-1));",
    "members": "",
    "expect": "-1",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(7.0/2);",
    "members": "",
    "expect": "3.5",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "long s=0;for(int x:new int[]{})s+=x;System.out.print(s);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int[] f=new int[2];for(int x:new int[]{1,1,0})f[x]++;System.out.print(Arrays.toString(f));",
    "members": "",
    "expect": "[1, 2]",
    "compileError": false
  }
]);
