function largest(nums: number[]) {
    if (!nums.length) return null
    return nums.reduce((a, b) => a > b ? a : b)
}

export interface Student {
    name: string
    marks: number
    email?: string
}

const students: Student[] = [
    {name: "Ravi", marks: 72},
    {name: "Sara", marks: 35},
    {name: "John", marks: 90}
]

console.log(largest([5, 2, 8]), largest([]))
console.log(students.reduce((a, b) => a.marks > b.marks ? a : b))
