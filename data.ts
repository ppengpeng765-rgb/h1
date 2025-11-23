import { NoteItem } from "./types";

export const INITIAL_NOTES: NoteItem[] = [
  {
    id: "1",
    question: "Which produce faster program execution, A compiler or pure interpreter?",
    answer: "A compiler produces faster program execution than a pure interpreter. The compiler analyzes the code as a whole and separately compiles repeatedly used parts into executable files or libraries, so that they don't need to be recompiled each time the program is run, thus improving execution efficiency. In contrast, a pure interpreter translates and executes the code line by line at runtime, which takes more time.",
    chineseAnswer: "编译器比纯解释器产生更快的程序执行。编译器将整个源代码一次性翻译成机器码，因此程序可以直接在计算机硬件上运行。而纯解释器是在运行时逐行翻译并执行代码，速度较慢。",
    tags: ["Compilers", "Interpreters"]
  },
  {
    id: "2",
    question: "Define the meaning of syntax and semantics?",
    answer: "Syntax defines a set of rules in a programming language that determine the proper structure of statements and expressions. These rules cover the sequence of statements, keywords, operators, variable naming conventions, function definitions, and how to call them.\n\nSemantics refers to a collection of rules that describe the meaning and logical behavior of code. Semantics covers the specific meanings and execution logic of different code structures, ensuring that our code works as intended.",
    chineseAnswer: "语法（Syntax）是编程语言中定义的一组规则，用来确定语句和表达式的正确结构。语义（Semantics）是描述代码含义和逻辑行为的一组规则。",
    tags: ["Syntax", "Semantics"]
  },
  {
    id: "3",
    question: "How you can describe a variable? What is variable?",
    answer: "Variable is a concept in programming that refers to a named memory location used to store and represent data.\n\nName: Each variable has a unique name that identifies and references it within the program.\nType: Variables have specific data types that determine the type of values they can store and the operations that can be performed on them.\nValue: Variables store actual data values that can be read, modified, and manipulated.\nScope: The scope of a variable specifies its visibility and accessibility within the program (global or local).\nLifetime: The lifetime of a variable refers to the period during which it exists, from creation to destruction.\nAddress: The address of a variable is its location in the computer's memory.",
    chineseAnswer: "变量是编程中的一个概念，是指用于存储和表示数据的命名内存位置。它具有名称、类型、值、范围、生命周期和地址等属性。",
    tags: ["Variables"]
  },
  {
    id: "4",
    question: "What is the definition of block?",
    answer: "A block is a code region that contains multiple statements. It can be a collection of statements used to perform a specific task or achieve a particular functionality. That is usually delimited by curly braces { }.",
    chineseAnswer: "块是包含多个语句的代码区域。它可以是用于执行特定任务或实现特定功能的语句的集合，通常由花括号 {} 分隔。",
    tags: ["Blocks", "Syntax"]
  },
  {
    id: "5",
    question: "What does it mean when a variable is static? Explain the advantage and disadvantage.",
    answer: "When a variable is static, its value remains between function calls and is bound to the memory location during program execution.\n\nAdvantages: The persistence of values and sharing between multiple functions, efficiency, history-sensitive subprogram support.\nDisadvantages: The scope is limited, which may cause data conflicts, lack of flexibility.",
    chineseAnswer: "当一个变量是静态(static)时，它的值在函数调用之间保持不变，并且在程序执行期间与内存单元绑定。优点是值的持久性和共享，缺点是作用域有限。",
    tags: ["Variables", "Static"]
  },
  {
    id: "6",
    question: "Define scope and lifetime. Explain C's scoping and lifetime in the following code fragment.",
    answer: "The scope of a variable defines its visibility and the range of code where it can be referenced and accessed (global scope, local scope).\nThe lifetime of a variable refers to the period during which it exists, from creation to destruction.\n\n1. Global variables lifetime: extends from program creation to destruction.\n2. Local variables lifetime: limited to the execution of their enclosing code block.",
    chineseAnswer: "变量的范围定义了它的可见性。变量的生命周期是指它在程序执行期间存在的时间。全局变量存在于整个程序运行期间，局部变量仅存在于代码块执行期间。",
    tags: ["Scope", "Lifetime", "C"]
  },
  {
    id: "7",
    question: "How does C support relation and Boolean expressions?",
    answer: "In C language, logical operators and relational operators can be used to perform logical operations and comparison operations on expressions.\n\nLogical operators include logical AND (&&), logical OR (||), and logical NOT (!), used to logically combine and negate boolean values.\nRelational operators are used to compare the size relationship or equality of two values (==, !=, >, <, >=, <=) and return a boolean result.",
    chineseAnswer: "在C语言中，可以使用逻辑运算符和关系运算符对表达式进行逻辑运算和比较运算。",
    tags: ["C", "Expressions"]
  },
  {
    id: "8",
    question: "What are the design issues for multiple-selection statements?",
    answer: "1. What is the form and type of the expression that controls the selection?\n2. How are the selectable segments specified?\n3. Is execution flow through the structure restricted to include just a single selectable segment?\n4. How are the case values specified?\n5. How should unrepresented selector expression values be handled, if at all?",
    chineseAnswer: "多重选择语句的设计问题：控制表达式的形式和类型？如何指定段？执行流是否限制为单个段？如何指定case值？如何处理未覆盖的值？",
    codeSnippet: `switch (selector) {
  case 1:
    printf("Selectable segment 1\\n");
    break;
  case 2: 
    printf("Selectable segment 2\\n");
    // Fallthrough
  case 3:
    printf("Selectable segment 3\\n");
    break;
  default:
    printf("Unrepresented selector expression value\\n");
    break;
}`,
    tags: ["Control Flow", "Switch", "Design Issues"]
  },
  {
    id: "9",
    question: "What are the two common problems with pointers?",
    answer: "1. A wild pointer, or a dangling pointer, is a pointer that points to an arbitrary memory location or an invalid address. It occurs when a pointer is used after the object it was pointing to has been deallocated or deleted.\n2. Memory Leaks: occur when dynamically allocated memory is not properly released or deallocated. This can result in the loss of accessible memory and can lead to inefficient memory usage over time.\n\nAlso: Lost heap-dynamic variables refer to heap-dynamic variables that have been allocated but are no longer accessible.",
    chineseAnswer: "指针常见问题：野指针（悬挂指针）和内存泄漏。野指针指向已释放的内存，内存泄漏是动态分配的内存未被释放。",
    tags: ["Pointers", "Memory Management"]
  },
  {
    id: "10",
    question: "In what way is C's for statement more flexible than that of many other languages?",
    answer: "1. Optional multiple expressions: The expressions in C's for statement (initialization, condition, and loop-end) are all optional and can consist of multiple expressions separated by commas.\n2. Expressions as entire statements or sequences: In C's for statement, each expression can be an entire statement or a sequence of statements.\n3. Expression value is the value of the last statement: In C's for statement, the value of the last statement in the loop will be the result of the entire loop.",
    chineseAnswer: "C的for语句灵活性：表达式可选且可包含多个（用逗号分隔）；表达式可以是完整语句；表达式的值是最后一条语句的值。",
    codeSnippet: `// Optional three expressions
for (i = 1; i <= 10; i++, sum += i) {
    printf("i: %d, sum: %d\\n", i, sum);
}`,
    tags: ["C", "Loops"]
  },
  {
    id: "11",
    question: "Define the subprogram protocol?",
    answer: "A subprogram protocol is an agreement that specifies how a subprogram interacts with other components, including aspects such as inputs, outputs, parameter passing, and return values.",
    chineseAnswer: "子程序协议是规定子程序如何与其他组件交互的协议，包括输入、输出、参数传递和返回值等方面。",
    tags: ["Subprograms"]
  },
  {
    id: "12",
    question: "Define static binding and dynamic binding? Explain you answer with examples.",
    answer: "Static binding refers to binding that is determined at compile time, where a method or function is bound to the type of the object calling it. The decision is made during the compilation phase.\n\nDynamic binding refers to binding that is determined at runtime, where a method or function is bound to the actual object being executed. The decision is made during the execution phase based on the actual object's type.",
    chineseAnswer: "静态绑定是在编译时确定的（基于声明类型）。动态绑定是在运行时确定的（基于实际对象类型）。",
    codeSnippet: `// Static binding
void animalSound() { ... } 
animalSound(); // Bound at compile time

// Dynamic binding (concept)
void (*soundFunction)();
soundFunction = dogSound; // Bound at runtime`,
    tags: ["Binding"]
  },
  {
    id: "13",
    question: "Define the referencing environment of static-scoped language?",
    answer: "The referencing environment of a static-scoped language is a statically determined structure during compilation, used to establish the correspondence between variable references and definitions in the code. It provides the variable scope and visibility rules of static-scoped languages, allowing the behavior of the program to be determined at compile time.",
    chineseAnswer: "静态作用域语言的引用环境是在编译时确定的静态结构，用于确定变量引用和定义之间的对应关系。",
    tags: ["Scoping", "Environment"]
  },
  {
    id: "13b",
    question: "Define the referencing environment of dynamic-scoped language?",
    answer: "The referencing environment of a dynamic-scoped language is dynamically determined at runtime, based on the path of function call. It provides the variable scope and visibility rules of dynamic-scoped languages, where the visibility and scope of variables are associated with the calling path.",
    chineseAnswer: "动态作用域语言的引用环境是在运行时动态确定的，基于函数调用的路径。",
    tags: ["Scoping", "Environment"]
  },
  {
    id: "14",
    question: "What does it mean when a variable is implicit heap dynamic? Explain its advantages and disadvantage.",
    answer: "When a variable is implicit heap dynamic, it means that it is dynamically allocated in the heap memory during runtime, and its allocation and deallocation processes are implicitly handled by the language or runtime system without requiring explicit operations.\n\nAdvantages: Flexibility (unknown size), Simplicity (easier to write), Convenience.\nDisadvantages: Complexity (memory management), Overhead (runtime), Difficulties in debugging and analysis.",
    chineseAnswer: "隐式堆动态：运行时在堆中自动分配。优点：灵活、简单。缺点：管理复杂、运行时开销、调试困难。",
    tags: ["Memory Management", "Variables"]
  },
  {
    id: "15",
    question: "What does it mean when a variable is explicit heap dynamic? Explain its advantages and disadvantage.",
    answer: "Explicit heap dynamic refers to the explicit allocation and deallocation of heap memory using functions in a program.\n\nAdvantages: Flexibility (allocate as needed), Control (programmers control allocation), Performance optimization.\nDisadvantages: Complexity (manual management errors), Security concerns (vulnerabilities), Portability (platform differences).",
    chineseAnswer: "显式堆动态：程序员通过代码显式分配堆内存。优点：控制力强、性能优化。缺点：易出错、安全问题、可移植性。",
    tags: ["Memory Management", "Variables"]
  },
  {
    id: "16",
    question: "Subprogram questions (Definitions)",
    answer: "1. A subprogram is an independent, repeatable block of code, usually used to complete a specific task. It accepts parameters and returns a result.\n2. Subprogram call: An action that explicitly requests the execution of a specific subprogram.\n3. Subprogram header: The first line of definition, including name, type, and formal parameters.\n4. Parameter configuration: Includes quantity, order, and type of parameters.\n5. Protocol: Parameter configuration plus return type.\n6. Formal parameters: Dummy variables listed in the subprogram header.\n7. Actual parameters: Specific values or addresses used in the call statement.\n8. Subprogram Signature: Describes parameter types and return value type.\n9. Closure: A special function object containing a code block and a reference to the environment in which it was created.",
    chineseAnswer: "子程序定义：1.代码块 2.调用动作 3.头(第一行) 4.参数配置 5.协议(参数+返回) 6.形参 7.实参 8.签名 9.闭包",
    tags: ["Subprograms", "Definitions"]
  },
  {
    id: "17",
    question: "How does short-circuit expression evaluation works?",
    answer: "When the result of an expression can be determined from known parts, the remaining part will not be evaluated.\n\nFor logical AND (&&), if the left side is false, the right side is ignored.\nFor logical OR (||), if the left side is true, the right side is ignored.",
    chineseAnswer: "短路求值：当结果可由已知部分确定时，剩余部分不求值。例如 && 左侧为假，|| 左侧为真。",
    tags: ["Expressions", "Evaluation"]
  },
  {
    id: "18",
    question: "How is lexical analyzer is part of the syntax analyzer?",
    answer: "When the lexical analyzer becomes part of the parser, its role is to divide the source code into meaningful lexical units (tokens) and pass them to the syntax analyzer for further processing. The syntax analyzer uses these lexical units to understand the structure and semantics of the code.",
    chineseAnswer: "词法分析器作为解析器的一部分，负责将源码分割成有意义的Token传给语法分析器。",
    tags: ["Compilers", "Parsing"]
  },
  {
    id: "19",
    question: "What is a stack dynamic variable?",
    answer: "Stack-dynamic variables refer to variables that are dynamically allocated and deallocated during the execution of a program, with their storage space located in the program's stack area.",
    chineseAnswer: "堆栈动态变量：程序执行时在栈区动态分配的变量。",
    tags: ["Variables", "Memory"]
  },
  {
    id: "20",
    question: "The difference between lexical and syntax analysis?",
    answer: "Lexical analysis is the process of dividing the source code into meaningful lexical units (tokens), ignoring whitespace and comments. \n\nSyntax analysis (parsing) analyzes the structure and semantics of the source code based on the tokens generated by lexical analysis. It verifies syntactic correctness using grammar rules.",
    chineseAnswer: "词法分析：分词（Token）。语法分析：分析结构和语义，验证句法正确性。",
    tags: ["Compilers"]
  },
  {
    id: "21",
    question: "what is the generic subprogram and overloaded subprogram?",
    answer: "A generic subprogram is a type of subprogram that can perform the same operation on different data types.\n\nAn overloaded subprogram refers to multiple subprograms with the same name but different parameter types or quantities. The specific subprogram is determined based on parameters provided during the call.",
    chineseAnswer: "泛型子程序：同一操作适用于不同类型。重载子程序：同名但参数不同。",
    tags: ["Subprograms"]
  },
  {
    id: "22",
    question: "what is the coroutine?",
    answer: "A coroutine is a program component that can suspend and resume its execution, unlike regular subroutines. It has its own execution state and control flow. Used to implement concurrency, cooperative multitasking, asynchronous operations, generators, and state machines.",
    chineseAnswer: "协程：可以暂停和恢复执行的程序组件，有自己的状态和控制流。",
    tags: ["Concurrency"]
  },
  {
    id: "23",
    question: "operator overload",
    answer: "Use of an operator for more than one purpose is called operator overloading.",
    chineseAnswer: "运算符重载：一个运算符用于多种目的。",
    tags: ["Operators"]
  },
  {
    id: "24",
    question: "reserved word",
    answer: "Reserved words are keywords or identifiers that are predefined in a programming language and have a special meaning or purpose.",
    chineseAnswer: "保留字：预定义的有特殊含义的关键字。",
    tags: ["Syntax"]
  },
  {
    id: "25",
    question: "record type",
    answer: "A record type, or struct, is a data type used to organize and store related data items. It allows combining multiple data of different types into a single entity, enabling easier representation and manipulation.",
    chineseAnswer: "记录类型（结构体）：用于组织存储相关数据的类型，可包含不同类型的数据。",
    tags: ["Data Types"]
  },
  {
    id: "26",
    question: "Arrays",
    answer: "An array is an aggregate of homogeneous data elements in which an individual element is identified by its position.",
    chineseAnswer: "数组：同类数据元素的集合，通过位置标识元素。",
    tags: ["Data Types"]
  },
  {
    id: "27",
    question: "Design Issues for Arrays",
    answer: "1. What types are legal for subscripts?\n2. Are subscript values range checked?\n3. When are subscript ranges bound?\n4. When does allocation take place?\n5. What is the maximum number of subscripts?\n6. Can array objects be initialized?\n7. Are any kind of slices allowed?",
    chineseAnswer: "数组设计问题：下标类型？范围检查？绑定时间？分配时间？最大维数？初始化？切片？",
    tags: ["Data Types", "Design Issues"]
  },
  {
    id: "28",
    question: "Design Issues for subprogram",
    answer: "1. What parameter passing methods are provided?\n2. Are parameter types checked?\n3. Are local variables static or dynamic?\n4. What is the referencing environment of a passed subprogram?\n5. Are parameter types in passed subprograms checked?\n6. Can subprogram definitions be nested?\n7. Can subprograms be overloaded?\n8. Are subprograms allowed to be generic?\n9. Is separate/independent compilation supported?",
    chineseAnswer: "子程序设计问题：参数传递方法？类型检查？局部变量？引用环境？嵌套？重载？泛型？分离编译？",
    tags: ["Subprograms", "Design Issues"]
  },
  {
    id: "29",
    question: "Pass-by-reference",
    answer: "Pass-by-reference is a parameter passing model in which the parameters of a function are passed to the function by reference, rather than being copied.\n\nA common issue is a dangling reference. A dangling reference refers to a situation where a reference points to an object that has been destroyed or deallocated after the execution of a function, but the reference still exists.",
    chineseAnswer: "引用传递：传递引用而非副本。常见问题是悬挂引用（指向已销毁的对象）。",
    tags: ["Parameter Passing"]
  },
  {
    id: "30",
    question: "pass-by-value",
    answer: "Pass-by-value is a parameter passing mechanism where a copy of the value of the argument is passed to the function or method. In this model, any modifications made to the parameter within the function do not affect the original argument outside of the function.",
    chineseAnswer: "按值传递：传递参数值的副本。函数内修改不影响外部。",
    tags: ["Parameter Passing"]
  },
  {
    id: "31",
    question: "pass-by-result",
    answer: "Pass-by-result is a model of parameter passing in which the parameters of a function are manipulated by passing the result to the function, rather than passing a copy. Before the function is executed, the caller allocates memory space for the result parameter, and writes the result back to the memory space after the function execution is completed.",
    chineseAnswer: "结果传递：通过传递结果来操作参数。函数执行完后将结果写回调用者的内存空间。",
    tags: ["Parameter Passing"]
  },
  {
    id: "32",
    question: "Associative array",
    answer: "An associative array is an unordered collection of data elements that are indexed by an equal number of values called keys.\n\nDesign Issues:\n1. What is the form of references to elements?\n2. Is the size static or dynamic?",
    chineseAnswer: "关联数组：由键索引的无序数据集合。设计问题：引用形式？大小静态还是动态？",
    tags: ["Data Types"]
  },
  {
    id: "33",
    question: "Records Design Issues",
    answer: "Records (Structs) are possibly heterogeneous aggregates.\n\nDesign Issues:\n1. What is the form of references?\n2. What unit operations are defined?",
    chineseAnswer: "记录设计问题：引用形式？定义了哪些操作？",
    tags: ["Data Types", "Design Issues"]
  },
  {
    id: "34",
    question: "Design issues pointers",
    answer: "1. What is the scope and lifetime of pointer variables?\n2. What is the lifetime of heap-dynamic variables?\n3. Are pointers restricted to pointing at a particular type?\n4. Are pointers used for dynamic storage management, indirect addressing, or both?\n5. Should a language support pointer types, reference types, or both?",
    chineseAnswer: "指针设计问题：范围生命周期？堆变量生命周期？类型限制？用途？指针/引用类型支持？",
    tags: ["Pointers", "Design Issues"]
  },
  {
    id: "35",
    question: "Aliasing",
    answer: "Aliasing refers to the situation where the same memory location is assigned multiple different names or references. That is, data at the same memory address can be accessed or modified through different variables or pointers.\n\nIssues: Can lead to unexpected behavior, conflicts, and race conditions when reading/writing to the same location.",
    chineseAnswer: "别名（Aliasing）：同一内存位置被赋予多个不同的名称或引用。可能导致意外行为和冲突。",
    tags: ["Pointers", "Concepts"]
  },
  {
    id: "36",
    question: "C for loop design choices",
    answer: "1. There is no explicit loop variable.\n2. Everything can be changed in the loop.\n3. Pretest.\n4. The first expression is evaluated once, but the other two are evaluated with each iteration.\n\nThis loop statement is the most flexible.",
    chineseAnswer: "C的for循环设计选择：无显式循环变量，循环内可变一切，前测试，第一表达式仅执行一次。非常灵活。",
    tags: ["C", "Loops", "Design Choices"]
  },
  {
    id: "37",
    question: "What is unusual about C's multiple selection statement?",
    answer: "The uniqueness of the multiple selection statement in C lies in its use of the switch statement, rather than the if-else statement used in many other languages. The switch statement allows for efficient selection among a set of mutually exclusive options based on the value of a single expression. It provides a unique way to perform multiple selections based on a single expression.",
    chineseAnswer: "C的多重选择语句（switch）的独特之处在于它基于单个表达式的值在互斥选项中进行高效选择。",
    tags: ["C", "Control Flow"]
  }
];
