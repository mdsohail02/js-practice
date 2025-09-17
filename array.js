//array

let fruits = ["apple", "banana", "orange", "mango", "kiwi"]

let intFruits = new Array ("dragon fruit", "fig", "guava", "jackfruit", "lychee")

let mixedFruits = ["apple", "banana", "orange", "mango", "kiwi", 1, 2, 3, 4, 5] 

//fruits[0] = "strawberry"; // added item in array with length number remove excisitng item and add you put value
//fruits.push("seb") // last item in array added
//fruits.unshift("seb")  // start item in array added
//fruits.pop()  // last item in array remove
//fruits.shift() // start item in array remove
//fruits.reverse() // reverse array
//fruits.sort() // sort array
//fruits.splice(1, 2) // remove item from array and add new item in array 
//fruits.splice(1, 0, "seb") // remove item from array and add new item in array
//fruits.slice(1, 3)

//fruits.indexOf("kiwi") //
//fruits.includes("kiwi")

//fruits.join("-")
//fruits.toString()
//

//console.log( fruits);

const marvel = ["iron man", "captain america", "thor", "hulk", "black widow"]
const dc_heroes = ["superman", "batman", "wonder woman", "flash", "green lantern"]

//marvel.push(dc_heroes)



//const all_heroes = marvel.concat(dc_heroes)
//console.log(all_heroes);

//const all_heroes = [...marvel, ...dc_heroes] // spread operator
//console.log(all_heroes);


const anotherarry =  [1,3,6, 9, [2, 4, 5], 7, [8, 9]]
const realarray = anotherarry.flat(Infinity) // flat
console.log(realarray);

console.log(anotherarry[5][1]);



