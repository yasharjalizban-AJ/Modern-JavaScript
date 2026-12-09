// Object Methods
const user = {
    name: "yashar",
    age: 19,
    introduce (){
        console.log(`Hi my name is ${this.name}`)
    }

};
user.introduce();

const user1 = {
    name: "sadra",
    showName() {
        console.log(`${this.name}`)
    }
};
user1.showName();

const user2 = {
    name: "mobin",
    regularFunction() {
        console.log(`${this.name}`)
    },
    arrowFunction: () => {
        console.log(`${this.name}`)
    }
};
user2.regularFunction();
user2.arrowFunction();

// call(), apply(), bind()
function introduce1(city, country) {
    console.log(`mt name is ${this.name}, ${this.country}, ${this.city} `);

};

const user3 = {
    name: "Yashar",
};

introduce1.call(user3, "Tabriz", "Iran")
introduce1.apply(user3, ["Tabriz", "Iran"]);
const boundFunction = introduce1.bind(user3);
boundFunction("Tabriz", "Iran");


