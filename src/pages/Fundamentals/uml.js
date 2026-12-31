export const uml = {
  "fundamentals/uml": {
    title: "UML - Unified Modeling Language",
    description:
      "Learn the fundamentals of UML, a standard visual language used to model, design, visualize, and document software systems.",

    sections: [
      {
        heading: "What is UML?",
        text: `UML (Unified Modeling Language) is a standard visual language used to model and document software systems.

It helps developers, architects, and stakeholders understand the structure, behavior, and architecture of a system through diagrams.`,
      },
      {
        heading: "Why Use UML?",
        text: `UML helps software development teams communicate ideas and organize system architecture.

Its main benefits include:
- Improving communication between developers.
- Planning and organizing software design.
- Visualizing system architecture and behavior.
- Reducing development risks.
- Facilitating documentation and maintenance.`,
      },
      {
        heading: "UML Diagram link",
        text: `You can find the official UML diagram specifications and examples at the <link>/uml</link>`,
      },
      {
        heading: "Main UML Diagram Types",
        image: "uml.png",
        text: `UML diagrams are divided into two main categories:

Structural Diagrams:
- Class Diagram: Represents classes, attributes, methods, and relationships.
- Object Diagram: Represents instances of classes at a specific moment.
- Component Diagram: Represents software components and dependencies.
- Deployment Diagram: Represents the physical deployment of software.
- Package Diagram: Organizes related model elements into packages.
- Composite Structure Diagram: Shows the internal structure of a class or component.

Behavioral Diagrams:
- Use Case Diagram: Represents interactions between users and the system.
- Sequence Diagram: Shows interactions between objects over time.
- Activity Diagram: Represents workflows and business processes.
- State Machine Diagram: Shows the different states of an object.
- Communication Diagram: Shows interactions and relationships between objects.
- Timing Diagram: Represents behavior and state changes over time.`,
      },
      {
        heading: "UML Key Elements",
        text: `UML uses different elements to represent software structures and interactions:

- Class: Represents a blueprint for objects.
- Interface: Defines a contract that classes implement.
- Actor: Represents an external entity interacting with a system.
- Attribute: Represents data belonging to a class.
- Operation: Represents behavior or functionality.
- Object: Represents an instance of a class.
- Package: Groups related model elements.`,
      },
      {
        heading: "UML Relationships",
        text: `Relationships describe how elements in a UML diagram are connected.

- Association: Represents a structural relationship between elements.
- Dependency: Indicates that one element depends on another.
- Generalization: Represents inheritance between classes.
- Realization: Indicates that a class implements an interface.
- Aggregation: Represents a weak whole-part relationship.
- Composition: Represents a strong whole-part relationship where the part's lifecycle depends on the whole.`,
      },
      {
        heading: "UML Visibility",
        text: `Visibility defines how class attributes and operations can be accessed.

- + Public: Accessible from anywhere.
- - Private: Accessible only within the declaring class.
- # Protected: Accessible within the class and its subclasses.
- ~ Package: Accessible within the same package.`,
      },
      {
        heading: "Multiplicity",
        text: `Multiplicity specifies how many instances can participate in a relationship.

- 1: Exactly one.
- 0..1: Zero or one.
- *: Zero or more.
- 1..*: One or more.
- 0..*: Zero or more.
- 2..5: Between two and five instances.

Multiplicity helps describe relationships such as one-to-one, one-to-many, and many-to-many.`,
      },
      {
        heading: "UML Class Diagram Structure",
        text: `A class diagram represents the static structure of a software system.

A typical class is divided into three compartments:

1. Class Name: Identifies the class.
2. Attributes: Describes the data or properties of the class.
3. Operations: Describes the methods or behaviors of the class.

Relationships between classes show how different parts of the system interact or depend on each other.`,
      },
      {
        heading: "UML Notation and Symbols",
        text: `UML uses standardized graphical symbols to represent elements and relationships.

Important notations include:

- Rectangle: Represents a class.
- Rectangle with interface notation: Represents an interface.
- Stick figure: Represents an actor.
- Oval: Represents a use case.
- Solid line: Represents an association.
- Dashed arrow: Represents a dependency.
- Dashed line with hollow triangle: Represents realization.
- Solid line with hollow triangle: Represents generalization.
- Filled diamond: Represents composition.
- Hollow diamond: Represents aggregation.`,
      },
      {
        heading: "Key Takeaways",
        text: `UML is a visual modeling language that helps developers understand and communicate software designs.

- Structural diagrams describe how a system is organized.
- Behavioral diagrams describe how a system operates.
- Relationships explain how system elements are connected.
- Visibility defines access to class members.
- Multiplicity describes the number of instances involved in relationships.

Understanding UML makes it easier to design, document, maintain, and communicate software architecture.`,
      },
    ],
  },
};
