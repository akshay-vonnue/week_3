const headings = document.querySelectorAll(".head")
const cards = document.querySelectorAll(".home-grid-item");
const scrollButton = document.querySelector('.back-to-top-button');
// console.log("heading:",headings)

const observer = new IntersectionObserver(entries =>{
    entries.forEach(entry => {
        // console.log(entry)
        entry.target.classList.toggle("visible", entry.isIntersecting)
    })
})

const cardsObserver = new IntersectionObserver(entries =>{
    entries.forEach(entry => {
        // console.log(entry)
        entry.target.classList.toggle("visible", entry.isIntersecting)
    })
})

headings.forEach(heading=>{
    observer.observe(heading)
    // console.log("observing...")
})

cards.forEach(card=>{
    cardsObserver.observe(card)
})


// scroll

// document.addEventListener('scroll',()=>{
//     const progress = (window.scrollY / document.body.scrollHeight) * 100;
//     document.querySelector('.scroll-progress').style.width = ("--progress",`${progress*2}%`);
// })


function scrollBarAnimation(timestamp){
    const progress = (window.scrollY / document.body.scrollHeight) * 100;
    document.querySelector('.scroll-progress').style.width = ("--progress",`${progress*2}%`);
}

scrollButton.addEventListener('click',()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
})

document.addEventListener('scroll',()=>{
    if(window.scrollY >= 300){
        scrollButton.style.display  = "block";
    }else{
        scrollButton.style.display  = "none";
    }
})

document.addEventListener('scroll',()=>{
    requestAnimationFrame(scrollBarAnimation)
})