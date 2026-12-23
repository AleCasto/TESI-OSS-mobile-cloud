export const BASE_URL="http://192.168.1.43:3000";


async function Risposta(risposta){
    const data = await risposta.json().catch(()=> ({}));
    if(!risposta.ok){
        throw new Error(data.message || `Errore HTTP ${risposta.status}`);
    }
    return data;
}

export async function loginApi(email, psw){
    const risposta = await fetch(`${BASE_URL}/api/autentication/login`,{method: "POST",headers: { "Content-Type": "application/json"},body: JSON.stringify({email, psw}),});
    return Risposta(risposta);
}

export async function registrazioneApi(payload){
    const risposta = await fetch(`${BASE_URL}/api/autentication/registrazione`,{method: "POST",headers: { "Content-Type": "application/json"},body: JSON.stringify(payload),});
    return Risposta(risposta);
}

export async function getMieTerapie(token){
    const risposta= await fetch(`${BASE_URL}/api/attivita/mieTerapie`,{method:"GET",headers:{"Content-Type":"application/json",...(token ? {Authorization: `Bearer ${token}`} : {}),
    },
    });
    return Risposta(risposta);
}
export async function registrazioneEsitoTer(token, payload){
    const risposta= await fetch(`${BASE_URL}/api/attivita`, { method:"POST", headers:{ "Content-Type": "application/json", ...(token ? {Authorization: `Bearer ${token}`}:{}),
    },
    body: JSON.stringify(payload),
    });
    return Risposta(risposta);
}




function intestazioni(token) {
    return { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
}

export async function getTurniApi(token) {
    const risposta = await fetch(`${BASE_URL}/api/turni`, { method: "GET", headers: intestazioni(token) });
    return Risposta(risposta);
}

export async function creaTurnoApi(token, payload) {
    const risposta = await fetch(`${BASE_URL}/api/turni`, { method: "POST", headers: intestazioni(token), body: JSON.stringify(payload) });
    return Risposta(risposta);
}

export async function aggiornaTurnoApi(token, id, payload) {
    const risposta = await fetch(`${BASE_URL}/api/turni/${id}`, { method: "PUT", headers: intestazioni(token), body: JSON.stringify(payload) });
    return Risposta(risposta);
}

export async function eliminaTurnoApi(token, id) {
    const risposta = await fetch(`${BASE_URL}/api/turni/${id}`, { method: "DELETE", headers: intestazioni(token) });
    return Risposta(risposta);
}

export async function getOperatoriApi(token) {
    const risposta = await fetch(`${BASE_URL}/api/operatori`, { method: "GET", headers: intestazioni(token) });
    return Risposta(risposta);
}





export async function getNoticheApi(token){
    const risposta = await fetch (`${BASE_URL}/api/notifiche`, { method: "GET", headers: intestazioni(token) });
    return Risposta(risposta);
}

export async function NonLetteApi(token){
    const risposta = await fetch (`${BASE_URL}/api/notifiche/non-lette`, { method: "GET", headers: intestazioni(token) });
    return Risposta(risposta);
}

export async function lettaApi(token){
    const risposta = await fetch (`${BASE_URL}/api/notifiche/${id}/letta`, { method: "PATCH", headers: intestazioni(token) });
    return Risposta(risposta);
}

export async function segnaTutteLetteApi(token){
    const risposta = await fetch (`${BASE_URL}/api/notifiche/tutte/lette`,{ method: "PATCH", headers: intestazioni(token) });
    return Risposta(risposta);
}