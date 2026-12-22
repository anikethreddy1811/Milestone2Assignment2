type payment = "cash" | "card" | "upi"

function pay(method: payment, from: number, to: number) {  
    console.log(`Paying ${from} to ${to} via ${method}`)
}

pay("cash", 100, 200)
pay("card", 100, 200)
pay("upi", 100, 200)

function groupBy<T, K>(items: T[], keyFunction: (item: T) => K) {
    const groups = new Map<K, T[]>()
    for (const item of items) {
        const key = keyFunction(item)
        const group = groups.get(key)
        if (group) group.push(item)
        else groups.set(key, [item])
    }
    return groups
}

interface Student {
    name: string
    marks: number
    email?: string
}

function isStudent(x: unknown): x is Student {
    return typeof x === "object" && x !== null &&
        "name" in x && typeof x.name === "string" &&
        "marks" in x && typeof x.marks === "number" &&
        (!("email" in x) || typeof x.email === "string")
}

console.log(isStudent({ name: "Ram", marks: 90 }))
console.log(isStudent({ name: "Ram", marks: 90, email: "ram@gmail.com" }))
console.log(isStudent({ name: "Ram", marks: "90" }))
console.log(isStudent({ name: "Ram" }))
console.log(isStudent({ name: "Ram", marks: 90, email: 123 }))
console.log(isStudent(null))
console.log(isStudent("Ram"))
