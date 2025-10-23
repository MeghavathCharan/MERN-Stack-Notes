import java.lang.reflect.Array;
import java.util.*;
public class Arrays2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n=sc.nextInt();
        int[] arr = new int[5];
        int a[]= new int[n];
        for (int i=0;i<=arr.length;i++){
            int b = ((int) (Math.random()*10));
            arr[i]=b;
        }
        System.out.println(("enter element you want to search b/w 1 to 10: "));
        int se = sc.nextInt();
        boolean found = false;
        int index = -1;
        for (int idx = 0; idx<n;idx++){
            if(se==arr[idx]){
                
            }
        }
    }
}