const Notifica=require("../models/Notifiche.js");
const creaNotifica= async ({destinatario, tipo, titolo, messaggio, turno})=>{
    try{
        await Notifica.create({destinatario,tipo,titolo,messaggio, turno});
    }catch(err){
        console.error("ERRORE NELLA CREAZIONE DELLA NOTIFICA", err);
    }
};

const getNotifiche=async (req,res)=>{
    try{
        const notifiche = await Notifica.find({destinatario: req.operatore.id}).sort({createdAt:-1}).limit(100);
        res.status(200).json({message:"Notifiche trovate", notifiche});
    }catch(err){
        res.status(500).json({message:"errore nel recupero delle notifiche", err:err.message});
    }
};

const NonLette = async(req,res)=>{
    try{
        const numero= await Notifica.countDocuments({destinatario:req.operatore.id, letta: false});
        res.status(200).json({numero});
    }catch(err){
        res.status(500).json({message:"errore nel conteggio delle notifiche", err: err.message});
    }
}

const lette = async (req,res)=>{
    try{
        const notifica= await Notifica.findOneAndUpdate(
            {_id:req.params.id,destinatario: req.operatore.id},
            {letta:true},
            {new:true},
        );
        if (!notifica){
            return res.status(404).json({message: "notifica non trovata"});
        }
        res.status(200).json({message:"notifica letta", notifica});
    }catch(err){
        if(err.name==="CastError"){
            return res.status(400).json({message:"ID non valido"});
        }
         res.status(500).json({message:"errore nell'aggiornamneto della notifica", err: err.message});
    }
};

const segnaTutteLette = async (req,res)=>{
    try{
        await Notifica.updateMany({destinatario:req.operatore.id, letta: false},{letta:true});
        res.status(200).json({message:"Tutte le notifiche sono state segnate come lette"});
    }catch(err){
        res.status(500).json({message:"errore nell'aggiornamento delle notifiche", err: err.message});
    }
};

module.exports={creaNotifica,getNotifiche,lette,segnaTutteLette,NonLette};