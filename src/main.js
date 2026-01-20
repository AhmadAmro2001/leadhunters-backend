import 'dotenv/config';
import express from 'express';


import { database_connection } from './DB/connection.js';
import controllerHandler from './utils/router-handler.utils.js';



const bootstrap = async ()=>{
    const app = express();

    app.use(express.json());


    controllerHandler(app)
    database_connection();
    app.listen(process.env.PORT || 3000, () => {
        console.log(`🚀 Server ready at https://leadhunters-backend.onrender.com:${process.env.PORT}`);
    });
}



export default bootstrap