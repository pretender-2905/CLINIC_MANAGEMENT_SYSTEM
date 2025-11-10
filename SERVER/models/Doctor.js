import mongoose from "mongoose"

const doctorSchema = new mongoose.Schema({
    name: {type: String, required:true},
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    specialization: {type: String, required:true},
    availableDays: [String],
    shiftStart: String,
    shiftEnd: String,
    roomId: {type: mongoose.Schema.Types.ObjectId, ref: "Room"}

}, {timestamps:true});

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;