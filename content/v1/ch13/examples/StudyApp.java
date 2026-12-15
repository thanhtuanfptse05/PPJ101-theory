import java.util.*;
/** Ứng dụng mẫu PPJ101, dữ liệu trong RAM. */
public class StudyApp {
static class StudySession {
    private final String topic;
    private final int minutes;
    StudySession(String topic,int minutes){
        if(topic==null||topic.isBlank()||minutes<1||minutes>600)
            throw new IllegalArgumentException("invalid session");
        this.topic=topic.trim(); this.minutes=minutes;
    }
    String topic(){return topic;}
    int minutes(){return minutes;}
}
static class StudyLog {
    private final ArrayList<StudySession> sessions=new ArrayList<>();
    void add(StudySession s){if(s==null)throw new IllegalArgumentException("null session");sessions.add(s);}
    int size(){return sessions.size();}
    StudySession get(int index){return sessions.get(index);}
    StudySession remove(int index){return sessions.remove(index);}
    long totalMinutes(){long sum=0;for(StudySession s:sessions)sum+=s.minutes();return sum;}
    int findFirst(String topic){if(topic==null)throw new IllegalArgumentException("null topic");for(int i=0;i<sessions.size();i++)if(sessions.get(i).topic().equals(topic))return i;return -1;}
}
static class ConsoleUI {
    private final Scanner input;
    private final StudyLog log;
    ConsoleUI(Scanner input,StudyLog log){this.input=input;this.log=log;}
    void run(){
        while(input.hasNextLine()){
            String line=input.nextLine().trim();
            if(line.isEmpty())continue;
            String[] p=line.split("\\s+");
            try{
                switch(p[0]){
                    case "add" -> {if(p.length!=3)throw new IllegalArgumentException();log.add(new StudySession(p[1],Integer.parseInt(p[2])));System.out.println("ADDED");}
                    case "total" -> {if(p.length!=1)throw new IllegalArgumentException();System.out.println("TOTAL="+log.totalMinutes());}
                    case "list" -> {if(p.length!=1)throw new IllegalArgumentException();for(int i=0;i<log.size();i++){StudySession s=log.get(i);System.out.println(s.topic()+":"+s.minutes());}}
                    case "quit" -> {if(p.length!=1)throw new IllegalArgumentException();System.out.println("BYE");return;}
                    default -> System.out.println("ERROR");
                }
            }catch(IllegalArgumentException ex){System.out.println("ERROR");}
        }
    }
}

public static void main(String[] args){new ConsoleUI(new Scanner(System.in),new StudyLog()).run();}
}
