const express= require('express');
const app=express();

app.get('/', (req,res)=>{
    res.send("Tesi");
});

//avvio del server
app.listen(3000, ()=>{
    console.log("server creato")
});