const mongoose= require('mongoose');
const turnoSchema= new mongoose.Schema({
    operatore:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Operatore",
        required:true,
    },
    data:{
        type: Date,
        required:true,
    },
    oraInizio:{
        type: String,
        required: true,
        trim: true
    },
    oraFine:{
        type: String,
        required: true,
        trim: true,
    },
    contesto:{
        type: String,
        enum: ["ospedale","RSA", "domiciliare"],
        required: true
    },
    note:{
        type: String,
        default: "",
    },
})
module.exports= mongoose.model("Turno", turnoSchema);