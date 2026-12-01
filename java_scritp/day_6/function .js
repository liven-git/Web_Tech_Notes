
// declaration function 

// implicit
// function add(a,b){
//     console.log(a+b)
// }

// explicit
// function add2(a,b){
//     return a+b
// }



// add(10,20)
// console.log(add2(10,20))

// =================================================================== 

// expression function 
// let Parent = function(){
//     console.log("hello")
// }

// Parent()

// =================================================================== 

// practice 
// function factorial(a){
//     fact=1
//     for(let i = 1;i<=a;i++){
//         fact=fact*i
//     }
//     console.log(fact)
// }

// factorial(6)


// =================================================================== 

// arrow function 
// let child=(a)=>{
//     count=0
//     for(let i=1;i<=a;i++){
//         if(a%i==0){
//             count=count+1
//         }
//     }
//     if(count==1){
//         console.log("prime no")
//     }else{
//         console.log("no")
//     }
// }

// child(6)

// =================================================================== 

// let child=(a)=>{
//     let sum=0
//     for(let i=1;i<=a/2;i++){
//         if(a%i==0){
//             sum=sum+i
//         }
//     }
//     if(a==sum){
//         console.log("perfect")
//     }else{
//         console.log("no")
//     }
// }


// child(28)

// =================================================================== 

// nested function 
// function Parent(){
//     console.log("parent")

//     let child1=function(){
//         console.log("child1")
//     }
//     let child2 = () =>{
//         console.log("child2")
//     }
//     child1()
//     child2()
// }

// Parent()

// =================================================================== 

// high order function 

// function parent(cbf){
//     console.log("hof")
//     cbf()
// }
// function child(){
//     console.log("child")
// }
// parent(child)

// =================================================================== 
// callback function 
// function multigreet(num,cbf){
//     for(let i=1;i<=num;i++){
//         cbf()
//     }
// }
// function greet(){
//     console.log("goodmorning")
// }


// multigreet(100,greet)

// =================================================================== 

// palindrome
// let bb = (num) =>{
//     let rev=0
//     let b = num
//     while(num>0){
//         let a=num%10
//         rev=(rev*10)+a
//         num=Math.floor(num/10)
//     }
//     if(b==rev){
//         console.log("palindrome")
//     }
//     else{
//         console.log("no")
//     }
// }


// perfect 
// let bb = (num) =>{
//     let sum=0
//     let b = num
//     while(num>0){
//         let a=num%10
//         sum=sum+a*a*a
//         num=Math.floor(num/10)
//     }
//     if(b==sum){
//         console.log("perfect")
//     }
//     else{
//         console.log("no")
//     }
// }

// bb(153)



// ===================================================



// function declaration 
// function expressions
// arrow function
// function nested  

// function parents() {
//     console.log("hi i am parentfunction"); // Declaration function

//     let child = function() {
//         console.log("hy i am child function"); // Express function
//     };

//     let child1 = () => {
//         console.log("hi i am chld1 function"); // Arro function
//     };

//     child();
//     child1(); 
// }

// parents(); 
// ======================================================

// // higher function 
// call back function 

// function parent(cbf){
//      console.log("hy i am higher order cunction"); // higher function value leta he 
//     cbf()
// }
// function child(){
//     // console.log("hi i am call back function");  call back function value pass karta he 
// }
// parent(child)


// function multiGreet(cfd,num){
//     console.log("hello welcome");
//     for (let i=0;i<=num;i++){
//         cfd()
//     }
// }
// function greet (){
//     console.log("goodmorning")
// }
// multiGreet(greet,100)



// arrow function Q 
// let value = (a,b)=>{
//     if (a > b ){
//         console.log("a is grater ")
//     }else {" bis is grater"}
// }
// value(10,9)



// let perfectNumber = (num) => {
//     let sum = 0;

//     for (let i = 1; i < num; i++) {
//         if (num % i == 0) {
//             sum = sum + i;
//         }
//     }

//     if (sum == num) {
//         console.log("Perfect Number");
//     } else {
//         console.log("Not Perfect Number");
//     }
// };

// perfectNumber(7);

let count = 0;

let primenumber = (num) => {

    for (let i = 2; i <= num; i++) {

        if (num % i == 0) {
            count++;
        }
    }

    if (count == 1) {
        console.log("prime number");
    } else {
        console.log("not a prime number");
    }
};

primenumber(3);
