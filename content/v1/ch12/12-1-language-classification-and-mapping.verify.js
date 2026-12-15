module.exports = require("../../../scripts/java-checks.cjs")("v1-12-1", [
  {
    "name": "VD1: Lexical và biến có tên",
    "code": "int studyMinutes=18; // tên có ý nghĩa\nstudyMinutes+=7; System.out.print(studyMinutes);",
    "members": "",
    "expect": "25",
    "compileError": false
  },
  {
    "name": "VD2: Kiểu số và logic",
    "code": "double ratio=9.0/4; boolean ready=ratio>2; System.out.println(ratio); System.out.print(ready);",
    "members": "",
    "expect": "2.25\ntrue",
    "compileError": false
  },
  {
    "name": "VD3: Nhập số và xuất kết quả",
    "code": "Scanner sc=new Scanner(\"6\\n\"); int n=sc.nextInt(); System.out.print(n*2);",
    "members": "",
    "expect": "12",
    "compileError": false
  },
  {
    "name": "VD4: Rẽ nhánh có biên",
    "code": "int n=0; if(n<0)System.out.print(\"negative\"); else System.out.print(\"nonnegative\");",
    "members": "",
    "expect": "nonnegative",
    "compileError": false
  },
  {
    "name": "VD5: Lặp cùng miền nửa kín",
    "code": "int total=0; for(int i=1;i<5;i++)total+=i; System.out.print(total);",
    "members": "",
    "expect": "10",
    "compileError": false
  },
  {
    "name": "VD6: Hàm có tham số và trả về",
    "code": "System.out.print(seconds(7));",
    "members": "static int seconds(int minutes){return minutes*60;}",
    "expect": "420",
    "compileError": false
  },
  {
    "name": "VD7: Mảng và danh sách",
    "code": "int[] a={10,15}; int s=0; for(int x:a)s+=x; ArrayList<Integer> list=new ArrayList<>(); list.add(10); list.add(15); list.add(5); System.out.println(s); System.out.print(list.size());",
    "members": "",
    "expect": "25\n3",
    "compileError": false
  },
  {
    "name": "VD8: Chia nguyên âm không thể dịch máy móc",
    "code": "System.out.print(-7/3);",
    "members": "",
    "expect": "-2",
    "compileError": false
  },
  {
    "name": "VD9: Bí danh và sửa đối tượng",
    "code": "int[] a={4,6}; int[] b=a; b[0]=9; System.out.println(a[0]); b=new int[]{1}; System.out.print(a[0]);",
    "members": "",
    "expect": "9\n9",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "for(int i=0;i<4;i++)System.out.print(i);",
    "members": "",
    "expect": "0123",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "System.out.print(-7/3);",
    "members": "",
    "expect": "-2",
    "compileError": false
  }
]);

module.exports.push(...require('../../../scripts/ch11-13-extra-checks.cjs').pythonCases([
  {
    "name": "Python: Lexical và biến có tên",
    "code": "study_minutes = 18  # tên có ý nghĩa\nstudy_minutes += 7\nprint(study_minutes)",
    "expect": "25",
    "input": ""
  },
  {
    "name": "Python: Kiểu số và logic",
    "code": "ratio = 9 / 4\nready = ratio > 2\nprint(ratio)\nprint(ready)",
    "expect": "2.25\nTrue",
    "input": ""
  },
  {
    "name": "Python: Nhập số và xuất kết quả",
    "code": "n = int(input())\nprint(n * 2)",
    "expect": "12",
    "input": "6\n"
  },
  {
    "name": "Python: Rẽ nhánh có biên",
    "code": "n = 0\nif n < 0:\n    print(\"negative\")\nelse:\n    print(\"nonnegative\")",
    "expect": "nonnegative",
    "input": ""
  },
  {
    "name": "Python: Lặp cùng miền nửa kín",
    "code": "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
    "expect": "10",
    "input": ""
  },
  {
    "name": "Python: Hàm có tham số và trả về",
    "code": "def seconds(minutes):\n    return minutes * 60\n\nprint(seconds(7))",
    "expect": "420",
    "input": ""
  },
  {
    "name": "Python: Mảng và danh sách",
    "code": "a = [10, 15]\nprint(sum(a))\na.append(5)\nprint(len(a))",
    "expect": "25\n3",
    "input": ""
  },
  {
    "name": "Python: Chia nguyên âm không thể dịch máy móc",
    "code": "print(-7 // 3)",
    "expect": "-3",
    "input": ""
  },
  {
    "name": "Python: Bí danh và sửa đối tượng",
    "code": "a = [4, 6]\nb = a\nb[0] = 9\nprint(a[0])\nb = [1]\nprint(a[0])",
    "expect": "9\n9",
    "input": ""
  }
]));
