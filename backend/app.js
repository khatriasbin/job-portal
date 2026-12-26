const express=require("express")
const cors=require("cors")
require("dotenv").config()

const jobRoutes=require("./Routes/jobRoutes")
const connectDB=require("./config/db")
const app=express()
app.use(cors())

app.use(express.json());
connectDB();
app.get("/", (req, res) => {
    res.send("Welcome to Job Portal API");
});
app.use("/api/jobs",jobRoutes)

app.listen(3000,()=>{
    console.log("server started at http://localhost:3000")
})