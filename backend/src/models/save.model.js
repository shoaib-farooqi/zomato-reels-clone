const mongoose = require("mongoose");

const saveSchema = new mongoose.Schema({
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true
    },
    food: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "food",
            required: true
        }
}, {
    timestamps: true
});
const SaveModel = mongoose.model("saves", saveSchema);
module.exports = SaveModel;