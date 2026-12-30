const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
    id: Number,
    name: String,
    type: String,
    breed: String,
    age: Number,
    gender: String,
    location: String,
    vaccinated: Boolean,
    adoptionStatus: String,
    image: String

})
module.exports = mongoose.model('Pet', petSchema);