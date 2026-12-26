const mongoose=require("mongoose")
const jobSchema=mongoose.Schema({
    jobTitle:String,
    jobTitle:String,
    location:String,
    salary:Number,
    jobType:String,
    requirement:String,
    description:String
})
const Job=mongoose.model("Job",jobSchema)
module.exports=Job