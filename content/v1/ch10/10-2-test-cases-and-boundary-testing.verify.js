module.exports = require("../../../scripts/java-checks.cjs")("v1-10-2", [
  {
    "name": "VD1: Ca thường có oracle",
    "code": "System.out.print(classify(30));",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}",
    "expect": "ADULT",
    "compileError": false
  },
  {
    "name": "VD2: Biên17 và18",
    "code": "System.out.println(classify(17));System.out.print(classify(18));",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}",
    "expect": "MINOR\nADULT",
    "compileError": false
  },
  {
    "name": "VD3: Dữ liệu không hợp lệ",
    "code": "System.out.println(classify(-1));System.out.print(classify(121));",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}",
    "expect": "INVALID\nINVALID",
    "compileError": false
  },
  {
    "name": "VD4: Assertion kiểm thật",
    "code": "String got=classify(18);if(!got.equals(\"ADULT\"))throw new AssertionError(\"age18: \"+got);System.out.print(\"PASS age18\");",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}",
    "expect": "PASS age18",
    "compileError": false
  },
  {
    "name": "VD5: Chạy bộ ca có bảng kỳ vọng",
    "code": "int[] in={-1,0,17,18,120,121};String[] out={\"INVALID\",\"MINOR\",\"MINOR\",\"ADULT\",\"ADULT\",\"INVALID\"};int passed=0;for(int i=0;i<in.length;i++){if(!classify(in[i]).equals(out[i]))throw new AssertionError(\"case \"+i);passed++;}System.out.print(passed);",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}",
    "expect": "6",
    "compileError": false
  },
  {
    "name": "VD6: Kịch bản console lặp lại",
    "code": "Scanner sc=new Scanner(\"17\\n18\\n121\\n\");while(sc.hasNextLine()){int age=Integer.parseInt(sc.nextLine());System.out.println(classify(age));}",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}",
    "expect": "MINOR\nADULT\nINVALID",
    "compileError": false
  },
  {
    "name": "VD7: Bug cần test hồi quy",
    "code": "System.out.println(bad(18));System.out.print(classify(18));",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}static String bad(int age){return age>18?\"ADULT\":\"MINOR\";}",
    "expect": "MINOR\nADULT",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(classify(120));",
    "members": "static String classify(int age){if(age<0||age>120)return \"INVALID\";return age>=18?\"ADULT\":\"MINOR\";}",
    "expect": "ADULT",
    "compileError": false
  }
]);
