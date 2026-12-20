
const quizData = [
  {
    courseTitle: "python",
    quizzes: [
      {
        title: "Python Basics - Quiz 1",
        questions: [
          {
            question: "Who developed Python?",
            options: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"],
            correctAnswer: 2
          },
          {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "<!--"],
            correctAnswer: 1
          },
          {
            question: "Which function displays output?",
            options: ["input()", "print()", "display()", "show()"],
            correctAnswer: 1
          },
          {
            question: "Which data type stores whole numbers?",
            options: ["float", "str", "int", "list"],
            correctAnswer: 2
          },
          {
            question: "Which operator is used for exponentiation?",
            options: ["*", "**", "//", "%"],
            correctAnswer: 1
          },
          {
            question: "Which keyword defines a function?",
            options: ["function", "define", "def", "fun"],
            correctAnswer: 2
          },
          {
            question: "Which collection stores ordered, changeable elements?",
            options: ["tuple", "list", "set", "frozenset"],
            correctAnswer: 1
          },
          {
            question: "What is the output of print(10 // 3)?",
            options: ["3.33", "3", "1", "30"],
            correctAnswer: 1
          },
          {
            question: "Which loop iterates over a sequence?",
            options: ["repeat", "foreach", "for", "do"],
            correctAnswer: 2
          },
          {
            question: "Which keyword is used for conditional statements?",
            options: ["if", "check", "when", "switch"],
            correctAnswer: 0
          }
        ]
      }
    ]
  },

  {
    courseTitle: "Java progammming",
    quizzes: [
      {
        title: "Java Programming Basics - Quiz 1",
        questions: [
          {
            question: "Who developed Java?",
            options: ["Microsoft", "James Gosling", "Dennis Ritchie", "Bjarne Stroustrup"],
            correctAnswer: 1
          },
          {
            question: "Which keyword is used to create a class in Java?",
            options: ["function", "define", "class", "object"],
            correctAnswer: 2
          },
          {
            question: "Which method is the entry point of a Java program?",
            options: ["start()", "main()", "run()", "execute()"],
            correctAnswer: 1
          },
          {
            question: "Which is NOT a primitive data type in Java?",
            options: ["int", "float", "boolean", "String"],
            correctAnswer: 3
          },
          {
            question: "Which keyword is used for inheritance in Java classes?",
            options: ["implements", "extends", "inherits", "super"],
            correctAnswer: 1
          },
          {
            question: "Which concept allows the same method name with different parameters?",
            options: ["Inheritance", "Encapsulation", "Method Overloading", "Abstraction"],
            correctAnswer: 2
          },
          {
            question: "Which keyword is used to create an object in Java?",
            options: ["create", "new", "object", "class"],
            correctAnswer: 1
          },
          {
            question: "Which block is used to handle exceptions in Java?",
            options: ["try-catch", "if-else", "for-loop", "switch"],
            correctAnswer: 0
          },
          {
            question: "Which keyword prevents a class from being inherited?",
            options: ["static", "private", "final", "protected"],
            correctAnswer: 2
          },
          {
            question: "Which component executes Java bytecode?",
            options: ["JDK", "JVM", "JRE", "JAR"],
            correctAnswer: 1
          }
        ]
      }
    ]
  },

  {
    courseTitle: "Database Management Systems",
    quizzes: [
      {
        title: "Database Management System Basics - Quiz 1",
        questions: [
          {
            question: "What is the full form of DBMS?",
            options: [
              "Data Basic Management System",
              "Database Management System",
              "Digital Base Management System",
              "Database Monitoring System"
            ],
            correctAnswer: 1
          },
          {
            question: "Which language is commonly used to communicate with relational databases?",
            options: ["HTML", "CSS", "SQL", "Java"],
            correctAnswer: 2
          },
          {
            question: "Which key uniquely identifies each record in a table?",
            options: ["Foreign Key", "Primary Key", "Candidate Key", "Alternate Key"],
            correctAnswer: 1
          },
          {
            question: "Which SQL command retrieves data from a table?",
            options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
            correctAnswer: 2
          },
          {
            question: "Which SQL command removes a table completely?",
            options: ["DELETE", "DROP", "UPDATE", "SELECT"],
            correctAnswer: 1
          },
          {
            question: "What is the purpose of a Foreign Key?",
            options: [
              "Uniquely identify each row in the same table",
              "Connect related tables",
              "Delete duplicate records",
              "Sort records"
            ],
            correctAnswer: 1
          },
          {
            question: "Which normal form removes partial dependency?",
            options: ["1NF", "2NF", "3NF", "4NF"],
            correctAnswer: 1
          },
          {
            question: "Which ACID property ensures a transaction is completed fully or not at all?",
            options: ["Consistency", "Isolation", "Atomicity", "Durability"],
            correctAnswer: 2
          },
          {
            question: "Which SQL clause filters rows based on a condition?",
            options: ["ORDER BY", "GROUP BY", "WHERE", "DISTINCT"],
            correctAnswer: 2
          },
          {
            question: "Which SQL function counts rows?",
            options: ["SUM()", "AVG()", "COUNT()", "MAX()"],
            correctAnswer: 2
          }
        ]
      }
    ]
  }
];

export default quizData;
