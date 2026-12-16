import{ View, Text, Pressable} from "react-native";
import { terapieStyles as styles } from "../styles/stile";

export default function Terapie({terapia,onEsito,disabled=false}){
    const id= terapia._id || terapia.id;
    const farmaco =terapia.farmaco || terapia.nomeFarmaco || terapia.titolo || "Terapia";
    const dosaggio = terapia.dosaggio || terapia.dose || "";
    const orario= terapia.orario || terapia.ora || "";
    const paziente= terapia.pazienteNome || terapia.paziente || ( terapia.pazienteId && typeof terapia.pazienteId === "object" ? `${terapia.pazienteId.nome || ""} ${terapia.pazienteId.cognome || ""}`.trim(): "") ||"";
    const stato= terapia.stato || terapia.statoAttuale || "in_attesa";

    return(
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.farmaco}>{farmaco}</Text>
                <Text style={styles.badge}>{stato}</Text>
            </View>

            {paziente ? <Text style={styles.meta}>Paziente: {paziente}</Text> : null}
            {dosaggio ? <Text style={styles.meta}>Dosaggio: {dosaggio}</Text> : null}
            {orario ? <Text style={styles.meta}>Orario: {orario}</Text> : null}

            <View style={styles.actions}>
                <Pressable style={[styles.btn,styles.btnOk, disabled && styles.btnDisabled]} disabled={disabled}onPress={()=> onEsito(id, "completata")}>
                    <Text style={styles.btnText}>Completata</Text>
                </Pressable>

                <Pressable style={[styles.btn, styles.btnWarn, disabled && styles.btnDisabled]}disabled={disabled}onPress={()=> onEsito(id, "rimandata")}>
                    <Text style={styles.btnText}>Rimandata</Text>
                </Pressable>

                <Pressable style={[styles.btn, styles.btnNo,disabled && styles.btnDisabled]} disabled={disabled}onPress={()=>onEsito(id,"rifiutata")}>
                    <Text style={styles.btnText}>Rifiutata</Text>
                </Pressable>
            </View>
        </View>
    );
}
