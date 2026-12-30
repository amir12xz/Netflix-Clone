const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({

    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required:true
    },

    plan:{
        type:String,
        enum:['basic', 'standard', 'premium'],
        required:true
    },


    startDate:{
        type:Date,
        required:true
    },

    endDate:{
        type:Date,
        required:true
    },

    status:{
        type:String,
        enum: ['active', 'expired']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('subscription', subscriptionSchema);