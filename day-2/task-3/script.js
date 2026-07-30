// time taken: 2.774s
// function gradeToLetter(score){
//     if(score >= 90){
//         return 'S'
//     }else if(score >=80){
//         return 'A'
//     }else if(score >= 70){
//         return 'B'
//     }else if(score >= 60){
//         return 'C'
//     }else if(score >= 50){
//         return 'D'
//     }else if(score >= 40){
//         return 'F'
//     }
// }

// time taken: 2.656s
// function gradeToLetter(score){
//     switch(true){
//         case score >= 90:
//             return 'S'
//             break;
//         case score >= 80:
//             return 'A'
//             break;
//         case score >= 70:
//             return 'B'
//             break;
//         case score >= 60:
//             return 'C'
//             break;
//         case score >= 50:
//             return 'D'
//             break;
//         case score >= 40:
//             return 'F'
//             break;
//         default:
//             return 'please enter a valid score'
//             break
//     }
// }

// time taken: 2.649ms
// function gradeToLetter(score){
//     return score >= 90 ? 'A' : 
//                 score >= 80 ? 'A' : 
//                     score >= 70 ? 'B' :
//                          score >= 60 ? 'C' :
//                                  score >= 50 ? 'D' :
//                                      score >= 40 ? 'F' :
//                                          'Enter a valid score';
// }


// time taken: 3.535s
// function gradeToLetter(score){
//     let lookup = {}

//     for(let i=90;i<=100;i++){
//         lookup[i] = 'S';
//     }
//     for(let i=80;i<=90;i++){
//         lookup[i] = 'A';
//     }
//     for(let i=70;i<=60;i++){
//         lookup[i] = 'C';
//     }
//     for(let i=40;i<=50;i++){
//         lookup[i] = 'D';
//     }
//     for(let i=30;i<=40;i++){
//         lookup[i] = 'F';
//     }

//     return lookup[score]
// }

// console.time("time taken");
// for(let i=0;i<1000000;i++){
//     console.log(gradeToLetter(49))
// }
// console.timeEnd("time taken")


// const mapItem = new Map()
// mapItem.set(0,"akshay")
// mapItem.set(1,"delwin")
// mapItem.set(2,"anjal")
// mapItem.set(3,"christo")
// mapItem.set(4,"gowri")
// mapItem.set(5,"yasin")

// //WHILE
// function processQueueWhile(items){
//     while(items.size != 0){
//         console.log("inside while")
//         items.delete(items.size-1)
//     }
//     console.log(items)
// }

// //DO WHILE
// function processQueueDoWhile(items){
//     do {
//         items.delete(items.size-1)
//     } while (items.size!=0);
//     console.log(items)
// }

// //FOR
// function processQueueFor(items){
//     for(let item of items){
//         console.log(item)
//     }
// }

// processQueueFor(mapItem)


// VALIDATE USER

// const user = {
//     name:"akshay",
//     email:"a@gmail.com",
//     role:"admin"
// }

// function validateUser(user){
//     return !!(user && user.email && user.email.includes('@') && user.role === 'admin')
// }

// console.log(validateUser(user))


// REFACTOR AN IF ELSE

// let user = {
//     name:'akshay',
//     age:'18',
//     email:'akshay@gmail.com',
//     isStudent:'true',
// }

// function isUserEligible(user){
//     if(user){
//         if(user.isStudent){
//             if(user.age > 18){
//                 if(user.email){
//                     console.log("Continue creating an Account")
//                 }
//             }
//         }
//     }
// }

// function refactoredIsUserEligible(user){
//     if(!user){
//         return
//     }
//     return !!(user.isStudent && user.age > 18 && user.email)
// }

