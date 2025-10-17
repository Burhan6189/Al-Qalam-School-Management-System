const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema({

    title: { type: String, required: true },
    picture: { type: String, required: true },
    description: { type: String, required: true },
    branch: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true }

});
const Event = mongoose.model("event", eventSchema);
module.exports = Event;