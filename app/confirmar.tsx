import { View, Text, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function ConfirmarEmergencia() {
  const router = useRouter();

  const [confirmando, setConfirmando] = useState(false);
  const ligarEmergencia = () => {
  Linking.openURL("tel:192");
};

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.text,
          confirmando && { color: "red" },
        ]}
      >
        {confirmando
          ? "VOCÊ TEM CERTEZA?"
          : "DESEJA ACIONAR UMA EMERGÊNCIA?"}
      </Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, styles.no]}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>NÃO</Text>
        </TouchableOpacity>

<TouchableOpacity
  style={[styles.button, styles.yes]}
  onPress={() => {
    if (!confirmando) {
      setConfirmando(true);
    } else {
      ligarEmergencia();
    }
  }}
>
  <Text style={[styles.buttonText, styles.yesText]}>SIM</Text>
</TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  text: {
    fontSize: 38,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 60,
  },

  buttons: {
    flexDirection: "row",
    gap: 30,
  },

  button: {
    width: 160,   // 🔥 maior
    height: 160,  // 🔥 maior
    borderRadius: 10, // 🔥 quadrado (quase reto)
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  yes: {
    backgroundColor: "#ffffff",
    borderWidth: 3,
    borderColor: "#E60000",
  },

  no: {
    backgroundColor: "#E60000",
  },

  holdButton: {
    backgroundColor: "#fff",
    borderWidth: 3,
    borderColor: "#E60000",
  },

  buttonText: {
    fontSize: 38, // 🔥 maior
    fontWeight: "700",
    color: "#fff",
  },

  yesText: {
    fontSize: 38, // 🔥 maior
    fontWeight: "700",
    color: "#ff0000",
  },

  progressBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(230,0,0,0.3)",
  },
});