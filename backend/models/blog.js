const mongoose = require("mongoose")

const blogSchema = new mongoose.Schema ({
    title:{
        type: String,
        required: true,
        trim:true
    },
    description:{
        type:String,
        required:true
    },
    image:{
        type:String,
        default: ""
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    likes:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    dislike:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
},{timestamps: true})

const Blog = mongoose.model('Blog',blogSchema)
module.exports = Blog