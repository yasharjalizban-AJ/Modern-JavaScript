// Object Destructuring
const user = {
    name: "pasha",
    age: 23,
    city: "Tabriz"
};
const {name, age} = user;
console.log(name);
console.log(age);

// Object Immutability
const user1 = {
    name: "yashar",
    age: 16
};
const updateduser = {
    ...user1,
    age: 19
};

console.log(user1);
console.log(updateduser);


