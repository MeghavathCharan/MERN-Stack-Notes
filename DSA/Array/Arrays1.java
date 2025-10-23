import java.util.*;
public class Arrays1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("enter some numbers");
        int n=sc.nextInt();
        int[] arr = new int[n];
        for (int i=0;i<arr.length;i++){
            System.out.println("enter value at arr["+i+"]:");
            arr[i]=sc.nextInt();
        }
        for (int i=0;i<arr.length;i++){
            System.out.println("value at arr["+i+"]"+arr[i]);
        }
    }
}
