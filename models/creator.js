const mongoose = require('mongoose')

const creatorSchema = new mongoose.Schema({

    name: {
        type:String,
        required:true,
        trim:true
    },

    bio:{
        type:String
    },

    avatar:{
        type:String
    },

    birthDate:{
        type: Date
    },
        role:{
        type:String,
        enum: ['actor', 'director', 'writer', 'producer'],
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('creator', creatorSchema);