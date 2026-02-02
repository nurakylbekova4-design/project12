const conteiner1 = document.querySelector(".conteiner1")
const about = document.querySelector(".about")
const API = "https://dummyjson.com/quotes"


function getQuotes() {
    fetch(API).then((res) => {
        return res.json()
    }).then((post) => {
        console.log(post);
        conteiner1.innerHTML = post.quotes.map((item) => {
            return `<div onclick="getquotesByld('${item.id}')" class="Nur">
        
            <p>${item.quote}</p>
            <h4>${item.author}<h4>

            </div>`
        }).join("")
    })
}
getQuotes()


function getNurByld(id) {
    fetch(`${API}/${id}`).then((res) => {
        return res.json()
    }).then((block) => {
        console.log(block);
        about.innerHTML =
            `<div class="card">
        <h2>${block.quote}</h2>
        <h4>${block.author}</h4>
          <p> ${block.id}<p>
        </div>`
    })

}
// -----------recipes----------
const con= document.querySelector(".con")
const nnn = document.querySelector(".nnn")
const API1 = "https://dummyjson.com/recipes"

function getRecipes(){
    fetch (API).then((res)=>{
        return res.json()
    }).then()
}