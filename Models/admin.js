const mongoose = require('mongoose')

const adminSchema = new.mongoose.Schema(
    {
        name: "string", required: "true",
        age: "string", require: " true",
        Number: "string ", require: "true", unique: " true",
        email: " string", require: "true", unique: "true"
        address: "string", require: "true", unique: "true"
    }, { timestamps: true }
);

