import { messagesModel } from "../../../DB/models/messages.model.js";


export const sendMessage = async (req,res)=>{
    const {fullName,email,mobile,leadNo,hearAboutUs,message} = req.body

    if(!fullName || !email || !mobile || !leadNo || !hearAboutUs) return res.status(400).json({message:"All fields are required."});

    const messageData = messagesModel.build({
        fullName,
        email,
        mobile,
        leadNo,
        hearAboutUs,
        message : message ?? null
    });

    await messageData.save();
    return res.status(201).json({message:"Message sent successfully.",data:messageData});
}