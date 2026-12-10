const Terapia = require('../models/Terapia.js');
const Paziente = require('../models/Paziente.js');

const getTerapie = async (req, res) => {
    try {
        const filtro={};
        if(req.query.pazienteId){
            filtro.paziente = req.query.pazienteId;
        }
        if (req.query.contesto) {
            filtro.contesto = req.query.contesto;
        }
        const terapie = await Terapia.find(filtro).populate('paziente', 'nome cognome stanzaIndirizzo contesto codiceFiscale');
        res.status(200).json({message:"terapie trovate con successo",terapie});
    }catch (err) {
        res.status(500).json({ message: 'Errore nel recupero delle terapie', err: err.message });
    }

}
const creaTerapia= async (req, res) => {
    try {
        const { paziente, farmaco, dosaggio, orarioSomministrazione, contesto, note } = req.body;
        if(!paziente || !farmaco || !dosaggio || !orarioSomministrazione || !contesto){
            return res.status(400).json({ message: 'Tutti i campi obbligatori devono essere compilati' });
        }
        const pazienteEsistente = await Paziente.findById(paziente);
        if (!pazienteEsistente) {
            return res.status(404).json({ message: 'Paziente non trovato' });
        }
        const nuovaTerapia = new Terapia({
            paziente,
            farmaco,
            dosaggio,
            orarioSomministrazione,
            contesto,
            note
        });
        await nuovaTerapia.save();
        res.status(201).json({ message: 'Terapia creata con successo', terapia: nuovaTerapia });
    }catch (err) {
        res.status(500).json({ message: 'Errore nella creazione della terapia', err: err.message });
    }
}
const aggiornaTerapia = async (req, res) => {
    try {
        const { id } = req.params;
        const terapiaAggiornata = await Terapia.findByIdAndUpdate(id,req.body,{ new: true, runValidators: true}).populate('paziente', 'nome cognome stanzaIndirizzo contesto codiceFiscale');
        if (!terapiaAggiornata) {
            return res.status(404).json({ message: 'Terapia non trovata' });
        }
        res.status(200).json({ message: 'Terapia aggiornata con successo', terapia: terapiaAggiornata });
    } catch (err) {
        res.status(500).json({ message: 'Errore nell\'aggiornamento della terapia', err: err.message });
    }
}
module.exports = {getTerapie,creaTerapia,aggiornaTerapia};