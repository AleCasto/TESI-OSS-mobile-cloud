const express= require('express');
const router= express.Router();

const autenticazione=require('../middleware/autenticazione.js');

const verificaRuolo=require('../middleware/verificaRuolo.js');
const {creaPaziente, getPazienti, aggiornaPaziente}= require('../controllers/pazienteController.js');
// sia gli oss che gli admin possono visualizzare i pazienti
router.get("/", autenticazione, verificaRuolo(["OSS", "ADMIN"]), getPazienti);
// solo l'admin può inserire un paziente
router.post("/", autenticazione, verificaRuolo([ "ADMIN"]), creaPaziente);
// solo l'admin può aggiornare i dati di un paziente
router.put("/:id", autenticazione, verificaRuolo(["ADMIN"]), aggiornaPaziente);
module.exports=router;