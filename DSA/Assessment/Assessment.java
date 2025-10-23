import java.util.*;

class vechile{

    String brand;
    String model;
    int price;
    void setValues(String b, String m, int p){
        brand = b;
        model = m;
        price = p;
    }
}

public class Assessment {


    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("car brand : ");
        String brand = sc.nextLine();
        System.out.print("car model : ");
        String model = sc.nextLine();
        System.out.print("car price : ");
        int price = sc.nextInt();      
    }
}
