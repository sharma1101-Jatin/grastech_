import express from 'express';
import morgan from 'morgan';
import userRoutes from "./routes/userRoutes.js" 
import mongoose from 'mongoose';
const app = express()

app.use(express.json())
app.use(morgan('dev'))

mongoose.connect('mongodb+srv://sharma1112005:cLcvVxQktDZYCXMI@cluster00.lggjnxu.mongodb.net/')
.then(()=>console.log("MongoDB connected successfully!"))
.catch((err)=>console.log(err))
//http methods - get , post , put ,delete  
// Defining Route
//app.httpMethod(endpoint , routeHandler)

//app.get('/about' ,(req,res) => {
  //  res.send("this is my about us page")
//})

app.use('/' , userRoutes)

app.listen(5000 , () =>{
   console.log("server running on port 5000");
})

//cLcvVxQktDZYCXMI

//mongodb+srv://sharma1112005:cLcvVxQktDZYCXMI@cluster00.lggjnxu.mongodb.net/

