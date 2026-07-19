const API = "http://localhost:3000/tasks";

// Load tasks
async function loadTasks() {
    const res = await fetch(API);
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${task.done ? "<s>" + task.text + "</s>" : task.text}
            <button onclick="toggleTask(${task.id})">Done</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        list.appendChild(li);
    });
}

// Add task
async function addTask() {
    const input = document.getElementById("taskInput");
    
    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input.value })
    });

    input.value = "";
    loadTasks();
}

// Toggle done
async function toggleTask(id) {
    await fetch(`${API}/${id}`, {
        method: "PUT"
    });
    loadTasks();
}

// Delete
async function deleteTask(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });
    loadTasks();
}

// Initial load
loadTasks();