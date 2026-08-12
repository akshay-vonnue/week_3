// document.querySelectorAll("*").forEach(item => item.addEventListener('click',()=>console.log(`capturing ${item.tagName}`),true))
// // document.querySelector("div").addEventListener('click',(e)=> e.stopPropagation(),true);
// document.querySelector("div").addEventListener('click',(e)=> e.stopImmediatePropagation());
// document.querySelectorAll("*").forEach(item => item.addEventListener('click',()=>console.log(`bubbling ${item.tagName}`),))

submitButton.addEventListener('click',(e)=>{
    e.preventDefault()
})

clickLink.addEventListener('click',(e)=>{
    e.preventDefault()
})