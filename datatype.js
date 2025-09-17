// alert(6+6) // we are using node js not browser so alert is not supported here

let name = "sohail" // string
let age = 18 // number
let isLoggedIn = false // boolean
let state; // undefined
// console.log(typeof state);
// console.log(typeof name);
// console.log(typeof age);
// console.log(typeof isLoggedIn);

// number => 2 to power 53
// bigint
// string => ""
// boolean => true/false
// null => standalone value
// undefined => 
// symbol => unique
// object

//console.log(typeof null);  // object
//console.log(typeof undefined);  // undefined




// *********************************** data types ***********************************/



// Primitive data types // immutable
// 1. number //
// 2. string
// 3. boolean
// 4. null
// 5. undefined
// 6. symbol
// 7. bigint

const score = 100
const scoreValue = 100.3 


//const isLoggedIn = false
const outsideTemp = null

let userEmail = undefined

const id = Symbol("id")
const anotherId = Symbol("id")

//console.log(id === anotherId);

const bigNmber = 633692556666645665566n

const heros = ["shaktiman","naagraj","doga"] // array // non-primitive

const heros2 = { // object // non-primitive
    name: "shaktiman",
    age: 22
}

const myFunction = function () {
    //console.log("hello");
    
} // function // non-primitive

//console.log(typeof myFunction); // function
//console.log(typeof heros2); // object
//console.log(typeof heros); // object
//console.log(typeof bigNmber); // bigint
//console.log(typeof id); // symbol
//console.log(typeof score); // number
//console.log(typeof scoreValue); // number
//console.log(typeof outsideTemp); // object
//console.log(typeof isLoggedIn); // boolean
//console.log(typeof userEmail); // undefined
//console.log(typeof name); // string
//console.log(typeof age); // number
//console.log(typeof isLoggedIn); // boolean

// javascript is a dynamically typed language
// javascript is a case sensitive language
// javascript is a loosely typed language
// javascript is a interpreted language
// javascript is a single threaded language
// javascript is a asynchronous language
// javascript is a garbage collected language
// javascript is a prototype based language
// javascript is a dynamic language
// javascript is a multi-paradigm language
// javascript is a compiled language
// javascript is a interpreted language
// javascript memory management is automatic
// javascrip work memory heap and stack memory area


// ********************************************** Memory ******************************//

// Stack memory //[ primitive]
// Heap memory // [non-primitive]

// Stack memory => primitive data types
// Heap memory => non-primitive data types

let mySoloTexh = "sohail"  

let anotherSoloTexh = mySoloTexh 

anotherSoloTexh = "anwar" 

//STACK MEMORY 



console.log(mySoloTexh);
console.log(anotherSoloTexh);


let user = {
    email: "RdG6I@example.com",
    upi: "user@ybl"
}

let user2 = user

user2.email = "YKt2r@example.com"

// HEAP MEMORY

console.log(user);
console.log(user2);




// Reference data types  [Non-primitive]  // mutable
// 1. array
// 2. object
// 3. function
