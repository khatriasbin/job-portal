const express=require("express")
const Job =require("../models/Job")

const jobRoutes=express.Router()
jobRoutes.post("/",async(req,res,next)=>{
    try{
const job=await Job.create(req.body)
    res.status(201).json({
        message:"job added successfully",
        job
    })
    }catch(error){
        res.status(500).json({
            message:"Failed to add jobs",
            error:error.message
        })
    }
    
})
jobRoutes.get("/",async(req,res,next)=>{
    try{
        const jobs=await Job.find({})
        res.status(200).json(jobs)
        
    }catch(error){
        res.status(500).json({
            message:"Failed to fetch jobs",
            error:error.message
        })
    }
})
module.exports=jobRoutes