const express = require("express");
const dotenv = require("dotenv");
dotenv.config()
const PORT = process.env.PORT || 9000;
const connectDB = require("./db/db");
const path = require("path")
const cors = require("cors");
const servicesRouter = require("./rotues/servicesRouter")
const stuffRouter = require("./rotues/stuffRouter")
const userRouter = require("./rotues/usersRouter")
const slotRouter = require("./rotues/slotRouter");
const cookieParser = require("cookie-parser");



const app = express();
app.use(express.json())
app.use(cors({
    origin: process.env.VITE_API_URL || "http://localhost:5173",
    credentials: true
}))
app.use(cookieParser())
app.use("/uploads", express.static(path.join(__dirname, "uploads")))
connectDB()

app.use("/services",servicesRouter)
app.use("/user", userRouter)
app.use("/stuff", stuffRouter)
app.use("/slot", slotRouter)

app.listen(PORT, () => console.log(`Port is running on ${PORT}`))