const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'user',
        required: true
    },

    subject:{
        type: String,
        required:true
    },

    message:{
        type:String,
        required:true
    },

    status:{
        type: String,
        enum:['open', 'answered', 'closed'],
        default:'open'
    },


    reply:{
        type: String,
        default: ''
    },

    repliedAt:{
        type: Date
    }

},{
    timestamps:true
});

module.exports=mongoose.model('ticket',ticketSchema);