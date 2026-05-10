// const conversation = require("../model/conversation");
const usermodel=require("../model/conversation")

const newconversation=async(req,res)=>
{
    try {
        const senderId=req.body.senderId;
        const receiverID=req.body.receiverID;
        const exist=await usermodel.findOne({members:{$all:[senderId,receiverID]}})

        if(exist)
        {
            return res.status(200).send("conversation already exist")
        }
        const newconversation=new usermodel({
            members:[senderId,receiverID]
        })
        await newconversation.save();;
        return res.status(200).send("conversation saved successfully")
    } catch (error) {
        console.log(error)
    }
}
const getConversation=async(req,res)=>
{
    try {
        const senderId=req.body.senderId;
        const receiverID=req.body.receiverID;
        
        const conversation=await usermodel.findOne({members:{$all:[senderId,receiverID]}})
        res.status(203).send({conversation})
    } catch (error) {
        res.status(500).send(error)
    }
}
module.exports={newconversation,getConversation}