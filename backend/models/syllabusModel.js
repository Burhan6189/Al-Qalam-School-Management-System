const mongoose = require('mongoose');
const syllabusSchema = new mongoose.Schema({

    branch: { type: String, required: true },
    clas: { type: String, required: true },
    picture: { type: String, required: true },
    season: { type: String, required: true }, 
    note: { type: String, required: true }, 
  

});
const Syllabus = mongoose.model("syllabus", syllabusSchema);
module.exports = Syllabus;