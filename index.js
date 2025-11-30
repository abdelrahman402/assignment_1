///////////////////////////////part 1//////////////////////////////
//1-
// let x = "123";
// let y = 7;
// let z = Number(x) + y;
// console.log("the output is " + z);

//2-
// let x = 0;

// if(!x){
//     console.log("Invalid")
// }
// else{
//     console.log("valid")
// }

//3-
// for(let i = 0; i<=10 ; i++){
//     if(i%2==0){
//         continue
//     }
//     else{
//         console.log(i);
//     }
// }

//4-
// let arr = [1, 2, 3, 4, 5];

// let  filteredArray = arr.filter(function(x){
//     if(x%2==0){
//         return x
//     }
// })
// console.log(filteredArray)

//5-
// let arr1 = [1,2,3];
// let arr2 = [4,5,6];
// let arr3 = [...arr1] +","+ [...arr2];
// console.log(arr3);

//6-
// let day = 2;

// switch(day){
//     case 1:
//         console.log("Sunday");
//         break;
//     case 2:
//         console.log("Monday");
//         break;
//     case 3:
//         console.log("Tuesday");
//         break;
//     case 4:
//         console.log("Wednesday");
//         break;
//     case 5:
//         console.log("Thursday");
//         break;
//     case 6:
//         console.log("Friday");
//         break;
//     case 7:
//         console.log("Saturday");
//         break;
//     default:
//         console.log("that is not a day of the week bro");
// }

//7-
// let arr = ["a", "ab", "abc"];
// let mappedArray = arr.map(function(x){
//     return x.length
// })
// console.log(mappedArray)

//8-
// let number = 15;
// function divisible(number){
//     if(number%3==0 && number%5==0){
//         console.log("Divisible by both")
//     }
//     else{
//         console.log("not divisable by 3 and 5")
//     }
// }
// divisible(number);

//9-
// let number = 25;

// const square = (number)=>{
//     console.log(number**2)
// }

// square(number)

//10-
// const person = {name: 'John', age: 25}
// let destruct = ({name, age}) =>{
//  console.log(`${name} is ${age} year old`);
// }
// destruct(person);

//11-
// let arr = [1,2,3,4,5]
// const sum = (...num)=>{
//     let total = 0;
//     for (let n of num) {
//         total += n;
//     }
//     console.log(total);
// }
// sum(...arr)

//12-
// const promise = new Promise(() => {
//     let succse = true;
//     setTimeout((succse) => {
//         console.log("success")
//     }, 3000);
// });

//13-
// let arr =[1, 3, 7, 2, 4];

// const max = (...number) =>{
//     let maximum = 0
//     for(let i = 0; i<number.length; i++){
//         if(number[i] > maximum){
//             maximum = number[i];
//         }
//     }
//     console.log("the max number is " + maximum)
// }
// max(...arr);

//14-
// const person = {name: 'John', age: 25}

// const swap = (person) =>{
// let keys = Object.keys(person);
// console.log(keys);
// }
// swap(person);

//15-
// let word = "The quick brown fox"
// let split = word.split(" ")
// console.log(split)

///////////////////////////////part 2//////////////////////////////
//1- for each works on arrays and it is uesd for looping on every element of the array
// for of Any iterable (including arrays) and it is used for looping but unlike for each it can use keywords like break contuiue and reture so it can exit the loop early

//2- hoisting is when variable and function declarations are moved to the top of their scope, before execution.
//example
// console.log(x); the x in the example becomes undfinded insted of not defined 
    // var x = 5;
//temprary dead zone is the time between entering the scope and the point where a let or const variable is declared.
    //example
    // console.log(a);  ReferenceError
    // let a = 5;       TDZ ends here as it gets initialized and declared
    // console.log(a);  the output becomes 5

//3- == compares values only. 
//   === Compares both value AND type.
    
//4-try throw an error inside the try block.
//catch: If an error happens, the catch handles it.
//in Async Without try-catch, these errors can crash your program.

//5- in Conversion You explicitly convert a value from one type to another using functions like Number().
//example 
    // let x = "123";
    // let y = 7;
    // let z = Number(x) + y;
    // console.log("the output is " + z);
// in Coercion converts types when it expects a certain type without you interfiring with it.
//example 
    //console.log(true + 1);   the output becomes 2 as true is considerd as 1 
