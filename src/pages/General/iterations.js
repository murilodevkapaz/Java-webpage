export const iterations = {
  "general/iterations": {
    title: "Iterations",
    description:
      "Learn about iterations in Java and how to use loops effectively.",
    sections: [
      {
        heading: "Explanation",
        text: `In Java, iterations are used to repeatedly execute a block of code. The main types of loops in Java are for, while, and do-while loops.\n
        `,
      },
      {
        heading: "Using Iterations",
        text: ``,
        code: `
        import java.util.List;
import java.util.Iterator;
import java.util.ListIterator;

public class Iterations {
    public static void main(String[] args) throws Exception {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5);

        iterateWithFor(numbers);
        iterateWithEnhancedFor(numbers);
        iterateWithWhile(numbers);
        iterateWithDoWhile(numbers);
        iterateWithIterator(numbers);
        iterateWithListIterator(numbers);
        iterateWithForEach(numbers);
        iterateWithReduce(numbers);
    }

    private static void iterateWithFor(List<Integer> numbers) {
        System.out.println("for:");
        for (int i = 0; i < numbers.size(); i++) {
            System.out.println(numbers.get(i));
        }
    }

    private static void iterateWithEnhancedFor(List<Integer> numbers) {
        System.out.println("enhanced for:");
        for (int number : numbers) {
            System.out.println(number);
        }
    }

    private static void iterateWithWhile(List<Integer> numbers) {
        System.out.println("while:");
        int i = 0;
        while (i < numbers.size()) {
            System.out.println(numbers.get(i));
            i++;
        }
    }

    private static void iterateWithDoWhile(List<Integer> numbers) {
        System.out.println("do-while:");
        int i = 0;
        do {
            if (i < numbers.size()) {
                System.out.println(numbers.get(i));
            }
            i++;
        } while (i < numbers.size());
    }

    private static void iterateWithIterator(List<Integer> numbers) {
        System.out.println("iterator:");
        Iterator<Integer> iterator = numbers.iterator();
        while (iterator.hasNext()) {
            System.out.println(iterator.next());
        }
    }

    private static void iterateWithListIterator(List<Integer> numbers) {
        System.out.println("list iterator:");
        ListIterator<Integer> iterator = numbers.listIterator();
        while (iterator.hasNext()) {
            System.out.println(iterator.next());
        }
    }

    private static void iterateWithForEach(List<Integer> numbers) {
        System.out.println("forEach:");
        numbers.forEach(System.out::println);
    }

    private static void iterateWithStream(List<Integer> numbers) {
        System.out.println("stream:");
        numbers.stream().forEach(System.out::println);
    }

    private static void iterateWithReduce(List<Integer> numbers) {
        System.out.println("reduce:");
        int sum = numbers.stream().reduce(0, (left, right) -> {
            return left + right;
        }, (left, right) -> left + right);
        System.out.println(sum);
    }
}

        ` ,
      },
    ],
  },
};
