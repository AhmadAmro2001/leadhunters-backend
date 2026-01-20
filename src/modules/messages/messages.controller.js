import { Router } from "express";
import * as messageServices from './services/message.services.js'
import { errorHandler } from "../../middleware/error-handling.middleware.js";


const messagesController = Router();

messagesController.post('/send-message',errorHandler(messageServices.sendMessage))







export default messagesController