const express=require('express');
const app=express();
app.use(express.json());
const pool=require('./db')

const bcrypt=require('bcrypt')
app.use(express.static('public'))
app.get('/',(_req,res)=>{
    res.send("Server is running")
})

app.post("/register",async(req,res)=>{//now async will wait for password to ba hashed
    const {name,email,password}=req.body;
    console.log("Registration request received:", email);
    try{
        //to check exixting email
        const existing=await pool.query(
            'SELECT id FROM users WHERE email= $1',
            [email]
        );
        if (existing.rows.length > 0){
            return res.status(400).json({message :'Already have account'});
        }
    

    const hashedPassword= await bcrypt.hash(password,10);

    const result=await pool.query(
        'INSERT INTO users(name,email,password) VALUES ($1,$2,$3) RETURNING id',
        [name,email,hashedPassword]
    )
    res.status(201).json({
        message:"User registered successfully",
        userID: result.rows[0].id,
    });
} catch(error){
    console.error(error);
    res.status(500).json({message: 'Registration failed'})
}
})
app.listen(3000,()=>{
     console.log("server runing on port 3000")
})