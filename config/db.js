const mongoose = require('mongoose')

const Database = async(mongoose)=>{
    try{
        await mongoose.connect(process.env.Database);
        console.log("mongoose is connected")

    }catch(err){
        console.log("mongoose is not connented ")

    }
}
module.exports = Database;