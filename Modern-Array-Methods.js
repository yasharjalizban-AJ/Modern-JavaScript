// forEach
const numbers = [10, 20, 30, 40];

numbers.forEach(function(number) {
  console.log(number);
});

const names = ["Yashar", "Sadra", "Mobin"];

names.forEach((name, index) => {
  console.log(`${index}: ${name}`);
});

// map
const numbers1 = [1, 2, 3, 4];

const doubled = numbers1.map(number => {
  return number * 2;
});

console.log(doubled);

const products = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Tablet", price: 300 }
];

const productCards = products.map(product => {
  return {
    title: product.name,
    priceWithTax: product.price * 1.1
  };
});

console.log(productCards);

// filter
const numbers2 = [5, 10, 15, 20, 25, 30];

const result = numbers2.filter(number => {
  return number > 10;
});

console.log(result);

// find
const numbers3 = [5, 10, 15, 20, 25];

const result1 = numbers3.find(number => number > 10);

console.log(result1);

// reduce

const numbers4 = [10, 20, 30, 40];

const total = numbers4.reduce((acc, current) => {
  return acc + current;
}, 0);

console.log(total);

// some
const numbers5 = [1, 3, 5, 8];

const hasEvenNumber = numbers5.some(number => {
  return number % 2 === 0;
});

console.log(hasEvenNumber);

// every
const numbers6 = [2, 4, 6, 8];

const allEven = numbers6.every(number => {
  return number % 2 === 0;
});

console.log(allEven); 

// sort
const fruits = ["Banana", "Apple", "Orange", "Mango"];

fruits.sort();

console.log(fruits);


