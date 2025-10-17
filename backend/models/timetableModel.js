const mongoose = require('mongoose');
const timetableSchema = new mongoose.Schema({

    branch: { type: String, required: true },
    clas: { type: String, required: true },
    picture: { type: String, required: true },
    season: { type: String, required: true }, 
    note: { type: String, required: true }, 
  

});
const Timetable = mongoose.model("timetable", timetableSchema);
module.exports = Timetable;