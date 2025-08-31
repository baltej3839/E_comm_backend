import express, {Request,Response} from "express"
import authRouter from "./routes/authRoutes"
const app=express()

app.use(express.json())

app.use(authRouter)

// app.get("/",(req:Request,res:Response)=>{
//     res.send("Hello world")
// })

export default app;
