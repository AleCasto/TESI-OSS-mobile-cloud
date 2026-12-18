import React, { useState } from "react";
import { View, Text, Pressable,SafeAreaView} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import HomePage from "./homePage";
import MieTerapiePage from "./MieTerapiePage";
import {stili} from "../styles/stile";
function SchermataProvvisoria({titolo, descrizione}){
    return(
        <View style={stili.placeholder}>
            <Text style={stili.placeholderTitle}>{titolo}</Text>
            <Text style={stili.placeholderText}>{descrizione}</Text>
        </View>
    );
}

const schede=[
    {key:"home",label: "Home",icona:"home",iconOutline:"home-outline"},
    {key:"calendario",label: "Calendario",icona:"calendar",iconOutline:"calendar-outline"},
    {key:"notifiche",label: "Notifiche",icona:"notifications",iconOutline:"notifications-outline"},
    {key:"terapie",label: "Terapie",icona:"medkit",iconOutline:"medkit-outline"},   
];
export default function BarraNavigazione(){
    const [schedaAttiva, setSchedaAttiva]=useState("home");
    const mostraContenuto=()=>{
        switch(schedaAttiva){
            case "home":
                return <HomePage vaiScheda={setSchedaAttiva} />;
            case "calendario":
                return(
                    <SchermataProvvisoria titolo="Calendario" descrizione= "Turni e attività di ogni giorno."/>
                );
            case "notifiche":
                return <SchermataProvvisoria titolo="Notifiche" descrizione="nessuna notifica" />;
            case "terapie":
                return <MieTerapiePage />;
            default:
                return <HomePage vaiScheda={setSchedaAttiva} />;
        }
    };
    return (
        <SafeAreaView style={stili.contenitore}>
            <View style={stili.areaContenuto}>{mostraContenuto()}</View>
            <View style={stili.barraSchede}>
                {
                    schede.map((scheda)=>{
                        const attiva= schedaAttiva === scheda.key;
                        return( 
                            <Pressable key={scheda.key} style={stili.voceScheda} onPress={()=> setSchedaAttiva(scheda.key)}>
                                <Ionicons name={attiva ? scheda.icona:scheda.iconOutline} size={24}color={attiva ? "#2563eb": "#6b7280"}/>
                                <Text style={[stili.etichettaScheda, attiva && stili.etichettaAttiva]}>{scheda.etichetta}</Text>
                            </Pressable>
                        );
                    })
                }
            </View>
        </SafeAreaView>
    );
}