//console.log("HOISTING")

// console.log("Hoisting var")
// {
//     console.log(a)
//     var a = 10;
// }
// console.log(a)

// console.log("Hoisting let")
// {
//     console.log(a)
//     let a = 10;
// }
// console.log(a)

// console.log("Hoisting const")
// {
//     console.log(a)
//     const a = 10;
// }
// console.log(a)

// BLOCKSCOPING
// console.log("BLOCKSCOPING")
// {
//     let a = 10;
// }
// console.log(a)

//TEMPORAL DEAD ZONE
// console.log("TEMPORAL DEAD ZONE")
// console.log(average)
// var average = 2000;
// console.log(sum)
// let sum = 2000;


// console.log("NESTED FUNCTION")

// let val_0 = 0;
// function level_1(){
//     let val_1 = 1;
//     function level_2(){
//         let val_2 = 2;
//         function level_3(){
//             console.log(val_0);
//             console.log(val_1);
//             console.log(val_2);
//         }
//         level_3();
//     }
//     level_2()
// }

// level_1()


//console.log("VAR IN LOOP")
// for(let i=0;i<4;i++){
//     setTimeout(()=>{
//         console.log(`${i}`);
//     },500)
// }