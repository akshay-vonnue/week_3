const headerContainer = document.querySelector(".header");
const menuButton = document.querySelector(".hamburgerMenuButton");

menuButton.addEventListener('click',()=>{
        headerContainer.classList.toggle('drawer')
})