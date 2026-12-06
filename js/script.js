let hide = document.getElementById("hide")

let visible = document.getElementById("visible")

let heading = document.getElementById("heading")

hide.addEventListener('click', ()=> {
   heading.style.display= "none"

})

visible.addEventListener('click', ()=> {
   heading.style.display= "block"

})

