const Operatore=require("../models/Operatore.js");
const contesti_VALIDI=["ospedale","RSA","domiciliare"];
const ruoli_VALIDI=["OSS","ADMIN"];

const getRuoloUtente=(req)=>(req.operatore?.ruolo || "").toUpperCase();

const getOperatori = async (req,res) =>{
    try{
        if(getRuoloUtente(req) !== "ADMIN") {
            return res.status(403).json({message: "solo gli admin possono consultare l'elenco degli operatori"});
        }

        const filtro= {};
        if(req.query.ruolo){
            const ruoloNormalizzato = String(req.query.ruolo).toUpperCase();
            if(!ruoli_VALIDI.includes(ruoloNormalizzato)){
                return res.status(400).json({message:"Ruolo non valido"});

            }
            filtro.ruolo=ruoloNormalizzato;
        }
        if(req.query.contesto){
           if(!contesti_VALIDI.includes(req.query.contesto)){
                return res.status(400).json({message:"Contesto non valido"});

            }
            filtro.contesto=req.query.contesto;
        }
        const operatori= await Operatore.find(filtro).select("-password").sort({cognome:1,nome:1});
       res.status(200).json({message:"Operatori trovati con successo",operatori});

    }catch(err){
          console.error("ERRORE GET OPERATORI:", err);
        res.status(500).json({message:"Errore nel recupero degli operatori", err: err.message});
    }
};
const getOperatoreById = async (req, res) => {
  try {
    if (getRuoloUtente(req) !== "ADMIN") {
      return res.status(403).json({ message: "Solo gli admin possono visualizzare questo profilo" });
    }

    const operatore = await Operatore.findById(req.params.id).select("-password");
    if (!operatore) {
      return res.status(404).json({ message: "Operatore non trovato" });
    }

    res.status(200).json({ operatore });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "ID operatore non valido" });
    }
    res.status(500).json({ message: "Errore nel recupero dell'operatore", err: err.message });
  }
};

const aggiornaOperatore= async (req,res)=>{
    try {
    if (getRuoloUtente(req) !== "ADMIN") {
      return res.status(403).json({ message: "Solo gli admin possono modificare gli operatori" });
    }
    const datiAggiornamento = {};

    if (req.body.nome !== undefined) datiAggiornamento.nome = req.body.nome;
    if (req.body.cognome !== undefined) datiAggiornamento.cognome = req.body.cognome;

    if (req.body.ruolo !== undefined) {
      const ruoloNormalizzato = String(req.body.ruolo).toUpperCase();
      if (!ruoli_VALIDI.includes(ruoloNormalizzato)) {
        return res.status(400).json({ message: "Ruolo non valido" });
      }
      datiAggiornamento.ruolo = ruoloNormalizzato;
    }

    if (req.body.contesto !== undefined) {
      if (!contesti_VALIDI.includes(req.body.contesto)) {
        return res.status(400).json({ message: "Contesto non valido" });
      }
      datiAggiornamento.contesto = req.body.contesto;
    }

    const operatoreAggiornato = await Operatore.findByIdAndUpdate(req.params.id,datiAggiornamento,{ new: true, runValidators: true }).select("-password");

    if (!operatoreAggiornato) {
      return res.status(404).json({ message: "Operatore non trovato" });
    }

    res.status(200).json({message: "Operatore aggiornato con successo",operatore: operatoreAggiornato});
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "ID operatore non valido" });
    }
    res.status(500).json({message: "Errore nell'aggiornamento dell'operatore",err: err.message});
  }
};

const eliminaOperatore= async (req,res)=>{
    try{
        if(getRuoloUtente(req) !=="ADMIN") {
            return res.status(403).json({message:"solo gli admin possono eliminare gli operatori"});
        }
        const operatoreEliminato= await Operatore.findByIdAndDelete(req.params.id);
        if(!operatoreEliminato){
            return res.status(404).json({message:"Operatore non trovato"});
        }
        res.status(200).json({message:"operatore eliminato con successo"});
    }catch(err)
    {
     if (err.name === "CastError") {
        return res.status(400).json({ message: "ID operatore non valido" });
    }
        res.status(500).json({message: "Errore nell'eliminazione dell'operatore",err: err.message});
    }
};
module.exports= { getOperatori,getOperatoreById,aggiornaOperatore,eliminaOperatore}