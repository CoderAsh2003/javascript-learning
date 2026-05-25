//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n



// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);



// https://262.ecma-international.org/5.1/#sec-11.4.3

//What type do non-primitive data types return?

console.log(typeof heros) // Object
console.log(typeof myObj) //Object
console.log(typeof myFunction) // Function object

//Essentially non-primitive data types can be stored as a reference to a memory location(address)

//Non-primitives can also stores multiple items, objects etc and is slower comparitively.

