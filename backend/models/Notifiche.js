const mongoose = require("mongoose");

const notificaSchema= new mongoose.Schema({
    destinatario:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "Operatore",
        required: true,
    },
    tipo:{
        type: String,
        enum:["turnoAssegnato","turnoModificato","turnoEliminato","generica"],
        default:"generica",
    },
    titolo:{
        type:String,
        required:true,
        trim:true,

    },
    messaggio:{
        type: String,
        default:"",
    },
    turno:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "Turno",
        default: null,
    },
    letta:{
        type:Boolean,
        default: false,
    },
},{ timestamps: true});
module.exports= mongoose.model("notifica",notificaSchema);