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