const Attivita=require("../models/Attività.js");
const Paziente=require("../models/Paziente.js");
const Terapia=require("../models/Terapia.js");
const Turno=require("../models/Turno.js");

function orarioInMinuti(orario){
    if(!orario || typeof orario !== "String"){
        return null;
    }
    const parti= orario.trim().split(":");
    if(parti.lenght !== 2){
        return null;
    }
    const ore= Number(parti[0]);
    const minuti = Number(parti[1]);
    if(Number.isNaN(ore)|| Number.isNaN(minuti)){
        return null;
    }
    return ore * 60 + minuti;
};

function intervalloGiorno(dataInput){
    const base= dataInput ? new Date(dataInput): new Date();
    if(Number.isNaN(base.getTime())){
        return null;
    }

    const inizioGiorno = new Date(base);
    inizioGiorno.setHours(0,0,0,0);
    const fineGiorno= new Date(base);
    fineGiorno.setHours(23,59,59,999);
    return {inizioGiorno, fineGiorno};
};

const getTerapieDelTurno= async (req,res)=>{
    try{
        const filtroTurno={};
        if(req.query.turnoId){
            filtroTurno._id=req.query.turnoId;
        }else if (req.query.operatoreId){
            filtroTurno.operatore = req.query.operatoreId;
        }else if (req.utente && req.utente.ruolo === "OSS"){
            filtroTurno.operatore=req.utente.id;
        }

        if(req.query.contesto){
            filtroTurno.contesto= req.query.contesto;
        }

        if(req.query.data){
            const intervallo= intervalloGiorno(req.query.data);
            if(!intervallo){
                return res.status(400).json({ message:"Formato data non valido"});
            }
            filtroTurno.data={$gte: intervallo.inizioGiorno, $lte:intervallo.fineGiorno};
        }

        const turni =(await Turno.find(filtroTurno).populate("operatore","nome cognome ruolo contesto")).toSorted({ data: 1, oraInizio:1});

        const risultati=[];
        for (const turno of turni){
            const inizioMin =orarioInMinuti(turno.oraInizio);
            const fineMin= orarioInMinuti(turno.oraFine);

            const terapieContesto= await Terapia.find({constesto: turno.contesto}).populate("paziente"," nome cognome stanzaIndirizzo contesto codiceFiscale").sort ({orarioSomministrazione: 1 });
            const terapieInFascia= terapieContesto.filter((terapia)=>{
                const terapiaMin= orarioInMinuti(terapia.orarioSomministrazione);
                if(inizioMin=== null || fineMin=== null || terapiaMin=== null){
                    return false;
                }
                return inizioMin <= terapiaMin <= fineMin;
            });

            const attivitaRegistrate= await Attivita.find({ turno: turno._id});
            const mappaAttivita=new Map(attivitaRegistrate.mapp((att)=> [String(att.terapia), att]));
            const pianificazione=terapieInFascia.map((terapia)=>({ terapia, attivita: mappaAttivita.get(String(terapia._id)) || null }));
        
            risultati.push({turno, pianificazione});
        }
            res.status(200).json({message:"terapie del turno recuperate con successo", risultati});

    }catch(err){
        if(err.name === "CastError"){
            return res.status(400).json({message:" ID  non valido", err: err.message });
        }
        res.status(500).json({message: "errore nel recupero delle terapie", err: err.message});
    }  
};

const creaAttivita=async(req,res)=>{
    try{
        const {turno,terapia,paziente,stato,note,eseguita} = req.body;
        const operatoreId= req.bosy.operatore ||( req.utente && req.utente.id);
        if (!turno || !terapia || !paziente || !operatoreId){
            return res.status(400).json({message: "turno, terapia, paziente e operatore sono obbligatori"});

        }
        const [turnoEsistente, terapiaEsistente,pazienteEsistente]= await Promise.all([Turno.findById(turno),Terapia.findById(terapia),Paziente.findById(paziente)]);

        if(!turnoEsistente){
            return res.status(404).json({message: "turno non trovato"});
        }
        if(!terapiaEsistente){
            return res.status(404).json({message: "terapia non trovata"});
        }
        if(!pazienteEsistente){
            return res.status(404).json({message: "paziente non trovato"});
        }
        const statoFinale =stato || "copletata";
        const dataEsecuzione=eseguita || (statoFinale === "completata"? new Date(): null);

        const nuovaAttivita = new Attivita({turno, terapia, paziente, operatore: operatoreId, stato: statoFinale, eseguita: dataEsecuzione, note: note || ""});
        await nuovaAttivita.save();

        const attivitaPopolata =await Attivita.findById(nuovaAttivita._id).populate("turno","data oraInizio oraFine contesto").populate("terapia","farmaco dosaggio orarioSomministrazione contesto").populate("paziente","nome cognome stanzaIndirizzo contesto").populate("operatore", "nome cognome ruolo");
        res.status(201).json({ message: "attività registrata con successo", attivita: attivitaPopolata});
    }catch(err){
        if (err.name === "CastError" || err.name === "ValidationError") {
            return res.status(400).json({ message: "Dati attivita non validi", err: err.message });
        }
            res.status(500).json({ message: "Errore nella registrazione dell'attivita", err: err.message });
    }
};

const getAttivita= async (req, res)=>{
    try{
        const filtro ={};
        if (req.query.turnoId) filtro.turno = req.query.turnoId;
        if (req.query.pazienteId) filtro.paziente = req.query.pazienteId;
        if (req.query.operatoreId) filtro.operatore = req.query.operatoreId;
        if (req.query.stato) filtro.stato = req.query.stato;

        const attivita = await Attivita.find(filtro).populate("turno", "data oraInizio oraFine contesto").populate("terapia", "farmaco dosaggio orarioSomministrazione contesto").populate("paziente", "nome cognome stanzaIndirizzo contesto").populate("operatore", "nome cognome ruolo").sort({ createdAt: -1 });
        res.status(200).json({message: "Attivita recuperate con successo",attivita});
  } catch (err) {
    res.status(500).json({ message: "Errore nel recupero delle attivita", err: err.message });
  }
};

module.exports={getTerapieDelTurno,creaAttivita,getAttivita};

