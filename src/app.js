const express = require('express');
const app = express();

app.get("/test",(req,res)=>{
    res.send('send the result from get request')
});

app.post("/test",(req,res)=>{
    res.send('send the result from post request')
});

app.use("/test",(req,res)=>{
    res.send('Hello test')
});

app.use("/",(req,res)=>{
    res.send('Hello World')
});

app.listen(7777,()=>{
    console.log('Server is running on port 7777');
} )