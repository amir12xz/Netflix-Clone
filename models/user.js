const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        maxlength:30,
        trim:true
    },

    lastname:{
        type:String,
        required: true,
        maxlength: 30,
        trim: true
    },

    phone:{
        type:String,
        required:true,
        unique:true,
        maxlength:11
    },

    password:{
        type: String,
        required:true
    },

    avatar:{
        type: String,
        default:'default-avatar.png'
    },

    role:{
        type:String,
        enum:['user','admin','creator'],
        default:'user'
    },

    isVerified:{
        type:Boolean,
        default:false
    },

    isActive:{
        type:Boolean,
        default:true
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

},{timeseries:true})

module.exports=mongoose.model('user',userSchema)