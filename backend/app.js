const express=require("express")

const app=express()

app.get("/", (req, res) => {
    res.send("Welcome to Job Portal API");
});

app.listen(3000,()=>{
    console.log("server started at http://localhost:3000")
})