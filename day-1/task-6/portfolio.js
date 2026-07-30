const projectHeader = document.getElementById("project-header");
console.log(projectHeader)

const cardOverlay = document.getElementsByClassName("project-link");
console.log(cardOverlay)

const overlay = document.querySelector(".overlay");
console.log(overlay)

const headers = document.querySelectorAll("h2");
console.log(headers)

const tagExample = document.getElementsByTagName("img");
console.log(tagExample)


//DOM TRAVERSAL
const projectTitle = document.querySelector("#project-header");

const parentNode = projectTitle.parentElement
console.log(parentNode)

const childNode = projectTitle.firstChild
console.log(childNode)

const lastchildNode = projectTitle.lastChild
console.log(lastchildNode)

const nextSibling = projectTitle.nextSibling
console.log(nextSibling)

//APPEND CARD

function addCard(title,body,image){
    let card = `
        <div class="project-1 wrapper">
          <div class="overlay">
            <h3 id="project-header">${title}</h3>
            <div>
              <a href="" class="project-link">Github</a>
              <a href="">Site</a>
            </div>
          </div>
          <img
            src=${image}
            width="40px"
            height="40px"
            alt=""
            class="project-1-img"
          />
          <div class="project-1-content">
            <div>React , Node js</div>
            <div>Peoject 1</div>
            <div class="project-body">
            </div>
          </div>
        </div>
    `;

    const newDiv = document.createElement("div");
    newDiv.innerHTML = card;
    document.querySelector(".main-container").appendChild(newDiv);
    document.querySelector(".project-body").textContent=body;
}

addCard("hi","hi","https://images.squarespace-cdn.com/content/v1/5a78b94a90bade124da7b30d/1588616362510-2Q5BSEAAINACCEB4AGDR/mona-lisa.jpg")

function removeCard(id){
    document.getElementById(id).remove();
}

function clearAllCards(){
    document.querySelectorAll(".wrapper").forEach(item=>item.remove());
}

// removeCard("project-1")
// clearAllCards()