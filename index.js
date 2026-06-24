// This is my first JavaScript Code!
console.log("Hello World!");

let name = "John";
console.log(name);

// Variable name Cannot be a reserved keyword eg var, let, const, true, false
// Variable name should be Meaningful not a, x, y
// Variable name cannot start with a number (1name)
// Variable name cannot contain a space or a hyphen (-)
// Variable name are case sensitive i.e, firstName is different form FirstName

// The let keyword allows reassignment
let interestRate = 0.3;
interestRate = 1;
console.log(interestRate);

// STRING
let named = "Holly";

// NUMBER
let age = 18;

// BOOLEAN
let isApproved = true;

// UNDEFINED
let firstName;
// or let firstName = undefined;

// NULL
let lastName = null; // used in situations where you want to clear the value of a variable. Also used for default values like light mode etc...

// **OBJECT**

let person = {
    hisName: "Vyron",
    hisAge: 18
};
console.log(person);

// Two ways to change the value of the property:

// (a) Dot Notation;
person.hisName = "Evra";
console.log(person.hisName);

// (b) Bracket Notation
person['hisAge'] = 19;
console.log(person.hisAge);

// **ARRAYS**

let selectedColors = ['red', 'blue'];
selectedColors[2] = 1;
console.log(selectedColors.length);

// **FUNCTIONS**

function greet(name, lastName) {
    console.log('Hello ' + name + ' ' + lastName + '!');
}
greet("Vyron", "Pablo");
greet("Just", "Evra");
greet("Ojoy", "Son");

function square(side) {
    return side * side;
}
console.log(square(2));
console.log(square(25));

// CURIOSITY FROM freeCodeCamp
const user = {
	userName: "user123",
	score: 0,
	isActive: false,
	nickName: null
};

if (user.score) {
	console.log("User Score is: " + user.score);
}

if (Object.hasOwn(user, "score")) {
	console.log("User Score is: " + user.score);
}
