const mongoose = require('mongoose');
const classSchema= new mongoose.Schema({
    name:{type:String,required:true},
    branch:{type:String,required:true},
    section:{type:String,required:true},
    teacherId:{type:String,required:true},
    fees:{type:Number,required:true},
});
const Classs=mongoose.model("classs",classSchema);
module.exports=Classs;