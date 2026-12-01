Javasript :- Javascript is a open source , cross platform (windows,mac , Linux), High level programming langauge for building the interactive , dynamic web pages.
It is a case sensitive language , and it's single threaded language .
we can use client side and server side and it is an object oriented programming language.

Low  - c 
high - java , python 

We can write Js in two ways :- 
1. Internal :- in the same page -> inside the script tag
2. External :- outside the page -> another file 


We can run the Js in two ways :- 
1. Inside the browser -> on browser
2. outside the browser 
       for outside the browser [on the terminal / In vs code], node is responsible for that.

       For this Nodejs is Required :- 
        Google -> nodejs download -> 

    extension -> coderunner


    ============================================
 JS ES 6:- let , const , Arrow functions , Promises , Spread and Rest operator , async and await , template literals (``) 

    Variable :- what , types , Diff

variable :- Variable is a container used to store the values.

Types of variable :- 
var :- ES 6 before 
let  :- ES6 
const :- ES6 

Declaration :- var/let/const variablName; - let b;
Initlization/Assignment :- let b = 100;



Diff B/w var , let and const .
scope 
1. scope of var is functional.
2. scope of let is block.
3. scope of const is block.

Declaration :- let b;
2. in var declaration is poss.
3. In let delaration is poss.
4. In const declaration is not poss.

Reinitilization// Reassignment 
3. In var Reinit is poss.
4. In let Reinit is poss.
5. In const Reinit is not poss.

 Redeclaration 
4. In var Redecla is poss.
5. In let Redecla is not poss.
6. In const redecla is not poss.

Datatype :- Datatype defines which type of value we can store.

mainly we have two types :- 
1. Primitive 
2. Non primitive 


primitive :- It immutable datatype. it is Predefined.
1. Number 
2. String 
3. Boolean
4. null
5. undefined
6. bigint
7. symbol 

Non Primitive :- 
1. Array 
2. Object 
3. functions 


<!-- =============================================== -->

Operator :- Operator mean with the help of this we can perform a computational , logical , mathematical 
operation.

1. Arithmetic operation -> + , - , / , * ,%

2. Assignment operator -> += , -= , /=, *=
   let a = a +10; let a +=10;

3. Relational operator -> > , < ,>= , <=

4. Comparision -> == , ===

5. Logical operator -> && , || , !

6. ternary Operator -> 
 Syntax :- Condition ? true : false 

7. incre/ decre operator -> 
     preincre/postincre
     predecre/postdecre

. Increment and Decrement

These are:

++   Increment
--   Decrement

Increment means increase by 1.

let a = 5;
a++;

Now a becomes 6.

Decrement means decrease by 1.

let a = 5;
a--;

Now a becomes 4.

Pre vs Post

This is the part you should understand carefully.

Post-increment
let a = 5;
let b = a++;

First a's old value is used, then a increases.

So:

b = 5
a = 6
Pre-increment
let a = 5;
let b = ++a;

First a increases, then the new value is used.

So:

a = 6
b = 6
Super easy memory:

Post a++ → use first, increase later
Pre ++a → increase first, use later

Same idea applies to --.


Coditional Statement :- 
   If we have multiple condition so that time we can use the conditional statement.

Types :- 
1. if else -> only single condition
2. if elseif else -> multiple condition 
3. switch -> if have multiple cases 

if(condition){
   // statement
}else{
  // statement 
}
========================

if(condition){
    statement 
}else if(condition){
     statement 
}else if(condition){
   statement 
}else{
    statement
}
================================
let num = 1;
switch(num){
    case 1:
     statement 
     break;
     case 2:
      statement
      break;
    default
      statement
      break
}

     
Typecasting :- // Type conversion :- 
we can convert one datatype to another datatype.

we have two types of DT:- 
1. implicit Typecasting :- It will convert automatically
2. Explicit Typecasting :- we need to convert mannually.

=============================

Loops :- when we want to perform the task repeatly that time we can use the loop.

Mainly we have diff types of loop :- 
1. for loop 
2. while loop
3. do while loop

Diff b/w for loop and while loop.
1. when number of iterations is known.
2. when number of iteration is unknown.

2. In for loop init , condition and incre/decre in the single line.
3. In while loop init , condition and incre/decre in the diff diff line.

3. Syntax :- 
for(init;condition;incre/decre){
    // statement 
}

3. Syntax :- 
init 
while(condition){
    // statement 
    incre/decre;
}

===================================

Diff b/w while loop and do while loop.
1. While loop is an entry control loop.
2. do while is an exit control loop.

2. while loop execute based on the condition , when condition is true it will execute.
3. do while run atleast once.

3. Syntax :- 
init 
while(condition){
    // statement 
    incre/decre;
}

3. Syntax :- 
init
do{
    // statement 
    incre/decre
}while(condition)



// =========  For Loop ==============
// 1. print sum of the number from 1 to 5.
// 2. Print the multiplication table of a number m using a for loop.
// 3. Print all even numbers from 1 to 50 using a for loop.
// 4. Print all odd numbers between 1 and 100 using a for loop, where n is provided by the user.
// 5. Print all numbers from 1 to 200 that are divisible by both 3 and 5 using a for loop, where n is provided by the user.
// 6. Calculate the product of all even numbers between 1 and 10 using a for loop, where n is provided by the user.
// 7. Calculate the sum of the digits of a number using a while loop.
// 8. Generate the first n Fibonacci numbers .
// 9. Print numbers from 10 to 1 using a for loop. -----
// 10.Print the factorial of a number using a loop for loop. -----
// 11. Print all odd numbers between 1 and 70. ----
// 12. Print the sum of even number between 1 to 30. ------