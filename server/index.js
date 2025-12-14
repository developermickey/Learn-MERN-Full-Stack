require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const app = express();
const cors = require("cors");
const cookieParser = require('cookie-parser')
const PORT = process.env.PORT || 8000; 
const userRouter = require("./routes/user.route")
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors({
    origin: "http://localhost:5173"
}))

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.use("/api/user/", userRouter);


connectDB();
app.listen(PORT, () => {
    console.log(`Server is running is ${PORT}`)
})