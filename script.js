const express = require('express');

const app = express();

app.use(express.json());

app.post('/users',(req,res)=>{
    const {name}= req.body;

    if (!name){
        return res.status(400).json({
            error: 'Name required'
        });
    }
    res.status(201).json({
        message:'User Created',
        name: name
    });
});

app.listen(3000,()=>{
    console.log("Server is created on http://localhost:3000/users")
});