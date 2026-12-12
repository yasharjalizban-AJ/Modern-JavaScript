// Promise.then()
// Promise.catch()
// Promise.finally()
// queueMicrotask()

console.log("start");
Promise.resolve().then(() => {
    console.log("Promise 1");
});

console.log("end");     


console.log("a");
setTimeout(() => {
    console.log("b");
},0);

Promise.resolve().then(() => {
    console.log("c");
});
console.log("d");


console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");
});

setTimeout(() => {
  console.log("Timeout 2");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 2");
});

console.log("End");


console.log("Start");

queueMicrotask(() => {
  console.log("Microtask");
});

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");