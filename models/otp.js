const mongo=require('mongoose');

const model=new mongo.Schema({

    phone:{
        type:String,
        required:true,
        maxlength:11
    },

    code:{
        type:String,
        required:true
    },

    tries:{
        type:Number,
        default:0,
        max:5
    }

},{
    timestamps:true
})

model.index(
    { createdAt:1},
    { expireAfterSeconds:60}
)

module.exports=mongo.model('otp',model)