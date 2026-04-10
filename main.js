const btn = document.querySelector(".btn")
const input = document.querySelector("input")
const ul = document.querySelector("ul")

btn.addEventListener("click", function(e){
    let Val = input.value
    if(Val.trim() === "")return;
    const li = document.createElement("li");
    li.innerHTML =`
        <input type="checkbox">
        <span>${Val}</span>
        <i class="fa-solid fa-trash" style="color: rgb(211, 18, 18);" onclick="this.parentElement.remove()"></i>
    `;
    ul.append(li);
    input.value = ""
})