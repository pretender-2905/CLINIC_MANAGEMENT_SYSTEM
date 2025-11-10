import mongoose from "mongoose"

const caseHistorySchema= new mongoose.Schema({
    doctorId: {type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required:true},
    patientId: {type: mongoose.Schema.Types.ObjectId, ref: "Patient", required:true},
    appointmentId: {type: mongoose.Schema.Types.ObjectId, ref: "Appointment", required: true},
    date: {type:String},
    diagnosis: {type: String},
    prescription: {type: String}

}, {timestamps:true});

const CaseHistory = mongoose.model("CaseHistory", caseHistorySchema);
export default CaseHistory;