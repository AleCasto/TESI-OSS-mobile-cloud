const Turno = require("../models/Turno.js");
const Operatore= require("../models/Operatore.js");
const { creaNotifica}= require("./notificaController.js");
const formatoData= (d)=> new Date(d).toISOString().slice(0,10);

const getRuolo=(req)=>(req.operatore?.ruolo || "").toUpperCase();
const getOperatoreId= (req)=> req.operatore?.id;
const creaTurno = async  (req,res)=>{
    try{
        if(getRuolo(req) !== "ADMIN"){
            return res.status(403).json({message:"Solo gli admin possono creare i turni"});
        }
        const turno= new Turno(req.body);
        if(!turno.operatore || !turno.data || !turno.oraInizio || !turno.oraFine || !turno.contesto){
        return res.status(400).json({message: "Operatore, data, oraInizio, oraFine e contesto sono obbligatori"});
        }

    const operatoreEsistente= await Operatore.findById(turno.operatore);
    if(!operatoreEsistente){
        return res.status(404).json({message: "operatore non trovato"});
    }
    await turno.save();
    await creaNotifica({
        destinatario:turno.operatore,
        tipo: "turnoAssegnato",
        titolo: "nuovo turno assegnato",
        messaggio:`hai un nuovo turno il ${formatoData(turno.data)} dalle ${turno.oraInizio} alle ${turno.oraFine} in ${turno.contesto}.`,
        turno:turno._id,
    });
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
        const ruolo=getRuolo(req);
        const filtro={};
        if(ruolo === "ADMIN"){
            if(req.query.operatoreId){
                filtro.operatore=req.query.operatoreId;
            }
        }
        else{
            const idLoggato=getOperatoreId(req);
            if(!idLoggato){
                return res.status(401).json({message:"Operatore non autenticato"});
            }
            filtro.operatore=idLoggato;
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
         if(getRuolo(req) !== "ADMIN"){
            return res.status(403).json({message:"Solo gli admin possono modificare i turni"});
        }
        const {id}= req.params;
        if(req.body.operatore){
            const operatoreEsistente=await Operatore.findById(req.body.operatore);
            if(!operatoreEsistente){
                return res.status(404).json({message:"Operatore non trovato"});
            }
        }
        const turnoAggiornato =await Turno.findByIdAndUpdate(id,req.body,{new:true,runValidators:true}).populate("operatore","nome cognome ruolo contesto");
        if(!turnoAggiornato){
            return res.status(404).json({message: "turno non trovato"});
        }
        await creaNotifica({
        destinatario:turnoAggiornato.operatore._id,
        tipo: "turnoModificato",
        titolo: "turno modificato",
        messaggio:`Il tuo turno del ${formatoData(turnoAggiornato.data)} ora è dalle ${turnoAggiornato.oraInizio} alle ${turnoAggiornato.oraFine} in ${turnoAggiornato.contesto}.`,
        turno:turnoAggiornato._id,
        });
        res.status(200).json({ message: "turno aggiornato con successo", turno: turnoAggiornato});
    }catch(err){
        if(err.name==="CastError"){
            return res.status(400).json({message: "ID turno non valido", err:err.message});
        }
        res.status(500).json({message:"errore nell'aggiornamento del turno", err:err.message});

    }
};

const eliminaTurno =async (req,res)=>{
    try{
         if(getRuolo(req) !== "ADMIN"){
            return res.status(403).json({message:"Solo gli admin possono eliminare i turni"});
        }
        const turnoEliminato= await Turno.findByIdAndDelete(req.params.id);
        if(!turnoEliminato){
            return res.status(404).json({message:"Turno non trovato"});
        }
        await creaNotifica({
            destinatario:turnoEliminato.operatore,
            tipo: "turnoEliminato",
            titolo: "turno eliminato",
            messaggio:`il turno del ${formatoData(turnoEliminato.data)} dalle ${turnoEliminato.oraInizio} alle ${turnoEliminato.oraFine} in ${turnoEliminato.contesto} è stato cancellato.`,
        });
        return res.status(200).json({message:"Turno eliminato con successo"});
    }catch(err){
        if(err.name==="CastError"){
            return res.status(400).json({message: "ID turno non valido", err:err.message});
        }
        res.status(500).json({message:"errore nell'eliminazione del turno", err:err.message});

    }
}
module.exports={creaTurno,getTurni,aggiornaTurno,eliminaTurno};
