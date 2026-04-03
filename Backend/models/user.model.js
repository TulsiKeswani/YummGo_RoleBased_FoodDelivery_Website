import mongoose from "mongoose"
const UserSchema = mongoose.Schema({
    fullName : {
        type : String,
        required : true,
        trim : true,
        minLength : 2
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String
    },
    phoneNumber : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        required : true,
        enum : ["user","owner","deliveryBoy"]
    }
},{timestamps : true});

export default mongoose.model('User',UserSchema);