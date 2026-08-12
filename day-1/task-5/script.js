const employee = [
    {
        id:1,
        name:'akshay',
        dept:'cse',
        salary:25000,
        yoe : 4
    },
    {
        id:2,
        name:'arya',
        dept:'cse',
        salary:70000,
        yoe : 4
    },
    {
        id:3,
        name:'anto',
        dept:'mech',
        salary:45000,
        yoe : 4
    },

    {
        id:4,
        name:'gowri',
        dept:'cse',
        salary:25000,
        yoe : 4
    },
    {
        id:5,
        name:'anjal',
        dept:'ece',
        salary:25000,
        yoe : 4
    },
    {
        id:6,
        name:'delwin',
        dept:'eee',
        salary:25000,
        yoe : 4
    },
    {
        id:7,
        name:'fadhil',
        dept:'cse',
        salary:75000,
        yoe : 4
    },
    {
        id:8,
        name:'akshay',
        dept:'cse',
        salary:72000,
        yoe : 4
    },
    {
        id:9,
        name:'Sona',
        dept:'eee',
        salary:65000,
        yoe : 4
    },
    {
        id:10,
        name:'bucker',
        dept:'cse',
        salary:25000,
        yoe : 4
    },
    {
        id:11,
        name:'nigesh',
        dept:'cse',
        salary:25000,
        yoe : 4
    },
    {
        id:12,
        name:'akshay',
        dept:'cse',
        salary:25000,
        yoe : 4
    },
    {
        id:13,
        name:'seb',
        dept:'cse',
        salary:70000,
        yoe : 4
    },
    {
        id:14,
        name:'jinto',
        dept:'mech',
        salary:45000,
        yoe : 4
    },

    {
        id:15,
        name:'gowri',
        dept:'cse',
        salary:25000,
        yoe : 4
    },
    {
        id:16,
        name:'varis',
        dept:'ece',
        salary:25000,
        yoe : 4
    },
    {
        id:17,
        name:'fazal',
        dept:'eee',
        salary:25000,
        yoe : 4
    },
    {
        id:18,
        name:'fadhil',
        dept:'cse',
        salary:75000,
        yoe : 4
    },
    {
        id:19,
        name:'alen',
        dept:'cse',
        salary:72000,
        yoe : 4
    },
    {
        id:20,
        name:'hari',
        dept:'eee',
        salary:65000,
        yoe : 4
    },
]

//filter department cse
const cseEmployee=employee
        .filter((enginner)=>enginner.dept == 'cse')
        .filter(cseemployee=>cseemployee.salary > 70000)
        .map((employee)=>{
            return(
                {
                    name:employee.name,
                    salary:employee.salary
                }
            )
        }).sort((a,b)=>b.salary - a.salary)

const eceEmployee=employee
        .filter((enginner)=>enginner.dept == 'ece')
        .filter(cseemployee=>cseemployee.salary > 70000)
        .map((employee)=>{
            return(
                {
                    name:employee.name,
                    salary:employee.salary
                }
            )
        }).sort((a,b)=>b.salary - a.salary)

const {name , dept ,salary , yoe} = employee[0]

//MERGE TWO OBJECTS USING SPREAD

 const merged = [...cseEmployee,...eceEmployee]

 console.log(merged)

 //

// console.log(Object.entries(cseEmployee))
// console.log(Object.keys(cseEmployee))
// console.log(Object.values(cseEmployee));

function deepClone(employee){
    let clonedObject = {...employee}
    console.log(clonedObject);
}

deepClone(employee[0])