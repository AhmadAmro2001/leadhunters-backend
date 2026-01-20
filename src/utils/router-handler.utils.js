import {rateLimit} from "express-rate-limit"
import helmet from "helmet"
import messagesController from "../modules/messages/messages.controller.js"

const limiter =rateLimit ({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
  });


const controllerHandler = (app)=>{
    app.use(helmet())
    app.use(limiter)
    app.use('/messages',messagesController)


    app.get('/',async (req, res) => res.status(200).json({ message: 'Welcome to El Zafer API' }))
    app.use((req, res) => {
        res.status(404).json({ message: 'Route not found.' });
      });
}


export default controllerHandler