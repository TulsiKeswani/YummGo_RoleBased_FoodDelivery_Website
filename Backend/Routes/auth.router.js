import express from "express";
const authRouter = express.Router();
import AuthControllers from "../Controllers/auth.controllers.js";
authRouter
.post("/signup",AuthControllers.signup)
.post("/login",AuthControllers.signin)
.get("/logout",AuthControllers.logout)

export default authRouter;