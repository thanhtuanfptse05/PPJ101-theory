module.exports = require("../../../scripts/java-checks.cjs")("v1-5-4", [
  {
    "name": "VD1: Max của số âm",
    "code": "int[] a={-8,-3,-6};int max=a[0];for(int i=1;i<a.length;i++)if(a[i]>max)max=a[i];System.out.print(max);",
    "members": "",
    "expect": "-3",
    "compileError": false
  },
  {
    "name": "VD2: Min vàmax cùng lượt",
    "code": "int[] a={7,2,9,2};int min=a[0],max=a[0];for(int i=1;i<a.length;i++){if(a[i]<min)min=a[i];if(a[i]>max)max=a[i];}System.out.print(min+\",\"+max);",
    "members": "",
    "expect": "2,9",
    "compileError": false
  },
  {
    "name": "VD3: Dãy rỗng",
    "code": "Scanner sc=new Scanner(\"\");boolean seen=false;int min=0;while(sc.hasNextInt()){int x=sc.nextInt();if(!seen||x<min)min=x;seen=true;}System.out.print(seen?Integer.toString(min):\"no-data\");",
    "members": "",
    "expect": "no-data",
    "compileError": false
  },
  {
    "name": "VD4: In hình chữ nhật",
    "code": "for(int row=0;row<2;row++){for(int col=0;col<3;col++)System.out.print(\"*\");System.out.println();}",
    "members": "",
    "expect": "***\n***",
    "compileError": false
  },
  {
    "name": "VD5: Đếm tam giác",
    "code": "int count=0;for(int row=1;row<=4;row++)for(int col=1;col<=row;col++)count++;System.out.print(count);",
    "members": "",
    "expect": "10",
    "compileError": false
  },
  {
    "name": "VD6: Reset vòng trong",
    "code": "int count=0,j=0;for(int i=0;i<2;i++){while(j<3){count++;j++;}}System.out.println(count);int fixed=0;for(int i=0;i<2;i++)for(int col=0;col<3;col++)fixed++;System.out.print(fixed);",
    "members": "",
    "expect": "3\n6",
    "compileError": false
  },
  {
    "name": "VD7: Một phần tử và trùng cực trị",
    "code": "for(int[] a:new int[][]{{5},{5,5,5}}){int min=a[0],max=a[0];for(int x:a){if(x<min)min=x;if(x>max)max=x;}System.out.println(min+\",\"+max);}",
    "members": "",
    "expect": "5,5\n5,5",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "int max=-7;int x=-2;if(x>max)max=x;System.out.print(max);",
    "members": "",
    "expect": "-2",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int c=0;for(int i=0;i<3;i++)for(int j=0;j<2;j++)c++;System.out.print(c);",
    "members": "",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "int c=0;for(int i=1;i<=5;i++)for(int j=1;j<=i;j++)c++;System.out.print(c);",
    "members": "",
    "expect": "15",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "int[] a={9};System.out.print(a[0]+\",\"+a[0]);",
    "members": "",
    "expect": "9,9",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "int c=0;for(int i=0;i<0;i++)for(int j=0;j<5;j++)c++;System.out.print(c);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu6",
    "code": "int min=4;for(int x:new int[]{4,4,4})if(x<min)min=x;System.out.print(min);",
    "members": "",
    "expect": "4",
    "compileError": false
  }
]);
