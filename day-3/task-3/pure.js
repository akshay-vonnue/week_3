// #################### PURE AND IMPURE FUNCTIONS ####################


let users = [
    {   
        id:0,
        name:"akshay",
        salary:20000
    },
    {
        id:1,
        name:'delwin',
        salary:20000
    }
]

function updateUsers(users,id,changes){
    users[id].salary = changes
    return users
}

let newUser = updateUsers(users,1,30000)

console.log(users === newUser)
console.log(users)
console.log(newUser)

function pureupdateUsers(users,id,changes){
    return users.map(user => user.id == id ? {...users,salary:changes} : user)
}

let pureUser = pureupdateUsers(users,1,40000)

console.log(pureUser === users);
console.log(pureUser)
console.log(users)



// #################### NESTED FREEZE ####################

let users = [
    {
        name:"akshay",
        education:{
            year:2022,
            course:"BTech",
            place:"wayanad"
        },
        personal_details:{
            dob:{
                month:"may",
                day:"sunday",
                date:2,
                year:2004
            }
        }
    },
    {
        name:"delwin",
        education:{
            year:2022,
            course:"BTech",
            place:"wayanad"
        },
        personal_details:{
            dob:{
                month:"may",
                day:"sunday",
                date:2,
                year:2004
            }
        }
    }

]

// Object.freeze(users)

// users.name = "antony"

// console.log(users)

// users.personal_details.dob.month = "january"

// console.log(users)

function deepFreeze(obj){
    let propNames = Reflect.ownKeys(obj);

    for(let name of propNames){
        const value = obj[name];

        if(value && typeof(value) == "object"){
            deepFreeze(value)

        }

    }

    return Object.freeze(obj)
}

deepFreeze(users)

Object.freeze(users[0].personal_details.dob)

users[0].personal_details.dob.month = "decemeber"

console.log(users);


// #################### FIVE STEP PIPELINE ####################

let csvData = `Dataset 1, Dataset 2, Dataset 3
            100,200,300
            120,240,210
            320,140,310`;


function parseCSV(data){
    
}

function validateRows(){

}

function transformRows(){

}

function filterInvlaid(){

}

function formatOutput(){

}

function callAll(){

}