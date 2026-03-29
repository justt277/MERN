import express from 'express';
import dotenv from 'dotenv';
import studentRouter from './Routes/students.js'
import mongoose from 'mongoose';

//congi dotenv
dotenv.config()

//express app
const app = express();
//port
const port= process.env.PORT ||4000;

///middleware
app.use(express.json());
app.use((req,res, next) => {
    console.log(req.path, req.method);
    next();
})

app.use('/xstudents',studentRouter)

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Database coonnected💚")
    app.listen(port, () =>{
    console.log(`server running on port:${port}`);
  })
  })
  .catch((error) => {
    console.error("Error connecting to the databse🧧", error)
  })


//routes
app.get('/', (req,res) => {
    res.json({message: "this is from the backend💕💕"});
    
})

