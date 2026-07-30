// class ValidationError extends Error{
//     constructor(message){
//         super(message)
//         this.message = this.constructor.message,
//         this.error = 'Invalid user error'
//         this.statusCode = 666
//     }
// }

// function validationErrorTest(input){
//     if(input){
//         console.log("im throwing validation error")
//         throw new ValidationError(
//             "user does not exist"
//         )
//     }
// }

// async function typeErrorTest(input){
//     if(typeof input.age === "string"){
//         console.log("im throwing type error")
//         throw new TypeError("age is supposed to be a string")
//     }
// }

// function rangeErrorTest(input){
//     if(input.age < 18){
//         console.log("im throwing Range error")
//         throw new RangeError("Min age limit is 18")
//     }
// }

// let user = {
//     name:'akshay',
//     age:'17',
//     username:'reddituser_1234',
// }

// try {
//     validationErrorTest(user)
// } catch (error) {
//     if(error instanceof ValidationError){
//         console.log(error)
//     }else{
//         console.log(error)
//     }
// }

// typeErrorTest(user)
// try{
//     typeErrorTest(user)
// }catch(error){
//     console.log(error)
// }

// try{
//     rangeErrorTest(user)
// }catch(error){
//     console.log(error)
// }

// const result = 5n/0n;

window.addEventListener("unhandledrejection", (event) => {
  console.warn(`UNHANDLED PROMISE REJECTION: ${event.reason}`);
  alert(event.reason)
});

window.onerror = function(message){
    alert(message)
    return true;
}

function badHandling(){
    return new Promise((resolve,reject)=>{
        reject(new Error("bad gateway here"))
    })
}

badHandling()

home();