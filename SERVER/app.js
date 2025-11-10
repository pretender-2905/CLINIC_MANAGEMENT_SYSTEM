import express from "express"
import cors from "cors"
const app = express();
import authRoutes from './routes/auth.js'


app.use(cors())
app.use(express.json());
app.use("/auth", authRoutes)


//Routes


export default app