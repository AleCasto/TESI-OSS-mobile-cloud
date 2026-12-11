const mongoose=require("mongoose");
const { type } = require("node:os");

const attivitaSchema= new mongoose.Schema({
    turno:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Turno",
        required:true,
    },
    terapia:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Terapia",
        required:true,
    },
    paziente:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Paziente",
        required:true,
    },
    operatore:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Operatore",
        required:true,
    },
    stato:{
        type: String,
        enum:["fare","completata","rifiutata","rimandata"],
        default:"fare",
    },
    eseguita:{
        type: Date,
        default: null,
    },
    note:{
        type: String, 
        default:"",
    },
})
module.exports=mongoose.model("Attività",attivitaSchema);