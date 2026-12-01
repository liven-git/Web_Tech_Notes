// Spread operator

// function Sum(...numbers){
//     let sum1 = numbers.reduce((total = 0,number)=> total + number)
//     console.log(sum1)
// }
// Sum(1,2,3,4)


// Spread operator

// let arr = [1,2,3,4]
// let arr1 = [4,5,6,7]

// let arr_arr1 = [...arr,...arr1]
// console.log(arr_arr1);

// let person = {
//     name1 : "lokesh",
//     age : 23
// }

// let details = {
//     address : "indore",
//     phone : 23456789
// }

// let person_details = {...person,...details}
// console.log(person_details);



// hostion 
// destructring
// local and sessions stroge 


let arr = [1,2,3,4,5,6]

const [a,,b,c,d,e,f] = arr;
console.log(a,b,c,d,e,f);

const car = {
    name1 :"fortuner",
    colour : "white "
}

const {name , colou} = car
console.log(name1, colour )

// console.log(a);
// var a  =10;


// console.log(b);
// let b = 20;// ReferenceError: Cannot access 'b' before initialization

// TDZ :- the time between the variable declaration and initlization.

// console.log(c);
// const c = 100; // ReferenceError: Cannot access 'c' before initialization
// ==================================

// function declaration
// Demo()
// function Demo(){
//     console.log("hy i am robot");
// }

// function Expression
Demo()
let Demo = function(){
    console.log("hy");
}
// ReferenceError: Cannot access 'Demo' before initialization


