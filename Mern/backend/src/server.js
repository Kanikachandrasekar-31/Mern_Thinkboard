import dotenv from "dotenv";
dotenv.config();
import express from "express"
import notesRoute from "./routes/notesRoute.js";
import connectDB from"./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
const app=express();

app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes", notesRoute);
connectDB().then(()=>{
app.listen(5001,()=>{
    console.log("Server started on PORT:5001");
});
});