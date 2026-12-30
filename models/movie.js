const mongoose=require('mongoose')

const movieSchema=new mongoose.Schema({

    title:{
        type:String,
        required:true,
        trim:true
    },

    description:{
        type:String,
        required:true
    },

    releaseYear:{
        type:Number,
        required:true
    },

    duration:{
        type:Number,
        required:true
    },

    genres:[{
        type:String
    }],

    language:{
        type:String,
        required:true
    },

    country:{
        type:String
    },

    poster:{
        type:String,
        required:true
    },

    trailer:{
        type:String
    },

    videoUrl:{
        type:String
    },

    creators:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'creator'
    }],

    averageRating: {
        type:Number,
        default:0,
        min:0,
        max:10
    },

    ratingsCount: {
        type:Number,
        default:0
    },

    tags:[{
        type:String
    }],

    status: {
        type:String,
        enum:['draft','published','archived'],
        default:'draft'
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }

}, {
    timestamps:true
});

module.exports=mongoose.model('movie', movieSchema);