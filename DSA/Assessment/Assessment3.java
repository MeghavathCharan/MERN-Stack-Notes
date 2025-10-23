import java.util.*;

class Student1{
    String name;
    int rollno;

    void setValues(String n, int r){
        this.name=n;
        this.rollno=r;
    }
}


class Student2{
    String name;
    int rollno;

    void setValues(String n,int r){
        this.name=n;
        this.rollno=r;
    }
    @Override
    public String toString(){
        return "name: "+name+" roll: "+rollno;
    }
}



public class Assessment3{
    public static void main(String[] args) {
        Student1 s1 = new Student1();
        s1.setValues("rahul",101);
        Student2 s2 = new Student2();
        s2.setValues("rahul",101);
        System.out.println("without:"+s1);
        System.out.println("with: "+s2);
    }
}
