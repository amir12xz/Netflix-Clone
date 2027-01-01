const mongoose = require('mongoose')

const watchHistorySchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    },

    movie:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'movie',
        required:true
    },

    watchedDuration:{
        type:Number,
        default:0
    },

    lastPosition:{
        type:Number,
        default:0
    },

    completed:{
        type:Boolean,
        default:false
    },

    lastWatchedAt:{
        type:Date,
        default:Date.now
    }

}, {
    timestamps:true
})

watchHistorySchema.index({ user:1,movie:1})

module.exports = mongoose.model('watchtimehistory', watchHistorySchema)