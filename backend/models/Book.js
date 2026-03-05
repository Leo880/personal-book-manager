const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({

  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  title:{
    type:String,
    required:true
  },

  author:{
    type:String,
    required:true
  },

  tags:[String],

  status:{
    type:String,
    enum:["Want to Read","Reading","Completed"],
    default:"Want to Read"
  }

},{timestamps:true});

module.exports = mongoose.model("Book",bookSchema);