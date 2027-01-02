import { annotations } from "../pages/General/annotations.js";
import { exceptions } from "../pages/General/custom-exceptions.js";
import { equalsHashcode } from "../pages/General/equals-hashcode.js";
import { attributesOperationsMsnState } from "../pages/Fundamentals/attr-operations-msn-state.js";
import { functionalInterfaces } from "../pages/General/functional-interfaces.js";
import { iterations } from "../pages/General/iterations.js";

import { jdbc } from "../pages/Connections/jdbc.js";
import { simpleConnection } from "../pages/Connections/a.simple-connection.js";
import { daoConnections } from "../pages/Connections/b.dao-connections.js";
import { jpa } from "../pages/Connections/c.jpa.js";
import { springBoot } from "../pages/Connections/d.springboot.js";

import { patterns } from "../pages/Patterns/patterns.js";
import { uml } from "../pages/Fundamentals/uml.js";

// Edit this file to add, remove, or reorganize menus and submenus.
// Each item with `children` becomes an expandable group in the sidebar.
export const navigation = [
  {
    title: "Start here",
    children: [
      { title: "Overview", path: "/" },
      { title: "How to use this material", path: "/guia" },
    ],
  },
  {
    title: "Java Fundamentals",
    children: [
      {
        title: "Installation and first program",
        path: "/fundamentals/first-program",
      },
      { title: "Variables and types", path: "/fundamentals/variables" },
      { title: "Operators", path: "/fundamentals/operadores" },
      { title: "UML", path: "/fundamentals/uml" },
      { title: "Attributes, Operations, and State", path: "/fundamentals/attr-operations-msn-state" },
    ],
  },
  {
    title: "Flow Control",
    children: [
      { title: "Conditionals", path: "/flow/conditionals" },
      { title: "Loops", path: "/flow/loops" },
    ],
  },
  {
    title: "Object-oriented Programming",
    children: [
      { title: "Classes and objects", path: "/poo/classes-e-objetos" },
      { title: "Inheritance and interfaces", path: "/poo/heranca-interfaces" },
    ],
  },
  {
    title: "General",
    children: [
      { title: "Annotations", path: "/general/annotations" },
      { title: "Exceptions", path: "/general/exceptions" },
      { title: "Equals and HashCode", path: "/general/equals-hashcode" },
      {
        title: "Functional Interfaces",
        path: "/general/functional-interfaces",
      },
      { title: "Iterations", path: "/general/iterations" },
    ],
  },
  {
    title: "Database Connections",

    children: [
      { title: "JDBC", path: "/connections/jdbc" },
      { title: "Simple JDBC Connection", path: "/connections/a.simple-connection" },
      { title: "DAO Connections", path: "/connections/b.dao-connections" },
      { title: "JPA", path: "/connections/c.jpa" },
      { title: "Spring Boot", path: "/connections/d.springboot" },
    ],
  },
  {
    title: "Patterns",
    children: [{ title: "Patterns", path: "/patterns/patterns" }],
  },
];

// Example content. To create a lesson, add an entry with the same
// key used in the navigation path (without the leading slash).
const lessonContent = {
  "fundamentals/first-program": {
    title: "Installation and first program",
    description: "Your first step: compile and run a simple Java application.",
    sections: [
      {
        heading: "Hello, Java!",
        text: "In Java, a program’s traditional entry point is the main method. The declaration must be inside a class.",
      },
    ],
    code: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}`,
  },
  "fundamentals/variables": {
    title: "Variables and types",
    description: "Use variables to store values and types to describe them.",
    sections: [
      {
        heading: "Primitive types",
        text: "Java provides types such as int, double, boolean, and char. String is a class used to represent text.",
      },
    ],
    code: `int age = 25;\ndouble height = 1.72;\nboolean isStudent = true;\nString name = "Ana";`,
  },
};

Object.assign(lessonContent, uml);
Object.assign(lessonContent, attributesOperationsMsnState);
Object.assign(lessonContent, annotations);
Object.assign(lessonContent, exceptions);
Object.assign(lessonContent, equalsHashcode);
Object.assign(lessonContent, functionalInterfaces);
Object.assign(lessonContent, iterations);
Object.assign(lessonContent, jdbc);
Object.assign(lessonContent, simpleConnection);
Object.assign(lessonContent, daoConnections);
Object.assign(lessonContent, jpa);
Object.assign(lessonContent, springBoot);
Object.assign(lessonContent, patterns);

export { lessonContent };
