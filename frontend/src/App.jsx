import React from "react";
import { View, Text, Pressable } from "react-native";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Page from "./page/autenticationPage";
import { authStyles as styles } from "./styles/stile";

function Main(){
    const { isAutenticato, utente, token, logout}=useAuth();

    if(!isAutenticato){
        return <Page />
    }
    return (
        <View style={styles.loggedContainer}>
            <Text style={styles.loggedTitle}>Autenticazione riuscita</Text>
            <Text style={styles.infoText}>Utente: {utente?.nome || ""} {utente?.cognome || ""}({utente?.email})</Text>
            <Text style={styles.infoText}>Ruolo: {utente?.ruolo || "N/D"}</Text>
            <Text style={styles.tokenText} numberOfLines={1}>
                Token:{token}
            </Text>
        <Pressable style={styles.logoutButton}onPress={logout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
        </Pressable>
        </View>
    );
}

export default function App(){
    return (
        <AuthProvider>
            <Main></Main>
        </AuthProvider>
    );
}