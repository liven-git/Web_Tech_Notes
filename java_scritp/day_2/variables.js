// scope

function demo(){
    var a = 10;
    console.log(a);
    if (true){
        console.log(a);

    }
}
demo ();
console.log(a) 

// let block scope 

if (true){
    let b= 10;
    console.log(b);
}
console.log(b); // refrenceError ; b is not defined

// const - block 

if (true){
    const c = 100;
    console.log(c);
}
console.log(c); // RefrenceErro : c is not define 

//======================== 

// declarition 
var a;
let c;
const c;

//==============

// reinit :-

var a =  100;
a= 200;
console.log(a);

let b = 1000;
b = 2000
console.log(b);

const c = 3000;
c= 5000;
console.log(c); // typeError : Assignment to constant variable.

// when a create a object , of const type so we can reinit them.

const person = {
    name1 :"lokesh",
    age: 23
}
console.log(person.name1);
person.name1= 'pranjal'
console.log(person.name1);
//=====================

// redelecration 

var a= 10;
var a = 10;
console.log(a);

let b = 1000;
let b= 4000;

console.log(b); // syntexError : identify 'b' had alredy been decelsare 

const c = 1;
const c = 1;
console.log (c); // syntexError : identify 'b' had alredy been decelsare 








