require('dotenv').config();
const {Pool} =require('pg');

const  db =new Pool({
user: process.env.DB_USER,
host:process.env.DB_HOST,
database:process.env.DB_DATABASE,
password:process.env.DB_PASSWORD,
port:process.env.DB_PORT
});
db.connect()
.then(()=>
console.log("Database connected"))
.catch(err=> console.log("DB connection error:",err))
module.exports=db;