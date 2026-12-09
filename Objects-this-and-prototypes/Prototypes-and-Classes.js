// Prototypes
const person = {
    greet(){
        console.log("Hello")
    }
};

const user = {
    name:"yashar"
};
Object.setPrototypeOf(user, person);
user.greet();

console.log(user.name);
console.log(user.greet);
console.log(Object.getPrototypeOf(user) === person);

const userMethods = {
    introduce2() {
        console.log(`I am ${this.name}`);
    }
    
};

const user1 = {
    name: "yashar"
};
const user2 = {
    name: "sadar"
};
Object.setPrototypeOf(user1,userMethods);
Object.setPrototypeOf(user2,userMethods);
user1.introduce2();
user2.introduce2();

// Prototype Chain
const animal = {
  eat() {
    console.log("Eating...");
  }
};

const dog = {
  bark() {
    console.log("Woof!");
  }
};

Object.setPrototypeOf(dog, animal);

const puppy = {
  name: "Max"
};

Object.setPrototypeOf(puppy, dog);

puppy.bark();
puppy.eat();
console.log(Object.getPrototypeOf(puppy) === dog);

console.log(Object.getPrototypeOf(dog) === animal);

console.log(Object.getPrototypeOf(animal) === Object.prototype);

// Object.create
const userMethods2 = {
  introduce() {
    console.log(`My name is ${this.name}`);
  }
};

const user3 = Object.create(userMethods2);
user3.name = "pasha";
user3.introduce();


const user4 = Object.create(
  Object.prototype,
  {
    name: {
      value: "yashar",
      writable: true,
      enumerable: true,
      configurable: true
    }
  }
);

console.log(user4.name);


const original = {
  name: "mobin"
};
const copy = { ...original };
const inherited = Object.create(original);

// Classes
class User {
  constructor(name, age) {
    this.name = name; 
    this.age = age;
  }

  introduce3() {
    console.log(
      `I am ${this.name} and I am ${this.age}`
    );
  }
}

const user5 = new User("yashar", 19);
const user6 = new User("sadra", 21);

user5.introduce3();
user6.introduce3();

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

const p1 = new Product("Laptop", 1000);
const p2 = new Product("phone", 1200)
console.log(p1.name);
console.log(p1.price);

console.log(p2.name);
console.log(p2.price);

class Product1 {
    constructor(name, price, category){
        this.name = name,
        this.price = price,
        this.category = category
    }
};
class Product {
  constructor(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
  }
}

const laptop = new Product("Laptop", 1200, "Electronics");

const phone = new Product("Phone", 800, "Electronics");

const book = new Product("JavaScript Book", 30, "Education");




























