const mongoose=require("mongoose")
const chatSchema=mongoose.Schema({
    from:{
        type:String,
        required:true,
    },
   to: {
    type:String,
    requires:true ,
   },
   msg:{
    type:String,
    maxlength:30,
   },
   created_at:{
    type:Date,
    required:true,
   },
})
const chat=mongoose.model("chat",chatSchema)
module.exports=chat;