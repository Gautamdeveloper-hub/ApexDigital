const openIcon = document.querySelector("#menu-open-icon")
const closeIcon = document.querySelector("#menu-close-icon")

openIcon.addEventListener( "click", () =>{
  document.body.classList.toggle("show-mobile-menu")
})
closeIcon.addEventListener( "click",()=>
  openIcon.click())

const acc = document.querySelectorAll(".accordion");

acc.forEach(  accordion =>{
 const icon = accordion.querySelector(".icones")
 const answers=accordion.querySelector(".answer")

accordion.addEventListener( "click",()=>{
  icon.classList.toggle("active");
  answers.classList.toggle("active")
})

})