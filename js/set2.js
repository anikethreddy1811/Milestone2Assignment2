let students = [
    {name: "Ravi", marks: 72},
    {name: "Sara", marks: 35},
    {name: "John", marks: 90}
]

let passed = students.filter(s => s.marks >= 40).map(s => s.name)
let avg = students.reduce((sum, s) => sum + s.marks, 0) / students.length
let sorted = [...students].sort((a, b) => b.marks - a.marks)

function grade(m) {
    if (m >= 80) return "A"
    if (m >= 60) return "B"
    if (m >= 40) return "C"
    return "F"
}

let result = students.map(s => ({...s, grade: grade(s.marks)}))
console.log(passed, avg, sorted, result)
