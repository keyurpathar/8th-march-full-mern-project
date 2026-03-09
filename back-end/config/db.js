const mongoose = require("mongoose");

const connectDB = async () => {
    mongoose.connect('mongodb://localhost:27017/workersDB');
    console.log("Databse connected");
}

module.exports = connectDB