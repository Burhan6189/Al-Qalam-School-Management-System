const mongoose = require('mongoose');
const branchSchema= new mongoose.Schema({
    name:{type:String,required:true},
    location:{type:String,required:true},
    phone:{type:String,required:true},
    picture:{type:String,required:true},
});
const Branch=mongoose.model("branch",branchSchema);
module.exports=Branch;