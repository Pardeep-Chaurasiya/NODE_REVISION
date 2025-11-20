import express from "express"
import cors from "cors"
import helmet from "helmet"
import cookieParser from "cookie-parser";
import db from "./database/db.js"
import authRouter from "./routers/authRouter.js"


const app = express();

app.use(cors())
app.use(helmet());
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/api/v1/auth",authRouter)

app.get("/",(req,res)=>{
    res.json({message : "Hello from the server"})
})



app.listen(process.env.PORT,()=>{
    console.log(`App listening on port ${process.env.PORT}`)
})