const operatore=require('../models/Operatore.js');
const jwt=require('jsonwebtoken');
async function registrazione(req,res){
    try{
        const {nome, cognome, dataNascita, email,ruolo,contesto, psw,numeroTelefono}= req.body;

        if(!email){
            return res.status(400).json({message: "l'email è obbligatoria"});
        }
        const ruoloAmesso=["ADMIN", "OSS"];
        const ruoloNormalizzato=ruolo ? ruolo.toUpperCase().trim(): null;
        if(!ruoloAmesso.includes(ruoloNormalizzato)){
            return res.status(400).json({message: "Ruolo non valido"});
        }
        const emailNormalizzata=email.toLowerCase().trim();
        const Email= await operatore.findOne({email: emailNormalizzata});
         if (Email) {
        return res.status(400).json({ message: `L'email ${emailNormalizzata} è già in uso` });
        }

        const nuovoOperatore= new operatore({nome,cognome,dataNascita,email: emailNormalizzata,ruolo: ruoloNormalizzato,contesto,psw,numeroTelefono});
        await nuovoOperatore.save();
        res.status(201).json({ message: "Operatore registrato con successo" });
    }catch(err){
        res.status(500).json({ message: "Errore nella registrazione dell'operatore", error: err });
    }
}

async function login(req,res){
    try{
        const {email, psw}= req.body;
        if(!email || !psw){
            return res.status(400).json({ message: "email e password sono obbligatorie"});
        }
        const emailNormalizzata=email.toLowerCase().trim();
        const operatoreDB= await operatore.findOne({email: emailNormalizzata});
         if (!operatoreDB) {
            return res.status(400).json({ message: "Credenziali non valide" });
        }

        const isMatch= await operatoreDB.comparePsw(psw);
         if (!isMatch) {
            return res.status(400).json({ message: "Credenziali non valide" });
        }
        const token=jwt.sign({id: operatoreDB._id, email: operatoreDB.email, ruolo: operatoreDB.ruolo, contesto: operatoreDB.contesto}, process.env.JWT_SECRET, {expiresIn: '8h'});
        res.status(200).json({ message: "Login effettuato con successo", token, utente:{id:operatoreDB._id,nome:operatoreDB.nome,cognome:operatoreDB.cognome,email:operatoreDB.email,ruolo:operatoreDB.ruolo,contesto:operatoreDB.contesto}});
    }catch(err){
        res.status(500).json({ message: "Errore nel login dell'operatore", error: err });
    }
}

module.exports={
    registrazione,
    login,
};
      