import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";

import { useRef } from "react";
import { useRouter } from "expo-router";

type Item = {
  titulo: string;
  gravidade: string;
  duracao: string;
  imagem: string;
  tags: string[];
  corGravidade?: string;
  corDuracao?: string;
};

export default function Card({ item }: { item: Item }) {
  const router = useRouter();

  const scale = useRef(new Animated.Value(1)).current;

  const isNavigating = useRef(false);

  const handlePress = () => {
  if (isNavigating.current) return; // 🚫 bloqueia cliques repetidos


  isNavigating.current = true;

  Animated.sequence([
    Animated.timing(scale, {
      toValue: 0.96,
      duration: 120,
      useNativeDriver: true,
    }),
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      tension: 80,
      useNativeDriver: true,
    }),
  ]).start(() => {
    if (item.titulo === "Crise de Asma") {
      router.push("/procedimentos/asma");
    }
    if (item.titulo === "Convulsão") {
      router.push("/procedimentos/convulsao");
    }
    if (item.titulo === "Parada Cardíaca") {
      router.push("/procedimentos/parada");
    }
    if (item.titulo === "Picada de Cobra") {
      router.push("/procedimentos/cobra");
    }
    if (item.titulo === "Ataque de Pânico") {
      router.push("/procedimentos/panico");
    }

    // libera novamente depois de um tempo (caso volte rápido)
    setTimeout(() => {
      isNavigating.current = false;
    }, 1000);
  });
};

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <View style={styles.card}>
          <Image source={{ uri: item.imagem }} style={styles.image} />

          <View style={styles.tags}>
            {item.tags.map((tag, i) => (
              <Text key={i} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>

          <Text style={styles.title}>{item.titulo}</Text>

          <Text style={styles.info}>
            Gravidade:{" "}
            <Text
  style={[
    styles.gravidade,
    { color: item.corGravidade || "orange" }, // fallback
  ]}
>
  {item.gravidade}
</Text>
          </Text>

          <Text style={styles.info}>
            Duração:{" "}
            <Text
  style={[
    styles.duracao,
    { color: item.corDuracao || "green" }, // fallback
  ]}
>
  {item.duracao}
</Text>
          </Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 150,
    borderRadius: 16,
  },

  tags: {
    flexDirection: "row",
    marginTop: 8,
    flexWrap: "wrap",
  },

  tag: {
    backgroundColor: "#fff",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 13,
    marginRight: 6,
    color: "#555",

    borderWidth: 1,
    borderColor: "#eee",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 2,
  },

  info: {
    fontSize: 14,
  },

  gravidade: {
    color: "orange",
    fontWeight: "bold",
  },

  duracao: {
    color: "green",
    fontWeight: "bold",
  },
});