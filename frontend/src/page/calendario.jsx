import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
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
export default function SchermataCalendario(){
    const[giornoSelezionato,impostaGiornoSelezionato]=useState('');

    return(
        <View style={stileCalendario.contenitore}>
            <Calendar
            firstDay={1}
            onDayPress={(giorno)=> impostaGiornoSelezionato(giorno.dateString)}
            markedDates={{[giornoSelezionato]:{selected:true,selectedColor:'#4f46e5'},
            }}
            theme={{
            todayTextColor:'#4f46e5',
            arrowColor:'#4f46e5',
            }}
            ></Calendar>
            <Text style={stileCalendario.testo}>{giornoSelezionato ? `Giorno selezionato: ${giornoSelezionato}` : 'Seleziona un giorno'}</Text>
        </View>
    );
}