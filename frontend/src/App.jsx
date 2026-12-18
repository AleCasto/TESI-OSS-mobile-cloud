import React from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Page from "./page/autenticationPage";
import BarraNavigazione from "./page/barraNavigazione";
function Main(){
    const { isAutenticato, utente, token, logout}=useAuth();

    if(!isAutenticato){
        return <Page />
    }
    return <BarraNavigazione />
}

export default function App(){
    return (
        <AuthProvider>
            <Main></Main>
        </AuthProvider>
    );
}
