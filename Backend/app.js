import dotenv from "dotenv"
dotenv.config()
import express from "express"
const app = express();
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./Routes/auth.router.js";
import cors from "cors";

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended : true}));

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))
app.use("/yummGo/auth",authRouter)
const port = process.env.PORT || 3000;

app.listen(port,() => {
    connectDb();
    console.log(`App Running on port ${port}`);
});