import sendResponse from "../helpers/sendResponse.js";
import User from "../models/User.js";
import Cookies from "js-cookie";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config()

const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone, role } = req.body;
        const findUser = await User.findOne({ email: email });
        if (findUser) return sendResponse(res, 409, null, true, "User Already Registered try with different email!");

        const newUser = await User.create({
            name: name,
            email: email,
            password: password,
            phone: phone,
            role: role,

        });

        sendResponse(res, 201, newUser, false, "User Created Successfully!");
    } catch (error) {
        sendResponse(res, 500, null, true, `Error from auth controller from catch ${error.message}`);
    }
}

const loginUser = async (req,res) =>{
   try{
     const {email, password} = req.body
    const findUser = await User.findOne({email: email}).lean()
    if (!findUser) return sendResponse(res, 404, null, true, "User not found, kindly register first!");

    if(findUser.password !== password) return sendResponse(res, 401, null, true, "Incorrect password!");

    const token = jwt.sign(findUser, process.env.AUTH_SECRET);
    console.log("token from authcontroller=> ", token);
    Cookies.set("token", token)

    sendResponse(res, 200, {findUser, token}, false, "User logged in sucessfully!");
   }catch(error){
    console.log(`Error from authcontroller-loginUser => ${error.message}`)
    sendResponse(res, 500, null, true, `Error from authcontroller-loginUser => ${error.message}`);
   }
}
export default {registerUser, loginUser};