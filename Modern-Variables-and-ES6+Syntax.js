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




// old way
let r4 = 5;
let y8 = 7;
let temp = r4;
r4 = y8;
y8 = temp; 
console.log(r4, y8);

// modern way
let rr = 6;
let yy = 8;
[rr, yy] = [yy, rr];
console.log(rr, yy); 

function getnumber(){
    return[100, 200]
};
const [first55,second55] = getnumber();
console.log(first55);
console.log(second55);

const userdata = [
    "yashar",
    19,
    "Developer",
    "salmas"
]

const [name88, age99, job67, city] = userdata;

const masseger00 = 
    `user information
    name: ${name88}
    age: ${age99}
    job: ${job67}
    city: ${city}`;

console.log(masseger00)

// Object Destructuring

// old way
const user77 = {
    name: "yashar",
    age: 19
};

console.log(user77.age);
console.log(user77.name);


// new way
const user44 = {
    name556: "mobin",
    age9090: 19
};

const {name556, age9090} = user44;
console.log(age9090);
console.log(name556);




// we use {} for object destructuring
const user55 = {
    name6667: "yashar",
    age: 19,
};
const {name6667} = user55;
console.log(name6667);

// renameing variable
const user666 = {
    name: "sadra",
    age: 21
};

const { name: username9090 } = user666;

console.log(username9090);



const user545 = {
    name0000: "yashar",
    age0000: 19,
    job0000: "developer"
};
 
const { name0000,
       age0000,
       job0000,
       city0000 = "salmas"
     } = user545;

console.log(city);

const user123 = {
    name: "yashar",
    age: 19,
    job: null
};

const { job = "salamas"} = user123;
console.log(job);

{
    const user123456 = {
        name: "pasha",
        age: 25,
        job: "Developer",
        city: "Tabriz"
    };

    const { name8787, age, ...otherInfo } = user123456;

    console.log(name8787);
    console.log(age);
    console.log(otherInfo);
}

function createUser({
    name,
    age = 18,
    city = "Unknown"
}) {
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
    console.log(`City: ${city}`);
}

createUser({
    name: "Sara"
});


// (...)spread operator
const numbers3344 = [10, 20, 30, 40, 50];
console.log(...numbers3344);


const fruits = ["apple", "Banana", "Orange"];
const newfruits = [...fruits];
console.log(newfruits);
newfruits.push("Mango");
console.log(fruits);
console.log(newfruits);




const frontend = ["HTML", "Css", "JavaScript"];
const backend = ["Node.js", "Django", "C#"]
const fullstack = [...frontend, ...backend];
console.log(fullstack);


const numbers3434 = [1, 2, 3];
const result = [0, ...numbers3434, 4, 5, 6, 7];
console.log(result);


const user3322 = ["yashar", "sadra"];
const newuser8787 = ["mobin", ...user3322, "pasha"];
console.log(newuser8787);



const score = [18, 19, 20, 17, 13];
const highestScore = Math.max(...score);
console.log(highestScore);

const userFromAPI = {
    id: 202,
    name: "Yashar",
    age: 19,
    email: "yasharjalizban@gmail.com",
    role: "soperuser"
};

const updateuser = {
    ...userFromAPI,
    age: 20
};

console.log(updateuser);

// Default Parameters
function Hello(name = "guest"){
    console.log(`Hello ${name}`);
}

Hello("sadra");
Hello();

function create_User ( age = 18, ){
    
    console.log(`age: ${age}`);


}

create_User();


function calcukateprice(price, tax = 10){
    return price + (price * tax / 100);
};
console.log(calcukateprice(100));
console.log(calcukateprice(100, 20));



function generateId(id = Math.random()) {
    console.log(id);
}
generateId();
generateId(100);


// Rest Parameters
function sum(a, b, c) {
    return a + b + c;
};
console.log(sum(10, 20, 30)); 

function sum565(...numbers){
    console.log(numbers);
};

sum565(10, 20, 30, 40, 50, 60);

// calculate the sum of an unlimited number of numbers
function sumAll(...numbers) {
    return numbers.reduce((total, number446) => {
        return total + number446;
    }, 0);
};

console.log(sumAll(10, 20));
console.log(sumAll(10, 20, 30, 40, 40));
console.log(sumAll(10, 20, 30, 40, 50, 60, 70, 80, 90));

const introduse  = (name, ...skills) => {
    console.log(`Name: ${name}`);
    console.log(`skillz: ${skills}`);

};
introduse("yashar", "HTML", "CSS", "JavaScript", "Node.js");


function test (name, age, ...skills) {
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
    console.log(`Skills: ${skills}`);
}

test("yashar", 19, "HTML", "CSS", "JavaScript", "Node.js");


// Enhanced object literals

// property shorthand
const name34343434 = "sadra";
const age34343434 = 21;
const city7878 = "tabriz";

const information = {
    name34343434,
    age34343434,
    city7878
};
console.log(information)

const productname = "laptop";
const price667788 = 240000000;
const brand = "Asus";

const product990 = {
    productname,
    price667788,
    brand
};

console.log(product990);




const name00009 = "yashar";


const user4433 = {
    name: name00009  
};



// method shorthand
const user9876 = {
    name: "yasin",
    greet00 (){
        console.log("Hello");
    }
};

user9876.greet00();



const user4321 = {
    name: "yashar",
    age: 19,

    introduse(){
        console.log(`my name is ${this.name}`);
        console.log(`i am ${this.age} years old`);
    }

};


user4321.introduse();


const product99 = {
    name: "laptop",
    price: 2000,
    discount: 20,

    calculatePrice(){
        return this.price - (this.price * this.discount / 100);
    }

};


console.log(product99.calculatePrice());

const key = "name";
const user443366 = {
    [key]: "yashar"
};

console.log(user443366);


// package =  it`s mean pack + age and show how old pack



// optional chaining .?

const user0987 = {
    name: "yashar",
    profile: {
        contact: {
            emaill: "yasharjalizban@gmail.com"
        }
    }
};

console.log(user0987.profile?.contact?.emaill);
console.log(user0987.profile.contact.emaill);
console.log(user0987.profile?.contact?.phone);

const user345678 = {}
console.log(user345678.profile?.contact?.phone);

// optional chaining in arrays

const students = [
    {
        name: "yashar",
        scores: [18, 20, 19]
    },
    {
        name: "mobin",
    }
];
console.log(students[0].scores[1]);
console.log(students[1].scores?.[0]);

// Nullish Coalescing
const username009988 = null;
const result00 = username009988 ?? "yashar";
console.log(result00);


const username11 = "sadra";
const result11 = username11 ?? "mobin";
console.log(result11);

const age04 = 0;

console.log(age04 || 18);
console.log(age04 ?? 18);



const user05 = {
    name: "pasha",
    age: 0,
    city: null
};


const name05 = user05.name ?? "Guest";
const age05 = user05.age ?? 18;
const city05 = user05.city ?? "Unknown";

console.log(name05);
console.log(age05);
console.log(city05);











































