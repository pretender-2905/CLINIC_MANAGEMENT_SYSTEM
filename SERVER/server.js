import app from "./app.js";
import ConnectDB from "./config/db.js";



const PORT = 4000;


ConnectDB();

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})