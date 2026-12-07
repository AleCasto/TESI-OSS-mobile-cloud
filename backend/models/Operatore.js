const mongoose=require('mongoose')// devo ancora realizzare il database ma so che si fa così per richiamare mongodb

const operatoreSchema= new mongoose.Schema({
    nome:{
        type: String,
        required:true,
        unique: true,

    },
    cognome:{
        type: String,
        unique: true,
        require:true,
        lowercase: true,
    },
    dataNascita:{
        type: Date,
        required:true,
    },
    email:{
        type: String,
        required: true,
        unique:true,
    },
    psw:{
        type: String,
        required:true,
        unique:true,
        minlength: 7,
    },
    numeroTelefono:{
        type: Number,
        required:true,
        maxlength:10,
    },

})