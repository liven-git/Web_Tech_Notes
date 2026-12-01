// let num = 4;
// for (let i =2; i <=2; i++){
//     let count = 0;
//     if (num%i==0){
//         count ++;
//     }
//     if (count==1){
//         console.log(num,"number is prime")
//     }else {
//         console.log(num, "number is not prime")
//     }
    
    
//     }

/// print prime number between 1 to 50

// for (let i=1; i<=50;i++){
//     let num = i;
//     let count = 0;
// for (let i=2;i<=num;i++){
//     if (num%i==0){
//         count++;
//     }
// }
// if (count==1){
//     console.log(num,"number is  prime");
// }else{
//     console.log(num,"number is not prime")
// }
// }


// let num = 153;
// let original = num;
// let sum = 0;

// while (num > 0) {
//     let digit = num % 10;
//     sum = sum + digit * digit * digit;
//     num = Math.floor(num / 10);
// }

// if (sum === original) {
//     console.log("Arm Number");
// } else {
//     console.log("Not Arm Number");
// }

// let num = 6
// let sum = 0
// for (i=1;i<=num/2;i++){
//     if (num%i==0){
//         sum = sum+i
//     }
// }
// if (sum===num){
//     console.log("num is per num")
// }else {
//     console.log("num is not perfect")
// }

// let num = 145;
// let n = num ;
// let sum = 0 
// while (num>0){
//     let digit = num%10;
//     sum = sum + isfact(digit);
//     num = Math.floor(num/10)
// }

// function isFact(num){
//     let fact=1;
//     for(let i=1;i<=num;i++){
//         fact = fact*i;
//     }
//     return fact;
// }
// if(n===sum){
//    console.log(n, "Number is Strong number");
// }else{
//     console.log(n,"Number is not Strong Number");
// } 



// 6. Write a program to check if a given number is a palindrome.
// 121 -> 121

let num = 121;
let n = num;
let rev = 0;
while(num>0){ // 121>0 T|| 12>0 T || 1>0 T // 0>0
  let digit =  num%10;// 1 // 2 // 1
  rev = (rev*10)+digit;// rev = 1 || rev = 12 | rev = 121
  num = Math.floor(num/10)// 121 // 12 // 1 // 0
}
if(n===rev){
    console.log(n,"Number is palindrome number");
}else{
    console.log(n,"Number is not  palindrome number");
}

