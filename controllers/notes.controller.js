import { loadnotes, savenotes } from "../utils/notes.storage.js";

export function addNote(req, res) {
    const { name, content } = req.body;
    console.log(req.body)

    const notes = loadnotes();
    const duplicate = notes.find(note => note.name === name)

    if (duplicate) {
        return res.status(400).send(`${name} already exists`)
    }
    if (name && content) {
        notes.push({ name, content })
        savenotes(notes)
        res.send(`${name} has been added`)
    }
    else {
        res.send('name and content is required')
    }
}

export function listNotes(req, res) {
    const notes = loadnotes()
    res.json(notes)
}

export function deleteNote(req, res) {
    const notes = loadnotes()
    const name = req.params.name

    const filteredNotes = notes.filter(note => note.name !== name)
    if (filteredNotes.length === notes.length) {
        return res.status(404).send('not found')
    }
    savenotes(filteredNotes)
    res.send('note deleted')
}

export function updateNote(req, res) {
    const notes = loadnotes()
    const name = req.params.name
    const { content } = req.body
    const note = notes.find((note) => note.name === name)

    if (!content) {
        return res.status(400).send('please put a content')
    }
    if (note) {
        note.content = content
        savenotes(notes)
        res.send('donee')
    }
    else {
        return res.status(404).send('not found nigga')
    }
}