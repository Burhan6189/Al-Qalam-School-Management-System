const mongoose = require('mongoose');
const feeSchema= new mongoose.Schema({
   
    studentId:{type:String,required:true},
    fees:{type:Number,required:true},
    branch:{type:String,required:true},
     date:{type:Date,required:true}

});
const Fee=mongoose.model("fee",feeSchema);
module.exports=Fee;