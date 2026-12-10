function first(){
    console.log("first function");   
}
function second(){
    console.log("second function");
};

first();
second();

function first(){
    console.log("first");

    second();

    console.log("end first");
};

function second(){
    console.log("second");
    third();
    console.log("end second");
};
function third(){
    console.log("third");
}

first();


function calculate(){
    console.log("calculating...");

    return 10 + 20;
}
function showresult(){
    const result = calculate();
    console.log(result);
}

showresult();

function greet(name){
    const message = `Hello ${name}`;
    console.log(message);
};
greet("Yashar");

console.log("start");
setTimeout(() => {
    console.log("timer finished")
}, 2000);

console.log("end");


function countDown(number){
    if (number === 0){
        return;
    }
    console.log(number);
    countDown(number - 1);
}

countDown(3);


function one(){
    console.log("one");
    two();
    console.log("end one");
}
function two(){
    console.log("two");
    three();
    console.log("end two");
}
function three(){
    console.log("three");
}
one();



