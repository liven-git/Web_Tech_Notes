// wile loop -------------------

// const { Children } = require("react");


// let num = 5674
// while (num>0){
//     let digit = num%10;
//     console.log(digit);
//     num= Math.floor(num/10)
// }


// let num = 34567
// let sum=0
// while (num>0){
//     let digit = num%10;
//      sum = sum + digit
 
//     num = Math.floor(num/10)  
// }
// console.log(sum)


// let num = 5674;
// let sum = 0;
// while (num>0){
//     let digit = num%10;
//     sum = sum + digit*digit;
//     num= Math.floor((num/10))
// }
// console.log(sum);


// let num = 45739
// let larg = 0
// while (num>0){
//     let digit = num%10;
//     if (digit>larg){
//         larg=digit;
//     }
//     num = Math.floor((num/10))
// }
// console.log(larg)


let num = 345436
let count = 0
while(num>0){
    // let digit=num%10
    count++;
    num = Math.floor((num/10))  
}
console.log(count)
