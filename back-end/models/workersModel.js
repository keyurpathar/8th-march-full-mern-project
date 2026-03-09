const mongoose = require("mongoose");

const workersSchema = mongoose.Schema({
    name: {
        type: String,
        require: true,
    },
    age: {
        type: Number,
        require: true,
    },
    date: {
        type: Date,
        require: true,
    },
    city: {
        type: String,
        require: true
    },
    number: {
        type: Number,
        require: true,
    }

}, {
    timestamps: true
})

const workersModel = mongoose.model("workers", workersSchema);

module.exports = workersModel;