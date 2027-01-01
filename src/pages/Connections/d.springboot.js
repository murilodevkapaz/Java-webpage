export const springBoot = {
  "connections/d.springboot": {
    title: "Spring Boot",
    description:
      "Learn what Spring Boot is, why it is used, and how to build a database-backed application with it.",
    sections: [
      {
        heading: "Spring Boot",
        text: `Spring Boot is a framework built on top of the Spring Framework that makes it fast and simple to create stand-alone, production-ready Java applications.

It removes most of the manual configuration that plain Spring (or plain JPA, as seen in the previous lesson) requires. Instead of writing XML files and creating the EntityManagerFactory by hand, Spring Boot configures everything automatically based on the dependencies you add to the project.

In simple terms, Spring Boot lets developers focus on business logic while the framework takes care of configuration, database connections, transactions, and the web server.`,
      },
      {
        heading: "Main Features",
        text: `1. Auto-configuration: Spring Boot detects the libraries on the classpath and configures them automatically (e.g., if it finds Spring Data JPA and a JDBC driver, it creates the DataSource and EntityManager for you).
2. Starters: Dependency bundles such as spring-boot-starter-web and spring-boot-starter-data-jpa that bring everything needed for a feature with a single dependency.
3. Embedded server: Web applications run with an embedded Tomcat server, so there is no need to deploy WAR files to an external server.
4. Dependency Injection: Objects (beans) are created and injected by the Spring container using annotations like @Service, @Repository, and @RestController.
5. Externalized configuration: Settings are kept in application.properties (or application.yml), replacing the persistence.xml file.
6. Spring Data JPA: Repositories are declared as interfaces, and Spring generates the CRUD implementation at runtime.`,
      },
      {
        heading: "JPA vs. Spring Boot",
        text: `Comparing with the plain JPA example from the previous lesson:

- persistence.xml            -> application.properties
- Persistence.createEntityManagerFactory(...) -> created automatically by Spring Boot
- entityManager.getTransaction().begin()/commit() -> @Transactional
- entityManager.persist/find/remove -> JpaRepository methods (save, findById, deleteById)
- Console menu (Scanner)     -> REST API (HTTP endpoints)

The entity class (Aluno) stays almost the same, because Spring Boot still uses JPA/Hibernate under the hood.`,
      },
      {
        heading: "Steps to Use Spring Boot",
        text: `To create a Spring Boot application connected to a database, follow these steps:

1. Create the project (e.g., at https://start.spring.io) and add the starters: Spring Web and Spring Data JPA, plus the database driver.
2. Configure the database connection in src/main/resources/application.properties.
3. Create the main class annotated with @SpringBootApplication.
4. Define your entity classes and map them to database tables using JPA annotations.
5. Create a repository interface extending JpaRepository.
6. Create a service class with the business logic (@Service).
7. Expose the operations through a REST controller (@RestController).
8. Run the application with "mvn spring-boot:run" and test the endpoints.

Project structure:

src/main/java/com/springbootuse/
  SpringBootUseApplication.java
  model/Aluno.java
  repository/AlunoRepository.java
  service/AlunoService.java
  controller/AlunoController.java
src/main/resources/
  application.properties`,
      },
      {
        heading: "Main Class",
        text: `@SpringBootApplication combines three annotations: @Configuration, @EnableAutoConfiguration, and @ComponentScan. It starts the Spring container, scans the package for components, and starts the embedded web server.`,
        code: `// src\\main\\java\\com\\springbootuse\\SpringBootUseApplication.java

package com.springbootuse;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SpringBootUseApplication {

    public static void main(String[] args) {
        SpringApplication.run(SpringBootUseApplication.class, args);
    }
}
`,
      },
      {
        heading: "Entity",
        text: `The entity is the same used in the JPA lesson. Spring Boot finds it automatically because it is inside the main application package, so it does not need to be registered in any XML file.`,
        code: `// src\\main\\java\\com\\springbootuse\\model\\Aluno.java

package com.springbootuse.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "ALUNO", schema = "APP")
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
                "matricula='" + matricula + '\\'' +
                ", nome='" + nome + '\\'' +
                ", entrada=" + entrada +
                '}';
    }
}
`,
      },
      {
        heading: "Repository",
        text: `With Spring Data JPA, you only declare an interface. JpaRepository<Aluno, String> (entity type, primary key type) already provides save, findAll, findById, existsById, deleteById, and many other methods.

Custom queries can be created just by following the method naming convention (findByNome, findByEntrada), replacing the @NamedQuery annotations used in the JPA lesson. For more complex cases, @Query can be used with JPQL.`,
        code: `// src\\main\\java\\com\\springbootuse\\repository\\AlunoRepository.java

package com.springbootuse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.springbootuse.model.Aluno;

@Repository
public interface AlunoRepository extends JpaRepository<Aluno, String> {

    // SELECT a FROM Aluno a WHERE a.nome = :nome
    List<Aluno> findByNome(String nome);

    // SELECT a FROM Aluno a WHERE a.entrada = :entrada
    List<Aluno> findByEntrada(Integer entrada);

    // Same JPQL update used in the JPA lesson
    @Modifying(clearAutomatically = true)
    @Query("""
            UPDATE Aluno a
            SET a.nome = :nome, a.entrada = :entrada
            WHERE a.matricula = :matricula
            """)
    int update(@Param("matricula") String matricula,
               @Param("nome") String nome,
               @Param("entrada") Integer entrada);
}
`,
      },
      {
        heading: "Service",
        text: `The service holds the business logic. The repository is received through constructor injection, so Spring creates and provides it automatically.

@Transactional replaces the manual begin(), commit(), and rollback() calls: Spring opens a transaction before the method, commits it at the end, and rolls it back if a RuntimeException is thrown.`,
        code: `// src\\main\\java\\com\\springbootuse\\service\\AlunoService.java

package com.springbootuse.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.springbootuse.model.Aluno;
import com.springbootuse.repository.AlunoRepository;

@Service
public class AlunoService {

    private final AlunoRepository repository;

    public AlunoService(AlunoRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Aluno> getAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Aluno> findByMatricula(String matricula) {
        return repository.findById(matricula);
    }

    @Transactional
    public Aluno addStudent(Aluno student) {
        return repository.save(student);
    }

    @Transactional
    public boolean updateStudent(String matricula, Aluno student) {
        int rowsUpdated = repository.update(matricula, student.getNome(), student.getEntrada());
        return rowsUpdated > 0;
    }

    @Transactional
    public boolean removeStudent(String matricula) {
        if (!repository.existsById(matricula)) {
            return false;
        }
        repository.deleteById(matricula);
        return true;
    }
}
`,
      },
      {
        heading: "REST Controller",
        text: `The controller replaces the console menu of the JPA lesson. Each option (list, insert, remove, update) becomes an HTTP endpoint:

- GET    /alunos              -> list all students
- GET    /alunos/{matricula}  -> find one student
- POST   /alunos              -> insert a student
- PUT    /alunos/{matricula}  -> update a student
- DELETE /alunos/{matricula}  -> remove a student

@RequestBody converts the JSON of the request into an Aluno object, and the returned objects are converted back to JSON automatically.`,
        code: `// src\\main\\java\\com\\springbootuse\\controller\\AlunoController.java

package com.springbootuse.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springbootuse.model.Aluno;
import com.springbootuse.service.AlunoService;

@RestController
@RequestMapping("/alunos")
public class AlunoController {

    private final AlunoService service;

    public AlunoController(AlunoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Aluno> getAll() {
        return service.getAll();
    }

    @GetMapping("/{matricula}")
    public ResponseEntity<Aluno> findByMatricula(@PathVariable String matricula) {
        return service.findByMatricula(matricula)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Aluno> addStudent(@RequestBody Aluno student) {
        Aluno saved = service.addStudent(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{matricula}")
    public ResponseEntity<Void> updateStudent(@PathVariable String matricula,
                                              @RequestBody Aluno student) {
        boolean updated = service.updateStudent(matricula, student);
        return updated ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{matricula}")
    public ResponseEntity<Void> removeStudent(@PathVariable String matricula) {
        boolean removed = service.removeStudent(matricula);
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
`,
      },
      {
        heading: "application.properties",
        text: `This file replaces persistence.xml. Spring Boot reads these properties to create the DataSource, the EntityManagerFactory, and the transaction manager automatically.`,
        code: `# src\\main\\resources\\application.properties

# Application name and HTTP port of the embedded Tomcat server
spring.application.name=springbootuse
server.port=8080

# JDBC connection URL: Derby server, port, and database name
spring.datasource.url=jdbc:derby://localhost:1527/escola

# Database user name and password used for authentication
spring.datasource.username=APP
spring.datasource.password=

# Derby JDBC client driver used to connect to the database
spring.datasource.driver-class-name=org.apache.derby.client.ClientAutoloadedDriver

# Selects the Derby-specific SQL dialect (from hibernate-community-dialects)
spring.jpa.database-platform=org.hibernate.community.dialect.DerbyDialect

# Updates database tables automatically to match mapped entities
spring.jpa.hibernate.ddl-auto=update

# Prints executed SQL statements to the console, formatted for readability
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
`,
        language: "properties",
      },
      {
        heading: "pom.xml",
        text: `The spring-boot-starter-parent manages the versions of all Spring and Hibernate dependencies, so most of them do not need an explicit version. The spring-boot-maven-plugin allows running the application with "mvn spring-boot:run" and packaging it as an executable JAR.`,
        code: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <!-- Inherits default configuration and dependency versions from Spring Boot -->
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.5</version>
        <relativePath/>
    </parent>

    <groupId>com.springbootuse</groupId>
    <artifactId>springbootuse</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <java.version>17</java.version>
    </properties>

    <dependencies>

        <!-- REST controllers, JSON conversion, and embedded Tomcat -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- Spring Data JPA + Hibernate ORM -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>

        <!-- Derby dialect for Hibernate 6 -->
        <dependency>
            <groupId>org.hibernate.orm</groupId>
            <artifactId>hibernate-community-dialects</artifactId>
        </dependency>

        <!-- Apache Derby Client -->
        <dependency>
            <groupId>org.apache.derby</groupId>
            <artifactId>derbyclient</artifactId>
            <version>10.16.1.1</version>
            <scope>runtime</scope>
        </dependency>

        <!-- Testing support (JUnit 5, Mockito, Spring Test) -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>

    </dependencies>

    <build>
        <plugins>
            <!-- Enables "mvn spring-boot:run" and executable JAR packaging -->
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>

</project>`,
        language: "xml",
      },
      {
        heading: "Running and Testing",
        text: `Start the Derby network server, then run the application. After startup, the API is available at http://localhost:8080/alunos and can be tested with curl, Postman, or any HTTP client.`,
        code: `# Run the application
mvn spring-boot:run

# Or package it and run the executable JAR
mvn clean package
java -jar target/springbootuse-1.0-SNAPSHOT.jar

# List all students
curl http://localhost:8080/alunos

# Insert a student
curl -X POST http://localhost:8080/alunos \\
     -H "Content-Type: application/json" \\
     -d '{"matricula":"2024001","nome":"Ana","entrada":2024}'

# Find a student
curl http://localhost:8080/alunos/2024001

# Update a student
curl -X PUT http://localhost:8080/alunos/2024001 \\
     -H "Content-Type: application/json" \\
     -d '{"nome":"Ana Maria","entrada":2025}'

# Remove a student
curl -X DELETE http://localhost:8080/alunos/2024001
`,
        language: "bash",
      },
    ],
  },
};
