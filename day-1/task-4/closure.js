//closure

// function createCounter(){
//     let count = 0;

//     function increment(){
//         return count++;
//     }

//     function decrement(){
//         return count--;
//     }

//     function getCount(){
//         return count;
//     }

//     function reset(){
//         count=0;
//         console.log(`resetted`);
//     }

//     return {
//         increment,
//         decrement,
//         getCount,
//         reset,
//         count
//     }
// }

// let counter = createCounter()
// counter.increment()
// console.log(counter.getCount());


//memoization


// const memoizedFibonacci = ()=>{
//     let cache = {
//         1:0,
//         2:1
//     }

//     return (n)=>{
        
//         if(n in cache){
//             console.log(`inside cache`+cache[n])
//             return;
//         }
//         // setTimeout(()=>{
//         //     console.log(`timeout`)
//         // },4000)
//         let start=0;
//         let end=1;
//         let i =2;
//         while(i<n){
//             let sum = start + end;
//             start=end;
//             end=sum;
//             i++;
//         }
//         cache[i] = end;
//         console.log("outside cache"+end)
        
//     }
// }

// let a = memoizedFibonacci()

// console.time(`time taken`)
// a(3)
// console.timeEnd(`time taken`)

// console.time(`time taken`)
// a(3)
// console.timeEnd(`time taken`)


//ONCE

// function once(){
//     let hasCalled = false;
//     let cache = {}
//     return (n)=>{
//         if(!hasCalled){
//             const result = n * n;
//             cache[n] = result;
//             console.log(result);
//             hasCalled=true;
//         }else{
//             if(n in cache){
//                 console.log(cache[n]);
//             }
//             console.log("function has already been called once")
//         }
//     }
// }

// let onetime = once()
// onetime(2)
// onetime(2)


// let createRatelimiter = ()=>{
//     let limit = 0;
//     // let maxCalls = 2;
//     // let windowStartTime = windowMS;
//     return (maxCalls , windowMS)=>{
//         const now = Date.now()
//         // const windowStartTime = now - windowMS;
//         // const windowEndTime = now + windowMS;
//         //  if(now > windowEndTime){
//         //     limit = 0;
//         //  }
//         setTimeout(()=>{
//             console.log(`timeout ${maxCalls} , ${windowMS}`);
            
//         })
//         if(limit > maxCalls){
//             console.log(`limit reached due to limit`)
//             return
//         }
//         if(now > windowMS){
//             console.log(`limit reached due to time`)
//         }
//         limit++;
//         console.log(limit)
//     }
// }

function greet(){
    return `good mrng`
}

let createRatelimiter = ()=>{
    let count =  0;
    let initial_time = Date.now();
    
    return (fn ,maxCalls , windowMS)=>{
        let current_time = Date.now();

        if(current_time - initial_time >= windowMS){
            count=0;
            initial_time=current_time;
        }

        if(count < maxCalls){
            count++;
            return fn.apply(this);
        }
        return new Error('rate limit reached');
    }
}

let limited = createRatelimiter()

console.log(limited(greet,3,5000))
console.log(limited(greet,3,5000))
console.log(limited(greet,3,5000))
console.log(limited(greet,3,5000))
console.log(limited(greet,3,5000))
console.log(limited(greet,3,5000))
console.log(limited(greet,3,5000))
console.log(limited(greet,3,5000))
