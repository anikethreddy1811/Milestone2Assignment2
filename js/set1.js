function oddEven(n) {
    return n % 2 ? "odd" : "even"
}

console.log(oddEven(7))

for (let i = 1; i <= 30; i++) {
    let s = ""
    if (i % 3 == 0) s += "Fizz"
    if (i % 5 == 0) s += "Buzz"
    console.log(s || i)
}

function makeWallet(start) {
    let money = start
    return {
        add(x) {
            if (Number.isFinite(x) && x > 0) money += x
        },
        spend(x) {
            if (!Number.isFinite(x) || x <= 0 || x > money) return false
            money -= x
            return true
        },
        balance() {
            return money
        }
    }
}

let w = makeWallet(100)
w.add(50)
w.spend(30)
console.log(w.spend(200), w.balance())
