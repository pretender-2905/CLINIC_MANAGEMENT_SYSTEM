import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()

const ConnectDB = async () =>{
 try{
       const conn = await mongoose.connect(process.env.MONGODB_URI,{
        useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log("MONGO DB IS CONNECTED SUCCESSFULLY!")
 }catch(error){
    console.log("error from db.js ", error.message)
 }
}

export default ConnectDB