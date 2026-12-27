export const functionalInterfaces = {
  "general/functional-interfaces": {
    title: "Functional Interfaces",
    description:
      "Learn about functional interfaces in Java and how to use them with lambda expressions.",
    sections: [
      {
        heading: "Explanation",
        text: `In Java, a functional interface is an interface that contains exactly one abstract method. They are used as the basis for lambda expressions and method references, allowing for more concise and readable code.\n
        `,
      },
      {
        heading: "Using Functional Interfaces",
        text: ``,
        code: `import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class FunctionalInterfaces {
    Function<Integer, Integer> getSquare = number -> {
        return number * number;
    };

    Consumer<String> printName = System.out::println;

    Supplier<String> getName = () -> "Murilo!";

    Predicate<Integer> isLegalAge = age -> age >= 18;

    public Integer process(
            String name,
            Function<String, Integer> function) {
        return function.apply(name);
    }

    public static void main(String[] args) throws Exception {
        FunctionalInterfaces funcInt = new FunctionalInterfaces();

        Integer result = funcInt.getSquare.apply(5);

        System.out.println("Square: " + result);

        funcInt.printName.accept("Murilo");

        System.out.println(funcInt.getName.get());

        System.out.println("Is Murilo legal age? " + funcInt.isLegalAge.test(20));

        Integer nameLength = funcInt.process("Murilo", String::length);
        funcInt.printName.accept("Name length: " + nameLength);

    }
}
`,
      },
    ],
  },
};
