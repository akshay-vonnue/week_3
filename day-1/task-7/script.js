let userPreferenceTheme = localStorage.getItem('dark-theme-preference'); 
const checkbox = document.getElementById("change-scheme");
console.log(userPreferenceTheme)

if(userPreferenceTheme){
    document.documentElement.setAttribute('data-theme',userPreferenceTheme);

    if(userPreferenceTheme === "dark"){
        checkbox.checked=true;
        checkbox.setAttribute("aria-pressed",true);
    }else{
        checkbox.checked=false;
        checkbox.setAttribute("aria-pressed",false);
    }
}


checkbox.addEventListener('change',(event)=>{
    if(event.target.checked){
        document.documentElement.setAttribute("data-theme","dark");
        checkbox.setAttribute("aria-pressed",true);
        localStorage.setItem("dark-theme-preference",'dark')
        console.log("dark")
    }else{
        document.documentElement.setAttribute("data-theme","light");
        checkbox.setAttribute("aria-pressed",false)
        localStorage.setItem("dark-theme-preference",'light')
        console.log("light"); 
    }
})

