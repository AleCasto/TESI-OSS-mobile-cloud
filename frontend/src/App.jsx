import React from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Page from "./page/autenticationPage";
import { authStyles as styles } from "./styles/stile";
import MieTerapiePage from "./page/MieTerapiePage";

function Main(){
    const { isAutenticato, utente, token, logout}=useAuth();

    if(!isAutenticato){
        return <Page />
    }
    return <MieTerapiePage />
}

export default function App(){
    return (
        <AuthProvider>
            <Main></Main>
        </AuthProvider>
    );
}
