module.exports = require("../../../scripts/java-checks.cjs")("v1-13-6", [
  {
    "name": "VD1: Dự đoán tính thuần",
    "code": "int x=7;int y=twice(x);System.out.println(x);System.out.print(y);",
    "members": "static int twice(int n){return n*2;}",
    "expect": "7\n14",
    "compileError": false
  },
  {
    "name": "VD2: Giải thích sửa mảng qua tham số",
    "code": "int[] a={2,4};change(a);System.out.print(Arrays.toString(a));",
    "members": "static void change(int[] p){p[0]=9;p=new int[]{1};}",
    "expect": "[9, 4]",
    "compileError": false
  },
  {
    "name": "VD3: Trace đệ quy và tháo stack",
    "code": "System.out.print(factorial(4));",
    "members": "static int factorial(int n){if(n<0||n>12)throw new IllegalArgumentException();if(n==0)return 1;return n*factorial(n-1);}",
    "expect": "24",
    "compileError": false
  },
  {
    "name": "VD4: Nêu lệnh nào đã chạy trước ngoại lệ",
    "code": "System.out.print(\"start;\");int[] a={5};System.out.print(a[1]);System.out.print(\"end\");",
    "members": "",
    "expect": "start;!Exception:ArrayIndexOutOfBoundsException",
    "compileError": false
  },
  {
    "name": "VD5: Sửa biên điều kiện có chủ ý",
    "code": "int[] a={4,5,6};int count=0;for(int x:a)if(x>=5)count++;System.out.print(count);",
    "members": "",
    "expect": "2",
    "compileError": false
  },
  {
    "name": "VD6: Giải thích tìm phần tử khớp đầu",
    "code": "StudyLog l=new StudyLog();l.add(new StudySession(\"Java\",20));l.add(new StudySession(\"Java\",30));System.out.print(l.findFirst(\"Java\"));",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu2",
    "code": "int p=1;for(int i=1;i<=4;i++)p*=i;System.out.print(p);",
    "members": "",
    "expect": "24",
    "compileError": false
  }
]);
