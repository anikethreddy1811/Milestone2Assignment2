let items = JSON.parse(localStorage.getItem("myExpenses") || "[]")

function save() {
    localStorage.setItem("myExpenses", JSON.stringify(items))
}

export function add(desc, amount, category) {
    desc = desc.trim()
    let cost = Math.round(amount * 100)
    if (!desc || !Number.isSafeInteger(cost) || cost <= 0) return false
    items.push({desc, cost, category})
    save()
    return true
}

export function remove(item) {
    items = items.filter(x => x !== item)
    save()
}

export function list(category) {
    return items.filter(x => category == "All" || x.category == category)
}

export function total(rows) {
    return rows.reduce((sum, x) => sum + x.cost, 0) / 100
}
