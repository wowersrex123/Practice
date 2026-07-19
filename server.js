const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = []; // temporary storage

// GET all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// ADD task
app.post("/tasks", (req, res) => {
    const newTask = {
        id: Date.now(),
        text: req.body.text,
        done: false
    };
    tasks.push(newTask);
    res.json(newTask);
});

// MARK AS DONE
app.put("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
    );
    res.json({ message: "Updated" });
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(task => task.id !== id);
    res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("Server running on port 3000"));