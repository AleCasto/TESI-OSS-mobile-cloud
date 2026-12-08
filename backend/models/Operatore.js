const mongoose=require('mongoose');
const bcrypt=require("bcrypt.js");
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
    ruolo: {
      type: String,
      enum: ["OSS", "ADMIN"],
      default: "OSS",
      required: true,
    },
    contesto: {
      type: String,
      enum: ["ospedale", "RSA", "domiciliare"],
      required: function () {
        return this.ruolo === "OSS";
      },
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

});

operatoreSchema.pre("save", async function(){
    if(!this.isModified("psw")){
        return;
    }   
    else{
        this.psw=await bcrypt.hash(this.psw,10);
    }
    
});
operatoreSchema.methods.comparePsw= async function(pswCandidata){
    return await bcrypt.compare(pswCandidata, this.psw);
};
module.exports=mongoose.model('Operatore', operatoreSchema);