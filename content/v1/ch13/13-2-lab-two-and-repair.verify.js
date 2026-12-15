module.exports = require("../../../scripts/java-checks.cjs")("v1-13-2", [
  {
    "name": "VD1: Tạo đối tượng hợp lệ",
    "code": "Result r=new Result(\"An\",8);System.out.print(r.getName()+\":\"+r.getScore());",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "An:8",
    "compileError": false
  },
  {
    "name": "VD2: Mảng hai đối tượng có phần lẻ",
    "code": "Result[] a={new Result(\"An\",8),new Result(\"Binh\",7)};System.out.print(average(a));",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "7.5",
    "compileError": false
  },
  {
    "name": "VD3: Tìm thấy và không thấy",
    "code": "Result[] a={new Result(\"An\",8),new Result(\"Binh\",7)};System.out.println(find(a,new String(\"Binh\")));System.out.print(find(a,\"Chi\"));",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "1\n-1",
    "compileError": false
  },
  {
    "name": "VD4: Một phần tử ở biên điểm",
    "code": "Result[] a={new Result(\"An\",0)};System.out.print(average(a));",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "0.0",
    "compileError": false
  },
  {
    "name": "VD5: Không tự bịa trung bình mảng rỗng",
    "code": "System.out.print(average(new Result[]{}));",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD6: Constructor chặn sai miền",
    "code": "new Result(\"An\",11);",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD7: Alias của mảng đối tượng",
    "code": "Result[] a={new Result(\"An\",8)};Result[] b=a;b[0]=new Result(\"Chi\",9);System.out.println(a[0].getName());b=new Result[]{new Result(\"Dung\",5)};System.out.print(a[0].getName());",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "Chi\nChi",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "System.out.print(average(new Result[]{new Result(\"A\",6),new Result(\"B\",9)}));",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "7.5",
    "compileError": false
  },
  {
    "name": "Câu5",
    "code": "System.out.print(find(new Result[]{new Result(\"A\",6)},\"Z\"));",
    "members": "static class Result {\n    private final String name;\n    private final int score;\n    Result(String name,int score){\n        if(name==null||name.isBlank()||score<0||score>10)throw new IllegalArgumentException(\"invalid result\");\n        this.name=name; this.score=score;\n    }\n    String getName(){return name;}\n    int getScore(){return score;}\n}\nstatic double average(Result[] values){\n    if(values==null||values.length==0)throw new IllegalArgumentException(\"empty results\");\n    int sum=0; for(Result value:values){if(value==null)throw new IllegalArgumentException(\"null result\");sum+=value.getScore();}\n    return (double)sum/values.length;\n}\nstatic int find(Result[] values,String target){\n    if(values==null||target==null)throw new IllegalArgumentException(\"null input\");\n    for(int i=0;i<values.length;i++){if(values[i]==null)throw new IllegalArgumentException(\"null result\");if(values[i].getName().equals(target))return i;}\n    return -1;\n}",
    "expect": "-1",
    "compileError": false
  }
]);
