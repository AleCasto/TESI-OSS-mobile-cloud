const express =require("express");
const router= express.Router();
const autenticazione=require("../middleware/autenticazione.js");
const verificaRuolo= require("../middleware/verificaRuolo.js");
const notificaController=require("../controllers/notificaController.js");

router.use(autenticazione,verificaRuolo(["OSS", "ADMIN"]));
router.get("/",notificaController.getNotifiche);
router.get("/non-lette",notificaController.NonLette);
router.patch("/tutte/lette",notificaController.segnaTutteLette);
router.patch("/:id/letta",notificaController.lette);

module.exports= router;