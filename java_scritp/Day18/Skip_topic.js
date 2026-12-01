// sperate operater :- we can mearge array and object 

// let arr1 = [1,2,3,4]
// let arr2 = [5,6,7,8,9]

// const arr1_arr2 = [...arr1,...arr2]
// console.log(arr1_arr2);

// let person = {
//     name: "lokesh",
//     age: 22
// }

// let details = {
//     city: "indore"
// }

// // Dono objects ko spread operator (...) se combine karke naye variable mein daal diya
// let person_details = { ...person, ...details };

// // Ab console.log ka use karke print karenge
// console.log(person_details);


// ==================================

// Rest operater :- we can collect the data 

// function Demo(a,b,c,d,e,...rest){
//     console.log(rest)}

// Demo(10,20,30,40,50,60,70)

// function sum (...number){
//     return number.reduce((value,total)=>{
//         return value+total
//     },0)
// }
// console.log(sum(10,20,30,40,50))

// // ===============================================

// // Destructring :- we can extract the value from array

// let array = [1,2,3,4,5,6,7,8]
// const [a,b,c,d,e,f,g] = array 
// console.log(a)
// console.log(f)

// let person = {
//     name1 : "Lokesh",
//     age : 22
// }
// const {name1 , age } = person; 
// console.log(name1,age)


// shall copy and dep copy 

// shall copy :- 

//  let obj1 = {
//     name1: "lokesh",
//     age: 23,
//     address: {
//         city: "indore"
//     }
// }

// // Spread operator (Shallow copy)
// let obj2 = { ...obj1 };

// console.log(obj1.name1);          // lokesh
// console.log(obj1.address.city);   // indore
// console.log(obj2.name1);          // lokesh
// console.log(obj1.address.city);   // Object ki jagah obj1 use kiya

// obj1.name1 = "jay1";
// console.log(obj1.name1);          // jay1

// obj2.address.city = "pipariya";
// console.log(obj2.address.city);   // pipariya
// console.log(obj1.address.city);   // Yeh bhi "pipariya" ho jayega!

// ==============================================

// Deep copy 


// const user1 = {
//     name : "Lokesh",
//     address : {
//         city : "Indore"
//     }
// }; 

// const user2 = json.parse(json.stringify(user1))

// console.log(user1.name);
// console.log(user2.name);

// user1.name = "lokesh"
// console.log(user2.name);
// console.log(user1.name);

// user1.address.city = "pipariya"
// console.log(user2.address.city);
// console.log(user1.address.city);
