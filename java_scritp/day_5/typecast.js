// concatention

console.log(10+10);


console.log(10+"10"); // number convert to string
// 10 - "10"+"10" -> 1010

let a = 10+"10"
console.log(a)
console.log(typeof (a));

// type corcion
console.log(10-"10"); // string convert to number -10-10
console.log(10*"5")
console.log("10"/"5")

// explicit tupecasting

console.log(10+Number("10"))
console.log(string(10)-5)
console.log(Number('100')/5)

let a =0
let b = 1

for (let i=1; i<=7; i++){ //i=1 1<=7 | i=2 |i=3 |i=4 
    console.log(a); // o // 1// 1 //2
    let temp = a+b; // temp 
    a=b;
    b=temp;
}
