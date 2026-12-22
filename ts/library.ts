type Member = {id: number, name: string}
type Book = {id: number, title: string} & (
    {status: "available", memberId?: never} |
    {status: "issued", memberId: number}
)

const members: Member[] = [{id: 1, name: "Sara"}]
const books = new Map<number, Book>()

function isBook(x: unknown): x is Book {
    if (!x || typeof x != "object") return false
    if (!("id" in x) || typeof x.id != "number" || !Number.isInteger(x.id)) return false
    if (!("title" in x) || typeof x.title != "string" || !x.title.trim()) return false
    if (!("status" in x)) return false
    if (x.status == "available") return !("memberId" in x)
    return x.status == "issued" && "memberId" in x && members.some(m => m.id === x.memberId)
}

function addBook(book: Book) {
    if (books.has(book.id)) return "Book ID already exists"
    books.set(book.id, book)
    return "Added " + book.title
}

function issueBook(id: number, memberId: number) {
    const book = books.get(id)
    if (!book) return "Unknown book ID"
    if (!members.some(m => m.id === memberId)) return "Unknown member ID"
    if (book.status == "issued") return "Already issued"
    books.set(id, {...book, status: "issued", memberId})
    return "Issued " + book.title
}

function returnBook(id: number) {
    const book = books.get(id)
    if (!book) return "Unknown book ID"
    if (book.status == "available") return "Already available"
    books.set(id, {id, title: book.title, status: "available"})
    return "Returned " + book.title
}

function search(title: string) {
    return [...books.values()].filter(b => b.title.toLowerCase().includes(title.toLowerCase()))
}

const data = `[
    {"id":1,"title":"Dune","status":"available"},
    {"id":2,"title":"The Hobbit","status":"issued","memberId":1},
    {"id":3,"title":"Emma","status":"issued"},
    {"id":4,"title":"Matilda","status":"available","memberId":1}
]`

const rows: unknown[] = JSON.parse(data)
for (const row of rows) {
    if (isBook(row)) console.log(addBook(row))
    else console.log("Rejected", row)
}

console.log(issueBook(99, 1))
console.log(issueBook(1, 99))
console.log(issueBook(1, 1))
console.log(issueBook(1, 1))
console.log(search("dun"))
console.log(returnBook(1))
console.log(search("Dune"))
