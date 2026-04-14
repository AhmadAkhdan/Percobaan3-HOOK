import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const KartuProfil = ({ student }) => {
  return (
    <View style={styles.profileCard}>
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
        style={styles.avatar}
      />
      <View>
        <Text style={styles.studentName}>{student.nama}</Text>
        <Text style={styles.studentDetails}>{student.nim}</Text>
        <Text style={styles.studentDetails}>{student.prodi}</Text>
      </View>
    </View>
  );
};

export default function App() {
  const [kodeKelas, setKodeKelas] = useState("");
  const [isHadir, setIsHadir] = useState(false);
  const [waktuAbsen, setWaktuAbsen] = useState("");
  const [jamRealtime, setJamRealtime] = useState("Memuat jam...");

  const studentData = {
    nama: "Ahmad Akhdan Dhiaulhaq",
    nim: "0920240006",
    prodi: "TRPL - Politeknik Astra",
  };

  useEffect(() => {
    console.log("[MOUNTING] Aplikasi Dibuka (via useEffect). Jam menyala.");

    const intervalJam = setInterval(() => {
      const waktu = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setJamRealtime(waktu);
    }, 1000);

    return () => {
      console.log("[UNMOUNTING] Aplikasi Ditutup. Membersihkan interval jam.");
      clearInterval(intervalJam);
    };
  }, []);

  useEffect(() => {
    if (isHadir === true) {
      console.log(`[UPDATING] Sukses presensi pada pukul: ${waktuAbsen}`);
    }
  }, [isHadir, waktuAbsen]);

  const handleAbsen = () => {
    if (kodeKelas.trim() === "") {
      Alert.alert("Peringatan", "Masukkan kode kelas terlebih dahulu!");
      return;
    }
    setIsHadir(true);
    setWaktuAbsen(jamRealtime);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Sistem Presensi</Text>
          <Text style={styles.clockText}>{jamRealtime}</Text> 
        </View>

        <KartuProfil student={studentData} /> 

        <View style={styles.actionSection}>
          {isHadir ? ( 
            <View style={styles.successCard}>
              <Image
                source={{ uri: "https://cdn-icons-png.flaticon.com/512/190/190411.png" }}
                style={styles.successIcon}
              />
              <Text style={styles.successText}>Presensi Berhasil!</Text>
              <Text style={styles.timeText}>Tercatat pada: {waktuAbsen} WIB</Text>
              <Text style={styles.codeText}>Kode Terverifikasi: {kodeKelas}</Text>
            </View>
          ) : (
            <View style={styles.inputCard}>
              <Text style={styles.instructionText}>Masukkan Kode Kelas:</Text>
              <Text style={styles.noteText}>(Simulasi dari hasil Scan QR Kamera)</Text>
              
              <TextInput
                style={styles.input}
                placeholder="Contoh: TRPL-03"
                value={kodeKelas}
                onChangeText={setKodeKelas}
                autoCapitalize="characters"
              />
              
              <TouchableOpacity
                style={styles.buttonSubmit}
                onPress={handleAbsen}
              >
                <Text style={styles.buttonText}>Konfirmasi Kehadiran</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    backgroundColor: "#1a365d",
    padding: 25,
    alignItems: "center",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
  },
  headerTitle: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  clockText: { color: "#cbd5e0", fontSize: 16, marginTop: 5 },
  profileCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatar: { width: 65, height: 65, borderRadius: 35, marginRight: 20 },
  studentName: { fontSize: 18, fontWeight: "bold", color: "#2d3748" },
  studentDetails: { color: "#718096", fontSize: 14, marginTop: 2 },
  actionSection: { paddingHorizontal: 20 },
  inputCard: { 
    backgroundColor: "#fff", 
    padding: 25, 
    borderRadius: 15, 
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
  },
  instructionText: { fontSize: 16, fontWeight: "700", color: "#2d3748" },
  noteText: { fontSize: 13, color: "#a0aec0", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    padding: 12,
    marginBottom: 25,
    backgroundColor: "#edf2f7",
    fontSize: 16,
    color: "#2d3748",
  },
  buttonSubmit: {
    backgroundColor: "#2b6cb0",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  successCard: {
    backgroundColor: "#f0fff4",
    padding: 40,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#c6f6d5",
  },
  successIcon: { width: 90, height: 90, marginBottom: 20 },
  successText: { fontSize: 24, fontWeight: "bold", color: "#22543d" },
  timeText: { fontSize: 16, color: "#2f855a", marginTop: 8 },
  codeText: { fontSize: 16, color: "#2f855a", marginTop: 4 },
});