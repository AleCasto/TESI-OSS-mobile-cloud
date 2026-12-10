const express=require("express");
const router=express.Router();
const terapiaController=require("../controllers/terapiaController");
const autenticazione=require("../middleware/autenticazione");
const verificaRuolo=require("../middleware/verificaRuolo");

router.get("/",autenticazione,verificaRuolo(["ADMIN","OSS"]),terapiaController.getTerapie);

router.post("/",autenticazione,verificaRuolo(["ADMIN"]),terapiaController.creaTerapia);

router.put("/:id",autenticazione,verificaRuolo(["ADMIN"]),terapiaController.aggiornaTerapia);
module.exports=router;