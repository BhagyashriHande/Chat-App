const mongoose=require("mongoose")

const schema=mongoose.Schema({
    members:Array,
    message:String,
},
{
   timestamps:true
}
)

module.exports=mongoose.model('conversation',schema)