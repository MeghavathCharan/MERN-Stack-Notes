import java.util.*;

class Laptop{
    String brand;
    String ram;
    String processor;
    void setValues(String b, String r, String p){
        brand = b;
        ram=r;
        processor=p;
    }
    void display(){
        System.out.println("brand : "+brand);
        System.out.println("ram : "+ram);
        System.out.println("processor : "+processor);
    }

}



public class Assessment1 {
    public static void main(String[] args) {

        Laptop l = new Laptop();
        l.setValues("lenovo", "16gb", "lpddr");
        l.display();

        
    }
}
