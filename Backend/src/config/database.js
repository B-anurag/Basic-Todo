const mongoose = require('mongoose')

function connectDB(){
    mongoose.connect(process.env.MONGO_URI )//access .env
    .then(()=>{
        console.log("Connected to MongoDB")
    })
    .catch((err)=>{
        console.log("Error Connecting to MDB",err)
    })
}

module.exports = connectDB;