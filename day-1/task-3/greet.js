// function greet(name,greeting="Hello"){
//     console.log(greeting + " " + name);
// }

// let greet = function(name,greeting="Hello"){
//     console.log(greeting+" "+name)
// }

// let greet = (name,greeting="Hello")=>{
//     console.log(greeting+" "+name)
// }

// const person = {
//     name:'akshay',
//     age:18,
//     greet:function(){
//         console.log(this.age)
//     }
// }

// person.greet()

//CALCULATOR

// const calculator = {
//     name:"calculator",
//     add : (a,b)=>{
//         return a + b
//     },
//     subtract:(a,b)=>{
//         return a - b
//     },
//     multiply:(a,b)=>{
//         return a * b
//     },
//     divide:(a,b)=>{
//         if(b === 0){
//             console.log("Error: Division by zero");
//             return;
//         }
//         return a/b;
//     }
// }

// console.log(calculator.divide(1,0))

//CREATEMULTIPLIER

// function createmultiplier(factor){
//     return function factory(number){
//         return factor * number;
//     }
// }

// console.log(createmultiplier(7)(3) === 21)


// ARGUMENTS OBJECT
// function sum(a,b,c){
//     console.log(arguments[0]);
//     console.log(arguments[1]);
//     console.log(arguments[2]);

//     return 0;
// }

// sum(1,2,3,5)

//REST PARAMETERS
// function sum(a,b,...args){
//     console.log(args)
//     return a + b
// }

// console.log(sum(1,2,3))


//ARROW FUNCTION DONT HAVE ARGUMENTS OBJECT
// let sum = (a)=> console.log(arguments[0]);
// sum(1,3)
// let values = (...a)=>console.log(a);
// values(1,3,4,5,6)