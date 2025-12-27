import express from "express"
import { addNote, deleteNote, listNotes, updateNote } from "../controllers/notes.controller.js"

const router = express.Router();

router.post("/notes", addNote)
router.get("/notes", listNotes)
router.delete("/notes/:name", deleteNote)
router.put("/notes/:name", updateNote)

export default router