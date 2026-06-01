import mongoose from "mongoose";
import { Model } from "mongoose";


const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    role:{type:String,default:"user",enum:["user","admin"] }
});

const User=mongoose.model("User",userSchema);

const taskSchema=new mongoose.Schema({
    title:String,
    description:String,
    status:{type:String,default:"pending",enum:["pending","in progress","completed"]},
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
})

const Task=mongoose.model("Task",taskSchema);

export {User,Task};