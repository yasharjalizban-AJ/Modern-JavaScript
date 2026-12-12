console.log("start");
setTimeout(() => {
    console.log("TIMER");
}, 2000);
console.log("end");





console.log("start");


setTimeout(() => {
    console.log("timer finished");
}, 0);


function calculate(){
    let total = 0;
    for(let i = 0; i < 100000; i++) {
        total += i;
    }
    console.log("Calculation finished");
}

calculate();
console.log("end");








console.log("A");

setTimeout(() => {
    console.log("B");
}, 3000);

setTimeout(() => {
    console.log("C");
}, 2000);

setTimeout(() => {
    console.log("D");
}, 1000);

console.log("E");


console.log("program started");
setTimeout(() => {
    console.log("task 1");
}, 3000);

setTimeout(() => {
    console.log("task 2");
}, 1000);

setTimeout(() => {
    console.log("task 3");
}, 2000);


console.log("program running");
setTimeout(() => {
    console.log("program finished");
}, 5000);


















