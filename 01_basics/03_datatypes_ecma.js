"use strict"; //This will follow the latest version of JavaScript and will throw errors for any deprecated features or syntax.

//alert doesn't work here because we are using nodeJs not browser js engine


//Data types in JavaScript

//Primitive data types
let name = "John"; //String
let age = 30; //Number
let isMarried = false; //Boolean
let nullValue = null; //Null
let undefinedValue; //Undefined
let symbolValue = Symbol("symbol"); //Symbol

console.log(typeof null); //object (this is a known bug in JavaScript)
console.log(typeof undefined); //undefined


//Non-primitive data types
let person = {
  name: "John",
  age: 30,
  isMarried: false,
}; //Object

let numbers = [1, 2, 3, 4, 5]; //Array

function greet() {
  console.log("Hello!");
} //Function

console.log(typeof name); //string
console.log(typeof age); //number
console.log(typeof isMarried); //boolean
console.log(typeof nullValue); //object (this is a known bug in JavaScript)
console.log(typeof undefinedValue); //undefined
console.log(typeof symbolValue); //symbol
console.log(typeof person); //object
console.log(typeof numbers); //object (arrays are a type of object in JavaScript)
console.log(typeof greet); //function