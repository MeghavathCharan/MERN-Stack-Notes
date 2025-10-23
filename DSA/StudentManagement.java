import java.util.ArrayList;
import java.util.Scanner;

class Student {
    int rollNo;
    String name;

    Student(int rollNo, String name) {
        this.rollNo = rollNo;
        this.name = name;
    }

    public String toString() {
        return rollNo + " " + name;
    }
}

public class StudentManagement {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Student> students = new ArrayList<>();

        while (true) {
            int roll = sc.nextInt();
            if (roll == -1) break;
            String name = sc.next();
            students.add(new Student(roll, name));
        }
        System.out.println("Students Added Successfully!");

        int display = sc.nextInt();
        if (display == 2) {
            System.out.println("All Students:");
            for (Student s : students) {
                System.out.println(s);
            }
        }

        int searchRoll = sc.nextInt();
        boolean found = false;
        for (Student s : students) {
            if (s.rollNo == searchRoll) {
                System.out.println("Search Result: Student Found → " + s);
                found = true;
                break;
            }
        }
        if (!found) System.out.println("Search Result: Student Not Found");

        int updateCode = sc.nextInt();
        if (updateCode == 4) {
            int roll = sc.nextInt();
            String newName = sc.next();
            for (Student s : students) {
                if (s.rollNo == roll) {
                    s.name = newName;
                    break;
                }
            }
            System.out.println("After Update:");
            for (Student s : students) {
                System.out.println(s);
            }
        }

        int removeCode = sc.nextInt();
        if (removeCode == 5) {
            int roll = sc.nextInt();
            for (int i = 0; i < students.size(); i++) {
                if (students.get(i).rollNo == roll) {
                    students.remove(i);
                    break;
                }
            }
            System.out.println("After Removal:");
            for (Student s : students) {
                System.out.println(s);
            }
        }

        sc.close();
    }
}
