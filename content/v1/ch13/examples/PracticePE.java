import java.util.*;
/** Bài luyện thống kê tự đặt, không phải đề PE chính thức. */
public class PracticePE {
static String summarize(int[] a){
    if(a==null)throw new IllegalArgumentException("null array");
    if(a.length==0)return "EMPTY";
    long sum=0;int min=a[0],positive=0;
    for(int x:a){sum+=x;if(x<min)min=x;if(x>0)positive++;}
    return String.format(Locale.ROOT,"sum=%d;avg=%.2f;min=%d;positive=%d",sum,(double)sum/a.length,min,positive);
}
static void solve(Scanner sc){
    if(!sc.hasNextInt()){System.out.print("ERROR");return;}
    int n=sc.nextInt();if(n<0||n>1000){System.out.print("ERROR");return;}
    int[] a=new int[n];
    for(int i=0;i<n;i++){
        if(!sc.hasNextInt()){System.out.print("ERROR");return;}
        a[i]=sc.nextInt();
        if(a[i]<-1000||a[i]>1000){System.out.print("ERROR");return;}
    }
    if(sc.hasNext()){System.out.print("ERROR");return;}
    System.out.print(summarize(a));
}
public static void main(String[] args){solve(new Scanner(System.in));}
}
