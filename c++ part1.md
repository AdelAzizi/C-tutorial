This book assumes that you are already familiar with the Python programming language because Python will be the starting point for our journey into C++. We will begin by looking at a very simple C++ program to see how the C++ language looks, and we will discuss how we get a C++ program to run.
Next, we will look at the primary constructs that are common to nearly all programming languages:
•	Using code libraries
•	Documenting with comments
•	The main function
•	Writing output to the screen
•	Reading input from the keyboard
•	Data types and operators
•	Conditionals
•	Loops
Once we have the basics of C++ behind us we will move on to look at the additonal useful features of C++ including:
•	Functions and their parameters
•	File operations
•	Exception handling
Please note that this book is a work in progress. Updates and new versions are likely to be forthcoming.




Python is a great language for beginning programming for several reasons. First, the syntax is both sparse and clear. Second, the underlying model of how objects and variables work is very consistent. Third, you can write powerful and interesting programs without a lot of work. However, Python is representative of one kind of language, called a dynamic language. One might think of Python as being fairly informal. Other languages, like C, C++, and Java are more formal.
These other more formal languages have some advantages of their own. First, is speed: For very large programs C and C++ are likely to give you the best performance. Second, is their maintainability. Python requires you to remember certain things. For example if you set variable t to reference a turtle, and forget later that t is a turtle but try to invoke a string method on it, you will get an error. C++ protects you from this kind of error by forcing you to be upfront and formal about the type of object each variable is going to refer to.
In one sense Python is representative of a whole class of interpreted languages, sometimes referred to as “scripting languages.” Other scripting languages include Ruby and Perl. C++ is representative of what one might call industrial strength languages. Industrial strength languages are good for projects with several or many people working on the project where being formal and careful about what you do may impact lots of other people. Languages in this category include C, C#, C++, Ada, and Java.
The good news is that learning a second programming language is much easier than learning your first programming language because you will be able to draw upon your existing knowledge. Programming languages are likely to regularly change as time passes. As the field of computer science advances there are likely to be new programming languages that you will want or need to learn. There are certain features that most programming languages have in common such as variables, loops, conditionals, and functions. And there are other language features that are unique. If you know what is common in most languages, then in learning a new language, you need only to focus on what is different from the languages you already know.
Why Learn C++?
•	C++ is an enormous language which is very powerful because it is a high-level language that offers low-level features, but one only needs to learn a small part of the language to write effective code.
•	C++ influenced many programming languages such as C#, Java, and other newer versions of C, so by learning C++, learning these other languages becomes much easier.
•	C++ is an industrial strength programming language and is very often used today for large systems by large groups of people.
•	C++ is particularly good at interacting directly with computer hardware, making execution very fast.
•	C++ was the first widely used object-oriented programming (OOP) language, supporting the four primary features of OOP: abstraction, inheritance, polymorphism, and encapsulation.
•	C++ allows the programmer to create and use a data type called a pointer explicitly, which can increase control over both memory and performance under certain circumstances.
•	Because C++ is fast, it is currently the language of choice for virtual reality.
•	Also, because C++ is fast, it is the language of choice of many 2D and 3D game engines.
•	For all of the above reasons, even though C++ is an older language, it is still one of the top listed in job advertisements.




Table of contents
1.	Let’s look at a C++ program
2.	Let's look at a C++ program
1.	Compilation
1.	Online C++ compilers
2.	Installing C++ compiler on your system
2.	Using headers and libraries
3.	The main function
4.	Comments in C++
5.	Standard Output
6.	Standard Input
7.	Type Declarations
3.	Summary
________________________________________
Let's look at a C++ program
A time honored tradition in computer science is to write a program called “hello world.” The “hello world” program is simple and easy. No logic errors are possible to make, so getting it to run relies only on understanding the syntax. Let's look at an easy version of "hello world" in Python:
print("Hello World!")
Now, lets look at a more “complicated” version of the "hello world" program with a main function in Python:
def main():
    print("Hello World!")
main()
Next, lets look at (almost) the same program written in C++23:
import std;
int main() {
    std::print("Hello, World!");
}
Good :) Very similar.
But unfortunately the above code can not be run on almost all current C++ compilers! So we move back to C++11 – C++20.
import, print and println are only available in C++23.
Next, lets look at the same program written using cout in previous standards of C++, including C++11:
#include <iostream>
int main(){
    std::cout << "Hello World!\n";
    return 0;
}
The above program can alternatively be written as follows to allow better facilitate standard input and output:
#include <iostream>
using namespace std;

int main(){
    cout << "Hello World!\n";
    return 0;
}
What we see is that at the core there are a few similarities with the complicated Python version, such as the main function and the string “Hello world”. However, in C++ there is a lot more stuff around the edges that make it harder to see the core of the program. Do not worry! An important skill for a computer scientist is to learn what to ignore and what to look at carefully. You will soon find that there are some elements of C++ that will fade into the background as you become used to seeing them. One thing that will help you is to learn a little bit more about C++.
Compilation
A question you may have about this little program is “How would I run it?”
The good news is that many online C++ compilers are exist that you can use them to run your program such as the following ones:
Online C++ compilers
1.	Wandbox:
o	Provides various functionality, including support for multiple files and different editor keybindings.
o	Features libraries like Boost (up to 1.64), Sprout, and MessagePack.
o	Explore Wandbox
2.	cpp.sh:
o	Compile and execute C++ programs online.
o	Simple and straightforward interface.
o	Try cpp.sh
3.	OnlineGDB C Compiler:
o	Code, compile, run, and debug C programs online.
o	Write your code in the editor and press the “Run” button to compile and execute it.
o	Try OnlineGDB
4.	Programiz C++ Compiler:
o	A user-friendly online compiler that allows you to write and run C++ code.
o	Supports taking input from the user and accessing standard libraries.
o	Utilizes the GCC (g++) compiler for code compilation.
o	Try it out here
5.	OnlineCPP:
o	Quick and easy tool for building, compiling, and testing C++ programs online.
o	Supports various programming languages, including C++.
o	Visit OnlineCPP
6.	Replit C++ Compiler & Interpreter:
o	Collaborate in real-time with friends, classmates, or coworkers.
o	Quickly deploy your C++ projects.
o	Explore Replit
Only Wandbox meet the requirements of our course for formatted string. Also many of them can be used for usual C++ programs.
Installing C++ compiler on your system
The bad news is that if you want to compile and run a C++ program on your own machine, there is not as simple as running a Python program. The first big difference between C++ and Python is that Python is an interpreted language while C++ is a compiled language. We could run our Python programs in the Python interpreter, and we were often quite happy to do that. In C++, running programs is a two step process.
First, we must type the hello world program into a file and save that file using a name like hello.cpp Once we have saved the file we compile it either from the command line or from an integrated development environment (IDE). Only after the program is compiled, can we run it.
Now you may be wondering what good is this extra step? What does compiling do for us? There are a couple of important benefits we get from compiling:
•	Early detection of errors
•	Faster program execution
The job of the compiler is to turn your C++ code into language that your machine can understand. We call the code that the computer understands machine code. The computer interprets the machine code much like the Python interpreter interprets your Python. However, since machine code is much closer to the native language of the computer, it can run faster.
When the compiler does the translation it can find many different kinds of errors. For example if you make a typo or forget to declare a variable the compiler will find these and point them out to you before you ever run the program. We will look at some examples of errors that the compiler catches shortly. Chances are you may create some on your own very soon too, but first let's talk about each of the statements in a C++ program.
For installing a C++ compiler and using VSCode see Installation Instructions.
Using headers and libraries
Preprocessor directives in C++ appear as statements preceded by the hash sign #. These tell the preprocessor which file, header, or library to make available to the compiler. For example, #include <iostream> will make sure that the iostream library is available at compile time. Here, the term header is used for a type of C++ file that contains definitions of functions and variables, but not the function implementations.
You can think of the #include ... statement in C++ as working a bit like the import ... statement in Python. Python's import statement directly accesses the code written in another file while the #include statement in C++ copies classes and functions from another file.
In Python, an import statement looks like:
import classname
With exception of impoert in C++23, there are two ways to use #include in C++:
#include <libraryname>
#include "filename"
Here the angle-brackets <> are used to include libraries or headers provided by the implementation, such as the headers in the standard library (iostream, string, etc.). The double quotes " are used for headers and files not provided by the implementation.
The main function
Unlike Python, every C++ program must have a main function which begins with int main(). This main function is called implicitly instead of explicitly like we must do in Python when we have a main function. This is why you do not see an explicit function call invoking main.
The int in int main() indicates that the return type of the main function will be an integer. The final line of the main C++ function is typically return 0, so you can see that the program does actually return the integer 0. Here zero is returned to indicate successful completion of the main function. In case you are wondering why an integer is returned, if you do error handling in C++, instead of 0, you can alternatively return an integer error code representing a specific error when and where it occurs.
C++ functions and other C++ code blocks are grouped together using the curly {} brackets. These curly brackets are used much like tabbing is used in Python. Many people also use tabbing in C++ to indicate blocks, but tabs and other whitespace (mostly) have no inherent meaning in C++. Instead, the semi-colon (;) must be used to conclude most statements in C++.
In fact, the following program will run perfectly even though the lack of meaningful spacing is more difficult for humans to read.
#include <iostream>
using namespace std; int main(){cout << "Hello World!\n"; return 0;}
As you program in C++, we strongly recommend you continue to use the kind of human-readable formatting you have become used to in Python. You will likely learn to appreciate this when you are debugging.
Comments in C++
Python and C++ both support comments that are not processed by the interpreter or compiler.
Python's single line comment begins with a hash (#). In C++, the equivalent is two forward slashes (//) In each case the rest of the line is treated as a comment and ignored by the interpreter or compiler.
Python supports comments using triple quotes. Like Python, C++ also supports multi-line comments beginning with /* and ending with */.
The triple quoted docstring in Python is often used for automatically processing documentation. There is no equivalent in the C++ standard to the triple-quoted docstring in Python. However, the symbol groups /** and */ are often used to indicate documentation blocks at the beginning of a class, program, or function, which is legal because the second asterisk * is simply treated as part of the multi-line comment. Certain libraries will also automatically process the text between these symbol groups, as a docstring for the documentation.
// The remainder of this line is a C++ comment which is ignored by the compiler

/* This is a multi-line C++ comment that can
span many lines, beginning and ending with the given symbols */
Standard Output
We often have a need to interact with users, either to get data or to provide some sort of result. The C++ <iostream> library provides us with the functionality to get information from the standard input as well as to output information to the standard output. This input and output is handled by what is known as a stream.
A stream is essentially a channel in which data flows from the source to a destination (often called the "sink".) Output streams send data out, and the standard output stream cout sends character data to the screen. So, cout stands for "character output". Much like the Python print statement, cout is used to print to the standard output device, which is typically your screen. When cout is used, you will also see << used. When this odd set of symbols are used together, they are called the "output operator". The output operator is used to direct output to the designated output device or file. The output operator can also be used to concatenate output, much like the "+" can be used to concatenate in Python.
/* Ever heard of rubber duck debugging?
    See https://en.wikipedia.org/wiki/Rubber_duck_debugging */
#include <iostream>
using namespace std;

int main(){
    cout << "Ever heard of rubber duck debugging?" << endl;
    cout << "                __     " << endl;
    cout << "              <(o )___-" << endl;
    cout << "               ( .__> /" << endl;
    cout << "                `----' " << endl;
}
Another example:
#include <iostream>
using namespace std;
int main()
{
    int num = 42;
    string name = "Mohammad";
    cout << "My name is " << name << " and my favorite number is " << num;
    return 0;
}
The above example using format library, like formatted strings in Python:
#include <format>
#include <iostream>
using namespace std;
int main()
{
    int num = 42;
    string name = "Mohammad";
    cout << format("My name is {} and my favorite number is {}", name, num);
    return 0;
}
Currently the above program, runs only limited complilers; Wnadbox and g++ 13.2 are among of them.
The following program is the C version of the program that runs on all of current C/C++ compilers.
// Old C Style
#include <stdio.h>
int main()
{
    int num = 42;
    char name[10] = "Mohammad";
    printf("My name is %s and my favorite number is %d", name, num);
    return 0;
}
This style of string formatting is used in many app or languages such as MATLAB, Python, PHP, Java, Javascript, Ruby, Swift, Go, Kotlin and Rust, that can be checked in www.onlinegdb.com.
# Python
print("My name is {} and my favorite number is {}".format(name, num))
# Python using f-strings
print(f"My name is {name} and my favorite number is {num}")
% MATLAB
sprintf('My name is %s and my favorite number is %d', name, num)
// PHP
echo "My name is $name and my favorite number is $num";
// JAVA
System.out.printf("My name is %s and my favorite number is %d", name, num);
Standard Input
In addition to being able to output to the standard output, we want to be able to take input from the user. The command cin is somewhat similar to cout except, of course, it is used for getting character input. Input streams direct data from a source, such as the keyboard or a file. As you might have guessed, cin stands for "character input" and it makes getting input from the standard input device (usually the keyboard) relatively easy. The input operator in C++ is >>.
Here is an example that uses cin:
// The active code below is an example of what getting input from the user might look like. Not all online compilers have input terminal!
~~~~
#include <iostream>
using namespace std;

int main() {
//declares num as a floating point number variable
float num;
// Displays this text to the console
cout << "Give me a number:" << endl;
// Takes the user's input and stores it in num
cin >> num;
// Displays to the console
cout << "This is your number doubled: " << num*2 << endl;
return 0;
}
Type Declarations
In this example, you may note the line float num which declares a new variable called num of type float. Just like functions, all variables in C++ must be declared before use, and they cannot change type. This is known as static typing. The line float num essentially tells the compiler to set aside sufficient space for a floating point number, and to name this memory location num. Then whatever the user types in will be stored in the num variable. Using the cout function, we can write instructions that will prompt the user to enter data and then incorporate that data into further processing. For example, in the code above, the floating point number is doubled and then displayed!.
We will talk more about type declarations in the section on data types, and we will go into more depth on input and output later when we discuss C++ streams and file handling.
Summary
Now that we have run our "hello world" program, lets go back and look at it carefully to see what we can learn about the C++ language.
/* This hello world program demonstrates the C++ concepts of commenting, using libraries, and using output.
*/

#include <iostream>
using namespace std;

int main(){         // main() must exist & return an int
    cout << "Hello World!\n";
    return 0;       // 0 indicates program ended correctly.
    }
This simple example illustrates a few very important rules:
1.	Everything in C++ must be declared as a specific type of object or variable, including declaring the return type for each function.
2.	Every C++ program must have a function which begins as int main(), and ends with the statement return 0; when successfully completed.
3.	C++ statements are ended by a semi-colon.
4.	White space is mostly meaningless in C++, but all C++ code blocks must be surrounded by curly brackets {}, rather than using indentation to delineate blocks as is done in Python.



Installation Instructions
Table of contents
1.	Installation Instructions
2.	Install a C++ compiler
3.	Install on WSL
4.	Throubleshooting
________________________________________
Install a C++ compiler
•	Download & Install VSCode
•	Get the latest version of MinGW-w64 via MSYS2 (about 84+127 MB downloaded, size of installation folder: about 1.5GB, installation duration: about 30 min). Make sure to have 2025 version.
•	Config MinGW in VSCode
o	Follow steps 1-7 of the mentioned site.
•	Installing the following extensions in VSCode:
o	C/C++ for Visual Studio Code
o	C/C++ Compile Run
	In C/C++ Compile Run’s setting change the value of C-cpp-compile-run: Cpp-Copiler to C:\msys64\ucrt64\bin\g++
	In C/C++ Compile Run’s setting change the value of C-cpp-compile-run: Cpp-flags to -std=c++20
Install on WSL
•	Using C++ and WSL in VS Code
o	Error: /InRelease Could not resolve ‘archive.ubuntu.com’
Throubleshooting
•	According to msys2 github: pacman -Syyuu, pacman -Syyuu


Glossary
cin
cin stands for "console input". It is the standard input statement in C++.
comment
A comment is a programmer-readable explanation in the source code of a computer program (// single line comment, /**/ Multiline comment).
compiler
A compiler generally transforms code written in a high-level programming language like C++ into a low-level programming language like machine code in order to create an executable program.
cout
cout stands for "console output". It is the standard output statement in C++.
dynamically typed
A dynamically typed programming languages is one in which variables need not necessarily be defined before they are used, and can change during execution.
header
Header files are library files that contain a variety of useful definitions. They are imported into any C++ program by using the pre-processor #include statement.
#include
Tells the preprocessor to treat the contents of a specified file as if they appear in the source program at the point where the directive appears.
interpreter
An interpreter directly executes statements in a scripting language without requiring them to have been compiled into machine language.
machine code
machine code is a computer program written in instructions that can be directly executed by a computer's CPU.
statically typed
A statically typed programming languages is one in which variables must be defined before they are used and cannot change during execution.
•	



Using Data in C++
o	Numeric Data
	C++ Code: Basic Arithmetic Operators
o	Boolean Data
o	Logical Operators in C++
o	C++ Relational and Logical Operators
o	Basic Relational and Logical Operators
o	Variable Declaration in C++
o	Character Data
•	Summary
Using Data in C++
C++ requires the users specify the specific data type of each variable before it is used.
The primary C++ built-in atomic data types are:
•	integer (int)
•	floating point (float)
•	double precision floating point (double)
•	Boolean (bool)
•	character (char)
There is also a special type which holds a memory location called pointer.
C++ also has collection or compound data types, which will be discussed in a future chapter.
Numeric Data
Numeric C++ data types include int for integer, float for floating point, and double for double precision floating point.
The standard arithmetic operations +, -, *, and / are used with optional parentheses to force the order of operations away from normal operator precedence.
In Python we can use // to get integer division.
In C++, we declare all data types.
When two integers are divided in C++, the integer portion of the quotient is returned, and the fractional portion is removed.
i.e., when two integers are divided, integer division is used.
To get the whole quotient, declaring one of the numbers as a float will convert the entire result into floating point.
Exponentiation in C++ is done using pow() from the cmath library, and the remainder (modulo) operator is done with %.
Run the following code to see that you understand each result.
Basic Arithmetic Operators
# Function that performs a variety of math operations.
def main():
    print(2+3*4)
    print((2+3)*4)
    print(2**10)
    print(6/3)
    print(7/3)
    print(7//3)
    print(7%3)
    print(3/6)
    print(3//6)
    print(3%6)
    print(2**100)

main()
#include <iostream>
#include <cmath>
using namespace std;

// Function that performs various math operations
int main() {
    cout << (2+3*4) << endl;
    cout << (2+3)*4 << endl;
    cout << pow(2, 10) << endl;
    cout << float(6)/3 << endl;
    cout << float(7)/3 << endl;
    cout << 7/3 << endl; // In C++, this is integer division
    cout << 7%3 << endl;
    cout << float(3)/6 << endl;
    cout << 3/6 << endl;
    cout << 3%6 << endl;
    cout << pow(2, 100) << endl;

    return 0;
}
Boolean Data
Boolean data types are named after George Boole, who was an English mathematician,
so the word “Boolean” should be capitalized. However,
the Boolean data type in C++ uses the keyword bool, which is not capitalized.
The possible state values for a C++ Boolean are lowercase true and false.
Be sure to note the difference in capitalization from Python.
In Python, these same truth values are capitalized, while in C++, they are lowercase.
C++ uses the standard Boolean operators, but they are represented
differently than in Python:
•	“and” is given by &&
•	“or” is given by ||
•	“not” is given by !
Internally, true and false are actually stored as 1 and 0, respectively.
Hence, we see this in output as well.
Logical Operators in C++
Python Code: Logical Operators
# Function that demonstrates logical operators.
def main():
    print(True)
    print(False)
    print(True or False)
    print(True and False)

main()
C++ Code: Logical Operators
#include <iostream>
using namespace std;

// Function that demonstrates logical operators
int main() {
    cout << true << endl;
    cout << false << endl;
    cout << (true || false) << endl;
    cout << (true && false) << endl;
    return 0;
}
Boolean data objects are also used as results for comparison operators
such as equality (==) and greater than (>).
In addition, relational operators and logical operators can be combined together to
form complex logical expressions.
C++ Relational and Logical Operators
Operation Name	Operator	Explanation
Less than	<	Less than operator
Greater than	>	Greater than operator
Less than or equal	<=	Less than or equal to operator
Greater than or equal	>=	Greater than or equal to operator
Equal	==	Equality operator
Not equal	!=	Not equal operator
Logical AND	&&	Both operands must be true for the result to be true
Logical OR	||	One or the other operand must be true for the result to be true
Logical NOT	!	Negates the truth value: false becomes true, true becomes false
Basic Relational and Logical Operators
Python Code:
# Function that demonstrates relational operators.
def main():
    print(5 == 10)
    print(10 > 5)
    print((5 >= 1) and (5 <= 10))

main()
C++ Code:
#include <iostream>
using namespace std;

// Function that demonstrates relational operators.
int main() {
    cout << (5 == 10) << endl;
    cout << (10 > 5) << endl;
    cout << ((5 >= 1) && (5 <= 10)) << endl;

    return 0;
}
Variable Declaration in C++
When a C++ variable is declared, space in memory is set aside to hold this type of value.
A C++ variable can optionally be initialized in the declaration by using a combination of a declaration and an assignment statement.
Consider the following session:
Variable Declaration and Boolean Pitfall
# Demonstrates how to use variables in Python
# Moreover, we assign an integer to a boolean variable,
# showing the dynamic typing of Python.

the_sum = 4
print(the_sum)

the_sum = the_sum + 1
print(the_sum)

the_bool = True
print(the_bool)

the_bool = 4
print(the_bool)
#include <iostream>
using namespace std;

// Demonstrates how to use variables in C++
// Moreover, we assign an integer to a boolean variable,
// showing the static typing of C++.
int main() {
    int theSum = 4;
    cout << theSum << endl;

    theSum = theSum + 1;
    cout << theSum << endl;

    bool theBool = true;
    cout << theBool << endl;

    theBool = 4;
    cout << theBool << endl;

    return 0;
}
The declaration int theSum = 4; creates a variable called theSum and initializes it to hold the data value of 4.
As in Python, the right-hand side of each assignment statement is evaluated, and the resulting data value is “assigned” to the variable named on the left-hand side.
Here, the type of the variable is integer.
Because Python is dynamically typed, if the type of the data changes in the program, so does the type of the variable.
However, in C++, the data type cannot change.
This is a characteristic of C++’s static typing.
A variable can hold only one type of data throughout its lifetime.
Pitfall: Boolean Assignment in C++
C++ will often try to perform the assignment you requested without complaining.
Note what happened in the code above in the final output.
Multiple Choice Question
Why did theBool output a value of 1 after being set to 4?
•	(A) Setting theBool to anything other than true or false is ignored.
•	(B) Setting theBool to anything > 0 will be true and false otherwise.
•	(C) false == 0 and true = !false, meaning anything that is not zero and can be converted to a Boolean is not false, thus it must be true.
•	(D) None of the above.
Correct Answer: (C) ✅
Feedback:
•	(A) ❌ No. Try changing the code and setting theBool to 0.
•	(B) ❌ No. Try changing the code and setting theBool to -4.
•	(C) ✅ Correct!
•	(D) ❌ Try again. One of the above is correct. You might try changing the code and rerunning.
Character Data
In Python, strings can be created with single or double quotes.
In C++, single quotes are used for the character (char) data type,
and double quotes are used for the string data type.
Python Code: Strings and Characters
# Shows direct comparison of both Strings & Characters in Python
def main():
    strvar = "b"
    charvar = 'b'

    print('b' == charvar)
    print("b" == strvar)
    print('a' == "a")

main()
C++ Code: Characters and Strings
#include <iostream>
#include <string>
using namespace std;

// Demonstrates how chars and strings cannot be directly compared.
int main() {
    string strvar = "b";
    char charvar = 'b';

    cout << ('b' == charvar) << endl;
    cout << ("b" == strvar) << endl;
    // cout << ('a' == "a") << endl; // will error!

    return 0;
}
C++ Reference Card
Summary
1.	All variables must be declared before use in C++.
2.	C++ has typical built-in numeric types: int is for integers and float and double are used for floating point depending on the number of digits desired.
3.	C++ has the Boolean type bool that holds true or false.
4.	The character data type char holds a single character which is encased in single quotes.
5.	Pointers are a type of variable that stores a memory address. To declare a pointer, an * is used before the variable name that is supposed to store the location.
•	


Glossary of C++ Data Types and Concepts
o	Key Terms and Definitions
	Address-of Operator (&)
	Atomic Data Type
	bool (Boolean Data Type)
	char (Character Data Type)
	Dereferencing a Pointer
	float (Floating-Point Data Type)
	double (Double-Precision Floating-Point Data Type)
	int (Integer Data Type)
o	Matching Exercise
Glossary of C++ Data Types and Concepts
Understanding data types and fundamental concepts in C++ is crucial for writing efficient and error-free programs. This glossary provides clear definitions and explanations for key terms related to C++ data types and memory management.
Key Terms and Definitions
Address-of Operator (&)
The address-of operator (&) is used in C++ to obtain the memory address of a variable. When applied to a variable, it returns a pointer to that variable’s location in memory. This is particularly useful when working with pointers and references.
Example:
int num = 10;
int* ptr = &num; // ptr now holds the memory address of num
Atomic Data Type
An atomic data type is a fundamental data type that cannot be decomposed into smaller elements. These types represent single units of data and are the building blocks of more complex data structures. Examples include int, char, float, and bool.
bool (Boolean Data Type)
The bool data type in C++ is used to store Boolean values, which can be either true or false. Boolean values are commonly used in conditional expressions and logical operations.
Example:
bool isActive = true;
if (isActive) {
    cout << "The system is active.";
}
char (Character Data Type)
The char data type is used to store single characters, such as letters or symbols. Characters are typically enclosed in single quotes ('A', 'b', '@'). In memory, char values are represented as integer values based on the ASCII table.
Example:
char letter = 'A';
cout << letter; // Outputs: A
Dereferencing a Pointer
Dereferencing a pointer means accessing the value stored at the memory address that the pointer holds. This is done using the dereference operator (*).
Example:
int value = 42;
int* ptr = &value;
cout << *ptr; // Outputs: 42 (dereferencing ptr gives the value of 'value')
float (Floating-Point Data Type)
The float data type is used to store numbers with decimal points (single precision). It is commonly used in mathematical calculations where precision is not a critical factor.
Example:
float pi = 3.14;
cout << pi; // Outputs: 3.14
double (Double-Precision Floating-Point Data Type)
Similar to float, the double data type is used for storing decimal numbers but with double the precision (64-bit instead of 32-bit), making it more accurate for scientific calculations.
Example:
double preciseValue = 3.1415926535;
cout << preciseValue; // Outputs: 3.1415926535
int (Integer Data Type)
The int data type is used to store whole numbers (both positive and negative). It is one of the most commonly used data types in C++.
Example:
int age = 25;
cout << age; // Outputs: 25
________________________________________
Matching Exercise
Match each glossary term with its correct definition.
•	Address-of Operator (&) → Used to access the memory address of a variable in C++.
•	Atomic Data Type → A data type that cannot be broken down into simpler elements.
•	Dereferencing a Pointer → Accessing the value stored at the memory location a pointer holds.
•	Pointer → A variable that stores and manipulates memory addresses.






Conditional statements in Python and C++ are very similar.
Simple if
In Python, we write a simple if statement in the following way:
if condition:
    statement1
    statement2
    ...
In C++ this same pattern is simply written as:
if (condition) {
    statement1;
    statement2;
    ...
}
Once again you can see that in C++ the curly braces define a block rather than indentation. In C++ the parenthesis around the condition are required because if is technically a function that evaluates to true or false.
if else
The if-else statement in Python looks like this:
if condition:
    statement1
    statement2
    ...
else:
    statement1
    statement2
    ...
In C++ this is written as:
if (condition) {
    statement1;
    statement2;
    ...
} 
else {
    statement1;
    statement2;
    ...
}
elif
C++ does not have an elif pattern like Python. In C++ you can get the functionality of an elif statement by nesting if and else. Here is a simple example in both Python and C++.
code python:

    grade = 85
    if grade < 60:
        print('F')
    elif grade < 70:
        print('D')
    elif grade < 80:
        print('C')
    elif grade < 90:
        print('B')
    else:
        print('A')
In C++ we have a couple of ways to write this code cpp:
#include <iostream>
using namespace std;

int main() {
    int grade = 85;

    if (grade < 60) {
        cout << "F" << endl;
    } 
    else if (grade < 70) {
        cout << "D" << endl;
    } 
    else if (grade < 80) {
        cout << "C" << endl;
    } 
    else if (grade < 90) {
        cout << "B" << endl;
    } 
    else {
        cout << "A" << endl;
    }

    return 0;
}
We can get even closer to the elif statement by taking advantage of the C++ rule that a single statement does not need to be enclosed in curly braces. Since the if is the only statement used in each else we can get away with the following.
switch
C++ also supports a switch statement that acts something like the elif statement of Python under certain conditions because the statement takes cases and checks the validity of the case against the code. To write the grade program using a switch statement we would use the following.
code python:
grade = 85
tempgrade = grade // 10 

match tempgrade:
    case 10 | 9:  # 90-100
        print("A")
    case 8:  # 80-89
        print("B")
    case 7:  # 70-79
        print("C")
    case 6:  # 60-69
        print("D")
    case _:  # <60
        print("F")

code cpp:
#include <iostream>
using namespace std;

int main() {
    int grade = 85;
    int tempgrade = grade / 10;

    switch(tempgrade) {
        case 10:  // 100
        case 9:   // 90-99
            cout << "A" << endl;
            break;
        case 8:   // 80-89
            cout << "B" << endl;
            break;
        case 7:   // 70-79
            cout << "C" << endl;
            break;
        case 6:   // 60-69
            cout << "D" << endl;
            break;
        default:  // <60
            cout << "F" << endl;
    }

    return 0;
}

The switch statement is not used very often, and I recommend you do not use it! First, it is not as powerful as the else if model because the switch variable can only be compared for equality with an integer or enumerated constant. Second it is very easy to forget to put in the break statement. If the break statement is left out then then the next alternative will be automatically executed. For example if the grade was 95 and the break was omitted from the case 9: alternative then the program would print out both (A and B.)
Boolean Operators
{sub:boolean_operators}
The conditionals used in the if statement can be boolean variables, simple comparisons, and compound boolean expressions.
C++ also supports the boolean expression. condition ? trueValue : falseValue This expression can be used to test a condition as part of an assignment statement. For example a = a % 2 == 0 ? a*a : 3*x -1 In the previous assignment statement the expression a%2 ==0 is first checked. If it is true then a is assigned the value a * a if it is false then a is assigned the value of 3*x-1. Of course all of this could have been accomplished using a regular if else statement, but sometimes the convenience of a single statement is too much to resist.



# _ Used in Python 3.6 and later.
n = 0
while(n<1_000_000_000):
    n+=1
print(n)
// ' Used in cpp 14 and later.
#include <iostream>
#include <string>
using namespace std;

// Demonstrates how chars and strings cannot be directly compared.
int main() {
    string strvar = "b";
    char charvar = 'b';

    cout << ('b' == charvar) << endl;
    cout << ("b" == strvar) << endl;
    // cout << ('a' == "a") << endl; // will error!

    return 0;
}
Performance Comparison: Speed of Python vs. C++
python
import time

# Start the timer
start_time = time.time()

n = 0
while n < 1_000_000_000:
    n += 1

# Stop the timer
end_time = time.time()

# Calculate the duration
duration = end_time - start_time

# Output the result and the time taken
print(f"Final value of n: {n}") ==> Final value of n: 1/000/000/000
print(f"Time taken: {duration:.4f} seconds") ==> Time taken: 99.2185 seconds
cpp
#include <iostream>
#include <chrono> // Include the chrono library for timing

using namespace std;
using namespace std::chrono; // Use the chrono namespace for convenience

int main()
{
    // Start the timer
    auto start = high_resolution_clock::now();

    int n = 0;
    while (n < 1'000'000'000)
        n++;

    // Stop the timer
    auto stop = high_resolution_clock::now();

    // Calculate the duration
    auto duration = duration_cast<milliseconds>(stop - start);

    // Output the result and the time taken
    cout << "Final value of n: " << n << endl; ==>Final value of n: 1/000/000/000
    cout << "Time taken: " << duration.count() << " milliseconds" << endl; ==>Time taken: 2334 milliseconds

    return 0;
}
As we noted earlier, algorithms require two important control structures: iteration and selection. Both of these are supported by Python in various forms. The programmer can choose the statement that is most useful for the given circumstance.
For repeating a block of code, C++ provides a standard while and for constructs. The while construct repeats a body of code as long as a condition is true. For example.
code python:
counter = 1
while counter <= 5: 
    print("Hello, world")
    counter += 1  

code cpp:
int counter = 1;
while (counter <= 5) {        

    cout << "Hello, world" << endl;
    counter = counter + 1;
}

Console output:
Hello, world
Hello, world
Hello, world
Hello, world
Hello, world
prints out the phrase “Hello, world” five times. The condition on the while statement is evaluated at the start of each repetition. If the condition is true, the body of the statement will execute.
The while statement is a very general purpose iterative structure that we will use in a number of different algorithms. In many cases, a compound condition will control the iteration. A fragment such as
while ((counter <= 10) && (!done)) {
...
would cause the body of the statement to be executed only in the case where both parts of the condition are satisfied due to the and operator (&&). The value of the variable counter would need to be less than or equal to 10 and the value of the variable done would need to be false (not false is true) so that true and true results in true.
Here are some of the logical operators that are useful for true-false boolean statements in C++.
and          - &&

or           - ||

not equal to - !=

not          - !

greater than - >

less than    - <

greater than
or equal to  - >=

less than
or equal to  - <=
These are the same as we saw in earlier chapters.
#include <iostream>
using namespace std;

int main(){
    int counter = 0;
    while (counter <= 1) {
        cout << "Hello, world!" << endl;
    }
};




For Loops
Even though the while type of construct is very useful in a wide variety of situations, another iterative structure, the for statement, can be used to iterate across a range of values easily. A for statement allows us to write a loop that is executed a specific number of times.
code python:
for i in range(10):
    print(i, "hello world")

code cpp:
#include <iostream> 
using namespace std;

int main() {
    for (int i = 0; i < 10; i++) {
        cout << i << " hello world" << endl; 
    }
    return 0; 
}

In the example above, the hello world statement is executed 10 times. A common use of the for construct is to implement certain repetition over a range of values.
#include <iostream> using namespace std;
    // squares the numebers in range 5 
    // // ex. 0*0, 1*1, 2*2 ... 
    // int main() {
    //       for (int i=0; i<5; i++) 
    //          { cout << i*i << " "; 

    // return 0;

    }
The code will use cout five times. The value of the variable i will start at 0 and go through the full sequence of values 0,1,2,3,4. This value is then squared and printed.
code python:
for i in range(5):
    print(i * i, end=" ")  

code cpp:
#include <iostream>
using namespace std;

 // squares the numebers in range 5
 // ex. 0*0, 1*1, 2*2 ...
 int main() {
     for (int i=0; i<5; i++) {
         cout << i*i << " ";
     }

     return 0;
 }
example
#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric> // for iota
using namespace std;

// squares the numbers in range 5
// ex. 0*0, 1*1, 2*2 ...
int main() {
    vector<int> my_range(5);
    iota(my_range.begin(), my_range.end(), 0);
    for(auto i: my_range)
        cout << i*i << " ";

    return 0;
}
1.	Control Structures
2.	Summary
1.	Like Python C++ also supports the if-else conditional statements, and they behave the same way as they do in a Python program.
2.	Unlike Python, C++ does not support the use of the elif statement. However, you can get the functionality of an elif statement by nesting if and else statements in C++.
3.	C++ also supports a switch statement that acts something like the elif statement of Python under certain conditions.
4.	C++ supports the use of Boolean expressions in if-else statements.
1.	

Control Structures
2.	Glossary
Glossary
break
Terminates the current block of code and resumes the program outside of it.
case
A condition in a switch statement for a variable to be tested against.
conditional
A statement that tests whether a condition is true or false
loop
A series of instructions repeated infinitely or until a condition is met.
switch
A statement that tests a variable against possible conditions for it.
1.	


Arrays
2.	Array
•	Arrays
o	Number and character arrays
o	Range-for
o	Pointers
o	While loops
o	For loops
o	Do-while loops
o	Break and continue
o	Array decay and pointer arithmetic
o	Environment
o	The begin() and end() family
Number and character arrays
A C++ array can be described as a collection of entities of the same type and arranged contiguously in memory. C++ inherits its built-in array syntax from C, sometimes these are referred to as C-style arrays. Uniform initialization syntax can be used to assign the contents of an array at the point it is defined (and only at this point). This is called aggregate initialization using a braced initializer (the equals sign shown below is in fact optional):
int numbers[] = { 1, 2, 3, 4, 5 };
Notice that the type is int[] (“array of int”), however the square brackets bind to the variable name, in this case numbers, not to the type specifier, in this case int. The optional number between the square brackets (which must be a constant known at compile-time) is the length of the array; this is fixed at compile-time and cannot be changed at run-time. If no value is provided here then it is calculated from the number of elements which make up the initializer (in this case the value is 5). The array size must be at least as large as the initializer being assigned from, otherwise a compile-time error is produced. If the size of the array is given as greater than the number of elements in the initializer, the remaining elements are default-constructed (zeroized for the built-in types).
The array variable numbers is writable through subscripting syntax using square brackets [ and ]. The array index starts at zero ([0]) for the first element. Attempting to read or write beyond the last element is undefined behavior, as is use of negative indices.
numbers[4] = 6;       // ok, numbers[] is { 1, 2, 3, 4, 6 }
numbers[5] = 99;      // not ok, compiles but yields undefined behavior
auto i = numbers[0];  // ok, i is 1
auto j = numbers[-1]; // not ok, compiles but yields undefined behavior
A string literal can be thought of as simply an array of characters, thus a string literal can be used to initialize an array of char:
char name[] = "Dinah";
This type of array is modifiable, so individual letters can be changed using array indexing syntax. (Actually fact the variable contents are writable is not without overhead; the string literal used to initialize the array is stored in a read-only part of the executable binary and is copied into the newly-allocated array at run-time.) A terminating zero-byte is also added to the array, so the array length implicit inside the square brackets is 6, not 5.
A braced initializer can also be used with character literals as elements, so the same result could be achieved by using:
char name2[] = { 'D', 'i', 'n', 'a', 'h', '\0' );
This time the terminating zero-byte has to be explicitly specified, if it is desired; both name and name2 are safe to be put to streams such as cout as they each have this terminating zero-byte. A single element of each of these variables could also be output, and would produce the same output as a character literal:
cout << name << '\n'; // outputs "Dinah" followed by new-line
cout << name[0];      // outputs "D"
Due to the fact that the size of an array is known to the compiler, this size can be used in code. The Standard Library function templates std::size() and std::size_bytes() can be used to provide the number of array elements and amount of memory used, respectively. The value returned from either of these functions can be used in expressions declared with constexpr.
Here, size(name) would return 6, while size_bytes(numbers) would return 20, assuming 32-bit ints. Older variants of C++ only provided the built-in sizeof() operator, which returns the same as size_bytes().
Range-for
We’ve previously seen that string literals can be output using cout without concerning ourselves with the details. The built-in for command can be used over a range of values applying the same operation(s) to each one in turn. This type of for statement is known as a range-based for loop, or range-for for short.
A range-for statement can have two or three parts enclosed by parentheses. The initializer statement (the same as for if and switch statements) is the optional first part, and is followed, if present, with a semi-colon. Then follows the for-loop variable definition, which can be declared with either auto or with an explicit type, and with optional const (constant) and & (reference) or && (universal reference) semantics. Then a colon separates this from the expression to be iterated over, known as the range expression. This program demonstrates simple use of a two-part range-for (without an initializer):
// 05-range-for.cpp : print a string literal vertically

#include <iostream>
using namespace std;

int main() {
    for (auto c : "Dinah") {
        cout << "- " << c << '\n';
    }
}
Here the for-loop variable c is deduced (due to the use of auto) to be of type char, the type of a single element of the range expression "Dinah". The contents of the variable is actually a copy of a single element in the range expression; if auto& were used instead it would be a reference to a single element within the range expression. The for-loop variable is then sent to cout as a single character literal.
Experiment
•	Does this program produce any unwanted output? Find two different ways of fixing this.
•	Change auto to char and try to note any changes. Change this again to int. What is the output now?
•	Now change back to use of auto and try using the other types of string literal (recall the prefixes u8, u and U). Does the program still compile and produce the correct output? What about when non-UTF7 characters are used in the string literal?
•	Add an initializer statement of type bool and make the program output D,i,n,a,h using the same range expression. Hint: you might need to use if statements
•	Now declare a separate variable as an array of char and use this named variable as the range expression.
•	Declare c as a reference variable. Does the program still compile? What could be the use of this when using a writable range expression?
In fact, range-for loops can be used with any type of array or container which supports std::begin() and std::end(), not just built-in types. However, further discussion of creating your own types which can be iterated over in this way is beyond the scope of this Tutorial.
Pointers
We have learned that subscripting syntax can be used with string literals and built-in arrays. You may be surprised to learn that subscripting also works with pointers. So what exactly is a pointer in C++?
A pointer is a variable that holds a machine address, therefore on most modern machines it is a 64-bit value. Pointers can be const or point to const data, or both; they can also be typed or untyped (subscripting only works on typed pointers). In addition they can hold the value nullptr instead of a (hopefully valid) memory address.
Assigning a string literal directly to a variable declared with auto actually assigns a pointer to the first character of the (read-only) string literal. Thus the following two assignments are identical:
auto s1 = "Dinah";
const char *s2 = "Dinah";
In each case subscripting syntax can be used, in this case from zero up to five, and individual elements can be compared or output. Directly comparing the values of the two pointers, compares the memory addresses, not the value(s) they point to, as shown here:
if (s1[0] == s2[0]) { /*...*/ } // condition test evaluates to true
if (s1 == s2) { /*...*/ }       // condition test (probably) evaluates to false
                                // (your compiler may optimize the two data entities into one)
Pointer variables are defined using an asterisk in all cases (it is optional when using auto). An asterisk is also used to dereference a pointer, that is access the value it “points to”. The following program defines a variable i and a pointer p that points to it (that is p holds i’s machine address). The type of i is int while the type of p is int*. A variable j is used to hold user input:
// 05-pointer.cpp : write a variables value through a pointer

#include <iostream>
using namespace std;

int main() {
    int i{ -1 }, j{};
    int *p;          // define p as an int*
    p = &i;          // set p to address of i
    cout << "(1) p = " << p << ", *p = " << *p << ", i = " << i << '\n';
    cout << "Please enter an integer: ";
    cin >> j;
    *p = j;          // assign the value of j to the variable p points to
    cout << "(2) p = " << p << ", *p = " << *p << ", i = " << i << '\n';
}
Running this program produced the following output, with the input value of j being 10:
(1) p = 0x7ffd3082cf04, *p = -1, i = -1
Please enter an integer: 10
(2) p = 0x7ffd3082cf04, *p = 10, i = 10
In this program the definition int *p; makes p a pointer to an int. At this point in the program it has not been assigned to, and is therefore an uninitialized pointer. The syntax &i means address-of i (the memory address of any variable can be obtained by preceding it with an ampersand in this way) and this value is assigned to p. Be careful not to confuse this with the definition of a reference, where the ampersand is on the opposite side of the equals sign.
The value of the entity p points to can be output by sending *p to cout. Changing *p also changes i; this behavior might surprise you, it’s almost as if i has changed without permission. As can be seen from the output of this program, p has the same value throughout, while *p and i change together.
Experiment
•	Modify this program so that p is defined on the same line as i and j.
•	Now modify the program so the variable j is not needed. Is the output the same?
•	Now modify the program again so that p is initialized on the same line as i. The main() function should now comprise of just 5 lines.
While loops
We have tested for a condition being true or false at a single point during the program, using the if statement. Often, it is desired for an operation to continue for as long as a certain condition is met. The while statement begins a loop with a pre-condition test, where the body is only ever executed if the condition evalautes to true. The condition is written within parentheses and the test is done before the loop is entered, thus it is perfectly legal and possible for a while loop to execute zero times.
The following program shows a while loop being used to iterate over the contents of an array of char, which has been entered by the user, as long as the element pointed to by p is non-zero:
// 05-while.cpp : print a user-entered string vertically

#include <iostream>
using namespace std;

int main() {
    char str[20];
    cout << "Please enter a string (up to "
         << size(str) - 1 << " characters):\n";
    cin.getline(str, size(str));
    const char *p = str;
    while (*p) {
        cout << "- " << *p << '\n';
        ++p;
    }
}
A few new things to notice about this program.
The size of the array called str[] is set by an integer constant, and this value is needed twice more in the program where it is accessible as size(str), a compile-time value. An alternative way would be to use a constant or macro at each point the value is needed, and this is the only way to avoid repeated magic constants in older versions of C++ which did not provide std::size().
The function cin.getline() (actually the dot . indicates that getline is a member function of cin, more on these later) is called to read keyboard input into str[]. This reads input directly into the memory location provided by the first argument up to a maximum number of characters (including the zero terminator) as set by the second argument. A new-line character (‘\n’) is never stored and any extra input which doesn’t fit into str[] is saved for future calls to cin.
The pointer p is set to the first character of str[], and the type const char * specifies that we do not wish to modify it. In fact assigning an array to a (correctly typed) pointer is an implicit conversion, known as array decay because the size attribute is “lost”. This also occurs when calling a function using an array as an argument, to either an array or pointer parameter. (In the same manner as i and j for temporary int variables, p is a common name for a pointer.)
The dereferenced value *p is checked against zero by the while loop condition test, and if it is non-zero then it is sent to cout by the body of the while loop. The increment of p (actually a pre-increment, the one you should prefer given a choice) is necessary to prevent an infinite loop outputting the first character of str[]. This changes the value of p by one in order to point it towards the next character (of str[]), a process which repeats until the terminating zero-byte is reached. Importantly, str[] is left unchanged and remains able to be used again; this is the motivation for assigning str to a different (mutable) pointer variable p.
Experiment
•	Enter a blank line as input. Is there any output produced? Why is this?
•	Swap the lines starting cin.getline and const char *p. Does the program still compile? Why do you think this is?
•	Change the while loop to be a single line, by moving the ++ operator into the cout statement. Hint: you will have to use p++ instead of ++p; do you understand why?
•	Now remove the braces from the body of the while loop. Does the code still compile? What would happen if another line were added to the body of the loop?
For loops
A standard for loop is similar to a while loop in that it has a pre-condition test. A common historical use for for loops is to iterate over an array using subscript syntax, rather that pointers. A for loop has three parts enclosed within parentheses, any of which can be empty, each part separated by a semi-colon. The first part is an initializer, as in a three clause range-for loop. This typically initializes a single variable known as the loop counter, whose scope is the body of the for loop (only). The second part is the condition test, which functions exactly the same way as that in a while loop; if empty it evaluates to true, which causes an infinite loop. The third part is an iteration statement to be executed after each time the body of the loop has been executed.
The following program defines and assigns to an array of int called a, and outputs each element in turn (on the same line), by subscripting the array with loop counter i:
// 05-for.cpp : output an array using for

#include <iostream>
using namespace std;

int main() {
    int a[]{ 9, 8, 7, 6, 5, 4 };
    for (int i{ 0 }; i != 6; ++i) {
        cout << a[i] << ' ';
    }
    cout << '\n';
}
Output from this program:
9 8 7 6 5 4 
Notice that the loop counter i is initialized to zero and has this value on the first pass through the for loop. The test i != 6 is true exactly 6 times (with i having values in turn of: 0, 1, 2, 3, 4, 5); this matches all of the the valid array indices of a[]. Use of i != 6 in this way is considered better C++ programming style than i < 6, or even worse i <= 5 (neither of which is actually any safer in practice). This program produces trailing space in its output, which isn’t ideal, but we’ll ignore this defect for now. The last statement in main() outputs a newline, and being outside of the body of the loop is executed only once.
Experient
•	Change both the size of a[] and the number in the condition test to 10, without altering the braced initializer. What do you notice about the output? Can this be relied upon?
•	Now change the condition test to automatically track the size of the array. Hint: use size(a).
•	Rewrite the program to use a while loop instead of for. What similarities do you notice?
•	Write a program to accept five double’s as user input into a suitable array and then print them out on separate lines. Hint: use two (non-nested) for loops
•	Now write a program to output a countdown from 10 to 0 inclusive, printing Blastoff! at the end. Hint: use a suitable condition test and iteration statement with a for loop.
Loops in production code are often more difficult to decipher than the one shown above, partly because the simplest cases are handled by range-for. The following program has two loop counters, either of which could be tested in the condition test part of the for loop:
// 05-christmas.cpp : calculate total number of gifts from the popular song

#include <iostream>
using namespace std;

int main() {
    int gifts{ 0 };
    for (int i{ 1 }, j{ 12 }; i <= 12; ++i, --j) {
        gifts += i * j;
    }
    cout << gifts << " gifts in total.\n";
}
A few things to note about this program:
•	The variable gifts is defined and initialized outside of the for loop and is able to be referenced after the loop has completed.
•	There are two variables defined and initialized in the loop initializer, therefore there is no clear distinction as to which, if either, is the loop counter.
•	The construct ++i, --j uses the sequencing operator (comma) to sneak two operations in where only a single statement is allowed. This use of comma is rare; another possible use is in ternary expressions.
•	The add-assign operator (+=) is used as a shorthand for an assignment to self followed by an addition. It is often used in C++, as well as other operator-assign expressions.
Experiment
•	Find two different variants of the condition test (i <= 12) that continue to work correctly.
•	Find a way to dispense with the variable j. Consider whether this version is clearer to understand.
Do-while loops
A do-while loop is unique in having a post-condition test; thus the loop body is guaranteed to execute at least once. The loop begins with the do keyword followed immediately by the loop body (which would usually be delimited by braces). The loop ends with the while keyword followed by the loop post-condition test in parentheses and then a (mandatory) trailing semi-colon.
Do-while loops are similar to “repeat-until” loops of other languages, except that the post-condition test is logically inverted. Use of do and while has been criticised in the past, mainly because the indentation of the body of the loop is visually misleading; it is always executed but could be interpreted as not being so from a casual glance. A better result can usually be achieved using a while loop and some duplication of code.
The following program asks for input from the user repeatedly until the input provided is valid:
// 05-do-while.cpp : use of post-condition loop to validate user input

#include <iostream>
using namespace std;

int main() {
    int i{};
    do {
        cout << "Please enter a negative number: ";
        cin >> i;
    } while (i >= 0);
    cout << "You entered: " << i << '\n';
}
The variable i is defined before the loop, so it is still in scope after the loop completes. The do-while loop then repeats indefinitely until a negative number has been entered. To provide a comparison, this is an exactly equivalent program, written with a regular while loop instead:
// 05-not-do-while.cpp : alternative to post-condition loop

#include <iostream>
using namespace std;

int main() {
    int i{};
    cout << "Please enter a negative number: ";
    cin >> i;
    while (i >= 0) {
        cout << "Please enter a negative number: ";
        cin >> i;
    }
    cout << "You entered: " << i << '\n';
}
Notice that this pre-condition test (after the while keyword) is identical to the previously used post-condition test. Also, the regular while loop version offers the opportunity for an addition message such as "Invalid input! Please try again: " to be printed in order to aid the user should they get the first input wrong.
Experiment
•	Write a program to output a count-down from a user-entered positive integer down to zero using two do-while loops.
Break and continue
All of the loop constructs we have met so far have repeated predictably so long as a condition is met (either a boolean condition with while, for and do-while, or until the range expression had been iterated over fully in the case of range-for).
Similar to its use with switch, break allows us to break out of a loop early; typically it is used within an if clause. When encountering a break statement, control flow jumps immediately to the first statement outside of the loop body, which causes an early exit from the loop into its immediately enclosing scope.
The continue keyword is used to jump back to the beginning of the loop, again it is typically used within an if clause. When encountering continue in a while loop, control flow returns to the condition test. With regular for the same happens, but the iteration statement is executed too. For do-while loops control flow jumps to the do statement, while for range-for the for-loop variable gets the value of the next element of the range expression.
In the case of nested loops, use of break may not operate as required as it only breaks out of the innermost loop. In this case a goto statement inside the loop, and a target label after the end the outermost loop can be used, although this is very rarely needed.
The following program shows break and continue operating in what would otherwise be an infinite loop:
// 05-break-continue.cpp : use of control flow commands in loop

#include <iostream>
using namespace std;

int main() {
    for (;;) {
        int i{};
        cout << "Please enter a positive number (zero to quit): ";
        cin >> i;
        if (i == 0) {
            break;
        }
        if (i < 0) {
            continue;
        }
        cout << "You entered: " << i << '\n';
    }
    cout << "Program ended\n";
}
Notice that no output is produced when entering a negative number, and that the only way to quit the program is to enter 0. The for (;;) loop (read as “forever”) iterates repeatedly because the empty condition test always evaluates to true, as mentioned previously.
Experiment
•	Write a program which uses a regular for loop with an empty condition test, and an increment operator as the iteration expresssion, which outputs all the even numbers between zero and 20 (inclusive)
•	Write a program which asks for a positive integer, and outputs all positive even numbers between zero and this number (inclusive, if the input is even).
Array decay and pointer arithmetic
It is possible for a function to accept built-in array as a parameter, however any size information previously known to the compiler is lost. Therefore there is no advantage in declaring the parameter as an array type, as opposed to a pointer type. The following program demonstrates two functions which are equivalent:
// 05-array-decay.cpp : demonstrate equivalence of pointer vs array parameters

#include <iostream>
using namespace std;

void print_arr(const char s[]) {
    while (*s) {
        cout << *s++;
    }
    cout << '\n';
}

void print_ptr(const char *s) {
    while (*s) {
        cout << *s++;
    }
    cout << '\n';
}

int main() {
    print_arr("Hello");
    print_ptr("World");
}
A couple of things to note about this program:
As a constant string literal is passed, both functions need the parameter to be qualified with const. This means that the variable *s cannot modify what it points to, although it can itself be modified (for example, by being incremented as shown here). It is possible for the pointer to be non-modifiable too, by utilizing a second const as in: const char * const s.
The “array” variable accepted by print_arr() is able to be dereferenced and incremented in exactly the same way as the pointer accepted by print_ptr(). Once either has been modified, the original reference is lost; notice that the bodies of both functions are identical.
It should be clear that when passing an array to a function, only a pointer to the first element is in fact passed. Thus it is similar in concept to pass-by-reference, that is a function which modifies an array passed to it also modifies the same entity as visible in the calling function.
Experiment
•	Remove the const qualifiers and modify main() so that the program still compiles. Hint: use built-in arrays instead of string literals.
•	Now try to modify the first letter within either function. Does this change the array within main()?
Should the length of an array be needed in the callee function, then this needs to be passed as a separate parameter. Both pointer and array parameters can be indexed using either square brackets or pointer arithmetic, as shown in this example program:
// 05-pointer-index.cpp : demonstrate array indexing and pointer arithmetic

#include <iostream>
using namespace std;

void print_arr(const char s[], size_t n) {
    for (int i = 0; i != n; ++i) {
        cout << s[i];
    }
}

void print_ptr(const char *s, size_t n) {
    for (int i = 0; i != n; ++i) {
        cout << *(s + i);
    }
}

int main() {
    print_arr("Hello, ", 7);
    print_ptr("World!", 6);
    cout << '\n';
}
Experiment
•	What happens if the length argument passed to the function is too small? Or too large?
•	Swap the bodies of the two functions over. Does the program still compile?
•	Add a second const qualifier to s in print_ptr(). Does the program still compile? Does this surprise you?
It is important to understand that there is no difference between array[0] and *array, nor between array[n] and *(array + n). Pointer arithmetic works by adding n times sizeof element to the array or pointer variable, which itself is a machine address. (The only type of pointer that does not support this is void *.)
Environment
We have met the concept of the return value of main() being passed back to the calling environment. A different definition of main() accepts arguments from the calling environment, as a pointer to a list of pointers to string literals, as well as the length of this list. Of course, you are free to name these variables how you wish, but by convention they are called argv and argc.
The following program prints out all of the arguments it is called with at run-time:
// 05-args.cpp : print out all arguments

#include <iostream>
using namespace std;

int main(int argc, char *argv[]) {
    for (int i{ 0 }; i != argc; ++i) {
        cout << "Argument " << i << ": " << argv[i] << '\n';
    }
}
A few things to note about this program:
•	A range-for loop cannot be used here, as argv[] contains no size information within main() (array decay).
•	The second parameter can instead be declared as char **argv with no change in meaning.
Each string literal is accessed as argv[N], the first character of which would be argv[N][0]. The memory holding the string literals should be regarded as read-only. (It is possible, and common, to declare argc and argv as const.)
The string literal argv[0] is the name of the program as called when run, while argv[argc] is always a null pointer.
Experiment
•	Run the program with no arguments. Is there any output? What is the value of argc?
•	Now try multiple arguments inside double quotes ("). How are these handled?
•	Now try options beginning with -, -- or /. Could you construct a program which recognizes these as run-time option switches?
The begin() and end() family
We have seen the traversal of an array by comparing a pointer against zero (as you will recall a string literal is a read-only zero-terminated array of char) using a while loop, and have iterated over an array using a for loop and index variable with array syntax, and have also used range-for. There is another way which does not require the use of a special sentinel value at the end of the array, nor a loop counter. It does, however, require the use of pointers and comparison of addresses. (In fact, this is how range-for operates “under the hood”.)
The following program outputs a list of integers stored within an array:
// 05-begin-end.cpp : demostration of the use of begin() and end()

#include <iostream>
using namespace std;

int main() {
    int numbers[] = { 3, 4, 1, 5, 6, 2 };
    for (auto p = begin(numbers); p != end(numbers); ++p) {
        cout << "- " << *p << '\n';
    }
}
A couple of things to note about this program:
•	The for-loop is not range-for, however it almost reads like English.
•	There is no loop counter, only the pointer p, which is dereferenced to provide a single element for output.
Experiment
•	Change the type of numbers[] to double. Is this the only change needed? Add some fractional values to the array. Do they print out correctly? What does this tell you about the preservation of type information in pointers?
•	Rewrite the for-loop without using auto, begin() or end(). Hint: don’t change the body, and use double* in the initialization and numbers + size(numbers) in the condition test.
In fact, begin() and end() return pointer values for built-in arrays, these pointers actually contain the address of the first element and the address of “one past the last” element. When referencing arrays which are constant, cbegin() and cend() can be used, which return const pointers. The family is complemented with variants which access a “reversed” array.
The following table lists all eight members of the begin()/end() family, where array[] is the name of a built-in array with elements of any type, and N is size(array) (the number of elements). Note that &array[N] and &array[-1] are legal pointer values, but they must never be dereferenced.
Function name	Index Syntax	Pointer Syntax
begin(), cbegin()	&array[0]	array
end(), cend()	&array[N]	(array + N)
rbegin(), crbegin()	&array[N-1]	(array + N - 1)
rend(), crend()	&array[-1]	(array - 1)
Experiment
•	Print out numbers[] backwards. Is the use of ++p still correct? Does this surprise you? Hint: use rbegin() and rend().
•	Now try to fill numbers[] with all 1s. What error message do you get when using cbegin()/cend()?
•	Now modify the program so that only the last element of the array is printed out, whatever size the array is.




Defining C++ Functions
In general, we can hide the details of any computation by defining a function. A function definition requires a name, a group of parameters, a return type, and a body. It may either return a variable, value, or nothing (specified by the keyword void). For example, the simple function defined below returns an integer which is the double of the value you pass into it.
#include <iostream>
using namespace std;

// function that multiplies a number by 2
    int timesTwo(int num) {
    /* return type int which indicates
       that an integer is being returned */
    return num*2;
}

int main() {
    /* return type int which indicates that
       an integer is being returned */
    cout<<timesTwo(5)<<endl;

    return 0;
}
The syntax for this function definition includes the name, timesTwo, and a parenthesized list of formal parameters and their types. For this function an int named num is the only formal parameter, which suggests that timesTwo needs only one piece of data to do its work. The details, hidden “inside the box,” simply compute the result of num*2 and return it. We can invoke or call the timesTwo function by asking the C++ to evaluate it, passing an actual parameter value, in this case, 3. Note that the call to timesTwo returns an integer that can in turn be passed to another invocation.
Let us look at a similar function.
example
// Create a function
void myFunction() {
  cout << "I just got executed!";
}

int main() {
  myFunction(); // call the function
  return 0;
}

// Outputs "I just got executed!"
void myFunction() {
  cout << "I just got executed!\n";
}

int main() {
  myFunction();
  myFunction();
  myFunction();
  return 0;
}

// I just got executed!
// I just got executed!
// I just got executed!
#include <iostream>
using namespace std;

int getNumber() {
    return 10;
}

int main() {
    cout << getNumber(); // 10
    return 0;
}

#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    cout << add(3, 5); //8
    return 0;
}
#include <iostream>
using namespace std;

bool isEven(int n) {
    return n % 2 == 0;
}

int main() {
    cout << isEven(4); //1
    return 0;
}

#include <iostream>
using namespace std;

void printText(string text) {
    cout << text << endl;
}

int main() {
    printText("Hello");
    return 0;
}

#include <iostream>
using namespace std;

string concatStrings(string s1, string s2) {
    return s1 + s2;
}

int main() {
    cout << concatStrings("Hello", " World!"); // Hello World!
    return 0;
}
#include <iostream>
using namespace std;

bool alwaysTrue() {
    return true;
}
int main() {
    cout << alwaysTrue(); // 1
    return 0;
}
#include <iostream>
using namespace std;

bool isPositive(int n) {
    return n > 0;
}

int main() {
    cout << isPositive(10);  // 1 
                                  //=>10
    cout << isPositive(-5);  // 0 
    return 0;
}

#include <iostream>
using namespace std;

// function that multiplies a number by 2
// except it does not anything it only outputs to the console
void timesTwoVoid(int num) {
  /* return type void which indicates
     that an nothing is being returned */
  cout<< num*2<<endl;
}

int main() {
    /* return type int which indicates that
       an integer is being returned */
    timesTwoVoid(5);

    return 0;
}
The timesTwoVoid function behaves very similarly to timesTwo. However, there is one key difference between them. Instead of the int in timesTwo, timesTwoVoid has a void in front of its function definition. Unlike timesTwo, timesTwoVoid is a non-fruitful function meaning it does not return a value even though it can still print something out.
We could go a step further and implement our own square root function by using a well-known technique called “Newton’s Method.” Newton’s Method for approximating square roots performs an iterative computation that converges on the correct value. The equation $newguess = \frac {1}{2} * (oldguess + \frac {n}{oldguess})$ takes a value $n$ and repeatedly guesses the square root by making each $newguess$ the $oldguess$ in the subsequent iteration. The initial guess used here is $\frac {n}{2}$. Listing 1 <lst_root>{.interpreted-text role=”ref”} shows a function definition that accepts a value $n$ and returns the square root of $n$ after making 20 guesses. Again, the details of Newton’s Method are hidden inside the function definition and the user does not have to know anything about the implementation to use the function for its intended purpose. Listing 1 <lst_root>{.interpreted-text role=”ref”} also shows the use of the // characters as a comment marker. Any characters that follow the // on a line are ignored.
#include <iostream>
using namespace std;

// Function to calculate the sum of digits of a number
int sumOfDigits(int n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10; // Get the last digit and add it to sum
        n /= 10; // Remove the last digit
    }
    return sum;
}

int main() {
    int num;
    
    // Taking input from the user
    cout << "Enter a number: ";
    cin >> num;

    // Calling the function to calculate the sum of digits
    int result = sumOfDigits(num);
    
    // Displaying the result
    cout << "Sum of digits: " << result << endl;
    
    return 0;
}


Function Call Mechanism
Mechanism of Function Calls
Parameter Passing: by Value versus by Reference
In all of the functions we have written thus far, we have used a function calling mechanism called pass by value. Calling a function by value involves copying the contents of the arguments into the memory locations of the corresponding formal parameters. If the function changes the values of the parameters, the original contents in the memory referenced by the arguments of the calling function do not change.
Consider the following two function definitions:
void functionExample( int inputVar ) { /*return type void which indicates that
                                         nothing is being returned*/
    int nextVar = inputVar * 2;
    inputVar = 4;

    cout << "nextVar = " << nextVar << " inputVar = " << inputVar;
}

void callingFunction() { /*return type void which indicates
                             that nothing is being returned*/
    int myVar = 10;

    functionExample( myVar );
    cout << "myVar = " << myVar;
}
When the function callingFunction() executes, it calls functionExample(...) with the variable myVar having the value 10. Within functionExample(...), the value of 10 is copied from myVar to the formal parameter inputVar, so the value of nextVar is 10x2, or
1.	The next statement changes the contents of inputVar to 4, so the cout statement within this function produces the output:
nextVar = 20 inputVar = 4
Notice what happens when functionExample(...) ends and execution returns to callingFunction(). The contents of myVar is still the same, as the location for myVar differs from where inputVar is stored. Thus, myVar still has the value 10, and the cout statement after the function call will produce the output:
myVar = 10
In other words, any changes to the variables are local to the function, which is exactly what we want.
________________________________________
However, there is a problem.
We have seen examples of C++ functions that return no value or a single value. How about when we want the function to return more than one value? We need another function calling mechanism called pass by reference. When using this mechanism, the actual location in memory referenced by the arguments are sent rather than the values in that location. To let the compiler know that you intend to use pass by reference, you attach an "&" to the end of the type name in the formal parameter list in the function declaration and header. When you do this, any changes to the values of the parameters will change the value of the arguments as well.
An example of a function where this is useful is a function that takes two values as input and swaps their order. Consider the following program fragment of a function called swap_values(...) that swaps its two inputs and the main() function that calls swap_values(...).
#include <iostream>
using namespace std;

// swap_values() function definition
// Interchanges the values located by variable1 and variable2.

// Notice that this function does not return anything!
void swap_values(int &variable1, int &variable2) {
    int temp;           // temporary storage for swap

    temp = variable1;
    variable1 = variable2;
    variable2 = temp;
}

int main( ) {
    int first_num, second_num;
    first_num = 7;
    second_num = 8;

    cout << "Two numbers before swap function: 1) " << first_num << " 2) " << second_num << endl;
    swap_values(first_num, second_num);
    cout << "The numbers after swap function: 1) " << first_num << " 2) " << second_num;

    return 0;
}
For this program Swap Inputs <lst_swap_inputs>{.interpreted-text role=”ref”} to reverse the order of the integers the users types in, the function swap_values(...) must be able to change the values of the arguments. Try removing one or both of the "&" 's in this code to see what happens.
________________________________________
Arrays as Parameters in Functions
An array is a collection data type that is the ancestor of the Python list. We will discuss arrays in more detail in the next chapter. Functions can be used with array parameters to maintain a structured design. However, a formal parameter for an array is neither a call-by-value nor a call-by-reference, but a new type of parameter pass called an array parameter. In a function definition, an array parameter looks like a pass-by-value parameter because there is no ampersand symbol (&), but the variable name is instead followed by a set of square brackets ([ and ]).
The following example function returns the average hours worked over the array of integers (note that we need to also pass in the number of elements in that array because the array parameter list[] does not include that information):
double average( int list[], int length ) {
     // It is correct syntax to omit the array length on the array itself.
    double total = 0;
     //return type double which indicates that a decimal is being returned
    int count;
    for( count = 0; count < length; count++ ) {
        total += double(list[count]);
    };
    return (total / length);
}
Array parameters look like pass by value, but they are effectively similar to pass by reference parameters. When they execute, the functions with these parameters do not make private copies of the arrays. Instead, the reference is passed to reduce the impact on memory. Arrays can therefore always be permanently changed when passed as arguments to functions.
After a call to the following function, each element in the third array argument is equal to the sum of the corresponding two elements in the first and second arguments:
void add_lists( const int first[], const int second[], int total[], int length ) {
    //return type void which indicates that nothing is returned
    int count;
    for( count = 0; count < length; count++ ) {
        total[count] = first[count] + second[count];
};}
Upon further examination, we can see that the first two arrays do not change values. To prevent ourselves from accidentally modifying any of these arrays, we can add the modifier const in the function head:
void add_lists( const int first[], const int second[], int total[], int length ) {
    //return type void which indicates that nothing is returned
    int count;
    for( count = 0; count < length; count++ ) {
        total[count] = first[count] + second[count];
};}
These changes would ensure that the compiler will then not accept any statements within the function's definition that potentially modify the elements of the arrays first or second.
Function Overloading
Function overloading is the ability to create multiple functions with identical names but different implementations. Not all languages support function overloading. Python does not, for example.
In C++ programming, two or more functions can have same name when they can be distinguished by the parameters. Hence, C++ allows function overloading when either the data types of the parameters differ or the number of parameters differ.
Overloading is a nice feature of the C++ language. Python does not offer function overloading, so accomplishing the same task in Python requires a different technique.
See the following example where an optional parameter is used to accomplish the same task.
// demonstrates how function overloading works
// by changing the parameters on the inputs.
#include <iostream>
using namespace std;

void myfunct(int n) {
     cout << "1 parameter: " << n <<endl;
}

void myfunct(int n, int m) {
     cout << "2 parameters: " << n;
     cout << " and " << m <<endl;
}

int main() {

    myfunct(4);
    myfunct(5, 6);
    myfunct(100);

    return 0;
}
Self Check
Here's a self check that really covers everything so far. You may have heard of the infinite monkey theorem? The theorem states that a monkey hitting keys at random on a typewriter keyboard for an infinite amount of time will almost surely type a given text, such as the complete works of William Shakespeare. Well, suppose we replace a monkey with a C++ function. How long do you think it would take for a C++ function to generate just one sentence of Shakespeare? The sentence we'll shoot for is: "methinks it is like a weasel"
You're not going to want to run this one in the browser, so fire up your favorite C++ IDE. The way we'll simulate this is to write a function that generates a string that is 28 characters long by choosing random letters from the 26 letters in the alphabet plus the space. We'll write another function that will score each generated string by comparing the randomly generated string to the goal. Hint: You will need to import the <random> library for this.
A third function will repeatedly call generate and score, then if 100% of the letters are correct we are done. If the letters are not correct then we will generate a whole new string. To make it easier to follow your program's progress this third function should print out the best string generated so far and its score every 1000 tries.
Self Check Challenge
See if you can improve upon the program in the self check by keeping letters that are correct and only modifying one character in the best string so far. This is a type of algorithm in the class of 'hill climbing' algorithms, that is we only keep the result if it is better than the previous one.
1.	




Functions
2.	pointer
Pointers
A C++ pointer is a variable that stores a memory address and can be used to indirectly access data stored at that memory location.
We know that variables in a computer program are used to label data with a descriptive identifier so that the data can be accessed and used by that computer program.
Let’s look at some examples of storing an integer in Python and C++.
In Python every single thing is stored as an object. Hence, a Python variable is actually a reference to an object that is stored in memory. Hence, each Python variable requires two memory locations: one to store the reference, and the other to store the variable value itself in an object.
In C++ the value of each variable is stored directly in memory without the need for either a reference or an object. This makes access faster, but it is one of the reasons we need to declare each variable because different types take differing amounts of space in memory!
The following code declares a variable called varN that has in it a value of 100:
// Python reference for a single integer value
varN = 100
// C++ variable declaration and assignment of an integer value
    int varN = 100;

In C++ the results of running this code will look like the diagram below:
In each case, when we want to output the value to the console, we use the variable name to do so.
But, we can also identify the memory location of the variable by its address. In both Python and C++, this address may change each time the program is run. In C++, the address will always look odd because it will be the actual memory address written in a hexadecimal code which is a base 16 code like 0x7ffd93f25244. In Python it is implementation dependent, it is sometimes a hexadecimal code and sometimes just a count or another way to reference the address.
In Python we use id to reference the address, while in C++ we use the address-of operator, &.
Memory addresses
python
# Outputs the value & memory address of
# variable titled varN.
def main():
    varN = 101;
    print(varN)
    print(id(varN)) # ID function returns the memory address in Python.

main()
C++
#include <iostream>
using namespace std;

// outputs the value of a variable
// as well as the memory address in C++.
int main(){
    int varN = 101;
    cout << varN << endl;
    cout << &varN << endl; //outputs the memory address of variable varN
    return 0;
}
In both Python and C++, variables are stored in memory locations which are dependent upon the run itself. If you repeatedly run the above code in either C++ or Python, you may see the location change.
As suggested above, in Python, it is impossible to store a variable directly. Instead, we must use a variable name and a reference to the data object. (Hence the arrow in the image.) In C++, variables store values directly, because they are faster to reference.
References are slower, but they are sometimes useful. If in C++, we want to create an analogous reference to a memory location, we must use a special data type called a pointer.
Pointer Syntax
When declaring a pointer in C++ that will “point” to the memory address of some data type, you will use the same rules of declaring variables and data types. The key difference is that there must be an asterisk (*) between the data type and the identifier.
variableType *identifier; // syntax to declare a C++ pointer
int *ptrx; // example of a C++ pointer to an integer
White space in C++ generally does not matter, so the following pointer declarations are identical:
SOMETYPE *variablename; // preferable
SOMETYPE * variablename;
SOMETYPE* variablename;
However, the first declaration is preferable because it is clearer to the programmer that the variable is in fact a pointer because the asterisk is closer to the variable name.
2.5.1.1. The address-of operator, &
Now that we know how to declare pointers, how do we give them the address of where the value is going to be stored? One way to do this is to have a pointer refer to another variable by using the address-of operator, which is denoted by the ampersand symbol, &. The address-of operator & does exactly what it indicates, namely it returns the address.
The syntax is shown below, where varN stores the value, and ptrN stores the address of where varN is located:
variableType varN;  // a variable to hold the value
variableType *ptrN = &varN;  // a variable pointing to the address of varN
Keep in mind that when declaring a C++ pointer, the pointer needs to reference the same type as the variable or constant to which it points.
Expanding on the example above where varN has the value of 9.
//variable declaration for a single integer value
int varN = 9;
int *ptrN;
ptrN = &varN;
The results of running this C++ code will look like the diagram below.
Accessing Values from Pointers
Once you have a C++ pointer, you use the asterisk before the pointer variable to dereference the pointer, which means go to the location pointed at by the pointer.
In other words, varN and *ptrN (note the asterisk in front) reference the same value in the code above.
Let’s extend the example above to output the value of a variable and its address in memory:
#include <iostream>
using namespace std;

// Demonstrates what happens when you dereference a pointer
int main() {
    int varN = 9;
    int *ptrN = &varN; // ptrN points to varN address

    cout << "varN value: " << varN << endl;
    cout << "varN location: " << ptrN << endl;
    cout << "dereference ptrN: " << *ptrN << endl;

    return 0;
}
Multiple Choice: If the lines (varN = 50;) and (cout << *ptrN << endl;) were inserted into line 7-8, what would it output?
•	Answer A: varPntr: 9
•	Answer B: varPntr: 50
•	Answer C: varPntr: 150
•	Answer D: 0x7ffeb9ce053c
•	Answer E: none of the above
Correct Answer: B
Feedback:
•	A: Not quite, the variable varN no longer equals 100 past line 7!
•	B: Right!
•	C: No, the values do not add together!
•	D: We are dereferencing the pointer, so you would not get the address of varN. Try again!
•	E: One of the above is indeed correct.
Warning: What happens if you forget the ampersand when assigning a value to a pointer?
If you forget the ampersand (&) when assigning a value to a pointer, the pointer will incorrectly store the value of varN (such as 50 in the example) as an address, which can lead to undefined behavior. The pointer would point to some arbitrary memory location, causing the program to fail or produce unexpected results.
cpp
#include <iostream>
using namespace std;

int main() {
    int varN = 100;
    int *ptrN = varN; // Note no ampersand,
    // ptrN now refers to memory position 100,
    // whatever happens to be there!
    // You might get an error or you might not!

    cout << "varN value: " << varN << endl;
    cout << "ptrN location: " << ptrN << endl;
    cout << "ptrN points to varN: " << endl;
    cout << "dereference ptrN: " << *ptrN << endl;

    return 0;
}
This is BAD, BAD, BAD!
If your compiler does not catch that error (the one for this class may), the first cout instruction outputs
After changing *ptrN, varN now has: 50
which is expected because you changed where ptrN is pointing to and NOT the contents of where it is pointing.
The second cout instruction is a disaster because:
1.	You don’t know what is stored in location 100 in memory, and
2.	That location is outside of your segment (area in memory reserved for your program), so the operating system will jump in with a message about a “segmentation fault”. Although such an error message looks bad, a “seg fault” is in fact a helpful error because unlike the elusive logical errors, the reason is fairly localized.
The null pointer
Like None in Python, the null pointer (nullptr) in C++ points to nothing. Older editions of C++ also used NULL (all caps) or 0, but we will use the keyword nullptr because the compiler can do better error handling with the keyword. The null pointer is often used in conditions and/or in logical operations.
The following example demonstrates how the null pointer works. The variable ptrx initially has the address of x when it is declared. On the first iteration of the loop, it is assigned the value of nullptr, which evaluates to a false value; thereby ending the loop:
#include <iostream>
using namespace std;

// Shows the use of a Null pointer to represent "nothing".
int main() {
    int x = 12345;
    int *ptrx = &x;

    while (ptrx) {
        cout << "Pointer ptrx points to " << ptrx << endl;
        ptrx = nullptr;
    }

    cout << "Pointer ptrx points to nothing!\n";
}
Helpful Tip: The null pointer becomes very useful when you must test the state of a pointer, such as whether the assignment to an address is valid or not.
1.	


Functions
2.	Summary
1.	Like Python, C++ supports the use of functions.
2.	In C++, a function definition requires a name, a group of parameters, a return type, and a body.
3.	Non-fruitful functions in C++ must contain the keyword void in its function definition.
4.	You can pass variables by value as well as by reference in C++ functions. Passing by reference utilizes the use of pointers.
5.	Pass by reference is useful when you require a function to return multiple variables.
6.	To pass an array to a function you need to use an array parameter. The array parameter is denoted by the array variable name followed by set of square brackets ([ and ]).
1.	

Functions
2.	Glossary
Glossary
::: {.glossary}
argument
the data passed to parameter.
const
keyword that makes a variable or value constant and unchanging.
function
a section of code that performs a procedure and is usually named.
overloading
specifying more than one definition for the same function name within the same scope.
parameter
a variable in a function or method definition that accepts data passed from an argument.
pointer
a value that indicates a place in a computer’s memory.
void
Keyword indicating a function has no return value. :::
Matching
::: {.dragndrop feedback=”Feedback shows incorrect matches.” match_1=”argument|||Data passed to parameter.” match_2=”const|||indicates a variable or value is unchanging.” match_3=”function ||| Section of code that performs a procedure and usually is named meaningfully.” match_4=”overloading|||Specifying more than one definition for the same function name.” match_5=”parameter|||Variable in a function or method definition that accepts data passed from an argument.” match_6=”reference|||Value that indicates an address in a computer’s memory.” match_7=”void|||indicates a function has no return value.”} matching_Functions
Drag each glossary term to its' corresponding definition. :::
1.	


Collection Data Types
2.	Vectors
Vectors are much more similar to Python lists than arrays are. Vectors use a dynamically allocated array to store their elements, so they can change size, and they have other friendly features as well. Because they use a dynamically allocated array, they use contiguous storage locations which means that their elements can be accessed and traversed, and they can also be accessed randomly using indexes. However, vectors are dynamically sized, so their size can change automatically. A new element can be inserted into or deleted from any part of a vector, and automatic reallocation for other existing items in the vector will be applied. Unlike Python lists, vectors are homogeneous, so every element in the vector must be of the same type.
Vectors are a class that is available through a library called the Standard Template Library (STL), and one uses a < > notation to indicate the data type of the elements. In order to use vectors, One needs to include the vector library.
#include <vector>
Common C++ Vector Operators
Vector Operation	Use	Explanation
access	myvector[i]	access value of element at index i
=	myvector[i]=value	assign value to element at index i
push_back	myvect.push_back(item)	Appends item to the far end of the vector
pop_back	myvect.pop_back()	Deletes last item (from far end) of the vector
insert	myvect.insert(i, item)	Inserts an item at index i
erase	myvect.erase(i)	Erases an element from index i
size	myvect.size()	Returns the actual size used by elements
capacity	myvect.capacity()	Returns the size of allocated storage capacity
reserve	myvect.reserve(amount)	Request a change in capacity to amount
A very common programming task is to grow a vector using the push_back() method to append to the vector as we see in the next example. Because vectors can change size, vectors typically allocate some extra storage to accommodate for possible growth. Thus the vector typically has an actual capacity greater than the storage size strictly needed to contain its elements.
Iterating through Vectors
When iterating vectors, you must first find the length of your container. You can simply call the .length() function. For arrays, the number of elements can be found by getting the size in memory of the array by using the sizeof() function, and then dividing it by the size of the first element of the array using the same sizeof() function. Because all elements in C++ arrays are the same type, they take the same amount of space and that can be used to find the number of elements the Array contains!
#include <iostream>
using namespace std;

int main() {
    int nums[] = {1,3,6,2,5};
    //Divide the size of the array (in bytes) by the size of a single element (in bytes)
    // to get the total number of elements in the array.
    int numsSize = sizeof(nums)/sizeof(nums[0]); // Get size of the nums array

    for (int index=0; index<numsSize; index++) {
        cout << nums[index] << endl;
    }


   // Simpler Implementation that may only work in
   // Newer versions of C++

   // for (int item:nums) {
   //     cout << item << endl;
   // }

     return 0;
}
An optional secondary version of the for loop has been commented out of the above code. You can try running this in your version of C++ to see if it works, but in some older versions of C++, such as C++98, it does not.
The above loop assigns the variable index to be each successive value from 0 to numsSize. Then, the value at that index in the array is printed to the console.
Matching

// function that uses a vector to square
// every number from 0 to 49
// uses the reserve operation to save space in memory
#include <iostream>
#include <vector>
using namespace std;

int main(){

    vector<int> intvector;
    intvector.reserve(50);

    for (int i=0; i<50; i++){
        intvector.push_back(i*i);
        cout << intvector[i] << endl;
    }
    return 0;
}
In the above example, the use of reserve was optional. However, it is a good idea to use it before growing a vector in this way because it will save time. Because vectors are stored in underlying arrays which require contiguous memory, every time the vector's size gets too large for the capacity, the entire vector must be moved to a larger location in memory, and all that copying takes time. In a typical implementation, the capacity is doubled each time. as in the example that follows.
// function that uses a vector to square
// every number from 0 to 49
// and does not use reserve.
// shows amount of space used
#include <iostream>
#include <vector>
using namespace std;

int main(){

    vector<int> intvector;
    // without intvector.reserve(50);

    for (int i=0; i<50; i++){
        intvector.push_back(i*i);
        cout << intvector[i] << endl;
        cout << "capacity: " << intvector.capacity() << endl;
    }
    return 0;
}
vector is wonderful.
1.	



Collection Data Types
2.	Strings
Strings are sequential collections of zero or more characters such as letters, numbers and other symbols. There are actually two types of strings in C++ . The C++ string or just string from the <string> library is the more modern type, and it is very similar to the Python string class. The old style C-string which is essentially an array of char type. The char type itself is actually distinct from both types of strings.
char cppchar = 'a';   // char values use single quotes
string cppstring = "Hello World!";  // C++ strings use double quotes
char cstring[] = {"Hello World!"};    // C-string or char array uses double quotes
In older versions of C++, you must use a char array to work with filenames. In modern C++ (from C++11 onward), however, you can use a C++ string for everything. Since C++ strings are so much nicer and similar to Python strings, I would not recommend using C-strings.
::: {.mchoice answer_a=”An array of characters that ends with a terminating null character. i.e. \0” answer_b=”A sequential data structure consisting of zero or more characters” answer_c=”A data structure consisting of an ordered collection of data elements of identical type in which each element can be identified by an array index.” answer_d=”sequence container storing data of a single type that is stored in a dynamically allocated array which can change in size.” correct=”a” feedback_a=”Correct! a c-string is different from a string” feedback_b=”Close, but that is the definition of a string, not a c-string” feedback_c=”Sorry, thats not a string or a c-string” feedback_d=”No, that’s a vector”} cstringquestion1_1
What is the correct definition of c-strings? :::
Because strings are sequences, all of the typical sequence operations work as you would expect. In addition, the string library offers a huge number of methods, some of the most useful of which are shown in Table 4<tab_stringmethods>{.interpreted-text role=”ref”}.
::: {#tab_stringmethods}
+—————–+————————+————————+
| Method Name | Use | Explanation |
+=================+========================+========================+
| > [ ] | > astring[i] | > access value of |
| | | > character at index i |
+—————–+————————+————————+
| > = | > astring[i]=value | > change value of |
| | | > character at index i |
+—————–+————————+————————+
| > + | > string1 + astring2 | > concatenate strings |
+—————–+————————+————————+
| > append | > `a | > Appends a string to |
| | string.append(string)` | > the end of the |
| | | > string |
+—————–+————————+————————+
| > push_back | > `as | > Appends a character |
| | tring.push_back(char)` | > to the end of the |
| | | > string |
+—————–+————————+————————+
| > pop_back | > astring.pop_back() | > Deletes the last |
| | | > character from the |
| | | > end of the string |
+—————–+————————+————————+
| > insert | > `astr | > Inserts a string at |
| | ing.insert(i, string)` | > a specific index |
+—————–+————————+————————+
| > erase | > | > Erases an element |
| | astring.erase(i, j) | > from one index to |
| | | > another |
+—————–+————————+————————+
| > find | > astring.find(item) | > Returns the index of |
| | | > the first occurrence |
| | | > of item |
+—————–+————————+————————+
| > size | > astring.size() | > Returns the size of |
| | | > the string |
+—————–+————————+————————+
Table 4: String Methods Provided in C++ :::
Matching
::: {.dragndrop feedback=”Feedback shows incorrect matches.” match_1=”[ ]|||Accesses value of an element.” match_2=”=||| Assigns value to an element.” match_3=”push_back|||Adjoins a character to the end of the string.” match_4=”pop_back|||Removes the last character from the end of the string.” match_5=”insert|||Injects a string at a specific index.” match_6=”erase|||Deletes an element from one index to another.” match_7=”size|||Returns the capacity of the string.” match_8=”+|||Connects strings.” match_9=”append|||Adjoins a string to the end of the string.” match_10=”find||| Returns the index of the first occurrence of item.”} matching_strings
Match the String operations with their corresponding explanation. :::
::: {.tabbed} intro_string
::: {.tab} C++
::: {.activecode caption=”Strings in C++” language=”cpp”} introstring_cpp
// This function concatenates the string hello World // Then it says where World begins in the concatenated string #include <iostream> #include <string> using namespace std;
int main(){
string mystring1 = "Hello"; string mystring2 = "World!"; string mystring3;
mystring3 = mystring1 + " " + mystring2; cout << mystring3 << endl;
cout << mystring2 << " begins at "; cout << mystring3.find(mystring2) << endl;
return 0;
} ::: :::
::: {.tab} Python
::: {.activecode caption=”Python strings”} introstring_py
"""This does the same thing as the C++ function """ def main(): mystring1 = "Hello" mystring2 = "World!"
mystring3 = mystring1 + " " + mystring2 print(mystring3)
print(mystring2, end=" ") print("begins at", end=" ") print(str(mystring3.find(mystring2)))
main() ::: ::: :::
Check your understanding by completing the following question.
::: {.dragndrop feedback=”Feedback shows incorrect matches.” match_1=”char|||’a’” match_2=”char array|||{‘a’}” match_3=”string|||"a"”} string_types
Drag each data type to its' corresponding C++ initialization syntax. :::
1.	




Collection Data Types
2.	Hash Tables
If you have used a Python dictionary, then you have used a hash table. A hash table is a collection of associated pairs of items where each pair consists of a key and a value. Hash tables are often called the more general term map because the associated hash function "maps" the key to the value. Nevertheless, it is better to use the more precise term, hash table because other kinds of maps are sometimes implemented with a different underlying data structure.
Each hash table has a hash function which given the key as input to the hash function returns the location of the associated value as the output. This makes look up fast.
In Python, the dictionary data type represents the implementation of the hash table. In C++, the unordered_map implements the hash table, and the <unordered_map> library must be included as follows:
#include <unordered_map>
The syntax for hash table access is much like we might expect except that instead of using the index of the item for look-up, we use the key. In both Python and C++, hash tables can be initialized with key-value pairs and key-value pairs can also be added later as we see in the following example. In C++, the keyword first is used for the key, and second is used for the associated value.
::: {.tabbed} hashtable1
::: {.tab} C++
::: {.activecode caption=”Using a Hash Table C++” language=”cpp”} hashtable1_cpp
// Creates a hash table that maches // the english letter to it's spanish // equivalent, and outputs the size of // the table to the console #include <iostream> #include <unordered_map> #include <string> using namespace std;
int main() {
unordered_map<string, string> spnumbers;
spnumbers = { {"one", "uno"}, {"two", "dos"} };
spnumbers["three"] = "tres"; spnumbers["four"] = "cuatro";
cout << "one is "; cout << spnumbers["one"] << endl;
cout << spnumbers.size() << endl;
} ::: :::
::: {.tab} Python
::: {.activecode caption=”Using a Dictionary”} hashtable1_py
"""Python equivalent of the C++ code """ def main(): spnumbers = {"one":"uno","two":"dos"}
spnumbers["four"]="cuatro" spnumbers["three"]="tres"
print("one is", end=" ") print(spnumbers["one"])
print(len(spnumbers))
main() ::: ::: :::
It is important to note that hash tables are organized by the location given by the hash function rather than being in any particular order with respect to the keys. This makes look-up extremely fast. Hence, although it is possible to iterate through a hash table in both C++ and Python, it is an odd thing to do because the data is not typically stored sequentially. Iterators of an unordered_map are implemented using pointers to point to elements of the value type as we see in the following example.
::: {.tabbed} hashtable2
::: {.tab} C++
::: {.activecode caption=”Iterating a Hash Table C++” language=”cpp”} hashtable2_cpp
// Creates a hash table that maches // the english letter to it's spanish // equivalent, and outputs every item // in the table to the console #include <iostream> #include <unordered_map> #include <string> using namespace std;
int main() {
unordered_map<string, string> spnumbers;
spnumbers = { {"one","uno"},{"two","dos"},{"three","tres"},{"four","cuatro"},{"five","cinco"} };
for (auto i=spnumbers.begin(); i!=spnumbers.end(); i++ ){
//auto is used to automatically detect the data type when //a variable is declared. Use this ONLY when declaring complex //variables.
cout << i->first << ":"; cout << i->second << endl;
}
} ::: :::
::: {.tab} Python
::: {.activecode caption=”Iterating a Dictionary”} hashtable2_py
"""Python equivalent of the C++ code """ def main(): spnumbers = {"one":"uno","two":"dos","three":"tres","four":"cuatro","five":"cinco" }
for key in spnumbers:
print(key, end=":") print(spnumbers[key])
main() ::: ::: :::
Hash Tables have both methods and operators. Table 7 <tab_hashopers>{.interpreted-text role=”ref”} describes them, and the session shows them in action.
::: {#tab_hashopers}
+————–+———————-+————————–+
| Operator | Use | Explanation |
+==============+======================+==========================+
| > [ ] | > mymap[k] | > Returns the value |
| | | > associated with k, |
| | | > otherwise throws error |
+————–+———————-+————————–+
| > count | > mymap.count(key) | > Returns true if key |
| | | > is in mymap, false |
| | | > otherwise |
+————–+———————-+————————–+
| > erase | > mymap.erase(key) | > Removes the entry from |
| | | > mymap |
+————–+———————-+————————–+
| > begin | > mymap.begin() | > An iterator to the |
| | | > first element in |
| | | > mymap |
+————–+———————-+————————–+
| > end | > mymap.end() | > An iterator pointing |
| | | > to past-the-end |
| | | > element of mymap |
+————–+———————-+————————–+
Table 7: Important Hash Table Operators Provided in C++ :::
Matching
::: {.dragndrop feedback=”Feedback shows incorrect matches.” match_1=”[ ]|||Returns the value associated with the key, otherwise throws error.” match_2=”erase|||Deletes the entry from the hash table.” match_3=”count|||Returns true if key is in the hash table, and false otherwise.” match_4=”begin|||An iterator to the first element in the hash table.” match_5=”end|||An iterator pointing to past-the-end element of the hash table.”} matching_HT
Match the Hash Table operations with their corresponding explination. :::
1.	Collection Data Types
2.	Unordered Sets
Unordered Sets
An unordered_set is an unordered collection of zero or more unique C++ data values of a particular type. To use unordered_sets, you import unordered_set from the Standard template library with #include <unorderd_set>.
Unordered_sets allow for fast retrieval of individual elements based on their value. In an unordered_set, the value of an element is at the same time its key, that identifies it uniquely. Keys are immutable, therefore, the elements in an unordered_set cannot be modified once in the container -However, they can be inserted and removed.
Unordered sets do not allow duplicates and are initialized using comma-delimited values enclosed in curly braces. The collection can be assigned to a variable as shown below.
set<int> mySet = {3, 6, 4, 78, 10}
Unordered sets support a number of methods that should be familiar to those who have worked with sets in a mathematics setting. Table 6 <tab_setmethods>{.interpreted-text role=”ref”} provides a summary. Examples of their use follow.
::: {#tab_setmethods}
+——————+————————+————————+
| Method Name | Use | Explanation |
+==================+========================+========================+
| > union | > set_union() | > Returns a new set |
| | | > with all elements |
| | | > from both sets |
+——————+————————+————————+
| > intersection | > set_intersection() | > Returns a new set |
| | | > with only those |
| | | > elements common to |
| | | > both sets |
+——————+————————+————————+
| > difference | > set_difference() | > Returns a new set |
| | | > with all items from |
| | | > first set not in |
| | | > second |
+——————+————————+————————+
| > insert | > aset.insert(item) | > Adds item to the set |
+——————+————————+————————+
| > erase | > aset.erase(item) | > Removes item from |
| | | > the set |
+——————+————————+————————+
| > clear | > aset.clear() | > Removes all elements |
| | | > from the set |
+——————+————————+————————+
| > find | > [`aset.f | ` Find item in the |
| | ind(item)]{.title-ref} | set |
+——————+————————+————————+
Table 6: Methods Provided by Sets in C++ :::
The code below is an example of a program that can detect if a specific char is in an unordered set.
::: {.activecode language=”cpp”} Unordered_set_example
// Function that checks to see if a char // is in the unorderd set #include <iostream> #include <unordered_set> using namespace std;
void checker(unordered_set<char> set, char letter){
if(set.find(letter) == set.end()){
cout << "letter " << letter << " is not in the set." << endl;
} else{ cout << "letter " << letter << " is in the set." << endl; }
}
int main(){ unordered_set<char> charSet = {'d', 'c', 'b', 'a'};
char letter = 'e'; checker(charSet, letter); charSet.insert('e'); checker(charSet, letter); return 0; } :::
the find method used for a conditional in Checker compares each item in the set with the given parameter until there is a match. the set.find(letter) == set.end() section means that if find cannot find the letter before reaching the end of the set, then letter is not contained in the set.
Matching
::: {.dragndrop feedback=”Feedback shows incorrect matches.” match_1=”union|||Returns a new set with all elements from both sets.” match_2=”intersection|||Returns a new set with only those elements common to both sets.” match_3=”difference||| Returns a new set with all items from first set not in second.” match_4=”add|||Adds item to the set.” match_5=”remove|||erases item from the set.” match_6=”clear|||Removes all elements from the set.”} matching_us
Match the Unordered Sets operations with their corresponding explination. :::
Summary
1.	A statically allocated C++ array is an ordered collection of one or more C++ data values of identical type stored in contiguous memory.
2.	A vector is a dynamically allocated array with many useful methods. It is more similar to the Python list than the array.
3.	C++ strings are a sequential collection of zero or more characters. They are very similar to Python strings.
4.	A hash table is used to store keys-value pairs. It applies a related hash function to the key in order to compute the location of the associated value. Look-up is typically very fast.
5.	A set is an unordered collection of unique values.
Check Yourself
::: {.mchoice answer_a=”array” answer_b=”hash table” answer_c=”string” answer_d=”vector” answer_e=”more than one of the above” correct=”a” feedback_a=”Correct!” feedback_b=”No. hash tables are not ordered.” feedback_c=”A string would only work for character data. Try again.” feedback_d=”There is a better choice given that the group is fixed length” feedback_e=”Only of the above is best.”} mc_fixed
Which C++ structure is the best choice for a group of ordered data of a fixed length? :::
::: {.dragndrop feedback=”Feedback shows incorrect matches.” match_1=”Array|||{“What”, “am”, “I”, "am"}” match_2=”Set|||{“What”, “am”, “I”}” match_3=”String|||“What am I”” match_4=”Hash Table|||{{“What”, “am I”}}”} collect_data_types
1.	Drag each data type to its' corresponding C++ initialization syntax. :::

Collection Data Types
2.	Glossary
Glossary
::: {.glossary}
array
a data structure consisting of an ordered collection of data elements of identical type in which each element can be identified by an array index.
collection
a grouping of a number of data items (possibly only zero or one) that have some shared significance or need to be operated upon together.
hash table
a collection consisting of key-value pairs with an associated hash function that maps the key to the associated value.
const (immutable)
unable to be modified.
non-const (mutable)
the ability of an object to be modified.
set
An unordered data structure consisting of unique, immutable data values.
string
A sequential data structure consisting of zero or more characters.
vector
sequence container storing data of a single type that is stored in a dynamically allocated array which can change in size.
word
unit of data used by a particular processor design. :::
Matching
::: {.dragndrop feedback=”Feedback shows incorrect matches.” match_1=”array|||a data structure consisting of an ordered collection of data elements of identical type in which each element can be identified by an index.” match_2=”collection||| a grouping of a number of data items that have some shared significance or need to be operated upon together.” match_3=”vector|||sequence container storing data of a single type that is stored in a dynamically allocated array which can change in size.” match_4=”hash table|||a collection consisting of key-value pairs with an associated function that maps the key to the associated value.” match_5=”set|||An unordered data structure consisting of unique, immutable data values.” match_6=”string|||A sequential data structure consisting of zero or more characters.” match_7=”word|||unit of data used by a particular processor design.” match_8=”mutability|||able to be modified.” match_9=”immutable|||unable to be modified.”} matching_ch5
Match the words to thier corresponding definition. :::


