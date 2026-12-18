import React, {useState} from "react";
import{ View, Text, TextInput, Pressable,ActivityIndicator,} from "react-native";
import { authStyles as styles } from "../styles/stile";

export default function Form({ mode="login", onSubmit, loading}){
    const isRegister = mode === "registrazione";
    const [nome, setNome]= useState("");
    const [cognome, setCognome]=useState("");
    const [dataNascita, setDataNascita]=useState("");
    const [ruolo, setRuolo]= useState("OSS");
    const [contesto, setContesto]= useState("");
    const [numeroTelefono, setNumeroTelefono]= useState("");
    const [email, setEmail]=useState("");
    const [psw, setPsw]= useState("");

    const handlePress = ()=>{
        if(isRegister){
            onSubmit ({nome: nome.trim(), cognome:cognome.trim(),dataNascita:dataNascita.trim(),ruolo,contesto:contesto.trim(),numeroTelefono:numeroTelefono.trim(), email:email.trim(),psw,});
        }else{
            onSubmit({email: email.trim(),psw,});
        }   
    };

    return(<View style={styles.formBox}>
        {isRegister && (
        <>
            <Text style={styles.label}>Nome</Text>
            <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder= "Es. Mario"/>
            <Text style={styles.label}>Cognome</Text>
            <TextInput style={styles.input} value={cognome} onChangeText={setCognome} placeholder= "Es. Rossi"/>
            <Text style={styles.label}>Data di nascita</Text>
            <TextInput style={styles.input} value={dataNascita} onChangeText={setDataNascita} placeholder= "Es. 2000-01-01"/>
            <Text style={styles.label}>Ruolo</Text>

            <View style={styles.roleRow}>{["OSS", "ADMIN"].map((r)=>(
                <Pressable key={r} style={[styles.roleButton, ruolo === r && styles.roleButtonActive]} onPress={()=> setRuolo(r)}>
                <Text style={[styles.roleText, ruolo === r && styles.roleTextActive]}>
                    {r}   
                </Text>
                </Pressable>
            ))}
            </View>

            <Text style={styles.label}>Contesto</Text>
            <TextInput style={styles.input} value={contesto} onChangeText={setContesto} placeholder= "Es. RSA"/>
            <Text style={styles.label}>Numero di telefono</Text>
            <TextInput style={styles.input} value={numeroTelefono} onChangeText={setNumeroTelefono} placeholder= "Es. 3331122334"/>
               
        </>
        )}

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" placeholder= "Es. nome.cognome@gmail.com"/>
        <Text style={styles.label}>Password</Text>
        <TextInput style={styles.input} value={psw} onChangeText={setPsw} secureTextEntry  placeholder= "Es. 12345"/>
        
        <Pressable style={styles.submitButton} onPress={handlePress} disabled={loading}>
            {loading ? (
                <ActivityIndicator color="#fff"/>
            ) : (
                <Text style={styles.submitButtonText}>
                    {isRegister ? "Crea account": "Accedi"}
                </Text>
            )}
        </Pressable>

        {!isRegister && (
            <View style={styles.quickRow}>
                <Pressable style={styles.quickButton} onPress={()=>{setEmail("mario.rossi@test.it");setPsw("Passwword123!");}}>
                <Text style={styles.quickButtonText}>Precompila OSS</Text>
                </Pressable>

                <Pressable style={styles.quickButton}onPress={() => { setEmail("alessandro.admin@test.it");setPsw("password123!");
                }}
                >
                    <Text style={styles.quickButtonText}>Precompila ADMIN</Text>
                </Pressable>
            </View>
        )}
    </View>
    ); 
}

