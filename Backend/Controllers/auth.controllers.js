import User from "../models/user.model.js";
import argon2 from "argon2";
import { genrateToken } from "../services/tokenService.js";
class UserAuthentication {
  async signup(req, res) {
    try {
      const { fullName, email, password, phoneNumber, role } = req.body || {};
      if (!fullName || !email || !phoneNumber || !role || !password) {
        return res.status(400).json({
          message:
            "All Fields Are reuqired fullname || email || phoneNumber || role || password",
        });
      }
      if (password.length < 8)
        return res
          .status(400)
          .json({ message: "password must be atleast 8 characters" });

      if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
        return res
          .status(400)
          .json({ message: "Please Enter Valid Phone Number" });
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
          return res
          .status(400)
          .json({ message: "Please Enter Valid Email" });
      }

      let user = await User.findOne({ email });
      if (user) {
        return res.status(409).json({ message: "User already Exist" });
      }

      const hashPassword = await argon2.hash(password);
      user = await User.create({
        fullName,
        email,
        password: hashPassword,
        phoneNumber,
        role,
      });
      const token = await genrateToken(user._id);
      res.cookie("accessToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV == "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: "strict",
      });
      return res.status(201).json({message : "User Created Successfully"});
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async signin(req, res) {
    try {
      const {email, password } = req.body || {};
      if (!email || !password) {
        return res.status(400).json({
          message:
            "All Fields Are reuqired email || password",
        });
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
          return res
          .status(400)
          .json({ message: "Please Enter Valid Email" });
      }
      let user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: "Invalid Email Or Password" });
      }
      let isMatch = await argon2.verify(user.password,password)
      if(!isMatch){
            return res.status(401).json({message : "Wrong Password!"});
      }
      const token = await genrateToken(user._id);
      res.cookie("accessToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV == "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: "strict",
      });

      return res.status(200).json({message : "User Loggedin Successfully"});
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async logout(req,res){
        try {
            res.clearCookie('accessToken');
            return res.status(200).json({message : "Logout Successfully"})
        } catch (e) {
            return res.status(500).json({message : e.message})
        }
  }
}

export default new UserAuthentication();