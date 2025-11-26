let btn=document.getElementById("btn");
let sidebar= document.getElementById("sidebar");
let closebutton=document.getElementById("close-btn");
btn.addEventListener("click",()=>{
    sidebar.classList.toggle("active");
});
closebutton.addEventListener("click", ()=>{
    sidebar.classList.remove("active");
});