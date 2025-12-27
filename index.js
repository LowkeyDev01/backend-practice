import fs from "fs"
import http from "http"

const PORT = 3000


const command = process.argv[2]
const content = process.argv[4]
const name = process.argv[3]

function loadnotes() {
    try{
    const data = fs.readFileSync("notes.json", 'utf-8')
    return JSON.parse(data)
    }
    catch{
        return[];
    }
}
function savenotes(notes) {
    fs.writeFileSync("notes.json", JSON.stringify(notes, null, 2))
}
if (command === 'add') {
    const notes = loadnotes()

    const duplicate = notes.find((note) => note.name === name)
    if (duplicate) {
        console.log(`File name ${name} already exists`)
    }
    else {
        notes.push({ name, content })
        savenotes(notes)
        console.log(`${name} is added!`)
    }
}
if (command === 'list') {
    const notes = loadnotes()

    if (notes.length === 0) {
        console.log('no item here')
    }
    else {
        notes.forEach((note, index) => {
            console.log(`${index + 1}. ${note.name}: ${note.content}`)
        })
    }
}
if (command === 'delete') {
    const notes = loadnotes();

    const filteredNotes = notes.filter((note) => note.name !== name)
    if (filteredNotes.length === notes.length) {
        console.log('not found')
    }
    else {
        savenotes(filteredNotes);
        console.log(`${name} is deleted`)
    }
}
const server = http.createServer((req, res) => {
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'content-type': 'html' })
        res.end('Home page')
    }
    else if(req.url === '/list' && req.method === 'GET'){
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify(loadnotes()))
    }
    else{
        res.writeHead(404, {'content-type': 'html'})
        res.end('error')
    }
})
server.listen(PORT, () => {
    console.log(`ts is runnning on ${PORT}`)
})
