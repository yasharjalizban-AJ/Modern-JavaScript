const myPromise = new Promise((resolve, reject) => {
  resolve("Operation successful!");
});

console.log(myPromise);


Promise.resolve(10)
  .then((result) => {
    console.log(result);

    return result * 2;
  })
  .then((result) => {
    console.log(result);

    return result + 5;
  })
  .then((result) => {
    console.log(result);
  });


const promise1 = Promise.resolve(100);

const promise2 = promise1.then((result) => {
  return result * 2;
});

console.log(promise1);
console.log(promise2);





