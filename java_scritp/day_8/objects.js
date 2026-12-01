// const person = {
//     name1:"lokesh",
//     age:23
// }
// console.log(person)
// console.log(person.name1)
// console.log(person.age)

// // we can modify the objects 

// person.address = "indore"
// console.log(person.address)


// // update

// person.name1 = "liven"
// console.log(person.name1)


// // delet 
// person.delet = "liven"
// console.log(person.name1)



// // ================================================



// // objects methods ;-

// console.log(objects.keys(person))
// console.log(objects.values(person))
// console.log(objects.entries(person))

// objects.freeze(person);
// person.age =24;
// console.log(person);

// // ===================================


// const person ={
//     name1:"lokesh",
//     age:23
// }

// // blueprint

// // the keyword :- point to the curreent onjects 
// // nwe :- objects creaye 

// function person(name1,age ){
//     this.name1 = name1 ;
//     this.age= age;

// }

// let p = new person ("jayas",23)
// let p1 = new person("mohan dada" , 100)
// // ==========================================================


// // class :- name of the program
// // constructor :- when object is created  using new keyword constructor called automatically.
// // this :- point to the current object.

// class Car{
//     constructor(name1,color,price){
//         this.name1 = name1;
//         this.color= color;
//         this.price = price;
//     }
// }
// let c = new Car("BMW","black",100000000)
// let c1 = new Car("fortuner","white",4000000)

// console.log(c);
// console.log(c1.price);



// =====================================


// let data = [
//     {name:"raja",id:1,address:"indore"},
//     {name:"jayesh",id:2,address:"rau"},
//     {name:"khusi",id:3,address:"Bhopal"}
// ]

// let result = data.find(person => person.name === "jayesh")
// console.log(result.address)


// // An HR system stores employee details. Display all employees whose city is "Indore".

//  let employees = [
//    { id: 101, name: "Raj", city: "Indore" },
//    { id: 102, name: "Ankit", city: "Bhopal" },
//    { id: 103, name: "Priya", city: "Indore" },
//    { id: 104, name: "Neha", city: "Delhi" }
// ];

// let result = employees.filter(person => person.city === "Indore");

// console.log(result);

// // first way 
// console.log(result[0].name);
// console.log(result[1].name);

// // ==============second method 

// for (let i=0; i<=result.length;i++){
//     console.log(result[i].name)
// }


// 3. Increase Salary by 10%
// A company wants to give every employee a 10% salary hike. Update the salary of every employee.

// let employees = [
//   { id: 1, name: "Raj", salary: 30000 },
//   { id: 2, name: "Aman", salary: 45000 },
//   { id: 3, name: "Priya", salary: 50000 }
// ];


// employees.forEach(emp => {
//   emp.salary *= 1.10;
// });


// let products = [
//   { id: 1, name: "Laptop", price: 60000 },
//   { id: 2, name: "Mouse", price: 800 },
//   { id: 3, name: "Mobile", price: 25000 },
//   { id: 4, name: "TV", price: 70000 }
// ];

// let expensiveProduct = products.reduce((max, product) => {
//   return product.price > max.price ? product : max;
// });

// console.log(expensiveProduct);
// // Output: { id: 4, name: 'TV', price: 70000 }

// let products = [
//   { id: 1, name: "Laptop", price: 60000 },
//   { id: 2, name: "Mouse", price: 800 },
//   { id: 3, name: "Mobile", price: 25000 },
//   { id: 4, name: "TV", price: 70000 }
// ];

// let expensiveProduct = products[0];

// for (let i = 1; i < products.length; i++) {
//   if (products[i].price > expensiveProduct.price) {
//     expensiveProduct = products[i];
//   }
// }

// console.log(expensiveProduct); 
// // Output: { id: 4, name: 'TV', price: 70000 }

// console.log(expensiveProduct.price); 
// // Output: 70000

// let tasks = [
//   { id: 1, title: "Learn JavaScript", completed: true },
//   { id: 2, title: "Build Todo App", completed: false },
//   { id: 3, title: "Practice Arrays", completed: false },
//   { id: 4, title: "Learn React", completed: true }
// ];

// let pendingTasks = tasks.filter(task => !task.completed);

// console.log(pendingTasks);


// let pendingTasks = [];

// for (let i = 0; i < tasks.length; i++) {
//   if (!tasks[i].completed) {
//     pendingTasks.push(tasks[i]);
//   }
// }

// console.log(pendingTasks);



// 6. Total Amount Spent by Rahul
// Question :- 

let orders = [
  { id: 1, customer: "Rahul", amount: 1200 },
  { id: 2, customer: "Aman", amount: 800 },
  { id: 3, customer: "Rahul", amount: 2500 },
  { id: 4, customer: "Neha", amount: 1500 },
  { id: 5, customer: "Rahul", amount: 1000 }
];

let totalSpent = orders.reduce((total, order) => {
  return order.customer === "Rahul" ? total + order.amount : total;
}, 0);

console.log(totalSpent);


