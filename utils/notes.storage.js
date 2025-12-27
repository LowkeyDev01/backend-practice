import fs from "fs"
import path from "path"
import url from "url"

export function loadnotes() {
    try {
        const data = fs.readFileSync('notes.json', 'utf-8')
        return JSON.parse(data)
    }
    catch {
        return []
    }
}
export function savenotes(notes) {
    try {
        fs.writeFileSync('notes.json', JSON.stringify(notes, null, 2))
    }
    catch (err) {
        console.error(err)
    }
}