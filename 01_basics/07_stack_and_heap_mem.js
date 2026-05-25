/* Lets understand stack and heap memory
All primitive data types are stored in a stack memory. Essentially a copy of the variable value is stored in a stack, so even if another variable takes the value of a previous one, eventually if we change the value of the other variable, the original variable will remain in its original state.
*/

//For example

let name = "Ashton"
let surname = name // Obviously now surname contains "Ashton" as a string value

//Now lets change surname to something else

surname = "Rodrigues"

// Now lets compare what happens when we run console.log

console.log(name) //Retuns Ashton (unchanged)
console.log(surname) // Returns Rodrigues

//But in non-primitives, one change will change everything because it stores a memory address and not the direct value

let player = {
    playerId: "12345",
    playerName: "Koby"
}
let player1 = player
console.log(player1) //Before change
player1.playerName = "Gotham"

console.log(player)
console.log(player1)
//After change
//both will have the updated valuesß