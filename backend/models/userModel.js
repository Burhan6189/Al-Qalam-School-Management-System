const mongoose = require('mongoose');
const userSchema= new mongoose.Schema({
    firstName:{type:String,required:true},
    lastName:{type:String,required:true},
    email:{type:String,required:true},
    passwordHash:{type:String,required:true},
    picture:{type:String},
    type:{type:String,required:true},
    empId:{type:String,required:true},
    branch:{type:String,required:true},
   
});
const User=mongoose.model("user",userSchema);
module.exports=User;