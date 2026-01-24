import { messagesModel } from "../../../DB/models/messages.model.js";
import { emitter } from "../../../utils/email-handler.utils.js";


export const sendMessage = async (req,res)=>{
    const {fullName,email,mobile,leadNo,hearAboutUs,message} = req.body

    if(!fullName || !email || !mobile || !leadNo || !hearAboutUs) return res.status(400).json({message:"All fields are required. (Message only optional)"});

    emitter.emit('SendEmail', {
        subject: `got an email from ${fullName}`,
        html: `<h1>Client Data</h1>
            <p>Full Name : ${fullName}</p>    
            <p>Email : ${email}</p>  
            <p>Mobile : ${mobile}</p>    
            <p>Range : ${leadNo}</p>    
            <p>Hear About Us : ${hearAboutUs}</p> 
            <p>Message : ${message ? message : "N/A"}</p>`,
        to:process.env.APP_EMAIL,
    })

    const messageData = messagesModel.build({
        fullName,
        email,
        mobile,
        leadNo,
        hearAboutUs,
        message : message ?? "N/A"
    });

    

    await messageData.save();
    return res.status(201).json({message:"Message sent successfully.",data:messageData});
}