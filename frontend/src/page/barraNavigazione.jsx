import React, { useState,useEffect,useCallback } from "react";
import { View, Text, Pressable} from "react-native";
import { SafeAreaView} from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import HomePage from "./homePage";
import MieTerapiePage from "./MieTerapiePage";
import NotifichePage from "./notifichePage";
import {useAuth} from"../context/AuthContext";
import { NonLetteApi } from "../service/api";
import {stili,notificheStyles} from "../styles/stile";
import SchermataCalendario  from "./calendario";


const schede=[
    {key:"home",label: "Home",icona:"home",iconOutline:"home-outline"},
    {key:"calendario",label: "Calendario",icona:"calendar",iconOutline:"calendar-outline"},
    {key:"notifiche",label: "Notifiche",icona:"notifications",iconOutline:"notifications-outline"},
    {key:"terapie",label: "Terapie",icona:"medkit",iconOutline:"medkit-outline"},   
];
export default function BarraNavigazione(){
    const [schedaAttiva, setSchedaAttiva]=useState("home");
    const {token}= useAuth();
    const [nonLette, setNonLette]= useState(0);

    const aggiornaConteggio = useCallback(async()=>{
        if(!token)
            return;
        try{
            const dati= await NonLetteApi(token);
            setNonLette(dati.numero || 0);
        }catch(err){
            //
        }
    },[token]);

    useEffect(()=>{
        aggiornaConteggio();
        const intervallo= setInterval(aggiornaConteggio, 30000);
        return()=> clearInterval (intervallo);
    }, [aggiornaConteggio]);

    const mostraContenuto=()=>{
        switch(schedaAttiva){
            case "home":
                return <HomePage vaiScheda={setSchedaAttiva} />;
            case "calendario":
                return <SchermataCalendario/>
            case "notifiche":
                return <NotifichePage aggiornaConteggio={aggiornaConteggio} />;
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
                                <View>
                                    <Ionicons name={attiva ? scheda.icona:scheda.iconOutline} size={24}color={attiva ? "#2563eb": "#6b7280"}/>
                                    {scheda.key === "notifiche" && nonLette> 0 ?(
                                        <View style={notificheStyles.badge}>
                                            <Text style={notificheStyles.badgeTesto}>{nonLette> 99 ? "99+": nonLette}</Text>
                                        </View>
                                    ): null}
                                </View>
                                <Text style={[stili.etichettaScheda, attiva && stili.etichettaAttiva]}>{scheda.label}</Text>
                            </Pressable>
                        );
                    })
                }
            </View>
        </SafeAreaView>
    );
}