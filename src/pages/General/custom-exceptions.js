export const exceptions = {
  "general/exceptions": {
    title: "Exceptions",
    description:
      "Use exceptions to handle error conditions and unexpected situations in your code.",
    sections: [
      {
        heading: "Explanation",
        text: `In Java, exceptions are used to handle error conditions and unexpected situations that occur during the execution of a program. They allow you to separate error-handling code from regular code and provide a mechanism to propagate errors up the call stack.\n
        `,
      },
      {
        heading: "Throwable Tree Explorer",
        text: `You can explore the hierarchy of Java's Throwable classes using the [Java Throwable Tree Explorer](https://murilodevkapaz.github.io/Java-Throwable-Tree-Explorer/).`,
      },
      {
        heading: "Custom Exception",
        text: ``,
        code: `public class CustomException {
    public static void main(String[] args) {
        try {
            // throw new MyCustomException("This is a custom exception");
            throw new MyCustomException(new Exception("This is a general exception"));
        } catch (MyCustomException e) {

            // System.out.println(e);
            // System.out.println(e.getMessage());
            System.out.println(e.getCause());
            e.printStackTrace();
        }
    }
}

// Extending from Exception'
class MyCustomException extends Exception {
    public MyCustomException(String message) {
        super(message);
    }

    public MyCustomException(String message, Throwable cause) {
        super(message, cause);
    }

}

class MyCustomException extends Throwable {

    MyCustomException(String message) {
        super(message);
    }

    MyCustomException(String msg_erro, Throwable causa) {
        super(msg_erro, causa);
    }

    MyCustomException(Throwable causa) {
        super(causa.getMessage());
        initCause(causa);
    }

    public void atribuirCausa(Throwable causa) {
        initCause(causa);
    }

}`,
      },
    ],
  },
};
