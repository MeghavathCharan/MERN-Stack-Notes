import java.util.Scanner;

public class Swapping {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("enter the values of x ");
        int x = sc.nextInt(); 
        System.out.println("enter the values of x ");
        int y = sc.nextInt(); 
        System.out.println("before swapping x="+x+" and y="+y);
        int z = 0;
        z=x;
        x=y;
        y=z;
        System.out.println("after swapping x="+x+" and y="+y);
    }
}
