import java.util.*;
public class Map36789 {
    public static void main(String[] args) {


        Map<Integer,String> mp = new HashMap<>();

        Scanner sc = new Scanner(System.in);  
        for(int i=0;i<3;i++){
            System.out.println("enter ticket no");
            int tno = Integer.parseInt(sc.nextLine());
            if (mp.containsKey(tno)){
                System.out.println("already booked");
                continue;
            }
            System.out.println("enter for whom you want to book: ");
            String s=sc.nextLine();
            mp.put(tno,s);

        }   
        System.out.println(mp);   

        


    }
}


// containsKey()
// put()
// putIfAbsent()
// get()
// getOrDefault()
// keySet()
// values()
// entrySet() --> e.getKey(), e.getValue()