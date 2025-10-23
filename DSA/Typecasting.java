import java.util.Scanner;

public class Typecasting {
    public static void main(String[] args) {
        //int a =10;
        //System.out.println(a);


        // Scanner sc = new Scanner(System.in);
        /*
        System.out.println("Enter Some value");
        int a = sc.nextInt();
        System.out.println(a);
        sc.close();
        */


        // long bottle = sc.nextInt();
        // System.out.println(bottle);




//              type casting
        // int cup = (int) sc.nextLong();
        // System.out.println(cup);

        //       2 types of primitive type casting 
        // 1)  Implicit (Widening) Casting

        // int x = 10;
        // double y = x; // int → double automatically

        // 2)   Explicit (Narrowing) Casting
        // double a = 9.7;
        // int b = (int) a; // double → int manually, result is 9






//           type promotions
        // byte b= 127;
        // b=b+1;
        // System.out.println(b);

        //     type promotions -> lower data+ higher data -> higher data

        // byte b= 127;
        // int a  = 1;
        // byte = (byte)(a+b);

        // System.out.println(b);


        // System.out.println("enter some value");
        // char ch = sc.nextLine().charAt(0);
        // System.out.println(ch);


        class Student{
            int id;
            String name;

            public Student(String name, int id){
                this.id=id;
                this.name=name;

            }
            public String toString(){
                return "Roll No" + this.id + "name is : "+this.name;
            }
        }
    }
}
