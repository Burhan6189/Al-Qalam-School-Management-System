const mongoose = require('mongoose');
const studentSchema= new mongoose.Schema({
    firstName:{type:String,required:true},
    lastName:{type:String,required:true},
    picture:{type:String, required:true},
    fatherName:{type:String,required:true},
    studentId:{type:String},
    nationality:{type:String,required:true},
    fatherOccupation:{type:String,required:true},
    city:{type:String,required:true},
    address:{type:String,required:true},
    phone:{type:String,required:true},
    classId:{type:String,required:true},
    branch:{type:String,required:true},
    // joiningDate:{type:Date,required:true},
    studentStatus:{type:String,required:true}
   
});
const Student=mongoose.model("student",studentSchema);
module.exports=Student;