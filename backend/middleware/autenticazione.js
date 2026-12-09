const jwt=require('jsonwebtoken');

function verificatoken(req,res,next){
    let token= null;
    const authHeader=req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')){
        token=authHeader.split(' ')[1];
    }else if(req.query.token){
        token=req.query.token;
    }
    if(!token){
        return res.status(401).json({message: 'Token assente'});
    }

    try{
        const decodifica=jwt.verify(token, process.env.JWT_SECRET);
        req.operatore=decodifica;
        next();
    } catch(err){
        return res.status(401).json({message: 'Token non valido'});
    }
}
module.exports=verificatoken;