const express=require('express');
const app=express();

app.get('/',(_req,res)=>{
    res.send("Server is running")
})

app.post("/register",(req,res)=>{
    res.send("user registered")
    const userdata=req.body;
    console.log(userdata);
})

app.listen(3000,()=>{
     console.log("server runing on port 3000")
})