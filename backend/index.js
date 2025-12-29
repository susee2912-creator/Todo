const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const todoModel=require("./Models/Todo")

const app=express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/todo')

app.get("/get",(req,res)=>{
    todoModel.find()
    .then(result=>res.json(result))
    .catch(err=>res.json(err))
})

app.delete("/delete/:id",(req,res)=>{
    const id=req.params.id
    todoModel.findByIdAndDelete(id)
    .then(result=>res.json({success:true,id}))
    .catch(err=>res.json({success:false,err}))
})

app.post("/add",(req,res)=>{
    const task=req.body.task
    todoModel.create({
        task:task
    })
    .then(result =>res.json(result))
    .catch(err => res.json(err))
})

app.listen(3000,()=>{
    console.log("Server is running");
    
})