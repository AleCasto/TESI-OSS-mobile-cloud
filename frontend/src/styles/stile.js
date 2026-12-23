import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
//page
    pageContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f1f5f9",
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0f172a",
  },
  pageSubtitle: {
    fontSize: 14,
    color: "#475569",
    marginTop: 4,
    marginBottom: 20,
  },
//login e registrazione
  tabsRow: {
    flexDirection: "row",
    backgroundColor: "#e2e8f0",
    borderRadius: 10,
    padding: 4,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  tabButtonActive: {
    backgroundColor: "#ffffff",
  },
  tabText: {
    fontWeight: "600",
    color: "#475569",
  },
  tabTextActive: {
    color: "#1d4ed8",
  },

  //per il form
  formBox: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    padding: 12,
    marginBottom: 14,
    fontSize: 15,
  },

  //pre il ruolo
  roleRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  roleButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    alignItems: "center",
    backgroundColor: "#f8fafc",
  },
  roleButtonActive: {
    backgroundColor: "#1d4ed8",
    borderColor: "#1d4ed8",
  },
  roleText: {
    fontWeight: "600",
    color: "#334155",
  },
  roleTextActive: {
    color: "#ffffff",
  },

  submitButton: {
    backgroundColor: "#1d4ed8",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  submitButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  quickRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  quickButton: {
    flex: 1,
    backgroundColor: "#e2e8f0",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  quickButtonText: {
    color: "#1e293b",
    fontWeight: "600",
    fontSize: 12,
  },


  loggedContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  loggedTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 12,
  },
  infoText: {
    fontSize: 15,
    color: "#334155",
    marginBottom: 6,
  },
  tokenText: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 8,
    marginBottom: 20,
  },
  logoutButton: {
    backgroundColor: "#dc2626",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 15,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export const terapieStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingTop: 48,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: "#e2e8f0",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  logoutText: {
    color: "#0f172a",
    fontWeight: "600",
    fontSize: 13,
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  loadingText: {
    marginTop: 10,
    color: "#475569",
    fontSize: 14,
  },
  emptyText: {
    color: "#64748b",
    fontSize: 15,
    textAlign: "center",
  },
  errorBox: {
    margin: 16,
    marginBottom: 0,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#fee2e2",
    borderWidth: 1,
    borderColor: "#fca5a5",
  },
  errorText: {
    color: "#991b1b",
    fontSize: 14,
    marginBottom: 8,
  },
  retryBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#991b1b",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  retryText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 12,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  farmaco: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    flex: 1,
    marginRight: 8,
  },
  badge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1e40af",
    backgroundColor: "#dbeafe",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    overflow: "hidden",
  },
  meta: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 2,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: "center",
  },
  btnOk: {
    backgroundColor: "#15803d",
  },
  btnWarn: {
    backgroundColor: "#b45309",
  },
  btnNo: {
    backgroundColor: "#b91c1c",
  },
  btnDisabled: {
    opacity: 0.5,
  },
  btnText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
  },
});

export const homeStyles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 16,
    color: "#6b7280",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 20,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#dbeafe",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  profileInfo: {
    flex: 1,
  },
  profileRole: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2563eb",
    marginBottom: 2,
  },
  profileDetail: {
    fontSize: 14,
    color: "#4b5563",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  kpiRow: {
    flexDirection: "row",
    gap: 12,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  kpiNumber: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    marginTop: 8,
  },
  kpiLabel: {
    fontSize: 13,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 4,
  },
});
export const stili= StyleSheet.create({
  contenitore: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  areaContenuto: {
    flex: 1,
  },
  barraSchede: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingVertical: 8,
  },
  voceScheda: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  etichettaScheda: {
    fontSize: 11,
    color: "#6b7280",
    marginTop: 2,
  },
  etichettaAttiva: {
    color: "#2563eb",
    fontWeight: "600",
  },
  provvisoria: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  titoloProvvisorio: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  descrizioneProvvisoria: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
  },
})
export const stileCalendario = StyleSheet.create({
  contenitore: { 
    flex: 1, 
    paddingTop: 40, 
    backgroundColor: '#fff' 
  },
  testo: { 
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16 
  },
  titoloGiorno: { 
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    color: '#111827' 
  },
  lista: { 
    flex: 1, 
    paddingHorizontal: 16 
  },
  vuoto: { 
    textAlign: 'center',
    color: '#6b7280', 
    marginTop: 16 
  },
  cardTurno: { 
    backgroundColor: '#f3f4f6',
    borderRadius: 12, 
    padding: 12, 
    marginBottom: 10
  },
  cardTitolo: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: '#111827' 
  },
  cardTesto: { 
    fontSize: 14, 
    color: '#374151',
    marginTop: 2
  },
  rigaAzioni: { 
    flexDirection: 'row',
    gap: 16,
    marginTop: 8 
  },
  azioneModifica: { 
    color: '#2563eb',
    fontWeight: '600' 
  },
  azioneElimina: { 
    color: '#dc2626',
    fontWeight: '600' 
  },
  bottonePrimario: {
    backgroundColor: '#2563eb',
    margin: 16,
    padding: 14, 
    borderRadius: 12, 
    alignItems: 'center' 
  },
  bottonePrimarioTesto: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15 
  },
  modaleSfondo: {
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.4)', 
    justifyContent: 'flex-end' 
  },
  modaleContenuto: { 
    backgroundColor: '#fff', 
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20, 
    maxHeight: '90%' 
  },
  modaleTitolo: {
    fontSize: 18,
    fontWeight: '700', 
    marginBottom: 12 
  },
  etichetta: { 
    fontSize: 13,
    fontWeight: '600',
    color: '#374151', 
    marginTop: 12, 
    marginBottom: 6 
  },
  input: { 
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 10, 
    fontSize: 15 
  },
  rigaScelte: { 
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8 
  },
  scelta: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12 
  },
  sceltaAttiva: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb' 
  },
  sceltaTesto: {
    color: '#374151' 
  },
  sceltaTestoAttivo: {
    color: '#fff',
    fontWeight: '600' 
  },
  rigaBottoniModale: { 
    flexDirection: 'row',
    gap: 12,
    marginTop: 20 
  },
  bottoneAnnulla: { 
    flex: 1, 
    padding: 14,
    borderRadius: 12, 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: '#d1d5db' 
  },
  pickerContenitore: { 
    borderWidth: 1, 
    borderColor: '#d1d5db',
    borderRadius: 10, 
    overflow: 'hidden' 
  },
});

export const notificheStyles = StyleSheet.create({
  contenitore: { 
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20
  },
  intestazione: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8 
  },
  titolo: {
    fontSize: 22, 
    fontWeight: '700',
    color: '#111827' 
  },
  segnaTutte: { 
    color: '#2563eb',
    fontWeight: '600' 
  },
  lista: { 
    paddingHorizontal: 16,
    paddingBottom: 20 
  },
  vuoto: { 
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 40 
  },
  card: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 12, 
    marginBottom: 10 
  },
  cardNonLetta: {
    backgroundColor: '#eff6ff',
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb' 
  },
  cardTitolo: {
    fontSize: 15,
    fontWeight: '700', 
    color: '#111827' 
  },
  cardMessaggio: {
    fontSize: 14, 
    color: '#374151',
    marginTop: 2 
  },
  cardData: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 6 
  },
  badge: { 
    position: 'absolute',
    top: -4,
    right: -10, 
    backgroundColor: '#dc2626',
    borderRadius: 10,
    minWidth: 18, 
    height: 18,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center' 
  },
  badgeTesto: { 
    color: '#fff', 
    fontSize: 11, 
    fontWeight: '700'
  },
});