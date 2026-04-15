const navbar = document.querySelector(".NavigationBar");
const haburger = document.querySelector(".hamburgerButton");
haburger.addEventListener("click",()=>{
    haburger.classList.toggle("open")
    navbar.classList.toggle("active")
})

document.addEventListener("keydown",(evt)=>{
    if (evt.key ==="Escape") {
        navbar.classList.remove("active");
        haburger.classList.remove("open")
    }
})



