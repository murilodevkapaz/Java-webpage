// type Annotation = {
//   title: string;
//   description: string;
//   sections: {
//     heading: string;
//     text: string;
//     code?: string;
//     image?: string;
//   }[];
// };

export const annotations = {
  "general/annotations": {
    title: "Annotations",
    description: "Use variables to store values and types to describe them.",
    sections: [
      {
        heading: "Explanation",
        text: `In Java, annotations are metadata added to classes, methods, fields, parameters, or other program elements. They provide information to the compiler, frameworks, or runtime. \n
        `,
      },
      {
        heading: "Annotation Short explanation",
        text: `
        @Override -	Indicates that a method overrides a superclass or interface method.
        @Deprecated	- Marks a method, class, or field as outdated and not recommended for use.
        @SuppressWarnings	- Tells the compiler to suppress specific warnings.
        @FunctionalInterface -	Indicates that an interface must have exactly one abstract method.
        @SafeVarargs -	Suppresses certain warnings related to generic varargs.
        `.trim(),
      },

      {
        heading: "Custom Annotation",
        text: ``,
        code: `import java.lang.annotation.*;
import java.lang.reflect.Method;

// simplest example:
public class Annotations {
    public static void main(String[] args) {
        Exemplo1 exemplo = new Exemplo1();


        Autor autor = Exemplo1.class.getAnnotation(Autor.class);
        if (autor != null) {
            System.out.println("Exemplo: " + exemplo);
            System.out.println("Autor: " + autor.nome());
            System.out.println("Ano: " + autor.ano());
            System.out.println("Versão: " + autor.versao());
        }
    }
}

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
 @interface Autor {
    String nome();
    int ano();
    int versao() default 1;
}


@Autor(nome = "Carlos", ano = 2022)
 class Exemplo1 {
}

// more professional example:

public class Annotations {
     public static void main(String[] args) throws Exception {
         AnnotationExecutor.execute(
                 UserService.class,
                 ProductService.class);
     }
}

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface LogExecution {
    String value();

    boolean enabled() default true;
}

class AnnotationExecutor {

    public static void execute(Class<?>... classes) throws Exception {

        for (Class<?> clazz : classes) {

            Object instance = clazz.getDeclaredConstructor().newInstance();

            for (Method method : clazz.getDeclaredMethods()) {

                LogExecution annotation = method.getAnnotation(LogExecution.class);

                if (annotation != null && annotation.enabled()) {

                    System.out.println(
                            "Executing: " + clazz.getSimpleName()
                                    + "." + method.getName()
                                    + " - " + annotation.value());

                    method.setAccessible(true);
                    method.invoke(instance);
                }
            }
        }
    }
}

class UserService {
    @LogExecution(value = "Deleting a user", enabled = false)
    public void deleteUser() {
        System.out.println("User deleted!");
    }

    @LogExecution("Creating a user")
    public void createUser() {
        System.out.println("User created!");
    }

}

class ProductService {
    @LogExecution("Creating a product")
    public void createProduct() {
        System.out.println("Product created!");
    }
}`,
      },
    ],
  },
};
