import mongoose from "mongoose"

const appointmentSchema= new mongoose.Schema({
    doctorId: {type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required:true},
    patientId: {type: mongoose.Schema.Types.ObjectId, ref: "Patient", required:true},
    roomId: {type: mongoose.Schema.Types.ObjectId, ref: "Room", required:true},
    appointmentDate: {type: Date, required:true},
    timeSlot: {type: String,  required:true },
    status: {type: String, enum: ["Booked", "Checked-In", "Completed" , "Cancelled"]},
    note: {type: String}

}, {timestamps:true});

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;