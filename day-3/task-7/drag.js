let todoList = [
    {
        id:0,
        title:"wakeup"
    },
    {
        id:1,
        title:"workout"
    },
    {
        id:2,
        title:"job"
    },
    {
        id:3,
        title:"sleep"
    },
    
]

let progressList = []
let doneList = []

let inProgessColumn = document.getElementById('in-progress')
let doneColumn = document.getElementById('done')

let todoRenderer =  document.querySelector('.todo-render')
let inProgressRenderer = document.querySelector('.progress-render')
let doneRenderer = document.querySelector('.done-render')

function renderColumn(list,column){

    console.log("render:",column);
    column.replaceChildren()

    console.log(list)
    console.log(column)

    list.forEach(item=>{
        saveToStorage()
        console.log(item)
        let div = document.createElement("div")
        div.classList.add("list")
        div.innerText = item.title
        div.setAttribute("draggable",true)
        div.setAttribute("tabindex",`0`)
        div.setAttribute("id",item.id)
        div.addEventListener('dragstart',(e)=>{
            console.log('list id:',item.id)
            e.dataTransfer.setData("text/plain",item.id)

            console.log("data transferred:",e.dataTransfer.getData("text/plain"))
            console.log('dragstart')
        })

        console.log("appending column:",column.appendChild(div))

        console.log("item's parent element:",div.parentElement.id)

        div.addEventListener('keydown',(e)=>{
        if(e.key == 'ArrowRight'){
            if(div.parentElement.id === 'todo'){
                console.log("todoitem -> progress")
                console.log(div.id)
                let selectedTodoItem = todoList.find((todoItem) =>todoItem.id === Number(div.id));
                console.log(selectedTodoItem)
                progressList.push(selectedTodoItem)
                todoList.splice(todoList.indexOf(selectedTodoItem),1)

                renderColumn(todoList,todoRenderer)
                renderColumn(progressList,inProgressRenderer)
            }   

            else if(div.parentElement.id === 'progress'){
                console.log("progressitem -> doneItem")
                console.log(item.id)
                let selectedProgressItem = progressList.find((progressItem)=>progressItem.id === Number(div.id))
                console.log(selectedProgressItem)
                doneList.push(selectedProgressItem)
                progressList.splice(progressList.indexOf(selectedProgressItem),1)

                renderColumn(progressList,inProgressRenderer)
                renderColumn(doneList,doneRenderer)
            }   
        }})
    })
}

readFromStorage()

console.log(todoRenderer)
console.log(inProgressRenderer)
console.log(doneRenderer)

function saveToStorage(){
    localStorage.setItem('todo-list',JSON.stringify(todoList))
    localStorage.setItem('progress-list',JSON.stringify(progressList))
    localStorage.setItem('done-list',JSON.stringify(doneList))
}

function readFromStorage(){
    let t = localStorage.getItem('todo-list');
    let p = localStorage.getItem('progress-list');
    let d = localStorage.getItem('done-list');
    if(t){
        todoList = JSON.parse(t)
    }
    if(p){
        progressList = JSON.parse(p)
    }
    if(d){
        doneList = JSON.parse(d)
    }
    renderColumn(todoList,todoRenderer)
    renderColumn(progressList,inProgressRenderer)
    renderColumn(doneList,doneRenderer)
}

// todoList.forEach((todo)=>{

//     let div = document.createElement("div");
//     div.classList.add("list")
//     div.innerText = todo.title
//     div.setAttribute("draggable",true)
//     div.setAttribute("id",todo.id)
    
//     todoRenderer.appendChild(div)
// })

// let lists = document.querySelectorAll(".list");
// console.log("lists:",lists)

// lists.forEach(list => {
//     console.log(list.outerHTML)
//     list.addEventListener('dragstart',(e)=>{
//         console.log('list id:',list.id)
//         e.dataTransfer.setData("text/plain",list.id)

//         console.log("data transferred:",e.dataTransfer.getData("text/plain"))
//         console.log('dragstart')
//     })
// })

// inprogress

inProgessColumn.addEventListener('dragover',(e)=>{
    console.log("dragover inprogress column")
    e.preventDefault()
})

inProgessColumn.addEventListener('dragenter',(e)=>{
    inProgessColumn.style.backgroundColor = 'rgb(37, 46, 23)'
})

inProgessColumn.addEventListener('dragleave',(e)=>{
    inProgessColumn.style.backgroundColor = 'darkolivegreen'
})

inProgessColumn.addEventListener('drop',(e)=>{
    e.preventDefault()
    let data = e.dataTransfer.getData("text/plain")

    console.log("dragover drop data",data)

    inProgessColumn.style.backgroundColor = 'darkolivegreen'

    let todoItem = todoList.find((item) =>item.id === Number(data))
    console.log('todo item to progress:',todoItem)
    console.log("removable index:") 
    progressList.push(todoItem)
    todoList.splice(todoList.indexOf(todoItem),1)

    console.log("todo:",todoList)
    console.log("progress:",progressList)

    renderColumn(todoList,todoRenderer)
    renderColumn(progressList,inProgressRenderer)
})

// done

doneColumn.addEventListener('dragover',(e)=>{
    console.log("dragover done column")
    e.preventDefault()
})

doneColumn.addEventListener('dragenter',(e)=>{
    doneColumn.style.backgroundColor = 'rgb(37, 46, 23)'
})

doneColumn.addEventListener('dragleave',(e)=>{
    doneColumn.style.backgroundColor = 'darkolivegreen'
})

doneColumn.addEventListener('drop',(e)=>{
    const data = e.dataTransfer.getData("text/plain")
    console.log("data fetched:",data);

    let doneItem = progressList.find((item) =>item.id === Number(data))
    console.log('todo item to progress:',doneItem)
    console.log("removable index:") 
    doneList.push(doneItem)
    progressList.splice(doneList.indexOf(doneItem),1)

    console.log("progress:",progressList)
    console.log("done:",doneList)

    renderColumn(progressList,inProgressRenderer)
    renderColumn(doneList,doneRenderer)
})

// todo
document.querySelector(".todo-add").addEventListener('click',(e)=>{
    e.preventDefault()
    let form = document.querySelector(".todo-form");
    console.log(form)
    const formdata = new FormData(form)

    todoList.push({
        id:todoList.length,
        title:formdata.get("todo")
    })

    renderColumn(todoList,todoRenderer)

})

document.querySelector(".todo-delete").addEventListener('click',(e)=>{
    e.preventDefault()
    todoList.pop()
    saveToStorage()
    renderColumn(todoList,todoRenderer)
})

// progress

document.querySelector(".progress-add").addEventListener('click',(e)=>{
    e.preventDefault()
    let form = document.querySelector(".progress-form");
    console.log(form)
    const formdata = new FormData(form)

    progressList.push({
        id: progressList.length === 0 ? 0 : progressList[progressList.length - 1].id + 1,
        title:formdata.get("progress")
    })

    renderColumn(progressList,inProgressRenderer)

})

document.querySelector(".progress-delete").addEventListener('click',(e)=>{
    e.preventDefault()
    progressList.pop()
    saveToStorage()
    renderColumn(progressList,inProgressRenderer)
})

// done

document.querySelector(".done-add").addEventListener('click',(e)=>{
    e.preventDefault()
    let form = document.querySelector(".done-form");
    console.log(form)
    const formdata = new FormData(form)

    doneList.push({
        id:doneList.length === 0 ? 0 : doneList[doneList.length -1].id + 1,
        title:formdata.get("done")
    })

    renderColumn(doneList,doneRenderer)
})

document.querySelector(".done-delete").addEventListener('click',(e)=>{
    e.preventDefault()
    doneList.pop()
    renderColumn(doneList,doneRenderer)
})

// document.querySelectorAll('.list').forEach((item)=>{
//     item.addEventListener('keydown',(e)=>{
//         if(e.key == 'ArrowRight'){
//             console.log('pressed arrow right')
//             if(item.parentElement.id === 'todo'){
//                 console.log(item.id)
//                 let todoItem = todoList.find((todoItem) =>todoItem.id === Number(item.id));
//                 console.log(todoItem)
//                 progressList.push(todoItem)
//                 todoList.splice(progressList.indexOf(todoItem),1)

//                 renderColumn(todoList,todoRenderer)
//                 renderColumn(progressList,inProgressRenderer)
//             }
//         }
//         // if(e.key == 'ArrowRight'){
//         //     console.log('pressed arrow right')
//         //     if(item.parentElement.id === 'todo'){
//         //         console.log(item.id)
//         //         let todoItem = todoList.find((todoItem) =>todoItem.id === Number(item.id));
//         //         console.log(todoItem)
//         //         progressList.push(todoItem)
//         //         todoList.splice(todoList.indexOf(todoItem),1)

//         //         renderColumn(todoList,todoRenderer)
//         //         renderColumn(progressList,inProgressRenderer)
//         //     }
//         // }
//     })
// })
