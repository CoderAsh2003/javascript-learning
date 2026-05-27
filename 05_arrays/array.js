//Arrays

const myArray = [0,1,2,3,4,5] //elements

//Can contain diff type of elements.

//It is an object

//Js arrays are resizable

//Indexing is from 0 

//Shallow Copy => Heap Memory

//Deep Copy => Stack Memory

//Array Methods

// myArray.push() - Appends elements at end of array

// Array.pop() - Removes element from end of array


//Array.unshift() - Adds element to start of array, other elements are pushed forward

//Array.shift() => removes from start 

//Array.includes(value) => checks if the value exists or not

//Array.indexof => checks if index exists. Returns the index itself

//Array.join() - Convert array to string i.e the type changes

console.log(`Array A: ${myArray}`);

//Slice and Splice

const newA = myArray.slice(1,3)
//Doesnt include index 3 

console.log(`${newA}`);

console.log(`After Slice(Original Array): ${myArray}`);

console.log(`Array C: ${myArray}`);

const newB = myArray.splice(1,3)


console.log(`${newB}`);

console.log(`After Splice(Original Array): ${myArray}`);

//Interview Qn: Splice will modify the original array as well and get those elements stored somewhere else

//Understanding push and concat

const myHeros = ['Spiderman','IronMan']

const theBoys = ['Homelander','Starlight','Soldier Boy']
myHeros.push(theBoys)
console.log(`\n\n\nIf we push the boys array to the heros, the boys array will entirely be stored as a single element of the joined array. ${myHeros}`)

//But if we concat we get what we want.

//Even better: Spread operator. We convert the array elements to induvidual ones


//This is a spread operator array

const allHeros = [...myHeros,...theBoys]

console.log(allHeros);

//Array.flat(depth) => Depth can be infinity, It converts arrays of mutliple sibarrays to a single array

//To convert any object, string etc to an array, we use Array.from

//if it is a json object or key value pairs, we can convert with from but we need to mention how we want the array to be