const mongoose = require('mongoose');

const searchHistorySchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required:true
    },

    query:{
        type:String,
        required:true,
        trim:true
    },

    clickedMovie:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Movie',
        default:null
    }

},{
    timestamps:true
});

module.exports =mongoose.model('searchhistory', searchHistorySchema);