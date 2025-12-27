import express from "express";
import noteRoutes from './routes/notes.routes.js'

const app = express();
const PORT = 8080;

app.use(express.json())
app.use(noteRoutes)




app.listen(PORT, () => {
    console.log('ts is fucking runninggggggggg')
})