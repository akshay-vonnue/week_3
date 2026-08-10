// // event loop will wait for the stack to be empty to push the process on the queue to the stack.
// // webAPI callback task queue
// // Promises micro task queue  .then .catch .finally


// //  1

// console.log("hi")

// setTimeout(()=>{
//     console.log("inside the webapi with 3000");
// },3000)

// console.log("bye")

// // 2

// console.log("hi")

// setTimeout(()=>{
//     console.log("inside the webapi with 0");
// },0)

// console.log("bye")

// // 3

// console.log("start")

// setTimeout(()=>{
//     console.log("SetTimeout called")
// },0)

// Promise.resolve().then(()=>{
//     console.log("promise resolved")
// })

// console.log("end")

// // 4

// console.log("queue Micro Stack start")

// queueMicrotask(()=>{
//     console.log("executed queue Micro Stack")
// })

// console.log("queue Micro Stack end")

//  5

// Promise.resolve()
//     .then(()=>console.log(1))

// setTimeout(()=>console.log(2),10)

// queueMicrotask(()=>{
//     console.log(3)
//     queueMicrotask(()=>console.log(4))
// })

// console.log(5)

// 6

// prediction: settimeout execute last because it is pushed to the task queue and processed when the call stack is empty

// setTimeout(()=>{
//     console.log("inside settimeout")
// })

// console.log("testing log vs setTimout")

// 7
// Queue micro task execute first because micro task queue has more priority
// setTimeout(()=>{
//     console.log("testing setTimout vs QueueMicroTasks")
// })

// queueMicrotask(()=>{
//     console.log("queueMicroTask")
// })

// 8
// prediction: both get pushed to the micro task queue and outputs based on fifo order
// Promise.resolve()
//     .then(()=>console.log("promise resolved"))

// queueMicrotask(()=>{
//     console.log("queue micro task")
// })

// 9
// prediction consoles works first and queue microtask execute last by eventloop when the call stack is empty
// console.log("console start")
// 
// queueMicrotask(()=>{
    // console.log("queue microtask executing")
// })
// 
// console.log('console end')

// 10

// prediction:
// inside queueMicroTask start
// inside queueMicroTask intermediate
// inside the second timer in queueMicroTask
// inside the first timer in queueMicroTask
// because the console statements works directly on the call stack
// setTimeout after getting served the time get pushed to task queue
// overall queue micro task is the parent so it get pushed to the micro task queue and gets executed first

// queueMicrotask(()=>{
//     console.log("inside queueMicroTask start")

//     setTimeout(()=>{
//         console.log('inside the first timer in queueMicroTask')
//     },300)

//     console.log("inside queueMicroTask intermediate")

//     setTimeout(()=>{
//         console.log("inside the second timer in queueMicroTask")
//     },100)
// })


// Promise.resolve()
//     .then(()=>console.log(1))

// setTimeout(()=>console.log(2),10)
 
// queueMicrotask(()=>{
//     console.log(3)
//     queueMicrotask(()=>console.log(4))
// })
 
// console.log(5)


// answer : 5 1 3 4 2