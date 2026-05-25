//Strings are a collection of induvidual characters.

//In Js, we prefer to define/call string variables by string interpolation(in other words using ``(backticks) and ${} for variable name)

//Let me show you the right and wrong approach

player1 = "Omar"
gameCount = 50

// console.log(player1 + "has" + "played" + gameCount + "games"); Wrong and unethical

console.log(`${player1} has played ${gameCount} games.`);
//Perfect!!

// **************String Methods***********************

//There are various string methods stored under string.__proto__ and can be used for manipulation of strings

//Lets see some of them

let name = "Markus"
let place = new String("Mangalore") //We can think of it like an array with index 0 having M and e with 8. Also its not an array, its an object.
console.log(name.length);
console.log(name.toUpperCase());
console.log(place.charAt(4));
console.log(place.indexOf('a'));


//Substrings
let marsInHindi = place.substring(0,6)
console.log(marsInHindi);

//String.slice also works but with negative values.


//.trim => removes extra whitespaces
const str = "        dog      "
console.log(str.trim());

//replace - helps in urls where we want to replace a part of it

const url = "https://ashrodri.com/logical%20programming"

console.log(`Before replacement, url\n${url}`); //https://ashrodri.com/logical%20programming

const replacedUrl = url.replace('%20',"-") 

console.log(`After replacement, url\n${replacedUrl}`); //https://ashrodri.com/logical-programming



/* String { "Sanitizer" }
​
0: "S"
1: "a"
2: "n"
3: "i"
4: "t"
5: "i"
6: "z"
7: "e"
8: "r"
length: 9
​
<primitive value>: "Sanitizer"
<prototype>: String { "" }
anchor: function anchor()
at: function at()
​
big: function big()
​
blink: function blink()
​
bold: function bold()
​
charAt: function charAt()
​
charCodeAt: function charCodeAt()
​
codePointAt: function codePointAt()
​
concat: function concat()
​
constructor: function String()
​
endsWith: function endsWith()
​
fixed: function fixed()
​
fontcolor: function fontcolor()
​
fontsize: function fontsize()
​
includes: function includes()
​
indexOf: function indexOf()
​ 
isWellFormed: function isWellFormed()
​
italics: function italics()
​
lastIndexOf: function lastIndexOf()
​
length: 0
​
link: function link()
​
localeCompare: function localeCompare()
​
match: function match()
​
matchAll: function matchAll()
​
normalize: function normalize()
​
padEnd: function padEnd()
​
padStart: function padStart()
​
repeat: function repeat()
​
replace: function replace()
​
replaceAll: function replaceAll()
​
search: function search()
​
slice: function slice()
​
small: function small()
​
split: function split()
​
startsWith: function startsWith()
​
strike: function strike()
​
sub: function sub()
​
substr: function substr()
​
substring: function substring()
​
sup: function sup()
​
toLocaleLowerCase: function toLocaleLowerCase()
​
toLocaleUpperCase: function toLocaleUpperCase()
​
toLowerCase: function toLowerCase()
​
toString: function toString()
​
toUpperCase: function toUpperCase()
​
toWellFormed: function toWellFormed()
​
trim: function trim()
​
trimEnd: function trimEnd()
​
trimLeft: function trimStart()
​
trimRight: function trimEnd()
​
trimStart: function trimStart()
​
valueOf: function valueOf()
​
Symbol(Symbol.iterator): function Symbol.iterator()
​
<primitive value>: ""*/