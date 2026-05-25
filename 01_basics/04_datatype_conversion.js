// "33" => Number
// "33abc" => NaN
// true/false => 1/0
// undefined => Number
// null => 0


// let score = undefined

// let valueInNumber = Number(score)

// console.log(typeof score)
// console.log(typeof valueInNumber)

let isLoggedIn = 1
let boolIsLoggedIn = Boolean(isLoggedIn)

console.log(typeof isLoggedIn)
console.log(isLoggedIn)

console.log(typeof boolIsLoggedIn)
console.log(boolIsLoggedIn)

// "" => to bool => false
// "ash" => to bool => true

// ****************************Operations********************************  


/* We already kno the basic operations which exist in almost every programming language it goes as follows

Add(+)
Subtract(-)
Multiply(*)
Divide(/)
Power(**)
Remainder/Modulo(%)
*/

//String based 

console.log("1" + 2) //returns 12(like a string and not 3 :( )

console.log(1+ "2") //same behavior

console.log("1"+2+2) //just appends

console.log(1+2+"2") //Hmm interesting here it adds the number and then appends the string variable

/* So essentially ECMA script has these rules where it follows certain patterns. in this case the first element decides what happens to the other elements being added to it.*/

//To segregate this, we should remember to use () to separate operations.