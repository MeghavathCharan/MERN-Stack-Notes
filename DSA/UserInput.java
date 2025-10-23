import java.util.*;



public class UserInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("enter name : ");
        String s = sc.nextLine();
        
        System.out.println("enter age : ");
        int a = sc.nextInt();
        sc.nextLine();
        
        System.out.println("enter city : ");
        String c = sc.nextLine();


        
        System.out.println("name : "+s);
        System.out.println("age : " +a);
        System.err.println("city : "+c);

    }
    
}
