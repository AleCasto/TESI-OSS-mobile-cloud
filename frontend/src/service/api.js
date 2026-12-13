export const BASE_URL="http://192.168.176.1:3000";

async function Risposta(risposta){
    const data = await risposta.json().catch(()=> ({}));
    if(!risposta.ok){
        throw new Error(data.message || "Errore HTTP ${risposta.status}");
    }
    return data;
}

export async function loginApi(email, psw){
    const risposta = await fetch("${BASE_URL}/api/autentication/login",{method: "POST",headers: { "Content-Type": "application/json"},body: JSON.stringify({email, psw}),});
    return Risposta(risposta);
}

export async function registrazioneApi(payload){
    const risposta = await fetch("${BASE_URL}/api/autentication/registrazione",{method: "POST",headers: { "Content-Type": "application/json"},body: JSON.stringify(payload),});
    return Risposta(risposta);
}