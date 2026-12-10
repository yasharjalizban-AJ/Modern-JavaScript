console.log("first");
console.log("second");
console.log("third");

function first(){
    console.log("first");
};
function second(){
    console.log("second");
};
function third(){
    console.log("third");
};
first();
second();
third();

// synchronous execution problem
// imagine a program that need to fetch data from a server and this opration takes 3 seconds to complete.
//  If we run the following code,
//  it will block the execution of the next line until the data is fetched from the server. This is called synchronous execution.
// blocking
console.log("start");
// lmagine a blocking operation here
console.log("Data received");
console.log("end");
// Asynchronous
console.log("start");
setTimeout(() => {
    console.log("Data received");
}, 2000);
console.log("end");

console.log("Requesting started");
setTimeout(() => {
    console.log("user data loaded");
},2000);
console.log("Rendering page");


console.log("Program started");
setTimeout(() => {
    console.log("Loading....");
},2000);
console.log("Program ended");









