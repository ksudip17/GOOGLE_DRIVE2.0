import express from 'express';
import { readdir } from "fs/promises"

const app = express();
const port = 8080;

app.use((req, res, next) => {
    res.set("Access-Control-Allow-Origin", "*");
    next();
})

app.use((req, res, next) => {
    if(req.query.action === "download") {
        res.set("Content-Disposition", "attachment");
    }
    const serveStatic = express.static('storage');
    serveStatic(req, res, next);
});

app.get("/", async(req, res) => {
    const filesList = await readdir('./storage');
    res.json(filesList);
    console.log(filesList);
})

app.listen(port, () => {
    console.log(`Server is listening on http://localhost:${port}`);
})