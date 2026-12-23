require('dotenv').config();
const express= require('express');
const mongoose=require("mongoose");
const app=express();
const PORT=process.env.PORT || 3000;
const autenticationRoutes=require('./routes/autenticationRoutes.js');
const pazienteRoutes=require('./routes/pazienteRoutes.js');
const terapiaRoutes=require('./routes/terapiaRoutes.js');
const turnoRoutes= require("./routes/turnoRoutes.js");
const attivitaRoutes = require("./routes/attivitaRoutes.js");
const operatoreRoutes= require("./routes/operatoreRoutes.js");
const notificaRoutes= require("./routes/notificaRoutes.js");


//middleware
app.use(express.json());
app.use('/api/autentication', autenticationRoutes);
app.use('/api/terapie', terapiaRoutes);
app.use('/api/pazienti', pazienteRoutes);
app.use("/api/turni",turnoRoutes);
app.use("/api/attivita", attivitaRoutes);
app.use("/api/operatori", operatoreRoutes);
app.use("/api/notifiche",notificaRoutes);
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

