const mongoose = require('mongoose');
const {Schema} = mongoose;

const userSchema = new Schema({
    firstname:{
        type: String,
        required: true,
        minLength:3,
        maxLength:20
    },
    lastname:{
        type: String,
        minLength:3,
        maxLength:20
    },
    email:{
        type: String,
        required: true, 
        unique: true
    },
    age:{
        type:Number,
        min:10,
        max:80,
    },
    role:{
type:String,
enum:["admin","user"],
default:"user"
    },
    problemSolved:{
        type:[String],

    }
}, 
{
    password:{
        type:String,
        required:true
    }   
},
{
    timestamps:true
})
const User=mongoose.model("User",userSchema);
module.exports=User;