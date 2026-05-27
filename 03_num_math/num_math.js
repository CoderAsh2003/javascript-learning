// ++++++++++Numbers+++++++++++++++
const score = 400

const balance = new Number(350231)

console.log(balance);

console.log(balance.toString())

//toFixed, we use to round off precision value

console.log(balance.toFixed(2))

//toPrecise - Round off based on significant digits( before decimal point the precision check starts)

const revenue = 1342.28942752

console.log(revenue.toPrecision(6));


//What if we want to see big numbers with comma (in Indian number system or US/EU)

const bigNum = 1834963639

//We use toLocaleString for this

console.log(`Normally:\n${bigNum}`);// By default it uses the US system
console.log(`In US System:\n${bigNum.toLocaleString()}`);// By default it uses the US system
console.log(`In Indian System:\n${bigNum.toLocaleString('en-IN')}`);// By default it uses the US system

//++++++++++++Math+++++++++++++++++
console.log(`MATH LIBARY`)

console.log(Math.abs(-6)) // |x| , neg->pos

//Rounding off


console.log(Math.round(4.5)) // >x.y -> x+1 for y=5 ,else x.y

//Ceiling and floor
//ceiling is for upper value and floor is for lower value

//Min and Max can find min and max in an array

//Math.random : By default generates number between 0 and 1.
 
//What if I want a specific range

// Assuming we want a number in the range [min,max]

//This is the formula Math.random() * (max - min) + min