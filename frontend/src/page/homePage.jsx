import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { homeStyles as styles } from "../styles/stile";


export default function HomePage({vaiScheda}){
    const {utente}=useAuth();
    const nomeCompleto=[utente?.nome,utente?.cognome].filter(Boolean).join(" ") || utente?.email || "Operatore";
    const ruolo=utente?.ruolo || "OSS";
    const contesto= utente?.contesto || "Reparto non specificato";

    const numUtenti= utente?.numUtenti ?? 0;
    const numAnziani= utente?.numAnziani ?? 0;

    return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.greeting}>Ciao,</Text>
      <Text style={styles.title}>{nomeCompleto}</Text>

      {/* Card Profilo */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={28} color="#2563eb" />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileRole}>{ruolo}</Text>
          <Text style={styles.profileDetail}>{utente?.email || "-"}</Text>
          <Text style={styles.profileDetail}>{contesto}</Text>
        </View>
      </View>

      {/* Riepilogo numeri */}
      <Text style={styles.sectionTitle}>Riepilogo</Text>
      <View style={styles.kpiRow}>
        <View style={styles.kpiCard}>
          <Ionicons name="people-outline" size={24} color="#2563eb" />
          <Text style={styles.kpiNumber}>{numAnziani}</Text>
          <Text style={styles.kpiLabel}>Anziani assegnati</Text>
        </View>

        <View style={styles.kpiCard}>
          <Ionicons name="medkit-outline" size={24} color="#059669" />
          <Text style={styles.kpiNumber}>{numUtenti}</Text>
          <Text style={styles.kpiLabel}>Utenti / Operatori</Text>
        </View>
      </View>
    </ScrollView>
  );
}
