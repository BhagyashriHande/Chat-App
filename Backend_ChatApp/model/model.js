const mongoose=require("mongoose")

const userschema=mongoose.Schema({
    iss:String,
    nbf:Number,
    aud:String,
    sub:
    {
       type:String,
       required:true
    },
    // sub:String,
    email:String,
    email_verified:Boolean,
    azp:String,
    // name:String,
    
    name:
    {
       type:String,
       required:true
    },
    picture:
    {
       type:String,
       required:true
    },
   // picture:String,
    given_name:String,
    family_name:String,
    iat:Number,
    exp:Number,
    jti:String
})

module.exports=mongoose.model('chats',userschema);

