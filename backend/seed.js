require("dotenv").config();
const mongoose= require("mongoose");
const Operatore= require("./models/Operatore");
async function runSeed(){
    try{
        await mongoose.connect(process.env.MONGO_URI || process.env.DATBASE_URL);
        console.log("Connesso a MongoDB");
        const oss= await Operatore.findOne({ruolo: "OSS"});
        if(!oss){
            throw new Errore ("Nessun operatore OSS trovato nel DB. Registralo prima dell'app.");
        }
        const db= mongoose.connection.db;
        const terapieCol= db.collection("terapie");

        await terapieCol.deleteMany({seedTag:" tesi-demo"});
        const docs=[
            {
                farmaco:"Tachipirina 500mg",
                dosaggio:"1 compressa",
                orario:"08:00",
                stato:"in_attesa",
                pazienteNome: "Maria Bianchi",
                ossId: oss._id,
                operatoreId:oss-_id,
                seedTag: "tesi-demo",
                createdAt: new Date(),
            },
            {
                farmaco:"Cardioaspirina 100mg",
                dosaggio:"1 compressa dopo colazione",
                orario:"12:30",
                stato:"in_attesa",
                pazienteNome: "Giovanna Verdi",
                ossId: oss._id,
                operatoreId:oss-_id,
                seedTag: "tesi-demo",
                createdAt: new Date(),
            },
            {
                farmaco:"Esparina sodica",
                dosaggio:"4000 UI",
                orario:"18:00",
                stato:"in_attesa",
                pazienteNome: "Anna Esposito",
                ossId: oss._id,
                operatoreId:oss-_id,
                seedTag: "tesi-demo",
                createdAt: new Date(),
            },
        ];
        const res= await terapieCol.insertMany(docs);
        console.log(`Inserite ${res.insertedCount} terapie per OSS: ${oss.email}`);
    }catch(err){
        console.error("errore seed:", err.message);
    }finally{
        await mongoose.disconnect();
    }
}
runSeed();