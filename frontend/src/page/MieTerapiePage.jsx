import { useCallback,useEffect,useState } from "react";
import{ ActivityIndicator,Alert,FlatList,Pressable,RefreshControl,Text,View,} from "react-native";
import{ useAuth} from "../context/AuthContext";
import { getMieTerapie, registraEsitoTerapia } from "../service/api";
import Terapie from "../components/Terapie.jsx";
import { terapieStyles as styles } from "../styles/stile";

export default function MieTerapiePage(){
    const {token, user, logout}= useAuth();
    const [terapie, setTerapie] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [submittingId, setSubmittingId] = useState(null);
    const [error, setError] = useState("");

    const caricaTerapie=useCallback( async (isRefresh= false)=> {
        if (!token)return;
        if(isRefresh){
            setRefreshing(true);
        }else{
            setLoading(true);
        }
        setError("");

        try{
            const data= await getMieTerapie(token);
            const lista= Array.isArray(data) ? data : data.terapie || data.attivita || data.data || [];
            setTerapie(lista);
        }catch(err){
            setError(err.message || "impossibile caricare le terapie.");
        }finally{
            setLoading(false);
            setRefreshing(false);
        }
    },
    [token]
    );
    useEffect(() => {
        caricaTerapie(false);
    }, [caricaTerapie]);

    const handleEsito = async (terapiaId, stato) => {
        if (!token || !terapiaId) return;
        setSubmittingId(terapiaId);
        try {
        await registrazioneEsitoTer(token, { terapiaId, stato });
        Alert.alert("Esito registrato", `Terapia segnata come "${stato}".`);
        await caricaTerapie(true);
        } catch (err) {
        Alert.alert("Errore", err.message || "Impossibile registrare l'esito.");
        } finally {
        setSubmittingId(null);
        }
    };

    return (
        <View style={styles.container}>
        <View style={styles.topBar}>
            <View>
            <Text style={styles.title}>Mie Terapie</Text>
            <Text style={styles.subtitle}>
                {user?.nome ? `Operatore: ${user.nome}` : "Turno OSS"}
            </Text>
            </View>

            <Pressable style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Esci</Text>
            </Pressable>
        </View>

        {error ? (
            <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryBtn} onPress={() => caricaTerapie(false)}>
                <Text style={styles.retryText}>Riprova</Text>
            </Pressable>
            </View>
        ) : null}
        {loading ? (
            <View style={styles.center}>
            <ActivityIndicator size="large" color="#1e40af" />
            <Text style={styles.loadingText}>Caricamento terapie...</Text>
            </View>
        ) : (
            <FlatList
            data={terapie}
            keyExtractor={(item, index) => String(item._id || item.id || index)}
            contentContainerStyle={styles.listContent}
            refreshControl={
                <RefreshControl
                refreshing={refreshing}
                onRefresh={() => caricaTerapie(true)}
                />
            }
            ListEmptyComponent={
                <View style={styles.center}>
                <Text style={styles.emptyText}>
                    Nessuna terapia assegnata al momento.
                </Text>
                </View>
            }
            renderItem={({ item }) => {
                const itemId = item._id || item.id;
                return (
                <TerapiaCard
                    terapia={item}
                    disabled={submittingId === itemId}
                    onEsito={handleEsito}
                />
                );
            }}
            />
        )}
        </View>
    );
}