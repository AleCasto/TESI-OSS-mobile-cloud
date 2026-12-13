import React, { createContext, useContext, useState} from "react";
import { loginApi,registrazioneApi} from "../service/api";

const AuthContext= createContext(null);

export function AuthProvider({ children}){
    const [token, setToken]=useState(null);
    const [utente,setUtente]= useState(null);
    const[loading, setLoading]=useState(false);

    const login= async (email,psw)=>{
        setLoading(true);
        try{
            const data= await loginApi(email.trim(), psw);
            const authToken= data.token || null;
            const userData= data.utente || data.operatore || data.user || { email : email.trim(),ruolo: data.ruolo || "OSS",};

            setToken(authToken);
            setUtente(userData);
            return data;
        }finally{
            setLoading(false);
        }
    };

    const registrazione =async(payload)=>{
        setLoading(true);
        try{
            const data= await registrazioneApi(payload);
            if(data.token){
                setToken(data.token);
                setUtente(data.utente || data.operatore || data.user || payload);
            }
            return data;
        }finally {
            setLoading(false);
        }
    };

    const logout = ()=>{
        setToken(null);
        setUtente(null);
    };
    return (<AuthContext.Provider value={{token,utente,loading,isAuthenticated: Boolean(token), login, registrazione, logout,}}> {children}</AuthContext.Provider>);
}
export function useAuth(){
    const context=useContext(AuthContext);
    if(!context){
        throw new Error("useAuth deve essere usato dentro AuthProvider");
    }
    return context;
}