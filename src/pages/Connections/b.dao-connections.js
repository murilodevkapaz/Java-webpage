export const daoConnections  = {
  "connections/b.dao-connections": {
    title: "DAO Connections",
    description: "Learn how to connect to a database using DAO pattern in Java.",
    sections: [
      {
        heading: "Explanation",
        text: `The DAO (Data Access Object) pattern separates the data access logic from the business logic. It provides an abstract interface to the database, allowing for easier maintenance and testing.`,
      },
      ,
      {
        heading: "Custom Annotation",
        text: `In this example, we demonstrate how to implement the DAO pattern for managing database connections and performing CRUD operations on the Aluno entity.`,
        code: `
        package connection;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class ConnectionWithDAO {
    public static void main(String[] args) {
        AlunoDAO alunoDAO = new AlunoDAO();

        alunoDAO.getAll().forEach(aluno -> System.out.println(aluno.getNome()));
    }
}

// Generic DAO
abstract class GenericDAO<Entity, Key> {
    protected Connection getConnection() throws Exception {
        return DriverManager.getConnection("jdbc:derby://localhost:1527/ESCOLA", "APP", null);
    }

    protected Statement getStatement() throws Exception {
        return getConnection().createStatement();
    }

    protected void closeStatement(Statement st) throws Exception {
        st.getConnection();
    }

    public abstract void add(Entity entity);

    public abstract void remove(Key key);

    public abstract void update(Entity entity);

    public abstract Entity get(Key key);

    public abstract List<Entity> getAll();
}

class Aluno {

    private String matricula;
    private String nome;
    private int ano;

    public Aluno(String matricula, String nome, int ano) {
        this.matricula = matricula;
        this.nome = nome;
        this.ano = ano;
    }

    public String getMatricula() {
        return matricula;
    }

    public void setMatricula(String matricula) {
        this.matricula = matricula;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getAno() {
        return ano;
    }

    public void setAno(int ano) {
        this.ano = ano;
    }
}

class AlunoDAO extends GenericDAO<Aluno, String> {

    @Override
    public void add(Aluno entity) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'add'");
    }

    @Override
    public void remove(String key) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'remove'");
    }

    @Override
    public void update(Aluno entity) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'update'");
    }

    @Override
    public Aluno get(String key) {
        Aluno aluno = null;

        try (PreparedStatement ps = getConnection().prepareStatement("SELECT * FROM ALUNO WHERE MATRICULA=?")) {
            ps.setString(1, key);
            ResultSet r1 = ps.executeQuery();

            if (r1.next()) {
                aluno = new Aluno(
                        r1.getString("MATRICULA"),
                        r1.getString("NOME"),
                        r1.getInt("ENTRADA"));
            }
        } catch (Exception e) {

        }

        return aluno;
    }

    @Override
    public List<Aluno> getAll() {
        List<Aluno> list = new ArrayList<>();

        String sql = "SELECT * FROM ALUNO";

        try (Connection conn = getConnection();
                Statement st = conn.createStatement();
                ResultSet rs = st.executeQuery(sql)) {

            while (rs.next()) {
                list.add(new Aluno(
                        rs.getString("MATRICULA"),
                        rs.getString("NOME"),
                        rs.getInt("ENTRADA")));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }

}
        `,
      },
    ],
  },
};
