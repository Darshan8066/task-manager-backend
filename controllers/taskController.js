const Task = require("../models/Task");

const createTask = async (req, res) => {

    try {
        const {
            title,
            taskTime,
            description,
            isImportant
        } = req.body;

        if (!title || !taskTime || !description) {
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
        }
        const task = await Task.create({
            userId: req.user.id,
            title,
            taskTime,
            description,
            isImportant

        });
        res.status(201).json({
            success: true,
            message: "Task Created Successfully",
            task
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });

    }
}

const getMyTasks = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = 10;
        const skip = (page - 1) * limit;
        const search = req.query.search || "";

        const totalTasks = await Task.countDocuments({
            userId: req.user.id,
            title: { $regex: search, $options: "i" }
        });

        const tasks = await Task.find({
            userId: req.user.id,
            title: { $regex: search, $options: "i" }
        })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.status(200).json({
            success: true,
            currentPage: page,
            totalPages: Math.ceil(totalTasks / limit),
            totalTasks,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            title,
            taskTime,
            description,
            isImportant
        } = req.body;

        const task = await Task.findOne({
            _id: id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        task.title = title;
        task.taskTime = taskTime;
        task.description = description;
        task.isImportant = isImportant;
        await task.save();

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findOne({
            _id: id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }
        await task.deleteOne();

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = { createTask, getMyTasks, updateTask, deleteTask }