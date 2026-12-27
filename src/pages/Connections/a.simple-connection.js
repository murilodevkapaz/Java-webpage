export const simpleConnection  = {
  "connections/a.simple-connection": {
    title: "Simple Connection",
    description: "A simple database connection example in Java.",
    sections: [
      {
        heading: "Explanation",
        text: `This example demonstrates a simple database connection in Java using JDBC. It connects to a Derby database, retrieves records from the ALUNO table, and displays them.`,
        code: `
        package connection;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class SimpleDatabaseConnection {

    public static void main(String[] args) {

        String url = "jdbc:derby://localhost:1527/ESCOLA";

        List<Aluno> list = new ArrayList<>();

        try (Connection cl = DriverManager.getConnection(url, "APP", null);
             Statement st = cl.createStatement();
             ResultSet rl = st.executeQuery("SELECT * FROM ALUNO")
            ) {

            System.out.println("Connected to Derby successfully!");

            while (rl.next()) {

                list.add(new Aluno(
                        rl.getString("MATRICULA"),
                        rl.getString("NOME"),
                        rl.getInt("ENTRADA")
                ));
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        // Display retrieved records
        for (Aluno aluno : list) {
            System.out.println(
                    aluno.matricula + " - " +
                    aluno.nome + " - " +
                    aluno.ano
            );
        }
    }

}


// POJO (Plain Old Java Object) for Aluno
class Aluno {

    public String matricula;
    public String nome;
    public int ano;

    public Aluno(String matricula, String nome, int ano) {
        this.matricula = matricula;
        this.nome = nome;
        this.ano = ano;
    }


}

        `
      }
    ]
  }
};