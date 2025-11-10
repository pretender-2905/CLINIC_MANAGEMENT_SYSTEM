import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: {type: String},
    email: {type: String, required:true, unique: true},
    password: {type: String, minLength: 6,  required:true},
    phone: {type: Number, unique:true},
    role: {
        type: String,
        enum: ["patient", "doctor", "staff"],
        required: true,
    }


}, {timestamps:true});

const User = mongoose.model("User", userSchema);
export default User;