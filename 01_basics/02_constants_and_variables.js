//const - value cannot be changed
const accountId = "12334";

let accountEmail = "example@example.com"; //Best option to use when we want to change the value of a variable. It is block scoped.

var accountPassword = "ABCDEFGH"; //cannot be defined under a scope. like a function or a block. It is globally scoped.

accountCity = "Mangalore";

// accountId = "56789"; // This will throw an error because accountId is a constant

console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity]); // This will print the values of the variables in a table format