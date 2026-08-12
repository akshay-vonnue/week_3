// #################### FLATMAP ####################


let orders = [
    {
        id:1,
        name:'order-1',
        items:["pen","pencil","eraser"]
    },
    {
        id:2,
        name:'order-2',
        items:["bread","bacon","butter"]
    }
]

console.log( orders.flatMap(order => `${order.id} - ${order.items}`))

// #################### FINDLAST & FINDLASTINDEX ####################


let logs = [
    {
        id:1,
        time:'12:00:12 21-01-2025',
        status:'success'
    },
    {
        id:2,
        time:'1:34:17 22-01-2025',
        status:'success'
    },
    {
        id:3,
        time:'2:50:22 23-01-2025',
        status:'error'
    },
    {
        id:4,
        time:'7:00:12 24-01-2025',
        status:'success'
    },

]

console.log(logs.findLast(log => log.status === 'error'))
console.log(logs.findLastIndex(log => log.status === 'error'))


// #################### CHUNK & ZIP & GROUPBY ####################

function chunk(array,size){
    const chunkedArray = []
    for (var i = 0; i < array.length; i+=size) {
        chunkedArray.push(array.slice(i,i+size))
    }
    console.log(chunkedArray)
}

chunk([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],2)

function zip(...array){
    let result = []
    for (let i = 0; i < Math.min(array[0].length,array[1].length); i++) {
        result.push([array[0][i],array[1][i]]);
    }
    console.log(result)
}

zip([1,2,3],['a','b','c'])


let electronics = [
    {
        make:'apple',
        model:'iphone17',
        price:78000
    },
    {
        make:'xiaomi',
        model:'redmi',
        price:22000
    },
    {
        make:'xiaomi',
        model:'redmi',
        price:50000
    },
    {
        make:'apple',
        model:'iphone 18 pro',
        price:78000
    },
]

function groupBy(arr,keyFn){
    result = arr.reduce(keyFn,{})
    console.log(result)
}


groupBy(electronics,function(r,a){
        r[a.make] = r[a.make] || []
        r[a.make].push(a)
        return r;
},0)


//#################### ARRAY . FROM ####################

let calendar = Array.from({length:12},(_,i)=>new Date(2026,i).toLocaleString('default',{month:'long'}))

console.log(calendar)