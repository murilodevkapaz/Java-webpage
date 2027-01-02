export const attributesOperationsMsnState = {
  "fundamentals/attr-operations-msn-state": {
    title: "Attributes, Operations, and State",
    description:
      "Learn about attributes, operations, and state in UML class diagrams.",

    sections: [
      {
        heading: "What is UML?",
        text: `UML (Unified Modeling Language) is a standard visual language used to model and document software systems.

It helps developers, architects, and stakeholders understand the structure, behavior, and architecture of a system through diagrams.`,
      },
      {
        heading: "Attributes and Operations",
        text: `Attributes represent the data or properties of a class, while operations represent the behavior or functionality of a class in UML class diagrams.
        `,
        code: `class Example {
    private int attribute;

    public void operation() {
        // behavior here
    }
}`,
      },
      {
        heading: "Message",
        text: `Messages in UML represent communication between objects, typically showing the flow of information or control in a system.`,
        code: `objectA.sendMessage(objectB);`
      },
      {
        heading: "State",
        text: `State in UML represents the condition or situation of an object at a particular point in time. State diagrams illustrate how an object transitions between different states in response to events or conditions.`,
        code: `objectA.setState(newState);`
      },
      {
        heading: "Visual Representation",
        image: "state-attr-msg-operation.png",
      },
    ],
  },
};
