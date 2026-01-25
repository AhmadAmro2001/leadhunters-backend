import nodemailer from 'nodemailer';
import {EventEmitter} from 'node:events'

export const sendEmailService = async ({to,subject,html,attachments=[]})=>{
    try {
        // console.log({
        //     email:process.env.EMAIL_USER,
        //     pass:process.env.EMAIL_PASS
        // });
        

        const transporter = nodemailer.createTransport({
            host:"smtp.gmail.com",
            port: 465,
            secure:true,
            auth:{
                user:process.env.APP_EMAIL,
                pass:process.env.APP_PASS
            },
            // tls:{
            //     rejectUnauthorized: false
            // }
        });


        const info = await transporter.sendMail({
            from:`${process.env.APP_EMAIL}  `,
            to,
            cc:[process.env.ADHAM,process.env.OMAR,process.env.YEHYA,process.env.MAZEN,process.env.ZIAD,process.env.YOUSEF,process.env.BORIO],
            subject,
            html,
            attachments
        })


        return info;
    } catch (error) {
        console.log("error in sending email", error);
        return error;
        
    }
}


export const emitter = new EventEmitter();

emitter.on('SendEmail',(...args)=>{
    // console.log('Event triggered',args);
    const {subject,html,email,cc ,attachments=[]}= args[0]
    
    sendEmailService({
                subject,
                html,
                to:email,
                cc,
                attachments
            })

    console.log('Email Sent');
    
})
