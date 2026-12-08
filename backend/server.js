const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()
const path = require("path")
const cors = require("cors")

const connectDB = require('./db/connection')
const authRouter = require("./routes/auth.route")
const blogRouter = require("./routes/blog.route")
const commentRouter = require("./routes/comment.route")

const app = express()
app.use(cors())
app.use(express.json())
connectDB()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use("/api/v1",authRouter)
app.use("/api/v1",blogRouter)
app.use("/api/v1/comment",commentRouter)
app.use("/uploads",express.static(path.join(__dirname, "uploads")))

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`Server is running on port : ${PORT}`);
})
