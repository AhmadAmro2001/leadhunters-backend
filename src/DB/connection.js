import { Sequelize } from "sequelize";



export const sequelizeConfig = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },
    logging: false
});



export const database_connection = async ()=>{
    try {
        await sequelizeConfig.authenticate();
        console.log("✅ Neon connection established!");

        await sequelizeConfig.sync({ alter: true });
        console.log("✅ Neon models synced!");

    } catch (error) {
        console.error("❌ Unable to connect to database : ", error);
    }
}