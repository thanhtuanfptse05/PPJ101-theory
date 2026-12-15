module.exports = require("../../../scripts/java-checks.cjs")("v1-10-3", [
  {
    "name": "VD2: Mã đúng cú pháp nhưng sai trung bình",
    "code": "int[] a={2,3};int sum=0;for(int x:a)sum+=x;System.out.println(sum/a.length);System.out.print((double)sum/a.length);",
    "members": "",
    "expect": "2\n2.5",
    "compileError": false
  },
  {
    "name": "VD3: API nghe hợp lý nhưng không có",
    "code": "int[] a={2,3};System.out.print(Arrays.average(a));",
    "members": "",
    "expect": "",
    "compileError": true,
    "diagnostic": "cannot find symbol"
  },
  {
    "name": "VD4: Khởi tạo cực trị sai",
    "code": "int[] a={-7,-2};int bad=0;for(int x:a)bad=Math.max(bad,x);int good=a[0];for(int x:a)good=Math.max(good,x);System.out.println(bad);System.out.print(good);",
    "members": "",
    "expect": "0\n-2",
    "compileError": false
  },
  {
    "name": "VD5: Giả định ASCII làm lệch yêu cầu",
    "code": "String name=\"Lâm\";System.out.println(name.matches(\"[A-Za-z]+\"));boolean valid=true;for(int i=0;i<name.length();i++)if(!Character.isLetter(name.charAt(i)))valid=false;System.out.print(valid);",
    "members": "",
    "expect": "false\ntrue",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(5/2);",
    "members": "",
    "expect": "2",
    "compileError": false
  }
]);
module.exports.push(...require('../../../scripts/java-checks.cjs')('ai-prompt-oracle',[{name:'VD1: ba ca oracle trong prompt',members:'static int first(int[] a,int key){for(int i=0;i<a.length;i++)if(a[i]==key)return i;return -1;}',code:'System.out.println(first(new int[]{4,7,4},4));System.out.println(first(new int[]{},4));System.out.print(first(new int[]{1},9));',expect:'0\n-1\n-1'}]));
