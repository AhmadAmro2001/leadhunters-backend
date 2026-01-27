import 'dotenv/config';
import express from 'express';

import cors from 'cors';
import { database_connection } from './DB/connection.js';
import controllerHandler from './utils/router-handler.utils.js';

const corsOptions = { 
  origin: [
    process.env.CORS_ORIGIN,
    process.env.CORS_FRONTEND,
    process.env.CORS_VERCEL,
    process.env.CORS_DOMAIN,
    process.env.CORS_DOMAIN_2
  ],
  methods: ['POST'],
//   allowedHeaders: ['Content-Type', 'Authorization',"accesstoken"],
//   exposedHeaders: ['Content-Type', 'Authorization'],
  credentials: false, }


const bootstrap = async ()=>{
    const app = express();

    app.use(express.json());
    app.use(cors(corsOptions));

    controllerHandler(app)
    database_connection();
    app.listen(process.env.PORT || 3000, () => {
        console.log(`🚀 Server ready at https://leadhunters-backend.onrender.com:${process.env.PORT}`);
    });
}



export default bootstrap