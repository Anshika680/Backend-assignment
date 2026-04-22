const express=require("express");
const Task=require("../models/Taskmodel.js");
const auth=require("../middleware/auth.js");
const router=express.Router();



router.post("/", auth(), async(req,res)=>{
    const task=new Task({...req.body, userId:req.user.id})
    await task.save();
    res.status(201).json(task);
})

router.get("/", auth(), async(req,res)=>{
    const task=await Task.find({userId:req.user.id})
    res.json(task);
})

router.put("/:id", auth(), async(req,res)=>{
    const task=await Task.findOneAndUpdate({_id:req.params.id, userId:req.user.id}, req.body, {new:true})
    if (!task){
        return res.status(404).json({message:"Task not found"});
    }
    res.json(task);
})

router.delete("/:id", auth(), async(req,res)=>{
    const task=await Task.findOneAndDelete({_id:req.params.id, userId:req.user.id})
    if (!task){
        return res.status(404).json({message:"Task not found"});
    }
    res.json({message:"Task deleted successfully"});
})

module.exports=router;