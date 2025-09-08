const mongoose = require("mongoose");

function connectDB() {
    mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("db connected");
    })
    .catch((err)=> {
        console.log("connection err", err);
    })
}

module.exports = connectDB;