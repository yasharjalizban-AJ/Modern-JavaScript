// var
var username = "yashar";
console.log(username);

var age = 20;
age = 21;
console.log(age);

var name = "yasin";
var name = "habib";
console.log(name);

// let 
let age2 = 20;
age2 = 99;
console.log(age2);
// in this type we have error
// let name2 = "yashar"
// let name2 = "yasin"


// const
const age3 = 99;
console.log(age3);


const user = {
    prodact: "laptop",
    price: "900$"

};
user.price = "800$";
console.log(user);


// scope
{
    let age4 = 66;
    console.log(age4);

}


{
    let age5 = 88;

}
// console.log(age5);   in this type we have ReferenceError






{
    var name5 = "sadra";
}
console.log(name5);


// Temorol Dead Zone (TDZ)
// console.log(name6);
// let name6 = "yashar";

// console.log(name7);
// var name7 = "yasin";

// test 
const name10 = "sadra";
let age45 = 20;
age45 = 21;
console.log(name10);
console.log(age45);

// Template Literals
const name33 = "yashar";
const age44 = 19;
const massage = "my name is " + name33 + " and my age is " + age44;
console.log(massage);
// this is old way to write string and variable together
const massage2 = `my name is ${name33} and my age is ${age44}`;
console.log(massage2);
// this is new way to write string and variable together



const price = 100;
const quatity = 4;
const total = `total price is: ${price * quatity}`;
console.log(total);


const a = 20;
const b = 20;

console.log(`sum: ${a + b}`);
console.log(`multiply: ${a * b}`);
console.log(` is a bigger? ${a > b}`);


function getname(){
    return "yashar";
}
console.log(`Hello ${getname()}`);

const text = "Hello" +
 "welcome to" + 
 " my website";
console.log(text);
const text2 = ` Hello 
welcome to
 our office`
console.log(text2);



const product = "laptop"
const price3 = 1300;
const discount = 30;

const massage5 = `product: ${product}
price: ${price}
Discount: ${discount}
final price : ${price -(price * discount / 100)}
`;

// Array Destructuring

const colors = ["red", "green", "blue"]

const first = colors[0];
const second = colors[1];
const third = colors[2];


console.log(first);
console.log(second);
console.log(third);



const office = ["pasha", "yashar", "mobin", "sadra"];
const [first1, second1, third1, forth1] = office;

console.log(first1);
console.log(second1);
console.log(third1);
console.log(forth1);


// in this type we have error
//const numbers = [10.20];
//const [a1, b1, s1] = numbers;
//console.log(c);

const numbers = [10, 20]
const [a1, b1,s1 = 30] = numbers;
console.log(a1);
console.log(b1);
console.log(s1);



const numbers2 = [10,undefined, null];
const [a2, b2 = 20, c2 = 30] = numbers2;
console.log(a2);
console.log(b2);
console.log(c2);


const number3 = [10, 20, 30, 40, 50];
const [first3, second3, ...remaining] = number3;

console.log(first3);
console.log(second3);
console.log(remaining);

const [first4, second4, ...rest] = number3;
console.log(first4);
console.log(second4);
console.log(rest);

const numbers4 = [10, 20, [30, 40, 50]];
const [first5, second5, [third5, forth5, fifth5]] = numbers4;
console.log(first5);
console.log(second5);
console.log(third5);
console.log(forth5);
console.log(fifth5);



const stu = [
    ["yashar", 19],
    ["mobin", 20],
    ["sadra", 21]
];

const [[name100,age100],[name11,age11],[name12,age12]] = stu;



console.log(name100,age100);
console.log(name11,age11);
console.log(name12,age12);






