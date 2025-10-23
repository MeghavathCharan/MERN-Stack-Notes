// You are using Java
import java.io.*;
import java.nio.file.*;
import java.util.*;

class TableManager {
    // Method to write table data to a file
    public void writeTableToFile(BufferedWriter writer, String header, List<String> rows) throws IOException {
        writer.write(header);
        writer.newLine();
        for (String row : rows) {
            writer.write(row);
            writer.newLine();
        }
        writer.close();
    }

    // Method to read table data from a file
    public List<String[]> readTableFromFile(BufferedReader reader) throws IOException {
        List<String[]> tableData = new ArrayList<>();
        String line;
        while ((line = reader.readLine()) != null) {
            String[] parts = line.split(",");
            tableData.add(parts);
        }
        reader.close();
        return tableData;
    }
}

class Array10 {
    private static final String TABLE_FILE = "Table.txt";

    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);

        String header = sc.nextLine();
        int numRows = Integer.parseInt(sc.nextLine());
        List<String> rows = new ArrayList<>();

        for (int i = 0; i < numRows; i++) {
            rows.add(sc.nextLine());
        }

        BufferedWriter writer = Files.newBufferedWriter(Paths.get(TABLE_FILE));
        TableManager manager = new TableManager();
        manager.writeTableToFile(writer, header, rows);

        BufferedReader reader = Files.newBufferedReader(Paths.get(TABLE_FILE));
        List<String[]> tableData = manager.readTableFromFile(reader);

        String[] headerCols = tableData.get(0);

        for (String col : headerCols) {
            System.out.printf("%-8s", col.trim());
        }
        System.out.println();

        for (int i = 1; i < tableData.size(); i++) {
            for (String col : tableData.get(i)) {
                System.out.printf("%-8s", col.trim());
            }
            System.out.println();
        }
    }
}
