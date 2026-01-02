import dotenv from "dotenv";
dotenv.config();

export const PORT:number = process.env.PORT? parseInt(process.env.PORT):5000;
export const DB_URL : string = process.env.MONGO_URI||"mongodb+srv://yubrajkarki188_db_user:emu7VtznL2vtM4Dj@cluster0.ewkjlef.mongodb.net/";
export const JWT_SECRET: string = process.env.JWT_SECRET||"defaultsecret";