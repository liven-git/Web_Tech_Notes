// Typecasting :- // Type conversion :- 
// we can convert one datatype to another datatype.

// we have two types of DT:- 
// 1. implicit Typecasting :- It will convert automatically
// 2. Explicit Typecasting :- we need to convert mannually.

// =============================

// Loops :- when we want to perform the task repeatly that time we can use the loop.

// Mainly we have diff types of loop :- 
// 1. for loop 
// 2. while loop
// 3. do while loop

//////////////////////////////////////////////////////////////////////////////////////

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

// for loop 
// print Hello 100 times .
// for (let i=1 ; i<=100 ; i++) {

//     console.log("Hello")
// } // i=1 1<=100 i=2

// let sum = 0 ;
// for (let i=1; i<=5 ; i++){
//     sum = sum+i;
//     console.log(sum)
// }

// let num = 5;
// for (let i=1; i<=10 ; i++){
//     console.log(num*i)
// }

// let even = 3;
// for (let i =1; i<=50 ; i++){
//     if(i%2!==0)
//         console.log(i)
// }

// let divide = 3
// for (let i=1; i<=200; i++){
//     if(i%3==0 && i%5==0)
//         console.log(i)
// }

// let protuct = 3
// for (let i=1; i<=10; i++){
//     if (i%2!==0)
//         console.log(i)

// }

// let num= 1
// for(let i=10; i>=1; i--){
//     console.log(i);
// }

// let a = 6
// for (i=1; i<=a; i++ ){
//     if (a%i==0)
//         console.log(i)
// }

// let a =70
// for (i=1; i<=a; i++){
//     if(i%2!=0)
//         console.log(i)
// }

// let a =30
// for (i=1; i<=a; i++){
//     if(i%2==0)
// }

/////////////////////

let a =0
let b = 1

for (let i=1; i<=7; i++){ //i=1 1<=7 | i=2 |i=3 |i=4 
    console.log(a); // o // 1// 1 //2
    let temp = a+b; // temp 
    a=b;
    b=temp;
}

