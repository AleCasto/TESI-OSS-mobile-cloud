const mongoose=require('mongoose');
const terapiaSchema= new mongoose.Schema({
    paziente:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Paziente",
        required:true,
    },
    farmaco:{
        type: String,
        required:true,
        trim:true,
    },
    dosaggio:{
        type: String,
        required:true,
        trim:true,
    },
    orarioSomministrazione:{
        type: String,
        required:true,
        trim:true,
    },
    contesto:{
        type: String,
        enum: ["ospedale", "RSA", "domiciliare"],
        required: true,
    },
    note:{
        type: String,
        default: "",
    },
})
module.exports=mongoose.model("Terapia", terapiaSchema);