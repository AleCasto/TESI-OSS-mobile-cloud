import React, {useState} from "react";
import {View, Text, Pressable, ScrollView,Alert} from "react-native";
import{ useAuth} from "../context/AuthContext";
import Form from "../components/Form";
import { authStyles as styles } from "../styles/stile";

export default function Page(){
    const [mode, setMode]= useState("login");
    const {login, registrazione, loading}= useAuth();

    const Login =async({email,psw})=>{
        if(!email || !psw){
            Alert.alert("Inserisci email e password.");
            return;
        }
        try{
            await login(email,psw);
        }catch(err){
            Alert.alert("Errore Login", err.message);
        }
    };

    const Registrazione =async (payload)=>{
        if(!payload.email || !payload.psw){
            Alert.alert("EMAIL E PASSWORD SONO OBBLIGATORI.");
            return;
        }
        try{
            const res=await registrazione(payload);
            if(!res.token){
                Alert.alert("Registrazione completata", "Account creato con successo. Ora puoi effettuare  il login.");
                setMode("login");
            }

        }catch(err){
            Alert.alert("Errore Registrazione", err.message);
        }
    };
    return(
        <ScrollView contentContainerStyle={styles.pageContainer}>
            <Text style={styles.pageTitle}>Gestione Terapie</Text>
            <Text style={styles.pageSubtitle}>Accesso operatori e coordinamento turni</Text>
            <View style={styles.tabsRow}>
                <Pressable style={[styles.tabButton,mode === "login" && styles.tabButtonActive]} onPress= {()=> setMode("login")}>
                    <Text style={[styles.tabText, mode=== "login" && styles.tabTextActive]}>Login</Text>
                </Pressable>

                <Pressable style={[styles.tabButton,mode === "registrazione" && styles.tabButtonActive]} onPress= {()=> setMode("register")}>
                    <Text style={[styles.tabText, mode=== "registrazione" && styles.tabTextActive]}>Registrazione</Text>
                </Pressable>
            </View>
        {mode=== "login" ? 
        (<Form mode="login" onSubmit={Login} loading={loading}/>):(<Form mode="registrazione" onSubmit={Registrazione}loading={loading} />)}
        </ScrollView>
    );
}