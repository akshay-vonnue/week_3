//  ################ REFACTOR PROMISE CHAINING WITH ASYNC/AWAIT #############################

// function getUser(){
//     return new Promise((resolve,reject)=>{
//         resolve({
//             id:1,
//             name:'akshay'
//         })
//     })
// }

// function getOrders(userId){
//     return new Promise((resolve,reject)=>{
//         if(!userId){
//             reject("no item found")
//         }
//         resolve({
//             orderId:123,
//             item:'biriyani'
//         })
//     })
// }

// function getOrderDetail(orderId){
//     return new Promise((resolve,reject)=>{
//         resolve({
//             id:123,
//             item:'biriyani',
//             type:'non-veg'
//         })
//     })
// }

// getUser()
//     .then(value => getOrders(value.id))
//     .then((order)=>getOrderDetail(order.id))
//     .then((data)=>console.log(data))

// async function getDetails(){
//     const user = await getUser()
//     const orders = await getOrders(user.id)
//     const order = await getOrderDetail(orders.id)

//     console.log("async/await:")
//     console.log(order)
// }

// getDetails()

//  ################# LOAD DASHBOARD ####################

// function fetchUser(userId){
//     return new Promise((resolve,reject)=>{
//         resolve({
//             id:userId,
//             name:'akshay'
//         })
//     })
// }

// function fetchPosts(userId){
//     return new Promise((resolve,reject)=>{
//         resolve([
//             {
//                 id:0,
//                 title:'sunday',
//                 post:'http://sunday.png',
//                 comments:[
//                     "what are you doing today?",
//                     "funday"
//                 ]
//             },
//             {
//                 id:1,
//                 title:'ceremony',
//                 post:'http://ceremony.png',
//                 comments:[
//                     "Hurray!",
//                     "ye"
//                 ]
//             }
//         ])
//     })
// }

// function fetchTodos(userId){
//     return new Promise((resolve,reject)=>{
//         resolve([
//             {
//                 id:0,
//                 todo:'wake up at 5'
//             },
//             {
//                 id:1,
//                 todo:'morning walk'
//             }
//         ])
//     })
// }

// async function loadDashboard(userId){
//     try {
//         const user = await fetchUser(userId)
//         const posts = await fetchPosts(userId)
//         const todos = await fetchTodos(userId)
        
//         Promise.all([user,posts,todos]).then(value =>{
//             console.log(value[1][0].comments)
//         })

//     } catch (error) {
//         console.error(error)
//     }
// }

// loadDashboard(2)

// ################# SEQUENTIAL - PARALLEL #################

// function runProgram(value){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve(value)
//         }, 1000);
//     })
// }

// async function seqExec(){
//     console.time('sequentail time taken:');
//     let runOne = await runProgram(1)
//     console.log(runOne)
//     let runTwo = await runProgram(2)
//     console.log(runTwo);
//     let runThree = await runProgram(3)
//     console.log(runThree)
//     console.timeEnd('sequentail time taken:');
// }

// async function parExec(){
//     console.time("parallel time taken:")
//     let data = await Promise.all([runProgram(1),runProgram(2),runProgram(3)])
//     console.log(data)
//     console.timeEnd("parallel time taken:")
// }

// seqExec()
// parExec()

//  #################### FOREACH bug in await promise ###################
// foreach does not wait for await

function runProgram(value){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve(value)
        }, 1000);
    })
}

const numbers = [1,2,3,4,5,6,7,8]

// async function forEachTest(){
//     numbers.forEach(async (number)=>{
//         const data = await runProgram(number)
//         console.log(data)
//     })

//     console.log("finished for-each-test")
// }

// forEachTest()

//solution with for...of

// async function forOfTest() {
//     for(let number of numbers){
//         const data = await runProgram(number)
//         console.log(data)
//     }
//     console.log("finished for-of solution test")
// }

// forOfTest()

// solution with Promise.all(arr.map(async fn))

async function promiseMapTest(){
    await Promise.all(numbers.map( async (number) => {
        const data = await runProgram(number)
        console.log(data)
    }))
    console.log("finished promiseAll test with map")
}

promiseMapTest()