const jsonData = {
  "arrays": [
    {
      "q": "Which of these best describes an array?",
      "options": ["A data structure that shows a hierarchical behaviour", "Container of objects of similar types", "Arrays are immutable once initialised", "Array is not a data structure"],
      "answer": 1,
      "explanation": "Array contains elements only of the same type."
    },
    {
      "q": "How do you initialize an array in C?",
      "options": ["int arr[3] = (1,2,3);", "int arr(3) = {1,2,3};", "int arr[3] = {1,2,3};", "int arr(3) = (1,2,3);"],
      "answer": 2,
      "explanation": "This is the syntax to initialize an array in C."
    },
    {
      "q": "How do you instantiate an array in Java?",
      "options": ["int arr[] = new int(3);", "int arr[];", "int arr[] = new int[3];", "int arr() = new int(3);"],
      "answer": 2,
      "explanation": "Note that option b is declaration whereas option c is to instantiate an array."
    },
    {
      "q": "Which of the following is a correct way to declare a multidimensional array in Java?",
      "options": ["int[] arr;", "int arr[[]];", "int[][]arr;", "int[[]] arr;"],
      "answer": 2,
      "explanation": "The syntax to declare multidimensional array in java is either int[][] arr; or int arr[][];"
    },
    {
      "q": "What is the output of the following piece of code?\npublic class array {\n  public static void main(String args[]) {\n    int []arr = {1,2,3,4,5};\n    System.out.println(arr[2]);\n    System.out.println(arr[4]);\n  }\n}",
      "options": ["3 and 5", "5 and 3", "2 and 4", "4 and 2"],
      "answer": 0,
      "explanation": "Array indexing starts from 0."
    },
    {
      "q": "What is the output of the following piece of code?\npublic class array {\n  public static void main(String args[]) {\n    int []arr = {1,2,3,4,5};\n    System.out.println(arr[5]);\n  }\n}",
      "options": ["4", "5", "ArrayIndexOutOfBoundsException", "InvalidInputException"],
      "answer": 2,
      "explanation": "Trying to access an element beyond the limits of an array gives ArrayIndexOutOfBoundsException."
    },
    {
      "q": "When does the ArrayIndexOutOfBoundsException occur?",
      "options": ["Compile-time", "Run-time", "Not an error", "Not an exception at all"],
      "answer": 1,
      "explanation": "ArrayIndexOutOfBoundsException is a run-time exception and the compilation is error-free."
    },
    {
      "q": "Which of the following concepts make extensive use of arrays?",
      "options": ["Binary trees", "Scheduling of processes", "Caching", "Spatial locality"],
      "answer": 3,
      "explanation": "Whenever a particular memory location is referred, it is likely that the locations nearby are also referred, arrays are stored as contigous blocks in memory."
    },
    {
      "q": "What are the advantages of arrays?",
      "options": ["Objects of mixed data types can be stored", "Elements in an array cannot be sorted", "Index of first element of an array is 1", "Easier to store elements of same data type"],
      "answer": 3,
      "explanation": "Arrays stores elements of same data type and present in continuous memory locations."
    },
    {
      "q": "What are the disadvantages of arrays?",
      "options": ["Data structure like queue or stack cannot be implemented", "There are chances of wastage of memory space if elements inserted in an array are lesser than the allocated size", "Index value of an array can be negative", "Elements are sequentially accessed"],
      "answer": 1,
      "explanation": "Arrays are of fixed size. If we insert elements less than the allocated size, unoccupied positions can't be used again."
    },
    {
      "q": "Assuming int is of 4bytes, what is the size of int arr[15];?",
      "options": ["15", "19", "11", "60"],
      "answer": 3,
      "explanation": "Since there are 15 int elements and each int is of 4bytes, we get 15*4 = 60bytes."
    },
    {
      "q": "In general, the index of the first element in an array is __________",
      "options": ["0", "-1", "2", "1"],
      "answer": 0,
      "explanation": "In general, Array Indexing starts from 0. Thus, the index of the first element in an array is 0."
    },
    {
      "q": "Elements in an array are accessed _____________",
      "options": ["randomly", "sequentially", "exponentially", "logarithmically"],
      "answer": 0,
      "explanation": "Elements in an array are accessed randomly. In Linked lists, elements are accessed sequentially."
    }
  ],
  "algorithms1": [
    {
      "q": "An algorithm is a _________ set of precise instructions for performing computation.",
      "options": ["Infinite", "Finite", "Constant", "None of the mentioned"],
      "answer": 1,
      "explanation": "By the definition of an algorithm."
    },
    {
      "q": "Out of the following which property algorithms does not share?",
      "options": ["Input", "Finiteness", "Generality", "Constancy"],
      "answer": 3,
      "explanation": "All the others are the properties of algorithms."
    },
    {
      "q": "In ________ search each element is compared with x till not found.",
      "options": ["Binary", "Sequential", "Merge", "None of the mentioned"],
      "answer": 1,
      "explanation": "In linear or sequential search entire list is searched sequentially for x."
    },
    {
      "q": "If the entire list is searched sequentially without locating x in linear search, the solution is __________",
      "options": ["0", "-1", "1", "2"],
      "answer": 0,
      "explanation": "If the element is not found in the entire list, then the solution is 0."
    },
    {
      "q": "To sort a list with n elements, the insertion sort begins with the __________ element.",
      "options": ["First", "Second", "Third", "Fourth"],
      "answer": 1,
      "explanation": "The insertion sort compares the second element with the first element to start sorting."
    },
    {
      "q": "__________ comparisons required to sort the list 1, 2, 3â€¦â€¦.n using insertion sort.",
      "options": ["(nآ² + n + 2) / 2", "(nآ³ + n â€“ 2) / 2", "(nآ² + n â€“ 2) / 2", "(nآ² â€“ n â€“ 2) / 2"],
      "answer": 2,
      "explanation": "2+3+4+â€¦.+n = (nآ² + n â€“ 2) / 2."
    },
    {
      "q": "The Worst case occurs in linear search algorithm when ____________",
      "options": ["Item is somewhere in the middle of the array", "Item is not in the array at all", "Item is the last element in the array", "Item is the last element in the array or is not there at all"],
      "answer": 3,
      "explanation": "The Worst case occur in linear search algorithm when Item is the last element in the array or is not there at all."
    },
    {
      "q": "List obtained in third pass of selection sort for list 3, 5, 4, 1, 2 is ___________",
      "options": ["1, 2, 4, 3, 5", "1, 2, 3, 4, 5", "1, 5, 4, 3, 2", "3, 5, 4, 1, 2"],
      "answer": 1,
      "explanation": "The selection sort begins with finding the least element in the list."
    },
    {
      "q": "The operation of processing each element in the list is known as _________",
      "options": ["Sorting", "Merging", "Inserting", "Traversal"],
      "answer": 3,
      "explanation": "The operation of processing each element in the list is known as Traversal."
    },
    {
      "q": "The complexity of Bubble sort algorithm is _________",
      "options": ["O(n)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 2,
      "explanation": "The complexity of Bubble sort algorithm is O(nآ²)."
    }
  ],
  "algorithms2": [
    {
      "q": "An Algorithm is ___________",
      "options": ["A procedure for solving a problem", "A problem", "A real life mathematical problem", "None of the mentioned"],
      "answer": 0,
      "explanation": "An algorithm is a stepwise solution to the problem."
    },
    {
      "q": "An algorithm in which we divide the problem into subproblem and then we combine the subsolutions to form solution to the original problem is known as _________",
      "options": ["Brute Force", "Divide and Conquer", "Greedy Algorithm", "None of the mentioned"],
      "answer": 1,
      "explanation": "In Divide and Conquer we divide the problem and then recombine the solution."
    },
    {
      "q": "An algorithm which uses the past results and uses them to find the new results is _________",
      "options": ["Brute Force", "Divide and Conquer", "Dynamic programming algorithms", "None of the mentioned"],
      "answer": 2,
      "explanation": "In Dynamic programming algorithms we utilize previous results for new ones."
    },
    {
      "q": "A Complexity of algorithm depends upon _________",
      "options": ["Time only", "Space only", "Both Time and Space", "None of the mentioned"],
      "answer": 2,
      "explanation": "For Complexity, we calculate both time and space consumed."
    },
    {
      "q": "An algorithm which tries all the possibilities unless results are satisfactory is and generally is time-consuming is _________",
      "options": ["Brute Force", "Divide and Conquer", "Dynamic programming algorithms", "None of the mentioned"],
      "answer": 0,
      "explanation": "In Brute force, all the possibilities are tried."
    },
    {
      "q": "For a recursive algorithm _________",
      "options": ["a base case is necessary and is solved without recursion", "a base case is not necessary", "does not solve a base case directly", "none of the mentioned"],
      "answer": 0,
      "explanation": "Base case ends recursion and therefore it is necessary for finite recursion."
    },
    {
      "q": "Optimization of algorithm means _________",
      "options": ["making that algorithm fast by time and compact by space", "making that algorithm slow by time and large by space", "making that algorithm fast by time and large by space", "making that algorithm slow by time and compact by space"],
      "answer": 0,
      "explanation": "An Algorithm should be fast and compact."
    },
    {
      "q": "For an algorithm which is the most important characteristic that makes it acceptable _________",
      "options": ["Fast", "Compact", "Correctness and Precision", "None of the mentioned"],
      "answer": 2,
      "explanation": "An algorithm should be correct otherwise it's of no use even if it is fast and compact."
    },
    {
      "q": "An algorithm can be represented through _________",
      "options": ["flow charts", "pseudo codes", "instructions in common language", "all of the mentioned"],
      "answer": 3,
      "explanation": "Algorithm is represented through pseudo codes, normal language sentences or flow charts."
    },
    {
      "q": "There are two algorithms suppose A takes 1.41 milli seconds while B takes 0.9 milliseconds, which one of them is better considering all other things the same?",
      "options": ["A is better than B", "B is better than A", "Both are equally good", "None of the mentioned"],
      "answer": 1,
      "explanation": "B takes less time than A for the same task."
    }
  ],
  "complexity1": [
    {
      "q": "Which of the following case does not exist in complexity theory?",
      "options": ["Best case", "Worst case", "Average case", "Null case"],
      "answer": 3,
      "explanation": "Null case does not exist in complexity Theory."
    },
    {
      "q": "The complexity of linear search algorithm is _________",
      "options": ["O(n)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 0,
      "explanation": "The worst case complexity of linear search is O(n)."
    },
    {
      "q": "The complexity of Binary search algorithm is _________",
      "options": ["O(n)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 1,
      "explanation": "The compexity of binary search is O(log n)."
    },
    {
      "q": "The complexity of merge sort algorithm is _________",
      "options": ["O(n)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 3,
      "explanation": "The worst case complexity for merge sort is O(n log n)."
    },
    {
      "q": "The complexity of Bubble sort algorithm is _________",
      "options": ["O(n)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 2,
      "explanation": "The worst case complexity for Bubble sort is O(nآ²) and best case is O(n)."
    },
    {
      "q": "The Worst case occur in linear search algorithm when _________",
      "options": ["Item is somewhere in the middle of the array", "Item is not in the array at all", "Item is the last element in the array", "Item is the last element in the array or is not there at all"],
      "answer": 3,
      "explanation": "The Worst case occur in linear search algorithm when Item is the last element in the array or is not there at all."
    },
    {
      "q": "The worst case complexity for insertion sort is _________",
      "options": ["O(n)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 2,
      "explanation": "In worst case nth comparison are required to insert the nth element into correct position."
    },
    {
      "q": "The complexity of Fibonacci series is _________",
      "options": ["O(2âپ؟)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 0,
      "explanation": "Fibonacci is f(n) = f(n-1) + f(n-2), f(0) = 0, f(1) = 1."
    },
    {
      "q": "The worst case occurs in quick sort when _________",
      "options": ["Pivot is the median of the array", "Pivot is the smallest element", "Pivot is the middle element", "None of the mentioned"],
      "answer": 1,
      "explanation": "This happens when the pivot is the smallest (or the largest) element."
    },
    {
      "q": "The worst case complexity of quick sort is _________",
      "options": ["O(n)", "O(log n)", "O(nآ²)", "O(n log n)"],
      "answer": 2,
      "explanation": "The worst case complexity of quick sort is O(nآ²)."
    }
  ],
  "complexity2": [
    {
      "q": "Which is used to measure the Time complexity of an algorithm Big O notation?",
      "options": ["describes limiting behaviour of the function", "characterises a function based on growth of function", "upper bound on growth rate of the function", "all of the mentioned"],
      "answer": 3,
      "explanation": "Big O notation describes limiting behaviour, and also gives upper bound on growth rate of a function."
    },
    {
      "q": "If for an algorithm time complexity is given by O(1) then the complexity of it is ____________",
      "options": ["constant", "polynomial", "exponential", "none of the mentioned"],
      "answer": 0,
      "explanation": "The growth rate of that function will be constant."
    },
    {
      "q": "If for an algorithm time complexity is given by O(logâ‚‚ n) then complexity will be ___________",
      "options": ["constant", "polynomial", "exponential", "none of the mentioned"],
      "answer": 3,
      "explanation": "The growth rate of that function will be logarithmic therefore complexity will be logarithmic."
    },
    {
      "q": "If for an algorithm time complexity is given by O(n) then the complexity of it is ___________",
      "options": ["constant", "linear", "exponential", "none of the mentioned"],
      "answer": 1,
      "explanation": "The growth rate of that function will be linear."
    },
    {
      "q": "If for an algorithm time complexity is given by O(nآ²) then complexity will ___________",
      "options": ["constant", "quadratic", "exponential", "none of the mentioned"],
      "answer": 1,
      "explanation": "The growth rate of that function will be quadratic therefore complexity will be quadratic."
    },
    {
      "q": "If for an algorithm time complexity is given by O((3/2)âپ؟) then complexity will be ___________",
      "options": ["constant", "quadratic", "exponential", "none of the mentioned"],
      "answer": 2,
      "explanation": "The growth rate of that function will be exponential therefore complexity will be exponential."
    },
    {
      "q": "The time complexity of binary search is given by ___________",
      "options": ["constant", "quadratic", "exponential", "none of the mentioned"],
      "answer": 3,
      "explanation": "It is O(logâ‚‚ n), therefore complexity will be logarithmic."
    },
    {
      "q": "The time complexity of the linear search is given by ___________",
      "options": ["O(logâ‚‚ n)", "O(1)", "exponential", "none of the mentioned"],
      "answer": 3,
      "explanation": "It is O(n), therefore complexity will be linear."
    },
    {
      "q": "Which algorithm is better for sorting between bubble sort and quicksort?",
      "options": ["bubble sort", "quick sort", "both are equally good", "none of the mentioned"],
      "answer": 1,
      "explanation": "Running time of quicksort is logarithmic whereas for bubble sort it is quadratic."
    },
    {
      "q": "Time complexity of the binary search algorithm is constant.",
      "options": ["True", "False"],
      "answer": 1,
      "explanation": "It is O(logâ‚‚ n), therefore complexity will be logarithmic."
    }
  ],
  "stackOps1": [
    {
      "q": "Process of inserting an element in stack is called ____________",
      "options": ["Create", "Push", "Evaluation", "Pop"],
      "answer": 1,
      "explanation": "Push operation allows users to insert elements in stack."
    },
    {
      "q": "Process of removing an element from stack is called __________",
      "options": ["Create", "Push", "Evaluation", "Pop"],
      "answer": 3,
      "explanation": "Elements in stack are removed using pop operation."
    },
    {
      "q": "In a stack, if a user tries to remove an element from empty stack it is called _________",
      "options": ["Underflow", "Empty collection", "Overflow", "Garbage Collection"],
      "answer": 0,
      "explanation": "Underflow occurs when the user performs a pop operation on an empty stack."
    },
    {
      "q": "Pushing an element into stack already having five elements and stack size of 5, then stack becomes",
      "options": ["Overflow", "Crash", "Underflow", "User flow"],
      "answer": 0,
      "explanation": "The stack is filled with 5 elements and pushing one more element causes a stack overflow."
    },
    {
      "q": "Entries in a stack are 'ordered'. What is the meaning of this statement?",
      "options": ["A collection of stacks is sortable", "Stack entries may be compared with the '<' operation", "The entries are stored in a linked list", "There is a Sequential entry that is one by one"],
      "answer": 3,
      "explanation": "In stack data structure, elements are added one by one using push operation."
    },
    {
      "q": "Which of the following applications may use a stack?",
      "options": ["A parentheses balancing program", "Tracking of local variables at run time", "Compiler Syntax Analyzer", "Data Transfer between two asynchronous process"],
      "answer": 3,
      "explanation": "Data transfer between the two asynchronous process uses the queue data structure."
    },
    {
      "q": "Consider the usual algorithm for determining whether a sequence of parentheses is balanced. The maximum number of parentheses that appear on the stack AT ANY ONE TIME when the algorithm analyzes: (()(())(())) are:",
      "options": ["1", "2", "3", "4 or more"],
      "answer": 2,
      "explanation": "3 elements are there in stack before right parentheses comes."
    },
    {
      "q": "Consider the usual algorithm for determining whether a sequence of parentheses is balanced. Suppose that you run the algorithm on a sequence that contains 2 left parentheses and 3 right parentheses (in some order). The maximum number of parentheses that appear on the stack AT ANY ONE TIME during the computation?",
      "options": ["1", "2", "3", "4 or more"],
      "answer": 1,
      "explanation": "2 left parenthesis are pushed whereas one right parenthesis removes one of left parenthesis."
    },
    {
      "q": "What is the value of the postfix expression 6 3 2 4 + â€“ *:",
      "options": ["1", "40", "74", "-18"],
      "answer": 3,
      "explanation": "Postfix Expression is (6*(3-(2+4))) which results -18 as output."
    },
    {
      "q": "Here is an infix expression: 4 + 3*(6*3-12). The maximum number of symbols that will appear on the stack AT ONE TIME during the conversion of this expression?",
      "options": ["1", "2", "3", "4"],
      "answer": 3,
      "explanation": "When we perform the conversion from infix to postfix expression +, *, (, * symbols are placed inside the stack."
    }
  ],
  "stackOps2": [
    {
      "q": "The postfix form of the expression (A+ B)*(C*D- E)*F / G is?",
      "options": ["AB+ CD*E â€“ FG /**", "AB + CD* E â€“ F **G /", "AB + CD* E â€“ *F *G /", "AB + CDE * â€“ * F *G /"],
      "answer": 2,
      "explanation": "(AB+CD*E-*F * G/) is the postfix expression."
    },
    {
      "q": "The data structure required to check whether an expression contains balanced parenthesis is?",
      "options": ["Stack", "Queue", "Array", "Tree"],
      "answer": 0,
      "explanation": "The stack is a simple data structure in which elements are added and removed based on the LIFO principle."
    },
    {
      "q": "What data structure would you mostly likely see in a non recursive implementation of a recursive algorithm?",
      "options": ["Linked List", "Stack", "Queue", "Tree"],
      "answer": 1,
      "explanation": "The compiler uses the stack data structure to implement recursion."
    },
    {
      "q": "The process of accessing data stored in a serial access memory is similar to manipulating data on a ________",
      "options": ["Heap", "Binary Tree", "Array", "Stack"],
      "answer": 3,
      "explanation": "Stack data structure resembles the serial access memory."
    },
    {
      "q": "The postfix form of A*B+C/D is?",
      "options": ["*AB/CD+", "AB*CD/+", "A*BC+/D", "ABCD+/*"],
      "answer": 1,
      "explanation": "AB*CD/+. Thus postfix expression is AB*CD/+."
    },
    {
      "q": "Which data structure is needed to convert infix notation to postfix notation?",
      "options": ["Branch", "Tree", "Queue", "Stack"],
      "answer": 3,
      "explanation": "The Stack data structure is used to convert infix expression to postfix expression."
    },
    {
      "q": "The prefix form of A-B/ (C * D ^ E) is?",
      "options": ["-/*^ACBDE", "-ABCD*^DE", "-A/B*C^DE", "-A/BC*^DE"],
      "answer": 2,
      "explanation": "(-A/B)(C*D^E) -A/B*C^DE. Thus prefix expression is -A/B*C^DE"
    },
    {
      "q": "What is the result of the following operation? Top (Push (S, X))",
      "options": ["X", "X+S", "S", "XS"],
      "answer": 0,
      "explanation": "The function Push(S,X) pushes the value X in the stack S. Top() function gives the value which entered last."
    },
    {
      "q": "The prefix form of an infix expression (p + q) â€“ (r * t) is?",
      "options": ["+ pq â€“ *rt", "â€“ +pqr * t", "â€“ +pq * rt", "â€“ + * pqrt"],
      "answer": 2,
      "explanation": "(+pq)-(r*t) (-+pq)(r*t) -+pq*rt. Thus prefix expression is -+pq*rt."
    },
    {
      "q": "Which data structure is used for implementing recursion?",
      "options": ["Queue", "Stack", "Array", "List"],
      "answer": 1,
      "explanation": "Stacks are used for the implementation of Recursion."
    }
  ],
  "stackOps3": [
    {
      "q": "The result of evaluating the postfix expression 5, 4, 6, +, *, 4, 9, 3, /, +, * is?",
      "options": ["600", "350", "650", "588"],
      "answer": 1,
      "explanation": "The postfix expression is evaluated as (5*(4+6))*(4+9/3) = 50*7 = 350."
    },
    {
      "q": "Convert the following infix expressions into its equivalent postfix expressions (A + B â‹€D)/(E â€“ F)+G",
      "options": ["(A B D â‹€ + E F â€“ / G +)", "(A B D +â‹€ E F â€“ / G +)", "(A B D â‹€ + E F/- G +)", "(A B D E F + â‹€ / â€“ G +)"],
      "answer": 0,
      "explanation": "A B D ^ + E F â€“ / G +. Thus Postfix Expression is A B D ^ + E F â€“ / G +."
    },
    {
      "q": "Convert the following Infix expression to Postfix form using a stack: x + y * z + (p * q + r) * s",
      "options": ["xyz*+pq*r+s*+", "xyz*+pq*r+s+*", "xyz+*pq*r+s*+", "xyzp+**qr+s*+"],
      "answer": 0,
      "explanation": "x y z * + p q * r + s * +. Thus Postfix Expression is x y z * + p q * r + s * +."
    },
    {
      "q": "Which of the following statement(s) about stack data structure is/are NOT correct?",
      "options": ["Linked List are used for implementing Stacks", "Top of the Stack always contain the new node", "Stack is the FIFO data structure", "Null link is present in the last node at the bottom of the stack"],
      "answer": 2,
      "explanation": "Stack follows LIFO."
    },
    {
      "q": "Consider the following operation performed on a stack of size 5: Push(1); Pop(); Push(2); Push(3); Pop(); Push(4); Pop(); Pop(); Push(5); After the completion of all operation, the number of elements present in stack are",
      "options": ["1", "2", "3", "4"],
      "answer": 0,
      "explanation": "Number of elements is 5-4=1."
    },
    {
      "q": "Which of the following is not an inherent application of stack?",
      "options": ["Reversing a string", "Evaluation of postfix expression", "Implementation of recursion", "Job scheduling"],
      "answer": 3,
      "explanation": "Job Scheduling is not performed using stacks."
    },
    {
      "q": "The type of expression in which operator succeeds its operands is?",
      "options": ["Infix Expression", "Prefix Expression", "Postfix Expression", "Both Prefix and Postfix Expressions"],
      "answer": 2,
      "explanation": "The expression in which operator succeeds its operands is called postfix expression."
    },
    {
      "q": "Assume that the operators +,-, X are left associative and ^ is right associative. The order of precedence (from highest to lowest) is ^, X, +, -. The postfix expression for the infix expression a + b X c â€“ d ^ e ^ f is",
      "options": ["abc X+ def ^^ â€“", "abc X+ de^f^ â€“", "ab+c Xd â€“ e ^f^", "-+aXbc^ ^def"],
      "answer": 1,
      "explanation": "(a b c X + d e ^ f ^ -). Thus the final expression is (a b c X + d e ^ f ^ -)."
    },
    {
      "q": "If the elements 'A', 'B', 'C' and 'D' are placed in a stack and are deleted one at a time, what is the order of removal?",
      "options": ["ABCD", "DCBA", "DCAB", "ABDC"],
      "answer": 1,
      "explanation": "Stack follows LIFO(Last In First Out). So the removal order of elements are DCBA."
    }
  ],
  "infixEval": [
    {
      "q": "How many stacks are required for applying evaluation of infix expression algorithm?",
      "options": ["one", "two", "three", "four"],
      "answer": 1,
      "explanation": "Two stacks are required for evaluation of infix expression â€“ one for operands and one for operators."
    },
    {
      "q": "How many passes does the evaluation of infix expression algorithm makes through the input?",
      "options": ["One", "Two", "Three", "Four"],
      "answer": 0,
      "explanation": "Evaluation of infix expression algorithm is linear and makes only one pass through the input."
    },
    {
      "q": "Identify the infix expression from the list of options given below.",
      "options": ["a/b+(c-d)", "abc*+d+ab+cd+*ce-f-", "ab-c-", "+ab"],
      "answer": 0,
      "explanation": "a/b+(c-d) is an infix expression since the operators are placed in between the operands."
    },
    {
      "q": "Which of the following statement is incorrect with respect to evaluation of infix expression algorithm?",
      "options": ["Operand is pushed on to the stack", "If the precedence of operator is higher, pop two operands and evaluate", "If the precedence of operator is lower, pop two operands and evaluate", "The result is pushed on to the operand stack"],
      "answer": 1,
      "explanation": "If the precedence of the operator is higher than the stack operator, then it is pushed on to the stack operator."
    },
    {
      "q": "Evaluate the following statement using infix evaluation algorithm: 1+2*3-2",
      "options": ["3", "6", "5", "4"],
      "answer": 2,
      "explanation": "According to precedence of operators, * is evaluated first. + and â€“ have equal priorities. Hence, 1+6-2= 5."
    },
    {
      "q": "Evaluation of infix expression is done based on precedence of operators.",
      "options": ["True", "False"],
      "answer": 0,
      "explanation": "During evaluation of infix expression, the operators with higher precedence are evaluated first."
    },
    {
      "q": "Of the following choices, which operator has the lowest precedence?",
      "options": ["^", "+", "/", "#"],
      "answer": 3,
      "explanation": "The operator with the lowest precedence is #, preceded by +, / and then ^."
    },
    {
      "q": "The system throws an error if parentheses are encountered in an infix expression evaluation algorithm.",
      "options": ["True", "False"],
      "answer": 1,
      "explanation": "The algorithm holds good for infix expression with parentheses. The system does not throw error."
    },
    {
      "q": "Evaluate the following: a/b+c*d where a=4, b=2, c=2, d=1.",
      "options": ["1", "4", "5", "2"],
      "answer": 1,
      "explanation": "* and / have higher priority. Hence, they are evaluated first. Then, + is evaluated. Hence, 2+2=4."
    },
    {
      "q": "Evaluate the following statement: 4*2+3-5/5",
      "options": ["10", "11", "16", "12"],
      "answer": 0,
      "explanation": "4*2 and 5/5 are evaluated first and then, 8+3-1 is evaluated and the result is obtained as 10."
    },
    {
      "q": "Using the evaluation of infix expression, evaluate a^b+c (a=2, b=2, c=2)",
      "options": ["12", "8", "10", "6"],
      "answer": 3,
      "explanation": "^ has the highest precedence. Hence, 2^2 is evaluated and then 4+2 gives 6."
    },
    {
      "q": "Evaluate the following infix expression: a+b*c-d/e^f where a=1, b=2, c=3, d=4, e=2, f=2.",
      "options": ["6", "8", "9", "7"],
      "answer": 0,
      "explanation": "^ has the highest order of precedence. Hence, 2^2 is evaluated first, and then, 2*3 and 4/4 are evaluated. Therefore, 1+6-1=6."
    }
  ],
  "prefixEval": [
    {
      "q": "How many stacks are required for evaluation of prefix expression?",
      "options": ["one", "two", "three", "four"],
      "answer": 1,
      "explanation": "2 stacks are required for evaluation of prefix expression, one for integers and one for characters."
    },
    {
      "q": "While evaluating a prefix expression, the string is read from?",
      "options": ["left to right", "right to left", "center to right", "center to left to right"],
      "answer": 1,
      "explanation": "The string is read from right to left because a prefix string has operands to its right side."
    },
    {
      "q": "The associativity of an exponentiation operator ^ is right side.",
      "options": ["True", "False"],
      "answer": 0,
      "explanation": "The associativity of ^ is right side while the rest of the operators like +,-,*,/ has its associativity to its left."
    },
    {
      "q": "How many types of input characters are accepted by this algorithm?",
      "options": ["one", "two", "three", "four"],
      "answer": 2,
      "explanation": "Three kinds of input are accepted by this algorithm- numbers, operators and new line characters."
    },
    {
      "q": "What determines the order of evaluation of a prefix expression?",
      "options": ["precedence and associativity", "precedence only", "associativity only", "depends on the parser"],
      "answer": 0,
      "explanation": "Precedence is a very important factor in determining the order of evaluation."
    },
    {
      "q": "Find the output of the following prefix expression: *+2-2 1/-4 2+-5 3 1",
      "options": ["2", "12", "10", "4"],
      "answer": 0,
      "explanation": "The given prefix expression is evaluated using two stacks and the value is given by (2+2-1)*(4-2)/(5-3+1)= 2."
    },
    {
      "q": "An error is thrown if the character '\\n' is pushed in to the character stack.",
      "options": ["true", "false"],
      "answer": 1,
      "explanation": "The input character '\\n' is accepted as a character by the evaluation of prefix expression algorithm."
    },
    {
      "q": "Using the evaluation of prefix algorithm, evaluate +-9 2 7.",
      "options": ["10", "4", "17", "14"],
      "answer": 3,
      "explanation": "Using the evaluation of prefix algorithm, +-9 2 7 is evaluated as 9-2+7=14."
    },
    {
      "q": "If -*+abcd = 11, find a, b, c, d using evaluation of prefix algorithm.",
      "options": ["a=2, b=3, c=5, d=4", "a=1, b=2, c=5, d=4", "a=5, b=4, c=7,d=5", "a=1, b=2, c=3, d=4"],
      "answer": 1,
      "explanation": "The given prefix expression is evaluated as ((1+2)*5)-4 =11 while a=1, b=2, c=5, d=4."
    }
  ],
  "postfixEval": [
    {
      "q": "What is the other name for a postfix expression?",
      "options": ["Normal polish Notation", "Reverse polish Notation", "Warsaw notation", "Infix notation"],
      "answer": 1,
      "explanation": "Reverse polish Notation is the other name for a postfix expression."
    },
    {
      "q": "Which of the following is an example for a postfix expression?",
      "options": ["a*b(c+d)", "abc*+de-+", "+ab", "a+b-c"],
      "answer": 1,
      "explanation": "abc*+de-+ is a postfix expression."
    },
    {
      "q": "Reverse Polish Notation is the reverse of a Polish Notation",
      "options": ["True", "False"],
      "answer": 1,
      "explanation": "Reverse Polish Notation is not the reverse of a polish notation."
    },
    {
      "q": "What is the time complexity of evaluation of postfix expression algorithm?",
      "options": ["O (N)", "O (N log N)", "O (Nآ²)", "O (M log N)"],
      "answer": 0,
      "explanation": "The time complexity of evaluation of infix, prefix and postfix expressions is O (N)."
    },
    {
      "q": "In Postfix expressions, the operators come after the operands.",
      "options": ["True", "False"],
      "answer": 0,
      "explanation": "In postfix expressions, the operators follow operands."
    },
    {
      "q": "Which of these operators have the highest order of precedence?",
      "options": ["'(' and ')'", "'*' and '/'", "'~' and '^'", "'+' and '-'"],
      "answer": 2,
      "explanation": "The highest order of precedence is ~ and ^ followed by '*' ,' /', '+' ,'-' and then braces '(' ')'."
    },
    {
      "q": "Which of the following is not an application of stack?",
      "options": ["evaluation of postfix expression", "conversion of infix to postfix expression", "balancing symbols", "line at ticket counter"],
      "answer": 3,
      "explanation": "Line at ticket counter is an application of queue."
    },
    {
      "q": "While evaluating a postfix expression, when an operator is encountered, what is the correct operation to be performed?",
      "options": ["push it directly on to the stack", "pop 2 operands, evaluate them and push the result on to the stack", "pop the entire stack", "ignore the operator"],
      "answer": 1,
      "explanation": "When an operator is encountered, the first two operands are popped from the stack, they are evaluated and the result is pushed into the stack."
    },
    {
      "q": "Which of the following statement is incorrect?",
      "options": ["Postfix operators use value to their right", "Postfix operators use value to their left", "Prefix operators use value to their right", "In postfix expression, operands are followed by operators"],
      "answer": 0,
      "explanation": "All prefix operators use values to their right and all postfix operators use values to their left."
    },
    {
      "q": "What is the result of the given postfix expression? abc*+ where a=1, b=2, c=3.",
      "options": ["4", "5", "6", "7"],
      "answer": 3,
      "explanation": "The infix expression is a+b*c. Evaluating it, we get 1+2*3=7."
    },
    {
      "q": "What is the result of the following postfix expression? ab*cd*+ where a=2,b=2,c=3,d=4.",
      "options": ["16", "12", "14", "10"],
      "answer": 0,
      "explanation": "The infix expression is a*b+c*d. Evaluating it, we get, 2*2+3*4=16."
    },
    {
      "q": "Evaluate the postfix expression ab + cd/- where a=5, b=4, c=9, d=3.",
      "options": ["23", "15", "6", "10"],
      "answer": 2,
      "explanation": "The infix expression is (a+b)-c/d. Evaluating it, (5+4)-9/3 gives 6."
    },
    {
      "q": "Evaluate the following postfix expression: abc*+de*f+g*+ where a=1, b=2, c=3, d=4, e=5, f=6, g=2.",
      "options": ["61", "59", "60", "55"],
      "answer": 1,
      "explanation": "The infix expression is a+b*c+(d*e+f)*g. Evaluating it, 1+2*3+(4*5+6)*2 gives 59."
    }
  ],
  "conversions": [
    {
      "q": "What data structure is used when converting an infix notation to prefix notation?",
      "options": ["Stack", "Queue", "B-Trees", "Linked-list"],
      "answer": 0,
      "explanation": "First you reverse the given equation and carry out the algorithm of infix to postfix expression. Here, the data structure used is stacks."
    },
    {
      "q": "What would be the Prefix notation for the given equation? A+(B*C)",
      "options": ["+A*CB", "*B+AC", "+A*BC", "*A+CB"],
      "answer": 2,
      "explanation": "Reversing and applying algorithm, we get +A*BC."
    },
    {
      "q": "What would be the Prefix notation for the given equation? (A*B)+(C*D)",
      "options": ["+*AB*CD", "*+AB*CD", "**AB+CD", "+*BA*CD"],
      "answer": 0,
      "explanation": "Reversing this we get the +*AB*CD."
    },
    {
      "q": "What would be the Prefix notation for the given equation? A+B*C^D",
      "options": ["+A*B^CD", "+A^B*CD", "*A+B^CD", "^A*B+CD"],
      "answer": 0,
      "explanation": "The equation evaluates to DC^B*A+. Reversing this we get our answer."
    },
    {
      "q": "What would be the Prefix notation for the given equation? A^B^C^D",
      "options": ["^^^ABCD", "^A^B^CD", "ABCD^^^", "AB^C^D"],
      "answer": 0,
      "explanation": "The exponentiation has order of associativity from right to left. Therefore the stack goes on pushing ^."
    },
    {
      "q": "What would be the Prefix notation for the given equation? a+b-c/d&e|f",
      "options": ["|&-+ab/cdef", "&|-+ab/cdef", "|&-ab+/cdef", "|&-+/abcdef"],
      "answer": 0,
      "explanation": "The preference order in ascending order are as follows |&+*/."
    },
    {
      "q": "What would be the Prefix notation for the given equation? (a+(b/c)*(d^e)-f)",
      "options": ["-+a*/^bcdef", "-+a*/bc^def", "-+a*b/c^def", "-a+*/bc^def"],
      "answer": 1,
      "explanation": "The equations inside the brackets are solved first."
    },
    {
      "q": "What would be the Prefix notation for the given equation? a|b&c",
      "options": ["a|&bc", "&|abc", "|a&bc", "ab&|c"],
      "answer": 2,
      "explanation": "The equation a|b&c will be parenthesized as (a|(b&c)) for evaluation. Therefore the equation for prefix notation evaluates to |a&bc."
    },
    {
      "q": "When an operand is read in infix to postfix conversion, which of the following is done?",
      "options": ["It is placed on to the output", "It is placed in operator stack", "It is ignored", "Operator stack is emptied"],
      "answer": 0,
      "explanation": "While converting an infix expression to a postfix expression, when an operand is read, it is placed on to the output."
    },
    {
      "q": "What should be done when a left parenthesis '(' is encountered in infix to postfix?",
      "options": ["It is ignored", "It is placed in the output", "It is placed in the operator stack", "The contents of the operator stack is emptied"],
      "answer": 2,
      "explanation": "When a left parenthesis is encountered, it is placed on to the operator stack."
    },
    {
      "q": "Which of the following is an infix expression?",
      "options": ["(a+b)*(c+d)", "ab+c*", "+ab", "abc+*"],
      "answer": 0,
      "explanation": "(a+b)*(c+d) is an infix expression."
    },
    {
      "q": "What is the time complexity of an infix to postfix conversion algorithm?",
      "options": ["O(N log N)", "O(N)", "O(Nآ²)", "O(M log N)"],
      "answer": 1,
      "explanation": "The time complexity of an infix to postfix expression conversion algorithm is mathematically found to be O(N)."
    },
    {
      "q": "What is the postfix expression for: a+b*c+(d*e)",
      "options": ["abc*+de*+", "abc+*de*+", "a+bc*de+*", "abc*+(de)*+"],
      "answer": 0,
      "explanation": "Using the infix to postfix expression conversion algorithm, the corresponding postfix expression is found to be abc*+de*+."
    },
    {
      "q": "Parentheses are simply ignored in the conversion of infix to postfix expression.",
      "options": ["True", "False"],
      "answer": 1,
      "explanation": "When a parenthesis is encountered, it is placed on the operator stack and then discarded."
    },
    {
      "q": "It is easier for a computer to process a postfix expression than an infix expression.",
      "options": ["True", "False"],
      "answer": 0,
      "explanation": "Computers can easily process a postfix expression because a postfix expression keeps track of precedence of operators."
    },
    {
      "q": "What is the postfix expression for the infix expression? a-b-c",
      "options": ["-ab-c", "ab â€“ c â€“", "â€“ -abc", "-ab-c"],
      "answer": 1,
      "explanation": "The corresponding postfix expression for the given infix expression is found to be ab-c-."
    },
    {
      "q": "What is the postfix expression for: a/b^c-d",
      "options": ["abc^/d-", "ab/cd^-", "ab/^cd-", "abcd^/-"],
      "answer": 0,
      "explanation": "Using the infix to postfix conversion algorithm, the corresponding postfix expression for the infix expression is found to be abc^/d-."
    },
    {
      "q": "What is the corresponding postfix expression for: a*(b+c)/d",
      "options": ["ab*+cd/", "ab+*cd/", "abc*+/d", "abc+*d/"],
      "answer": 3,
      "explanation": "Using the infix to postfix conversion algorithm, the corresponding postfix expression is obtained as abc+*d/."
    },
    {
      "q": "What is the solution to the given prefix notation? - + 5 / 10 5 5",
      "options": ["2", "5", "10", "7"],
      "answer": 0,
      "explanation": "The infix notation of the given prefix notation is 5+10/5-5 which gives us 2 as our answer."
    },
    {
      "q": "What is the solution to the given prefix notation? / / / / 16 4 2 1",
      "options": ["1", "4", "2", "8"],
      "answer": 0,
      "explanation": "The infix notation to the given prefix notation is 16/4/2/1 which gives us 1 as our answer."
    },
    {
      "q": "What is the solution to the given prefix notation? + 9 * 3 / 8 4",
      "options": ["14", "15", "18", "12"],
      "answer": 1,
      "explanation": "The infix notation for the given prefix notation is (9+(3*(8/4))) which solves to 15."
    },
    {
      "q": "What is the solution to the given prefix notation? - + 1 2 * 3 / 6 2",
      "options": ["6", "-6", "3", "-3"],
      "answer": 1,
      "explanation": "The infix notation for the given prefix notation is (1+2)-3*(6/2). The result of the given equation is -6."
    },
    {
      "q": "What is the solution to the given prefix notation? - * 1 5 / * / 6 3 6 2",
      "options": ["1", "0", "-1", "-2"],
      "answer": 2,
      "explanation": "The infix notation for the given prefix notation is (1*5)-(6/3)*6/2. The result of the equation is -1."
    },
    {
      "q": "What is the solution to the given prefix notation? * / + 1 2 / 4 2 + 3 5",
      "options": ["12", "7.5", "9", "13.5"],
      "answer": 0,
      "explanation": "The infix notation of the given prefix notation is ((1+2)/(4/2))*(3+5) which solves to (3/2)*8 = 12."
    },
    {
      "q": "The postfix expression abc+de/*- is equivalent to which of the following infix expression?",
      "options": ["abc+-de*/", "(a+b)-d/e*c", "a-(b+c)*(d/e)", "abc+*-(d/e)"],
      "answer": 2,
      "explanation": "Given postfix expression : abc+de/*- converts to a-(b+c)*(d/e)."
    },
    {
      "q": "The equivalent infix expression and value for the postfix form 1 2 + 3 * 4 5 * â€“ will be ___________",
      "options": ["1 + 2 * 3 â€“ 4 * 5 and -13", "(2 + 1) * (3 â€“ 4) * 5 and 13", "1 + 2 * (3 â€“ 4) * 5 and -11", "(1 + 2) * 3 â€“ (4 * 5) and -11"],
      "answer": 3,
      "explanation": "The equivalent infix expression is (1 + 2) * 3 â€“ (4 * 5) and it's value is -11."
    },
    {
      "q": "What is the value of the postfix expression 2 3 + 4 5 6 â€“ â€“ *",
      "options": ["19", "21", "-4", "25"],
      "answer": 3,
      "explanation": "value = (2 + 3) * (4 â€“ (5 â€“ 6)) = 5 *(4 â€“ (-1)) = 5*5 = 25."
    },
    {
      "q": "The prefix expression of the postfix expression AB+CD-* is __________",
      "options": ["(A+B)*(C-D)", "+AB*-CD", "A+*BCD-", "*+AB-CD"],
      "answer": 3,
      "explanation": "To convert from postfix to prefix, we first convert it to infix and then to prefix. Result is *+AB-CD."
    },
    {
      "q": "To convert the postfix expression into the infix expression we use stack and scan the postfix expression from left to right.",
      "options": ["True", "False"],
      "answer": 0,
      "explanation": "Stack is used to postfix expression to infix expression."
    },
    {
      "q": "Which of the following is valid reverse polish expression?",
      "options": ["a op b", "op a b", "a b op", "both op a b and a b op"],
      "answer": 2,
      "explanation": "The postfix expression is also known as the reverse polish expression. In postfix expressions, the operators come after the operands."
    },
    {
      "q": "The result of the postfix expression 5 3 * 9 + 6 / 8 4 / + is _____________ ",
      "options": ["8", "6", "10", "9"],
      "answer": 1,
      "explanation": "Result = ((5 * 3) + 9) / 6 + ( 8 / 4) = ( 24 / 6) + 2 = 4 + 2 = 6."
    }
  ],
  "queue": [
    {
      "q": "A linear list of elements in which deletion can be done from one end (front) and insertion can take place only at the other end (rear) is known as a ?",
      "options": ["Queue", "Stack", "Tree", "Linked list"],
      "answer": 0,
      "explanation": "Linear list of elements in which deletion is done at front side and insertion at rear side is called Queue."
    },
    {
      "q": "The data structure required for Breadth First Traversal on a graph is?",
      "options": ["Stack", "Array", "Queue", "Tree"],
      "answer": 2,
      "explanation": "Queue uses FIFO principle which is required for BFS."
    },
    {
      "q": "A queue follows __________",
      "options": ["FIFO (First In First Out) principle", "LIFO (Last In First Out) principle", "Ordered array", "Linear tree"],
      "answer": 0,
      "explanation": "Element first added in queue will be deleted first which is FIFO principle."
    },
    {
      "q": "Circular Queue is also known as ________",
      "options": ["Ring Buffer", "Square Buffer", "Rectangle Buffer", "Curve Buffer"],
      "answer": 0,
      "explanation": "Circular Queue is also called as Ring Buffer. It forms a ring structure."
    },
    {
      "q": "If the elements 'A', 'B', 'C' and 'D' are placed in a queue and are deleted one at a time, in what order will they be removed?",
      "options": ["ABCD", "DCBA", "DCAB", "ABDC"],
      "answer": 0,
      "explanation": "Queue follows FIFO approach. So, the order of removal elements are ABCD."
    },
    {
      "q": "A data structure in which elements can be inserted or deleted at/from both the ends but not in the middle is?",
      "options": ["Queue", "Circular queue", "Dequeue", "Priority queue"],
      "answer": 2,
      "explanation": "In dequeuer, we can insert or delete elements from both the ends."
    },
    {
      "q": "A normal queue, if implemented using an array of size MAX_SIZE, gets full when",
      "options": ["Rear = MAX_SIZE â€“ 1", "Front = (rear + 1)mod MAX_SIZE", "Front = rear + 1", "Rear = front"],
      "answer": 0,
      "explanation": "When Rear = MAX_SIZE â€“ 1, there will be no space left for the elements to be added in queue."
    },
    {
      "q": "Queues serve major role in ______________",
      "options": ["Simulation of recursion", "Simulation of arbitrary linked list", "Simulation of limited resource allocation", "Simulation of heap sort"],
      "answer": 2,
      "explanation": "Simulation of resource allocation uses queue as first entered data needs to be given first priority during resource allocation."
    },
    {
      "q": "Which of the following is not the type of queue?",
      "options": ["Ordinary queue", "Single ended queue", "Circular queue", "Priority queue"],
      "answer": 1,
      "explanation": "Queue always has two ends. So, single ended queue is not the type of queue."
    }
  ]
}
;
