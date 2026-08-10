function taskOne(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let isTask1 = true;
            if(isTask1){
                resolve("task one")
            }else{
                reject("task one")
            }
        },1000)
    })
}

function taskTwo(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let isTask2 = true;
            if(isTask2){
                resolve("task two")
            }else{
                reject("task two")
            }
        },1500)
    })
}

function taskThree(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let isTask3 = true;
            if(isTask3){
                resolve("task three")
            }else{
                reject("task three")
            }
        },2000)
    })
}

function taskFour(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let isTask4 = true;
            if(isTask4){
                resolve("task four")
            }else{
                reject("reject in task four")
            }
        },2500)
    })
}

function taskFive(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let isTask5 = true;
            if(isTask5){
                resolve("task five")
            }else{
                reject("task five")
            }
        },3000)
    })
}

taskOne().then((value)=>{console.log(value);return taskTwo()})
        .then((value)=>{console.log(value); return taskThree()})
        .then((value)=>{console.log(value); return taskFour()})
        .then((value)=>{console.log(value); return taskFive()})
        .then((value)=>{console.log(value);})
        .catch((error)=>console.log(error))


function getUser(){
    return new Promise((resolve,reject)=>{
        resolve({
            name:"akshay",
            id:1,
        })
    })
}

function getOrders(userId){
    return new Promise((resolve,reject)=>{
        if(!userId){
            reject("no user found")
        }
        resolve({orderId:123,item:"biriyani"})
    })
}

function getOrderDetail(orderId){
    return new Promise((resolve,reject)=>{
        resolve({
            id:123,
            item:"biriyani",
            type:"non-veg"
        })
    })
}

getUser()
    .then((user)=>{
        console.log(user);
        return getOrders(user.id); 
    })
    .then((order)=>{ 
        console.log(order);
        return getOrderDetail(order.id);
    })
    .then((orderDetail)=>{
        console.log(orderDetail)
    })
    .catch((error)=>{
        console.log(error)
    })


const stepOne = new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve("step one completed")
    }, 500);
})

const stepTwo = new Promise((resolve,reject)=>{
    setTimeout(() => {
        reject("step two completed")
    }, 1500);
})

const stepThree = new Promise((resolve,reject)=>{
    setTimeout(() => {
        reject("step three completed")
    }, 4000);
})


const myPromise = [stepOne,stepTwo,stepThree]

Promise.all(myPromise)
.then(value => console.log("all:",value))
.catch(error => console.error("all:",error))

const myPromise2 = [stepOne,stepTwo]

Promise.allSettled(myPromise2)
.then(value => console.log("allsettled:",value))
.catch(error => console.error("allsettled:",error))

Promise.race([
  new Promise((resolve, reject) => setTimeout(() => resolve(1), 1000)),
  new Promise((resolve, reject) => setTimeout(() => resolve(3), 3000))
]).then(alert);