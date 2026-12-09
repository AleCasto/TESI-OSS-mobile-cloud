const Paziente=require("../models/Paziente.js");
const creaPaziente= async (req,res)=>{
    try{
        const paziente= new Paziente(req.body);
        if(!paziente.nome || !paziente.cognome || !paziente.dataNascita || !paziente.codiceFiscale || !paziente.stanzaIndirizzo || !paziente.contesto || !paziente.telefonoFamiliare){
            return res.status(400).json({message: "tutti i campi sono obbligatori"});
        }
        paziente.codiceFiscale= paziente.codiceFiscale.toUpperCase().trim();
        const esistente= await Paziente.findOne({codiceFiscale: paziente.codiceFiscale});
        if(esistente){
            return res.status(400).json({message: "paziente con questo codice fiscale già esistente"});
        }
        await paziente.save();
        res.status(201).json({message: "paziente creato con successo", paziente});
    }catch(err){
        res.status(500).json({message: "errore nella creazione del paziente", err: err.message});
    }
}

// recupera i dati dal databasein base al contesto dei pazienti
const getPazienti= async (req,res)=>{
    try{
        const filtro= {};
        if(req.query.contesto){
            filtro.contesto= req.query.contesto;
        }  
        const pazienti= await Paziente.find(filtro);
        res.status(200).json({message: "pazienti trovati con successo", pazienti});
    }catch(err){
        res.status(500).json({message: "errore nella ricerca dei pazienti", err: err.message});
    }
}

// aggiorna il paziente nel database in base al codice fiscale
const aggiornaPaziente= async (req,res)=>{
    try{
        const {id}=req.params;
        if(req.body.codiceFiscale){
            req.body.codiceFiscale= req.body.codiceFiscale.toUpperCase().trim();
        }
        const pazienteAggiornato= await Paziente.findByIdAndUpdate(id, req.body,{new: true, runValidators: true});
        if(!pazienteAggiornato){
            return res.status(404).json({message: "paziente non trovato"});
        }
        res.status(200).json({message: "paziente aggiornato con successo",paziente: pazienteAggiornato});
    }catch(err){
        res.status(500).json({message: "errore nella ricerca del paziente", err: err.message});
    }
}
module.exports={creaPaziente, getPazienti, aggiornaPaziente};