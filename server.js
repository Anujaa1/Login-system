const express=require('express');
const app=express();
app.use(express.json());
const pool=require('/db')

const bcrypt=require('bcrypt')
app.use(express.static('public'))
app.get('/',(_req,res)=>{
    res.send("Server is running")
})

app.post("/register",async(req,res)=>{//now async will wait for password to ba hashed
    const userdata=req.body;
    const hashedPassword= await bcrypt.hash(userdata.password,10);
    console.log(hashedPassword);
    res.status(201).json({
        message:"User registered successfully"
    });
})
app.listen(3000,()=>{
     console.log("server runing on port 3000")
})