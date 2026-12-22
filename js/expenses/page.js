import {add, remove, list, total} from "./expenses.js"

let form = document.querySelector("form")
let category = document.querySelector("#category")
let filter = document.querySelector("#filter")
let ul = document.querySelector("ul")
filter.innerHTML += category.innerHTML

function show() {
    let rows = list(filter.value)
    document.querySelector("#total").textContent = total(rows).toFixed(2)
    ul.innerHTML = ""

    for (let x of rows) {
        let li = document.createElement("li")
        li.textContent = x.desc + " · " + x.category + " · ₹" + (x.cost / 100).toFixed(2)
        let btn = document.createElement("button")
        btn.textContent = "Delete"
        btn.addEventListener("click", () => {
            remove(x)
            show()
        })
        li.append(btn)
        ul.append(li)
    }
}

form.addEventListener("submit", e => {
    e.preventDefault()
    let desc = document.querySelector("#desc").value
    let amount = document.querySelector("#amount").value
    if (!add(desc, amount, category.value)) return
    form.reset()
    filter.value = "All"
    show()
})

filter.addEventListener("change", show)
show()
