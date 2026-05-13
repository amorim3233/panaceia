import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import PanicButton from "../components/PanicButton";

const membros = [
  { id: 1, nome: "Davi Amorim", cargo: "Desenvolvedor", imagem: "https://via.placeholder.com/150" },
  { id: 2, nome: "Larissa Rebouças", cargo: "Designer", imagem: "https://via.placeholder.com/150" },
  { id: 3, nome: "Evellyn Montenegro", cargo: "Analista", imagem: "https://via.placeholder.com/150" },
  { id: 4, nome: "Nome", cargo: "Coorientadora", imagem: "https://via.placeholder.com/150" },
  { id: 5, nome: "Prof. Me. Davi Cauassa", cargo: "Orientador", imagem: "https://via.placeholder.com/150" },
];

export default function Sobre() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* BOTÃO MENU */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Text style={styles.menuText}>≡</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Sobre nós</Text>

        {/* LINHA 1 */}
        <View style={styles.row}>
          {membros.slice(0, 2).map((m) => (
            <View key={m.id} style={styles.card}>
              <Image source={{ uri: m.imagem }} style={styles.image} />
              <Text style={styles.nome}>{m.nome}</Text>
              <Text style={styles.cargo}>{m.cargo}</Text>
            </View>
          ))}
        </View>

        {/* LINHA 2 */}
        <View style={styles.row}>
          {membros.slice(2, 4).map((m) => (
            <View key={m.id} style={styles.card}>
              <Image source={{ uri: m.imagem }} style={styles.image} />
              <Text style={styles.nome}>{m.nome}</Text>
              <Text style={styles.cargo}>{m.cargo}</Text>
            </View>
          ))}
        </View>

        {/* LINHA 3 */}
        <View style={styles.rowCenter}>
          <View style={styles.card}>
            <Image source={{ uri: membros[4].imagem }} style={styles.image} />
            <Text style={styles.nome}>{membros[4].nome}</Text>
            <Text style={styles.cargo}>{membros[4].cargo}</Text>
          </View>
        </View>
      </ScrollView>
      <PanicButton/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
  },

  menuText: {
    fontSize: 36,
    color: "#E60000",
  },

  content: {
    paddingTop: 120,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 50,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  rowCenter: {
    flexDirection: "row",
    justifyContent: "center",
  },

  card: {
    alignItems: "center",
    width: "45%",
  },

  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#E60000",
    marginBottom: 10,
  },

  nome: {
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },

  cargo: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});
