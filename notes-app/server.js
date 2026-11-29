require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const Note = require("./models/Note");

const app = express();
app.use(express.json());

const cors = require("cors");

app.use(cors());
app.use(express.json());


console.log(process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.post("/notes", async (req, res) => {

    try {

        const note = await Note.create({
            title: req.body.title,
            content: req.body.content
        });

        res.status(201).json(note);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
app.get("/notes", async (req, res) => {

    try {

        const notes = await Note.find();

        res.status(200).json(notes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

app.put("/notes/:id",async (req,res) =>{
    try{
        const note = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true}  
        );
        res.json(note);
    } catch(err){
        res.status(500).json({
            message: err.message
        });
    }
});

app.delete("/notes/:id", async (req, res) => {
    try {
        await Note.findByIdAndDelete(req.params.id);

        res.json({
            message: "Note Deleted Successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
