const express= require('express');
const mongoose=require("mongoose");
require('dotenv').config();
const app=express();
const PORT=process.env.PORT || 3000;

//middleware
app.use(express.json());


//controllo in locale su localhost velocemente
app.get('/', (req,res)=>{
    res.send("Tesi");
});
//controllo in locale su localhost velocemente

//avvio del server
mongoose.connect(process.env.MONG_URI).then(()=>{
    console.log("connesso al database");
    app.listen(PORT, ()=>{
    console.log("server creato")
    });
})
.catch((err)=>{
    console.error("errore nella connessione al database", err);
})

