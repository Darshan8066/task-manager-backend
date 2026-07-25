const dotenv = require("dotenv");
dotenv.config();

const express = require('express');
const cors = require("cors");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes")
const taskRoutes = require("./routes/taskRoutes")

const app = express();

const port = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/user",userRoutes)
app.use("/api/task",taskRoutes)

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.error("MongoDB Error", err))

app.listen(port,() => {
    console.log(`running server on http://localhost:${port}`);
})