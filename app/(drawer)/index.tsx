import {
  View,
  TextInput,
  StyleSheet,
  FlatList,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";

import { useState, useRef, useEffect } from "react";

import Card from "../components/Card";
import CategoryChip from "../components/CategoryChip";
import VoiceButton from "../components/VoiceButton";
import PanicButton from "@/app/components/PanicButton";

import FontAwesome from '@expo/vector-icons/FontAwesome';

import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";

type Item = {
  id: number;
  titulo: string;
  gravidade: "Baixa" | "Média" | "Alta";
  duracao: string;
  imagem: string;
  tags: string[];
  corGravidade: string;
  corDuracao: string;
};

type AnimatedItemProps = {
  item: Item;
  index: number;
  opacityRef: Animated.Value;
  translateYRef: Animated.Value;
};

function AnimatedItem({
  item,
  index,
  opacityRef,
  translateYRef,
}: AnimatedItemProps) {
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacityRef, {
        toValue: 1,
        duration: 300,
        delay: index * 80,
        useNativeDriver: true,
      }),
      Animated.spring(translateYRef, {
        toValue: 0,
        delay: index * 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, );

  return (
    <Animated.View
      style={{
        opacity: opacityRef,
        transform: [{ translateY: translateYRef }],
      }}
    >
      <Card item={item} />
    </Animated.View>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation();

  const dados: Item[] = [
    {
      id: 1,
      titulo: "Parada Cardíaca",
      gravidade: "Alta",
      duracao: "Contínuo",
      imagem:
        "https://algomais.com/wp-content/uploads/2023/07/parada_cardiorrespiratoria_cardiaca.jpg",
      tags: ["Cardíaco", "Desmaio"],
      corGravidade: "#e20000",
      corDuracao: "#e20000",

    },
    {
      id: 3,
      titulo: "Crise de Asma",
      gravidade: "Média",
      duracao: "5-15 Minutos",
      imagem:
        "https://www.institutosomed.com.br/wp-content/uploads/2023/08/crise-de-asma.jpg",
      tags: ["Respiratório", "Psicológico"],
      corGravidade: "#ff8800",
      corDuracao: "#ff8800",
    },
    {
      id: 4,
      titulo: "Convulsão",
      gravidade: "Média",
      duracao: "5-10 Minutos",
      imagem:
        "https://www.crechesegura.com.br/wp-content/uploads/2016/11/convulsao-nas-escolas.jpeg",
      tags: ["Desmaio", "Cardíaco"],
      corGravidade: "#ff8800",
      corDuracao: "#ff8800",
    },
    {
      id: 5,
      titulo: "Picada de Cobra",
      gravidade: "Alta",
      duracao: "20-40 Minutos",
      imagem:
        "https://media.istockphoto.com/id/1282816998/pt/foto/male-hand-with-the-wound-from-snake-bite-or-snakebite-bite-marks-with-blood-drops-and-red-skin.jpg?s=612x612&w=0&k=20&c=o1ANJ0ULxY0wFJVtsELb8b-CgIqraLHPkeWBAuQhmZo=",
      tags: ["Animais", "Pele"],
      corGravidade: "#e20000",
      corDuracao: "#e20000",
    },
    {
      id: 6,
      titulo: "Ataque de Pânico",
      gravidade: "Baixa",
      duracao: "Contínuo",
      imagem:
        "https://www.psitto.com.br/wp-content/uploads/2021/03/como-lidar-com-um-ataque-de-panico.jpg",
      tags: ["Psicológico"],
      corGravidade: "#1dda00",
      corDuracao: "#e20000",
    },
  ];

  const categorias = [
    "Todos",
    "Respiratório",
    "Cardíaco",
    "Animais",
    "Desmaio",
    "Alimentar",
    "Pele",
    "Psicológico",
  ];

  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string>("Todos");
  const [busca, setBusca] = useState("");

  const selecionarCategoria = (cat: string) => {
  setCategoriaSelecionada(cat);
};

  const opacityRefs = useRef<{ [key: number]: Animated.Value }>({}).current;
  const translateYRefs = useRef<{ [key: number]: Animated.Value }>({}).current;

  const dadosFiltrados = dados.filter((item) => {
    const matchCategoria =
  categoriaSelecionada === "Todos" ||
  item.tags.includes(categoriaSelecionada);
    const texto = busca.toLowerCase();

    const matchBuscaTitulo = item.titulo.toLowerCase().includes(texto);

    const matchBuscaTags = item.tags.some((tag) =>
      tag.toLowerCase().includes(texto)
    );

    return matchCategoria && (matchBuscaTitulo || matchBuscaTags);
  });

  const renderItem = ({ item, index }: { item: Item; index: number }) => {
    if (!opacityRefs[item.id]) {
      opacityRefs[item.id] = new Animated.Value(0);
    }
    if (!translateYRefs[item.id]) {
      translateYRefs[item.id] = new Animated.Value(30);
    }

    return (
      <AnimatedItem
        item={item}
        index={index}
        opacityRef={opacityRefs[item.id]}
        translateYRef={translateYRefs[item.id]}
      />
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
  <FontAwesome name="search" size={20} color="#999" margin={4} />

  <TextInput
    placeholder="Busque por Procedimentos"
    placeholderTextColor="#999"
    style={styles.input}
    value={busca}
    onChangeText={setBusca}
  />

  {/* BOTÃO LIMPAR */}
  {busca.length > 0 && (
    <TouchableOpacity
      onPress={() => setBusca("")}
      style={styles.clearBtn}
    >
      <Text style={styles.clearText}>✕</Text>
    </TouchableOpacity>
  )}
</View>

          <TouchableOpacity
  style={styles.menuBtn}
  onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
>
  <Text style={styles.menuText}>≡</Text>
</TouchableOpacity>
        </View>
      </View>

      {/* CATEGORIAS */}
      <View style={styles.categoriesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {categorias.map((cat) => (
            <CategoryChip
  key={cat}
  label={cat}
  selected={categoriaSelecionada === cat}
onPress={() => selecionarCategoria(cat)}
/>
          ))}
        </ScrollView>
      </View>

      {/* LISTA */}
      <FlatList
        data={dadosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      {/* BOTÕES FLUTUANTES */}
      <VoiceButton/>
      <PanicButton/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  header: {
    backgroundColor: "#E60000",
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 12,
    height: 45,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    color: "#999",
  },

  input: {
    flex: 1,
  },

  menuBtn: {
    marginLeft: 16,
    marginRight: 2,
    padding: 0,
  },

  menuText: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "semibold",
  },

  categoriesWrapper: {
    height: 50,
    justifyContent: "center",
  },

  categoriesContent: {
    paddingLeft: 10,
    paddingRight: 10,
    alignItems: "center",
  },

  list: {
    padding: 16,
    paddingBottom: 140,
  },
  clearBtn: {
  padding: 5,
},

clearText: {
  fontSize: 16,
  color: "#999",
},
});