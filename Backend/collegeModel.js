// studentModel.js
const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    ranking: { type: Number, required: true },
    location: { type: String, required: true },
    cutoffRank: { type: Number, required: true },
    details: { type: String, required: true },
    examsAccepted: { type: [String], required: true },
    coursesOffered: { type: [String], required: true },
    establishedYear: { type: Number, required: true },
    studentCapacity: { type: Number, required: true },
    campusSize: { type: String, required: true },
    averagePlacementPackage: { type: Number, required: true }
});

const College = mongoose.model('College', collegeSchema,'CollegeData');
module.exports = College;
