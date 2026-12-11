const express =require("express");
const router= express.Router();
const autenticazione=require("../middleware/autenticazione.js");
const verificaRuolo= require("../middleware/verificaRuolo.js");
const attivitaController=require("../controllers/attivitaController.js");

router.get("/mieTerapie",autenticazione,verificaRuolo(["OSS","ADMIN"]),attivitaController.getTerapieDelTurno);
router.get("/",autenticazione,verificaRuolo(["OSS","ADMIN"]),attivitaController.getAttivita);

router.post("/",autenticazione,verificaRuolo(["OSS","ADMIN"]),attivitaController.creaAttivita);

module.exports=router;