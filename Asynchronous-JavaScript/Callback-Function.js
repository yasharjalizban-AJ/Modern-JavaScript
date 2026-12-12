function sayHello() {
  console.log("Hello!");
}

function executeFunction(callback) {
  callback();
}

executeFunction(sayHello);


function calculate(a, b, callback) {
  const result = a + b;

  callback(result);
}

function showResult(value) {
  console.log("Result:", value);
}

calculate(10, 20, showResult);

function calculate(a, b, callback) {
  const result = a + b;

  callback(result);
}

calculate(5, 3, (result) => {
  console.log("Result:", result);
});


function getUser(callback) {
  console.log("Getting user...");

  setTimeout(() => {
    const user = {
      id: 1,
      name: "yashar",
      age: 19
    };

    callback(user);
  }, 2000);
}

function displayUser(user) {
  console.log("User Name:", user.name);
  console.log("User Age:", user.age);
}

getUser(displayUser);


