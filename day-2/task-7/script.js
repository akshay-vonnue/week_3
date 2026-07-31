let timer;
let heading;
let serviceContainer = document.querySelector(".service-container");
let p = document.createElement('p')
p.innerText = "NO match found"


document.getElementById("search-service").addEventListener('input',(e)=>{
    let count = 0;
    clearTimeout(timer)

    timer = setTimeout(() => {
        let items = document.querySelectorAll(".service-item")
            items.forEach(item => {
            heading = item.querySelector("h2");
            paragraph = item.querySelector("p")

            const headingVal = heading.innerText
            const index = headingVal.toLowerCase().indexOf(e.target.value)
            console.log(headingVal ,":",index)

            if(index>=0){
                const match = headingVal.substring(index,index+e.target.value.length)
                heading.innerHTML = headingVal.replace(match,`<span class="highlight">${match}</span>`);
            }

            if(heading.innerText.includes(e.target.value)){
                item.classList.remove('filter-hide')

            }else{
                item.classList.add('filter-hide')
            }
            console.log(e.target.value,":",count)
            
        })

        console.log("itemlenf",items.length)

        const filteredCount = document.querySelectorAll(".filter-hide").length 
        if(filteredCount == items.length){
            document.querySelector("#no-result-found").classList.remove('no-result-found')
        }else{
            document.querySelector("#no-result-found").classList.add('no-result-found')
        }
    }, 300);
})
