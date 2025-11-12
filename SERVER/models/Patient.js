import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required:true},
    gender: {type: String},
    age: {type: Number},
    patientContact: {type:Number}
},{timestamps: true});

const Patient = mongoose.model("patient",patientSchema  );
export default Patient;