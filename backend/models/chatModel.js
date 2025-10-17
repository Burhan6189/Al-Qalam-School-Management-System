const mongoose = require('mongoose');
const chatSchema= new mongoose.Schema({
   
    email:{type:String,required:true},
},

{
    timestamp:true,
});
const Chat=mongoose.model("chat",chatSchema);
module.exports=Chat;