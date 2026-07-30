// document.getElementById("list").addEventListener('click',()=>{
//     alert("hi")
// })

let ul = document.querySelector(".list");

ul.onclick = function (event){
    let tagName = event.target.tagName;

    // console.log(tagName)

    if(tagName == "BUTTON"){
        let div = event.target.closest("li")
        div.remove()
    }

    if(tagName == "INPUT"){
        let li = event.target.closest("li").querySelector("p")
        console.log(li);
        li.classList.add("strike-through")
    }

    if(tagName == "DIV"){
        console.log(tagName)
        let ul = event.target.closest("ul");

        const listItem = document.createElement("li");
        listItem.classList.add("list-container")

        const itemInput = document.createElement("input");
        itemInput.setAttribute("type","checkbox");

        const itemLi = document.createElement("p")
        itemLi.textContent = "Edit your task";

        const itemButton = document.createElement("button");
        itemButton.textContent = "delete"

        listItem.appendChild(itemInput)
        listItem.appendChild(itemLi)
        listItem.appendChild(itemButton)
        ul.appendChild(listItem)
    }

}

// document.querySelectorAll(".list-container").forEach(item => {
//     item.children[0].addEventListener("click",(e)=>{
//         console.log(e.target.closest("li"))

//         if(e.target.closest("input").checked){
//             item.children[1].classList.add("strike-through");
//             console.log(`completed`)
//         }else{
//             item.classList.remove("strike-through");
//             item.children[1].classList.remove("strike-through");
//             console.log("not completed")
//         }

//     })

//     item.children[1].addEventListener('click',()=>{
//         item.children[1].setAttribute("contentEditable",true)
//     })

//     item.children[2].addEventListener('click',()=>{
//         item.remove()
//     })
// })