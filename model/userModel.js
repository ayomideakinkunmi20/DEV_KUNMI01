const mongoose =  require("mongoose");
const userSchema = new mongoose.Schema({
    username : {
        type: String
    },
    password : {
        type : Number
    },
    email : {
        type : String
    },
    phoneNumber : {
        type : String
    }
})
module.exports = mongoose.model("newUser", userSchema);