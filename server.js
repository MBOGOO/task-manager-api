const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory database
let tasks = [
  { id: 1, title: "Learn APIs", completed: false, createdAt: new Date() },
  { id: 2, title: "Build a project", completed: false, createdAt: new Date() },
];

let nextId = 3;

// GET /api/tasks - Get all tasks
app.get("/api/tasks", (req, res) => {
  res.json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// GET /api/tasks/:id - Get single task
app.get("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  res.json({
    success: true,
    data: task,
  });
});

// POST /api/tasks - Create new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date(),
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: newTask,
  });
});

// PUT /api/tasks/:id - Update task
app.put("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, completed } = req.body;

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  if (title !== undefined) tasks[taskIndex].title = title;
  if (completed !== undefined) tasks[taskIndex].completed = completed;
  tasks[taskIndex].updatedAt = new Date();

  res.json({
    success: true,
    message: "Task updated successfully",
    data: tasks[taskIndex],
  });
});

// DELETE /api/tasks/:id - Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  tasks.splice(taskIndex, 1);

  res.json({
    success: true,
    message: "Task deleted successfully",
  });
});

// GET /api/stats - Get statistics
app.get("/api/stats", (req, res) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  res.json({
    success: true,
    data: {
      total,
      completed,
      pending,
      completionRate: total > 0 ? ((completed / total) * 100).toFixed(1) : 0,
    },
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Task Manager API",
    version: "1.0.0",
    endpoints: {
      tasks: "/api/tasks",
      stats: "/api/stats",
    },
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API Server running on http://localhost:${PORT}`);
  console.log(`📝 Test it: http://localhost:${PORT}/api/tasks`);
});
