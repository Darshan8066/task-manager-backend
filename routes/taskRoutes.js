const express = require('express');
const router = express.Router();

const { createTask, getMyTasks, updateTask, deleteTask } = require('../controllers/taskController');
const verifyToken = require('../middleware/authMiddleware');

router.post("/create-task", verifyToken , createTask)
router.get("/get-task", verifyToken , getMyTasks)
router.put("/:id", verifyToken , updateTask)
router.delete("/:id", verifyToken , deleteTask)

module.exports = router;