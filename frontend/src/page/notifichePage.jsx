import React, {  useCallback,useEffect,useState } from "react";
import{ ActivityIndicator,Alert,FlatList,Pressable,RefreshControl,Text,View,} from "react-native";
import{ useAuth} from "../context/AuthContext";
import { getNoticheApi, segnaTutteLetteApi,lettaApi,NonLetteApi} from "../service/api";
import { notificheStyles as stile } from "../styles/stile";

export default function NotifichePage({aggiornaConteggio}){
    const {token} =useAuth();
    const [notifiche,impostaNotifiche]= useState([]);
    const [caricamento, impostaCaricamento]= useState(true);
    const [aggiornamento, impostaAggiornamento]=useState(false);

    const caricaNotifiche= useCallback(async (daRefresh = false)=>{
        if(!token)return;
        if(daRefresh){
            impostaAggiornamento(true);
        }else{
            impostaCaricamento(true);
        }
        try{
            const dati= await getNoticheApi(token);
            impostaNotifiche(dati.notifiche || []);
        }catch(err){
            Alert.alert('ERRORE', err.message || 'impossibile caricare le notifiche');
        }finally{
            impostaCaricamento(false);
            impostaAggiornamento(false);
        }
    }, [token]);

    useEffect(()=>{caricaNotifiche(false); }, [caricaNotifiche]);

    const apriNotifica= async (notifica)=>{
        if(notifica.letta)return;
        try{
            await lettaApi(token, notifica._id);
            impostaNotifiche((precedenti)=> precedenti.map((n)=>(n._id=== notifica._id ? { ...n, letta: true}: n)));
            aggiornaConteggio && aggiornaConteggio();
        }catch(err){
            Alert.alert('ERRORE', err.message);
        }
    };

    const segnaTutte = async ()=>{
        try{
            await segnaTutteLetteApi(token);
            impostaNotifiche((precedenti)=> precedenti.map((n)=>({...n, letta: true})));
            aggiornaConteggio && aggiornaConteggio();
        }catch(err){
            Alert.alert('ERRORE',err.message);
        }
    };

    const nonLette=notifiche.filter((n)=>!n.letta).length;

    return(
        <View style={stile.contenitore}>
            <View style={stile.intestazione}>
                <Text style={stile.titolo}>Notifiche</Text>
                {nonLette > 0 ?(
                    <Pressable onPress={segnaTutte}><Text style={stile.segnaTutte}>Segna tutte come lette </Text></Pressable>
                ): null}
            </View>
            {caricamento ?(
                <ActivityIndicator color="#2563eb" />
            ): (
                <FlatList
                data={notifiche}
                keyExtractor={(item)=>item._id}
                contentContainerStyle={stile.lista}
                refreshControl={<RefreshControl refreshing={aggiornamento}onRefresh={()=>caricaNotifiche(true)} />}
                ListEmptyComponent={<Text style={stile.vuoto}>Nessuna notifica.</Text>}
                renderItem={({item}) =>(
                    <Pressable onPress={()=> apriNotifica(item)} style={[stile.card, !item.letta && stile.cardNonLetta]}>
                        <Text style={stile.cardTitolo}>{item.titolo}</Text>
                        <Text style={stile.cardMessaggio}>{item.messaggio}</Text>
                        <Text style={stile.cardData}>{new Date(item.createdAt).toLocaleString('it-IT')}</Text>
                    </Pressable>
                )}
                />
            )}
        </View>
    );
}
