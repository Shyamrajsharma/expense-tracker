const mongoose = require("mongoose");
const IncomeSchema = new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"user",required:true},
    icon:{type:String},
    sourceBuffer:{type:String,require:true},  // example: salary ,freelance etc
    amount:{type:Number,required:true},
    date:{type:Date,default:Date.now},
},{timestamps:true});

module.exports=mongoose.model("Income",IncomeSchema);