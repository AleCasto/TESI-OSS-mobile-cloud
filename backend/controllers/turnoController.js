const Turno= require("../models/Turno.js");
const Operatore= require("../models/Operatore.js");

const creaTurno = async  (req,res)=>{
    try{
        const turno= new Turno(req.body);
        if(!turno.operatore || !turno.data || !turno.oraInizio || !turno.oraFine || !turno.contesto){
        return res.status(400).json({message: "Operatore, data, oraInizio, oraFine e contesto sono obbligatori"});
        }

    const operatoreEsistente= await Operatore.findById(turno.operatore);
    if(!operatoreEsistente){
        return res.status(404).json({message: "operatore non trovato"});
    }
    await turno.save();
    res.status(201).json({message: "turno creato con successo",turno})

    }catch(err){
        if(err.name === "CastError"){
            return res.status(400).json({message:" ID operatore non valido", err: err.message });
        }
        res.status(500).json({message: "errore nella creazione del turno", err: err.message});
    }
}

const getTurni= async( req,res)=>{
    try{
        const filtro={};
        if(req.query.operatoreId){
            filtro.operatore=req.query.operatoreId;
        }
        if(req.query.contesto){
            filtro.contesto=req.query.contesto;
        }

        const turni= await Turno.find(filtro).populate("operatore","nome cognome ruolo contesto").sort({data:1, oraInizio: 1});
        res.status(200).json({message: "turni trovati con successo", turni});
    }catch(err){
        res.status(500).json({message:"errore nel recupero dei turni",err: err.message});      
    }
};

const aggiornaTurno= async (req,res)=>{
    try{
        const {id}= req.params;
        const turnoAggiornato =await Turno.findByIdAndUpdate(id,req.body,{new:true,runValidators:true}).populate("operatore","nome cognome ruolo contesto");
        if(!turnoAggiornato){
            return res.status(404).json({message: "turno non trovato"});
        }
        res.status(200).json({ message: "turno aggiornato con successo", turno: turnoAggiornato});
    }catch(err){
        if(err.name==="CastError"){
            return res.status(400).json({message: "ID turno non valido", err:err.message});
        }
        res.status(500).json({message:"errore nell'aggiornamento del turno", err:err.message});

    }
};
module.exports={creaTurno,getTurni,aggiornaTurno};
