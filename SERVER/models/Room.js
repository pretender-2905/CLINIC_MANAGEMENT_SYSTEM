

import mongoose from "mongoose"

const RoomSchema = new mongoose.Schema({
    roomNumber: {type: Number, required: true},

}, {timestamps:true});

const Room = mongoose.model("Room", RoomSchema);
export default Room;