export const equalsHashcode = {
  "general/equals-hashcode": {
    title: "Equal and HashCode",
    description:
      "Understand the importance of overriding equals() and hashCode() methods in Java.",
    sections: [
      {
        heading: "Explanation",
        text: `In Java, the equals() method is used to compare the contents of objects for equality, while the hashCode() method returns an integer representation of the object. Overriding both methods correctly ensures that objects behave as expected in collections like HashMap and HashSet.\n
        `,
      },
      {
        heading: "Custom Equals and HashCode",
        text: ``,
        code: `import java.util.List;

public class EqualsHashCode {
    private int value;
    private String name;
    private List<AttributeList> attributes;

    public EqualsHashCode(int value, String name, List<AttributeList> attributes) {
        this.value = value;
        this.name = name;
        this.attributes = attributes;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        EqualsHashCode that = (EqualsHashCode) obj;
        if (value != that.value) return false;
        if (name != null ? !name.equals(that.name) : that.name != null) return false;
        return attributes != null ? attributes.equals(that.attributes) : that.attributes == null;
    }

    @Override
    public int hashCode() {
        int result = Integer.hashCode(value);
        result = 31 * result + (name != null ? name.hashCode() : 0);
        result = 31 * result + (attributes != null ? attributes.hashCode() : 0);
        return result;
    }

    @Override 
    public String toString() {
        return "EqualsHashCode{" +
                "class=" + getClass().getSimpleName() +
                ", " +
                "value=" + value +
                ", name='" + name + '\'' +
                ", attributes=" + attributes +
                '}';
    }
}

class AttributeList {
    private String attribute;

    public AttributeList(String attribute) {
        this.attribute = attribute;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        AttributeList that = (AttributeList) obj;
        return attribute != null ? attribute.equals(that.attribute) : that.attribute == null;
    }

    @Override
    public int hashCode() {
        return attribute != null ? attribute.hashCode() : 0;
    }


    static void main(String[] args) {
        AttributeList attr1 = new AttributeList("attribute1");
        AttributeList attr2 = new AttributeList("attribute1");
        System.out.println(attr1.equals(attr2)); // should print true
        System.out.println(attr1.hashCode() == attr2.hashCode()); // should print true

        EqualsHashCode obj1 = new EqualsHashCode(0, null, List.of(attr1));
        EqualsHashCode obj2 = new EqualsHashCode(0, null, List.of(attr2));
        System.out.println(obj1.equals(obj2)); // should print true
        System.out.println(obj1.hashCode() == obj2.hashCode()); // should print true
        System.out.println(obj1); // should print the string representation of obj1
    }
}`,
      },
    ],
  },
};
