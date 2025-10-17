const mongoose = require('mongoose');
const studentAttandanceSchema = new mongoose.Schema({

    attendance: { type: String, required: true },
    studentId: { type: String, required: true },
    classId: { type: String, required: true },
    date: { type: String, required: true },
});
const StudenAttandance = mongoose.model("studentAttandance", studentAttandanceSchema);
module.exports = StudenAttandance;