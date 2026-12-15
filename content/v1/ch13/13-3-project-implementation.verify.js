module.exports = require("../../../scripts/java-checks.cjs")("v1-13-3", [
  {
    "name": "VD1: Mốc model hợp lệ",
    "code": "StudySession s=new StudySession(\" Java \",25);System.out.print(s.topic()+\":\"+s.minutes());",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "Java:25",
    "compileError": false
  },
  {
    "name": "VD2: Mốc model từ chối",
    "code": "new StudySession(\"Java\",0);",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD3: Mốc add và total",
    "code": "StudyLog log=new StudyLog();log.add(new StudySession(\"Java\",25));log.add(new StudySession(\"Arrays\",35));System.out.println(log.size());System.out.print(log.totalMinutes());",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "2\n60",
    "compileError": false
  },
  {
    "name": "VD4: Mốc search có hợp đồng",
    "code": "StudyLog log=new StudyLog();log.add(new StudySession(\"Java\",25));log.add(new StudySession(\"Loops\",20));System.out.println(log.findFirst(new String(\"Loops\")));System.out.print(log.findFirst(\"OOP\"));",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "1\n-1",
    "compileError": false
  },
  {
    "name": "VD5: Biên log rỗng",
    "code": "StudyLog log=new StudyLog();System.out.println(log.size());System.out.print(log.totalMinutes());",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "0\n0",
    "compileError": false
  },
  {
    "name": "VD6: Không thêm null",
    "code": "StudyLog log=new StudyLog();try{log.add(null);}catch(IllegalArgumentException ex){System.out.println(\"REJECTED\");}System.out.print(log.size());",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "REJECTED\n0",
    "compileError": false
  },
  {
    "name": "VD7: Bản console nhiều lớp đầy đủ",
    "code": "StudyLog log=new StudyLog();new ConsoleUI(new Scanner(\"add Java 25\\nadd Arrays 35\\ntotal\\nlist\\nquit\\n\"),log).run();",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\nstatic class ConsoleUI {\n    private final Scanner input;\n    private final StudyLog log;\n    ConsoleUI(Scanner input,StudyLog log){this.input=input;this.log=log;}\n    void run(){\n        while(input.hasNextLine()){\n            String line=input.nextLine().trim();\n            if(line.isEmpty())continue;\n            String[] p=line.split(\"\\\\s+\");\n            try{\n                switch(p[0]){\n                    case \"add\" -> {if(p.length!=3)throw new IllegalArgumentException();log.add(new StudySession(p[1],Integer.parseInt(p[2])));System.out.println(\"ADDED\");}\n                    case \"total\" -> {if(p.length!=1)throw new IllegalArgumentException();System.out.println(\"TOTAL=\"+log.totalMinutes());}\n                    case \"list\" -> {if(p.length!=1)throw new IllegalArgumentException();for(int i=0;i<log.size();i++){StudySession s=log.get(i);System.out.println(s.topic()+\":\"+s.minutes());}}\n                    case \"quit\" -> {if(p.length!=1)throw new IllegalArgumentException();System.out.println(\"BYE\");return;}\n                    default -> System.out.println(\"ERROR\");\n                }\n            }catch(IllegalArgumentException ex){System.out.println(\"ERROR\");}\n        }\n    }\n}\n",
    "expect": "ADDED\nADDED\nTOTAL=60\nJava:25\nArrays:35\nBYE",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "StudyLog l=new StudyLog();l.add(new StudySession(\"A\",20));l.add(new StudySession(\"B\",30));System.out.print(l.totalMinutes());",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "50",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(new StudySession(\"A\",600).minutes());",
    "members": "static class StudySession {\n    private final String topic;\n    private final int minutes;\n    StudySession(String topic,int minutes){\n        if(topic==null||topic.isBlank()||minutes<1||minutes>600)\n            throw new IllegalArgumentException(\"invalid session\");\n        this.topic=topic.trim(); this.minutes=minutes;\n    }\n    String topic(){return topic;}\n    int minutes(){return minutes;}\n}\nstatic class StudyLog {\n    private final ArrayList<StudySession> sessions=new ArrayList<>();\n    void add(StudySession s){if(s==null)throw new IllegalArgumentException(\"null session\");sessions.add(s);}\n    int size(){return sessions.size();}\n    StudySession get(int index){return sessions.get(index);}\n    StudySession remove(int index){return sessions.remove(index);}\n    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}\n    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException(\"null topic\");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}\n}\n",
    "expect": "600",
    "compileError": false
  }
]);

module.exports.push(...require('../../../scripts/ch11-13-extra-checks.cjs').artifactChecks('StudyApp',[
  {
    "name": "Full StudyApp: stdin add/total/list/quit",
    "input": "add Java 25\nadd Arrays 35\ntotal\nlist\nquit\n",
    "expect": "ADDED\nADDED\nTOTAL=60\nJava:25\nArrays:35\nBYE"
  },
  {
    "name": "Full StudyApp: invalid không đổi state",
    "input": "add Java 25\nadd X 0\ntotal\n",
    "expect": "ADDED\nERROR\nTOTAL=25"
  },
  {
    "name": "Full StudyApp: quit bỏ lệnh sau",
    "input": "quit\nadd Java 25\n",
    "expect": "BYE"
  },
  {
    "name": "Full StudyApp: tên có khoảng trắng bị từ chối",
    "input": "add Java Core 25\ntotal\n",
    "expect": "ERROR\nTOTAL=0"
  }
]));
