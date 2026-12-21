const express=require("express");
const router= express.Router();

const autenticazione=require("../middleware/autenticazione.js");
const verificaRuolo= require("../middleware/verificaRuolo.js");
const turnoController=require("../controllers/turnoController.js");

router.get("/",autenticazione,verificaRuolo(["OSS","ADMIN"]),turnoController.getTurni);

router.post("/",autenticazione,verificaRuolo(["ADMIN"]),turnoController.creaTurno);

router.put("/:id",autenticazione,verificaRuolo(["ADMIN"]),turnoController.aggiornaTurno);

router.delete("/:id",autenticazione,verificaRuolo(["ADMIN"]),turnoController.eliminaTurno);

module.exports=router;