import { Picker } from '@react-native-picker/picker';
import React, { useCallback, useMemo, useState,useEffect  } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Pressable, Modal, TextInput, Alert} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { getTurniApi, creaTurnoApi,aggiornaTurnoApi,eliminaTurnoApi, getOperatoriApi } from '../service/api';
import { stileCalendario } from "../styles/stile";

LocaleConfig.locales=LocaleConfig.locales || {};
LocaleConfig.locales['it']={
    monthNames:['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'],
    monthNamesShort: ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'],
    dayNames:['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'],
    dayNamesShort:['Lun','Mar','Mer','Gio','Ven','Sab','Dom'],
    today:'Oggi',
};
LocaleConfig.defaultLocale='it';
const CONTESTI = ['ospedale', 'RSA', 'domiciliare'];

const oggi = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
// la data nel database è salvata a mezzanotte UTC: la leggiamo in UTC per non sbagliare giorno
const soloData = (data) => new Date(data).toISOString().slice(0, 10);

export default function SchermataCalendario(){

    const {token, utente }= useAuth();
    const èAdmin=utente?.ruolo === 'ADMIN';

    const [turni, impostaTurni]=useState([]);
    const [operatori,impostaOperatori]=useState([]);
    const [caricamento, impostaCaricamento] = useState(false);
    const [giornoSelezionato,impostaGiornoSelezionato]=useState(oggi());

    const [modaleVisibile, impostaModaleVisibile] = useState(false);
    const [turnoModifica, impostaTurnoModifica] = useState(null);
    const [operatoreScelto, impostaOperatoreScelto] = useState('');
    const [oraInizio, impostaOraInizio] = useState('08:00');
    const [oraFine, impostaOraFine] = useState('14:00');
    const [contestoScelto, impostaContestoScelto] = useState('ospedale');
    const [note, impostaNote]= useState('');

    const caricaTurni= useCallback(async () =>{
        if(!token){
            return;
        }
        impostaCaricamento(true);
        try{
            const dati= await getTurniApi(token);
            impostaTurni(dati.turni || []);
        }catch(err){
            Alert.alert('Errore', err.message || 'Impossibile caricare i turni.');
        }finally{
            impostaCaricamento(false);
        }
    }, [token]);

    useEffect(() => {caricaTurni();}, [caricaTurni]);
    useEffect(()=>{
        if(!èAdmin || !token){
            return;
        }
        getOperatoriApi(token).then((dati)=> { const lista=Array.isArray(dati) ? dati: dati.operatori || dati.data || [];
        console.log('operatori riceviti', lista.length);
        impostaOperatori(lista);
        }).catch((err)=>{
            Alert.alert('Errore operatori', err. message || 'Impossibile caricare gli operatori.');
        });
    }, [èAdmin, token]);
    
    const dateSegnate =useMemo(()=>{
        const segnate ={};
        turni.forEach((turno)=>{
            segnate[soloData(turno.data)]= {marked: true,dotColor:'#2563eb'};
        });
        segnate[giornoSelezionato]= {...(segnate[giornoSelezionato] || {}), selected: true, selctedColor: '#4f46e5'};
        return segnate;
    },[turni, giornoSelezionato]);

    const operatoriFiltrati= useMemo(
        () => operatori.filter((ogg)=> ogg.ruolo === 'OSS' && ogg.contesto === contestoScelto),
        [operatori, contestoScelto]
    );
    const cambiaContesto=(contesto)=>{
        impostaContestoScelto(contesto);
        impostaOperatoreScelto('');
    }
    const turniDelGiorno =turni.filter((turno)=> soloData(turno.data)=== giornoSelezionato);

    const apriNuovo =()=>{
        impostaTurnoModifica(null);
        impostaOperatoreScelto('');
        impostaOraInizio('08:00');
        impostaOraFine('14:00');
        impostaContestoScelto('ospedale');
        impostaNote('');
        impostaModaleVisibile(true);
    }
    const apriModifica=(turno)=>{
        impostaTurnoModifica(turno);
        impostaOperatoreScelto(turno.operatore?._id || '');
        impostaOraInizio(turno.oraInizio);
        impostaOraFine(turno.oraFine);
        impostaContestoScelto(turno.contesto);
        impostaNote(turno.note);
        impostaModaleVisibile(true);
    }

    const salvaTurno =async ()=>{
        if(!operatoreScelto || !oraInizio.trim() || !oraFine.trim()){
            Alert.alert('dati mancanti', 'Scegli un operatore e inserisci orario di inizio e fine.');
            return;
        }
        const dati={
            operatore: operatoreScelto,
            data:giornoSelezionato,
            oraInizio:oraInizio.trim(),
            oraFine:oraFine.trim(),
            contesto:contestoScelto,
            note,
        };
        try{
            if(turnoModifica){
                await aggiornaTurnoApi(token,turnoModifica._id, dati);
            }else{
                await creaTurnoApi(token, dati);
            }
            impostaModaleVisibile(false);
            caricaTurni();
        }catch(err){
            Alert.alert('ERRORE', err.message || 'Impossibile salvare il turno.');
        }
    };

    const eliminaTurno =(turno)=>{
        Alert.alert('Elimina turno', 'Vuoi eliminare questo turno?',[
            {text: 'Annulla', style: 'cancel'},
            {text: 'Elimina', style: 'destructive', onPress: async ()=>{
                try{
                    await eliminaTurnoApi(token, turno._id);
                    caricaTurni();
                }catch(err){
                    Alert.alert('ERRORE', err.message || 'impossibile eliminare il turno selezionato.');
                }
            },},
        ]);
    };



    return(
        <View style={stileCalendario.contenitore}>
            <Calendar
            firstDay={1}
            onDayPress={(giorno)=> impostaGiornoSelezionato(giorno.dateString)}
            markedDates={dateSegnate}
            theme={{
            todayTextColor:'#4f46e5',
            arrowColor:'#4f46e5',
            }}
            ></Calendar>
            <Text style={stileCalendario.titoloGiorno}>turni del {giornoSelezionato}</Text>

            <ScrollView style ={stileCalendario.lista}>
                {caricamento ? <ActivityIndicator color= "#2563eb" /> : null}
                {!caricamento && turniDelGiorno.length === 0 ?(<Text style={stileCalendario.vuoto}>Nessun turno in questo giorno</Text>): null}
                {turniDelGiorno.map((turno)=> (
                    <View key={ turno._id}style={stileCalendario.cardTurno}>
                        <Text style={stileCalendario.cardTitolo}>{turno.oraInizio} - {turno.oraFine} - {turno.contesto}</Text>
                        {èAdmin ? (
                            <Text style={stileCalendario.cardTesto}>Operatore:{turno.operatore ? `${turno.operatore.nome} ${turno.operatore.cognome}` : 'non disponibile'}</Text>
                        ): null}
                        {turno.note ? <Text style={stileCalendario.cardTesto}>{turno.note}</Text> : null}
                        {èAdmin ? (
                            <View style={stileCalendario.rigaAzioni}>
                                <Pressable onPress={()=> apriModifica(turno)}><Text style={stileCalendario.azioneModifica}>Modifica</Text></Pressable>
                                <Pressable onPress={()=> eliminaTurno(turno)}><Text style={stileCalendario.azioneElimina}>Elimina</Text></Pressable>
                            </View>
                        ) : null}
                    </View>
                ))}
            </ScrollView>

            {èAdmin ? (
                <Pressable style={stileCalendario.bottonePrimario} onPress={apriNuovo}>
                    <Text style={stileCalendario.bottonePrimarioTesto}>Aggiungi turno il {giornoSelezionato}</Text>
                </Pressable>
            ): null}

            <Modal visible={modaleVisibile} transparent animationType="slide" onRequestClose={()=> impostaModaleVisibile(false)}>
                <View style={stileCalendario.modaleSfondo}>
                    <View style={stileCalendario.modaleContenuto}>
                        <ScrollView keyboardShouldPersistTaps='handled'>
                            <Text style={stileCalendario.modaleTitolo}>{turnoModifica ? 'Modifica turno': 'Nuovo turno'}- {giornoSelezionato}</Text>
                            
                            <Text style={stileCalendario.etichetta}>Contesto</Text>
              
                            <View style={stileCalendario.rigaScelte}>
                            {CONTESTI.map((contesto) => {
                             const attivo = contestoScelto === contesto;
                            return (
                            <Pressable key={contesto} style={[stileCalendario.scelta, attivo && stileCalendario.sceltaAttiva]} onPress={() => cambiaContesto(contesto)}>
                                <Text style={[stileCalendario.sceltaTesto, attivo && stileCalendario.sceltaTestoAttivo]}>{contesto}</Text>
                            </Pressable>
                            );
                            })}
                            </View>
                            
                            <Text style={stileCalendario.etichetta}>Operatore</Text>
                            {operatoriFiltrati.length === 0 ? (
                                <Text style= {stileCalendario.vuoto}> Nessun operatore OSS nel contesto "{contestoScelto}".</Text>
                            ): (
                                <View style={stileCalendario.pickerContenitore}>
                                    <Picker selectedValue={operatoreScelto} onValueChange={(valore)=> impostaOperatoreScelto(valore)}>
                                        <Picker.Item label="seleziona un operatore" value="" />
                                        {
                                            operatoriFiltrati.map((operatore)=>(
                                                <Picker.Item key={operatore._id} label={`${operatore.nome} ${operatore.cognome}`} value={operatore._id} />
                                        ))}
                                    </Picker>
                                </View>
                            )}
                            
                            <Text style={stileCalendario.etichetta}>Ora Inizio </Text>
                            <TextInput style={stileCalendario.input} value={oraInizio} onChangeText={impostaOraInizio} />
                            
                            <Text style={stileCalendario.etichetta}>Ora Fine </Text>
                            <TextInput style={stileCalendario.input} value={oraFine} onChangeText={impostaOraFine} />
                            
                            
                            <Text style={stileCalendario.etichetta}>Note</Text>
                            <TextInput style={stileCalendario.input} value={note} onChangeText={impostaNote} multiline />

                            <View style={stileCalendario.rigaBottoniModale}>
                                <Pressable style={stileCalendario.bottoneAnnulla} onPress={() => impostaModaleVisibile(false)}>
                                    <Text>Annulla</Text>
                                </Pressable>
                                <Pressable style={[stileCalendario.bottonePrimario, { flex: 1, margin: 0 }]} onPress={salvaTurno}>
                                    <Text style={stileCalendario.bottonePrimarioTesto}>Salva</Text>
                                </Pressable>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}