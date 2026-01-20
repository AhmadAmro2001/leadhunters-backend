import { DataTypes } from "sequelize";
import { sequelizeConfig } from "../connection.js";

const messagesModel = sequelizeConfig.define('tbl_quotes',{
    fullName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    mobile:{
        type:DataTypes.STRING,
        allowNull:false
    },
    leadNo:{
        type:DataTypes.STRING,
        allowNull:false
    },
    hearAboutUs:{
        type:DataTypes.STRING,
        allowNull:false
    },
    message:{
        type:DataTypes.TEXT,
        allowNull:true,
        defaultValue:null
    }
},{
    timestamps:true
});


export  {messagesModel};