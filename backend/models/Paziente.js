const mongoose=require('mongoose');
const pazienteSchema= new mongoose.Schema({
    nome:{
        type: String,
        required:true,
        trim:true,
    },
    cognome:{
        type: String,
        required:true,
        trim:true,
    },
    dataNascita:{
        type: Date,
        required:true,
    },
    codiceFiscale:{
        type: String,
        required:true,
        unique:true,
        uppercase: true,
        trim:true,
    },
    stanzaIndirizzo:{
        type: String,
        required:true,
        trim:true,
    },
    contesto: {
        type: String,
        enum: ["ospedale", "RSA", "domiciliare"],
        required: true,
    },
    noteCliniche:{
        type: String,
        default: "",
    },
    telefonoFamiliare:{
        type: Number,
        required:true,
        //maxlength: 10,// capire in seguito se voglio metterlo o meno

    }
})
module.exports=mongoose.model("Paziente", pazienteSchema);
