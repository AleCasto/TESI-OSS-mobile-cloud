function verificaRuolo(ruoloRichiesto) {
    return (req,res,next)=>{
        if(!req.operatore || !ruoloRichiesto.includes(req.operatore.ruolo)){
            return res.status(403).json({message: 'Operatore non autorizzato'});
        }
        next();
    };
}
module.exports=verificaRuolo;