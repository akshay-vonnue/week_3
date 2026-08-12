// ################# DEFAULT BINDING ####################

// function defaultBinding(){
//     console.log(this)
// }

// defaultBinding()

// ################# IMPLICIT BINDING ####################

// let person = {
//     name:"akshay",
//     greet:function(){
//         console.log(` hi ${this.name}`)
//     }
// }

// person.greet()

// ################# EXPLICIT BINDING ####################
// ################# BIND CALL APPLY ####################

// let p1 = {
//     firstname:"akshay",
//     lastname:"antony"
// }

// let p2 = {
//     firstname:"delwin",
//     lastname:"prakash"
// }

// function printName(greet){
//     console.log(`${greet} ${this.lastname},${this.firstname}`);
// }

// printName.bind(p1)("good morning")

// printName.call(p1,"Good morning")

// printName.call(p1,["good morning"])

// ################# NEW ####################

// class User{
//     constructor(name){
//         this.name = name
//     }

//     greet(){
//         console.log(`hi ${this.name}`)
//     }
// }

// const user = new User("akshay");
// user.greet()


// #################  ####################
// #################  ####################
// #################  ####################
// #################  ####################

// 'use strict'

// class User{
//     constructor(name){
//         this.name = name;
//     }

//     greet(){
//         console.log(`hi ${this.name}`)
//     }
// }

// let classMethod = User.greet

// console.log(classMethod)


// ################# ARROW FUNCTION INSIDE CONSTRUCTOR ####################


// class User{
//     constructor(name){
//         this.name = name,

//         this.displayName = ()=>{
//             console.log(`hi ${this.name}`)
//         }
//     }
// }

// let newUser = new User("akshay")
// newUser.displayName()


// ################# BIND ####################

// class User{
//     constructor(name){
//         this.name = name;
//     }

//     greet(){
//         console.log(`hi ${this.name}`)
//     }
// }

// let newUser = new User("akshay");
// let greet = newUser.greet.bind(newUser);
// greet()

// ################# CLASS ####################

// class User{
//     name = "akshay"

//     greet(){
//         console.log(`hi ${this.name} from class field`)
//     }
// }

// let newUser = new User()
// newUser.greet()

// ################# BIND ALL ####################

// const person = {
//     name:'akshay',
//     greet(){
//         console.log(`good mrng ${this.name} from bind`)
//     },
//     wish(){
//         console.log(`wish you luck ! ${this.name}`)
//     }
// }

// const a = person.greet
// a()

// bindAll(person,'greet','wish')
// const a2 = person.greet
// a2()

// function bindAll(obj,...args){
//     args.forEach(method =>{
//         if(typeof obj[method] === 'function'){
//             obj[method]  = obj[method].bind(obj)
//         }
//     })
// }



// #################### ARROW CLASS FIELDS LOSING THEIR CONTEXT ####################

class Animal{
    name = "animal";

    run = ()=>{
        setTimeout(()=>{
            console.log(`running ${this.name}`)
        },1000)
    }
}

const cat = new Animal()
let dog = cat.run
dog()
console.log(Object.getPrototypeOf(cat))