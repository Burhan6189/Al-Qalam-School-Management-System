const mongoose = require('mongoose');
const teacherAttandanceSchema = new mongoose.Schema({

    attendance: { type: String, required: true },
    teacherId: { type: String, required: true },
    date: { type: String, required: true },
});
const TeacherAttandance = mongoose.model("teacherAttandance", teacherAttandanceSchema);
module.exports = TeacherAttandance;