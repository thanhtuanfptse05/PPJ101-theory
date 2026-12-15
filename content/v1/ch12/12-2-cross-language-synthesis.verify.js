module.exports = require("../../../scripts/java-checks.cjs")("v1-12-2", [
  {
    "name": "VD2: Demo có oracle trước",
    "code": "int total=0;for(int i=1;i<=4;i++)total+=i;System.out.print(total);",
    "members": "",
    "expect": "10",
    "compileError": false
  },
  {
    "name": "VD3: Trả lời câu hỏi về input âm",
    "code": "System.out.println(-8/3);System.out.print(-8%3);",
    "members": "",
    "expect": "-2\n-2",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(40+50+80+70+60);",
    "members": "",
    "expect": "300",
    "compileError": false
  }
]);

module.exports.push(...require('../../../scripts/java-checks.cjs')('v1-12-2-duration', [{name:'VD1: cộng thời lượng kịch bản',code:'System.out.print(40+50+80+70+60);',expect:'300'}]));
