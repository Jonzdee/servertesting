const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

// load variable from env
dotenv.config()
// create express app
const app = express()
// create my middleware
app.use(express.json())

// cors setup 
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

//create  routes 
app.post("/register", (req, res)=>{
const{name, email, password}=req.body;

// validate the data 
if(!name || !email || !password){
    return res.status(400).json({message: 'All feilds are required'})   
}
    console.log("New User Registered ", req.body);

    res.status(200).json.json({ message: 'Registration Succesful!' })
})

// default route
app.get("/", (req, res)=>{
res.send("Backend is Running")
})

// start the server 

const PORT = process.env.PORT || 5000
app.listen(PORT, ()=>console.log(`server is running on port ${PORT}`)
)