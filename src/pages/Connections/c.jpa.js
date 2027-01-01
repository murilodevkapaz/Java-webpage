export const jpa = {
  "connections/c.jpa": {
    title: "JPA",
    description: "Learn how to connect to a database using JPA in Java.",
    sections: [
      {
        heading: "JPA (Java Persistence API)",
        text: `JPA (Java Persistence API) is a Java specification for managing relational data in Java applications. It provides a way to map Java objects to database tables and vice versa.

In simple terms, JPA allows developers to interact with a database using Java objects instead of writing raw SQL queries.`,
      },
      {
        heading: "Steps to Use JPA",
        text: `To use JPA in your Java application, follow these steps:

1. Add JPA dependencies to your project (e.g., Hibernate or EclipseLink).
2. Configure the persistence unit in the persistence.xml file.
3. Define your entity classes and map them to database tables using annotations.
4. Use the EntityManager to perform CRUD operations on your entities.

In simple terms, JPA allows developers to interact with a database using Java objects instead of writing raw SQL queries.`,

        code: `
// src\\main\\java\\com\\hibernateuse\\model\\Aluno.java

package com.hibernateuse.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.NamedQueries;
import jakarta.persistence.NamedQuery;

@Entity
@Table(name = "ALUNO", schema = "APP")
@NamedQueries({
        @NamedQuery(name = "Aluno.findAll", query = "SELECT a FROM Aluno a"),
        @NamedQuery(name = "Aluno.findByMatricula", query = "SELECT a FROM Aluno a WHERE a.matricula = :matricula"),
        @NamedQuery(name = "Aluno.findByNome", query = "SELECT a FROM Aluno a WHERE a.nome = :nome"),
        @NamedQuery(name = "Aluno.findByEntrada", query = "SELECT a FROM Aluno a WHERE a.entrada = :entrada")
})
public class Aluno {

    @Id
    @Column(name = "MATRICULA", length = 10, nullable = false)
    private String matricula;

    @Column(name = "NOME", length = 40, nullable = false)
    private String nome;

    @Column(name = "ENTRADA", nullable = false)
    private Integer entrada;

    // Default constructor required by JPA
    public Aluno() {
    }

    public Aluno(String matricula, String nome, Integer entrada) {
        this.matricula = matricula;
        this.nome = nome;
        this.entrada = entrada;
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

    public Integer getEntrada() {
        return entrada;
    }

    public void setEntrada(Integer entrada) {
        this.entrada = entrada;
    }

    @Override
    public String toString() {
        return "Aluno{" +
                "matricula='" + matricula + '\'' +
                ", nome='" + nome + '\'' +
                ", entrada=" + entrada +
                '}';
    }
}

//src\\main\\java\\com\\hibernateuse\\Main.java:


package com.hibernateuse;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.Persistence;

import java.io.IOException;
import java.util.List;
import java.util.Scanner;

import com.hibernateuse.model.Aluno;

public class Main {

    // private static final BufferedReader input = new BufferedReader(new
    // InputStreamReader(System.in));
    private static final Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {

        EntityManagerFactory emf = null;
        EntityManager entityManager = null;

        try {
            emf = Persistence.createEntityManagerFactory(
                    "ExemploJavaDB01PU");

            entityManager = emf.createEntityManager();

            while (true) {
                clearTerminal();
                System.out.println("1-list 2-insert 3-remove 4-udpate 0-exit");

                int option = scanner.nextInt();
                scanner.nextLine();

                if (0 == option) {
                    break;
                }

                switch (option) {
                    case 1: {
                        List<Aluno> students = getAll(entityManager);
                        for (Aluno aluno : students) {
                            System.out.println(aluno);
                        }
                        break;

                    }
                    case 2:
                        addStudent(entityManager);
                        break;
                    case 3:
                        removeStudent(entityManager);
                        break;
                    case 4:
                        updateStudent(entityManager);
                        break;
                    default:
                        System.out.println("Enter a valid option!");

                }

                scanner.nextLine();
            }

        } catch (Exception e) {
            e.printStackTrace();

            if (entityManager != null && entityManager.getTransaction().isActive()) {
                entityManager.getTransaction().rollback();
            }

        } finally {
            if (entityManager != null && entityManager.isOpen()) {
                entityManager.close();
            }

            if (emf != null && emf.isOpen()) {
                emf.close();
            }
        }
    }

    private static void clearTerminal() {
        System.out.print("\\033[H\\033[2J");
        System.out.flush();
    }

    private static List<Aluno> getAll(EntityManager entityManager) throws IOException {
        List<Aluno> alunos = entityManager.createNamedQuery(
                "Aluno.findAll",
                Aluno.class).getResultList();

        return alunos;
    }

    private static void addStudent(EntityManager entityManager) throws IOException {

        entityManager.getTransaction().begin();

        Aluno student = new Aluno();

        System.out.println("Name: ");
        student.setNome(scanner.nextLine());

        System.out.println("Registration: ");
        student.setMatricula(scanner.nextLine());

        System.out.println("Input: ");
        student.setEntrada(scanner.nextInt());
        scanner.nextLine();

        entityManager.persist(student);

        entityManager.getTransaction().commit();

        System.out.println("Student inserted successfully!");
    }

    private static void removeStudent(EntityManager entityManager) throws IOException {
        entityManager.getTransaction().begin();

        System.out.println("Registration: ");
        String registration = scanner.nextLine();

        Aluno student = entityManager.find(Aluno.class, registration);

        if (student != null) {
            entityManager.remove(student);
        }

        entityManager.getTransaction().commit();

        System.out.println("Student deleted successfully!");
    }

    private static void updateStudent(EntityManager entityManager) throws IOException {

        entityManager.getTransaction().begin();

        try {
            System.out.println("Student Registration: ");
            String registration = scanner.nextLine();

            System.out.println("Name: ");
            String name = scanner.nextLine();

            System.out.println("Input: ");
            Integer year = scanner.nextInt();
            scanner.nextLine();

            String jpql = """
                        UPDATE Aluno a
                        SET a.nome = :nome, a.entrada = :input
                        WHERE a.matricula = :matricula
                    """;

            int rowsUpdated = entityManager.createQuery(jpql)
                    .setParameter("nome", name)
                    .setParameter("input", year)
                    .setParameter("matricula", registration)
                    .executeUpdate();

            entityManager.clear();

            entityManager.getTransaction().commit();

            if (rowsUpdated > 0) {
                System.out.println("Student updated successfully!");
            } else {
                System.out.println("Student not found!");
            }

        } catch (Exception e) {
            if (entityManager.getTransaction().isActive()) {
                entityManager.getTransaction().rollback();
            }
            throw e;
        }
    }
}

      `,
      },
      {
        heading: "persistence.xml",
        code: `<!-- src\\main\\resources\\META-INF\\persistence.xml  -->  
        
<?xml version="1.0" encoding="UTF-8"?>

<!-- Declares the Jakarta Persistence configuration and its XML version. -->
<persistence xmlns="https://jakarta.ee/xml/ns/persistence"
             xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
             xsi:schemaLocation="https://jakarta.ee/xml/ns/persistence https://jakarta.ee/xml/ns/persistence/persistence_3_0.xsd"
             version="3.0">

    <!-- A persistence unit defines the entity and database configuration for this application. -->
    <!-- RESOURCE_LOCAL lets the application manage transactions directly. -->
    <persistence-unit name="ExemploJavaDB01PU"
                      transaction-type="RESOURCE_LOCAL">

        <!-- Specifies Hibernate as the JPA implementation (provider). -->
        <provider>org.hibernate.jpa.HibernatePersistenceProvider</provider>

        <!-- Registers the Aluno entity so Hibernate can manage it. -->
        <class>modelJPA.Aluno</class>

        <!-- Contains database connection and Hibernate behavior settings. -->
        <properties>

            <!-- JDBC connection URL: Derby server, port, and database name. -->
            <property name="jakarta.persistence.jdbc.url"
                      value="jdbc:derby://localhost:1527/escola"/>

            <!-- Database user name used for authentication. -->
            <property name="jakarta.persistence.jdbc.user"
                      value="APP"/>

            <!-- Derby JDBC client driver used to connect to the database. -->
            <property name="jakarta.persistence.jdbc.driver"
                      value="org.apache.derby.client.ClientAutoloadedDriver"/>

            <!-- Optional database password when authentication requires it. -->
            <!-- <property name="jakarta.persistence.jdbc.password"
                      value=""/> -->

            <!-- Hibernate settings for SQL generation and schema management. -->
            <!-- Selects the Derby-specific SQL dialect. -->
            <property name="hibernate.dialect"
                      value="org.hibernate.dialect.DerbyDialect"/>

            <!-- Prints executed SQL statements to the console. -->
            <property name="hibernate.show_sql"
                      value="true"/>

            <!-- Formats printed SQL statements to make them easier to read. -->
            <property name="hibernate.format_sql"
                      value="true"/>

            <!-- Updates database tables automatically to match mapped entities. -->
            <property name="hibernate.hbm2ddl.auto"
                      value="update"/>

        </properties>

    </persistence-unit>

</persistence>
`,
        language: "xml",
      },
      {
        heading: "pom.xml",
        code: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.hibernateuse</groupId>
    <artifactId>jpahibernate</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
    </properties>

    <dependencies>

        <!-- Hibernate ORM -->
        <dependency>
            <groupId>org.hibernate.orm</groupId>
            <artifactId>hibernate-core</artifactId>
            <version>6.0.0.Final</version>
        </dependency>

        <!-- Apache Derby Client -->
        <dependency>
            <groupId>org.apache.derby</groupId>
            <artifactId>derbyclient</artifactId>
            <version>10.16.1.1</version>
        </dependency>

    </dependencies>

</project>`,
        language: "xml",
      },
    ],
  },
};
