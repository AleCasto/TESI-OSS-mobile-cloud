const express= require("express");
const router= express.Router();
const autenticazione= require("../middleware/autenticazione");
const verificaRuolo=require("../middleware/verificaRuolo");
const { getOperatori, getOperatoreById, aggiornaOperatore, eliminaOperatore}= require("../controllers/operatoreController");

router.use(autenticazione,verificaRuolo(["ADMIN"]));
router.get("/",getOperatori);
router.get("/:id",getOperatoreById);
router.patch("/:id", aggiornaOperatore);
router.delete("/:id",eliminaOperatore);

module.exports =router;
