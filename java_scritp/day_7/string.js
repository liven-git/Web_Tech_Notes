

// trim := removes the whitespace from the beginning . 
// let str3="   debugshala"
// console.log(str3)
// console.log(str3.trim())
// let str4="debugshala"
// console.log(str3.indexOf("d"))

// let str = "pranjal"
// console.log(str.substring(1,4))  //dosnt take neg index
// console.log(str.slice(-6,-1)) //also works in neg index

// let s="pranjal"

// for(let i=0;i<s.length;i++){
//     count=0
//     for(let j=0;j<s.length;j++){
//         if(s[i]==s[j] && i>j){
//             break
//         }
//         if(s[i]==s[j]){
//             count++
//         }
//     }
//     if(count>0){
//         console.log(s[i] +" itni baar " + count )
//     }
// }

// let s1="pranjal"

// for(let i=0;i<s1.length;i++){
//     count=0
//     for(let j=0;j<s1.length;j++){
//         if(s1[i]==s1[j] && i>j){
//             break
//         }
//         if(s1[i]==s1[j]){
//             count++
//         }
//     }
//     if(count>1){
//         console.log(s1[i] +" dubli " + count)
//     }
// }



let s1="naman"
let s2=s1
let rev=""

for(let i=0;i<s1.length;i++){
    rev=s1[i] + rev
}

if(rev==s2){
    console.log("palindrome")
}else{
    console.log("no pali")
}


// const { Children } = require("react")



// // method ofstring 
// touppercase
// tolowercase
// startwith
// endwith
// retate 
// split 
// trim 
// indexof
// slice 
// substring


// let str = "DEbugshala"
// // console.log(str.toUpperCase());
// console.log(str.toLowerCase());

// let str2= "debugshala";
// console.log(str2.split('').reverse().join(''));

// let str2 = "debugshala"
// let rev = "";
// for (let i=0; i<str2.length; i++){
//     rev = str2[i] + rev ;
// }
// console.log(rev)

// trim() :- remove the whitespace from the beginner 

// let str3 = "      debugshala"
// console.log(str3);
// console.log(str3.trim())

// let str4 = "debugshala"
// console.log(str4.indexOf('d'))

// slice and substring :-
// slic :- extract the part of string . it accept negative
// substring:- extract the part of the String, it wont accept begative index  

// 012345678
// debugshala
// -8-7-6-5-4-3-2-1

// let str = "debugshala"
// console.log(str.substring(1,4));
// console.log(str.slice(-6,-1));


// // find the occurance of each character in string 
// // find the duplicate character in string 

// const str = "debugshala";

// const charCount = str.split('').reduce((acc, char) => {
//   acc[char] = (acc[char] || 0) + 1;
//   return acc;
// }, {});

// console.log(charCount);

// palandrom (IMP)
