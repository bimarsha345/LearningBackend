const monogoose = require('mongoose');

const userSchema = monogoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true
    },
    isAdmin :{
        type:Boolean,
        default:false
    }
})
module.exports = monogoose.model('User',userSchema);