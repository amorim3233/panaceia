import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Image,
  useWindowDimensions,
} from "react-native";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "expo-router";
import PanicButton from "@/app/components/PanicButton";

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';

import { Audio } from "expo-av";


export default function Asma() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const etapas = [
  {
    texto: "Antes de tudo, mantenha a calma, tanto você quanto a pessoa em crise. Procure manter a pessoa sentada com a coluna reta e com a cabeça levantada para facilitar a normalização da respiração.",
    imagem: "https://www.renataborges.net.br/fx-files/images/big/25_plgNewsPoster.jpg",
  },
  {
    texto: "Se tiver a bombinha (inalador), ajude-a a utilizá-la corretamente, respeitando a quantidade que é receitada para a pessoa. Se não souber, utilize um “puff” a cada 1 minuto, com um limite máximo de duas inaladas.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8WbXTZKtwYJOeoP0lF0F4egjYlzPMd4lh0w&s",
  },
  {
    texto: "Oriente a pessoa a respirar devagar, puxando o ar pelo nariz e soltando pela boca, para evitar o desespero e melhorar o controle da respiração.",
    imagem: "https://static.mundoeducacao.uol.com.br/mundoeducacao/conteudo/movimentos-respiratorios.jpg",
  },
  {
    texto: "Se possível, procure um local ventilado, afastando a pessoa de poeira, fumaça, cheiros fortes ou locais abafados. ",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpanYFW9hue3WtRgc8WUXu4_jZk0H8at566Q&s",
  },
  {
    texto: "Caso após os passos só observe sinais de piora, como dificuldade extrema de fala, lábios roxos ou respiração muito rápida, clique no botão de pânico flutuante na sua tela para acionar ajuda médica urgente.",
    imagem: "https://www.correiobraziliense.com.br/cbradar/wp-content/uploads/2025/12/Fisiologia-do-Frio-nos-Labios-1280x720-1.png",
  },
];

  const [index, setIndex] = useState(0);

  const translateX = useRef(new Animated.Value(0)).current;
  const progress = useRef(
    new Animated.Value(1 / etapas.length)
  ).current;
  const scaleLeft = useRef(new Animated.Value(1)).current;
const scaleRight = useRef(new Animated.Value(1)).current;
const scaleCenter = useRef(new Animated.Value(1)).current;

const sound = useRef<Audio.Sound | null>(null);

useEffect(() => {
  return () => {
    if (sound.current) {
      sound.current.unloadAsync();
    }
  };
}, []);

const playSound = async () => {
  try {
    // descarrega som anterior
    if (sound.current) {
      await sound.current.unloadAsync();
    }

    let audioFile;

    switch (index) {
      case 0:
        audioFile = require("@/assets/asma1.mp3");
        break;
      case 1:
        audioFile = require("@/assets/asma2.mp3");
        break;
      case 2:
        audioFile = require("@/assets/asma3.mp3");
        break;
      case 3:
        audioFile = require("@/assets/asma4.mp3");
        break;
      case 4:
        audioFile = require("@/assets/asma5.mp3");
        break;
    }

    const { sound: newSound } = await Audio.Sound.createAsync(audioFile);
    sound.current = newSound;

    await newSound.playAsync();
  } catch (error) {
    console.log("Erro ao tocar áudio:", error);
  }
};

const pressIn = (scale: Animated.Value) => {
  Animated.spring(scale, {
    toValue: 0.85,
    useNativeDriver: false,
  }).start();
};

const pressOut = (scale: Animated.Value) => {
  Animated.spring(scale, {
    toValue: 1,
    friction: 3,
    tension: 100,
    useNativeDriver: false,
  }).start();
};

  const goTo = (newIndex: number) => {
    if (newIndex < 0 || newIndex >= etapas.length) return;

    Animated.timing(translateX, {
      toValue: -newIndex * width,
      duration: 300,
      useNativeDriver: true,
    }).start();

    Animated.timing(progress, {
      toValue: (newIndex + 1) / etapas.length,
      duration: 300,
      useNativeDriver: false,
    }).start();

    setIndex(newIndex);
  };

  return (
    <View style={styles.container}>
      {/* VOLTAR */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
      >
        <Ionicons name="return-down-back" size={26} color="black" />
      </TouchableOpacity>

      {/* PROGRESSO */}
      <View style={styles.progressBar}>
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: progress.interpolate({
                inputRange: [0, 1],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>

      {/* ETAPAS */}
      <Animated.View
        style={{
          flexDirection: "row",
          width: width * etapas.length,
          transform: [{ translateX }],
        }}
      >
        {etapas.map((etapa, i) => (
          <View key={i} style={[styles.slide, { width }]}>
            <Text style={styles.title}>
              Etapa {i + 1} de {etapas.length}
            </Text>

            <Image source={{ uri: etapa.imagem }} style={styles.image} />

            <Text style={styles.text}>{etapa.texto}</Text>
          </View>
        ))}
      </Animated.View>

      {/* BOTÕES */}
      <View style={styles.footer}>
        <TouchableOpacity
  onPress={() => goTo(index - 1)}
  disabled={index === 0}
  onPressIn={() => pressIn(scaleLeft)}
  onPressOut={() => pressOut(scaleLeft)}
  activeOpacity={1}
>
  <Animated.View
    style={[
      styles.sideBtn,
      index === 0 && styles.disabledBtn,
      { transform: [{ scale: scaleLeft }] },
    ]}
  >
    <AntDesign name="arrow-left" size={24} color="white" />
  </Animated.View>
</TouchableOpacity>

        <TouchableOpacity
  onPress={playSound} // 👈 aqui
  onPressIn={() => pressIn(scaleCenter)}
  onPressOut={() => pressOut(scaleCenter)}
  activeOpacity={1}
>
  <Animated.View
    style={[
      styles.centerBtn,
      { transform: [{ scale: scaleCenter }] },
    ]}
  >
    <FontAwesome5 name="volume-up" size={38} color="white" />
  </Animated.View>
</TouchableOpacity>

        <TouchableOpacity
  onPress={() => goTo(index + 1)}
  disabled={index === etapas.length - 1}
  onPressIn={() => pressIn(scaleRight)}
  onPressOut={() => pressOut(scaleRight)}
  activeOpacity={1}
>
  <Animated.View
    style={[
      styles.sideBtn,
      index === etapas.length - 1 && styles.disabledBtn,
      { transform: [{ scale: scaleRight }] },
    ]}
  >
    <AntDesign name="arrow-right" size={24} color="white" />
  </Animated.View>
</TouchableOpacity>
      </View>
      <PanicButton/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  backBtn: {
    position: "absolute",
    top: 35,
    left: 16,

    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#ccc",

    justifyContent: "center",
    alignItems: "center",

    zIndex: 10,
  },

  progressBar: {
    height: 6,
    backgroundColor: "#f5b5b5",
    marginTop: 100,
    marginHorizontal: 16,
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#E60000",
  },

  slide: {
  padding: 20,
  paddingTop: 40, // 👈 mantém tudo na mesma altura
  alignItems: "center",
  justifyContent: "flex-start",
},

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  image: {
  width: "100%",
  height: 220,
  borderRadius: 12,
  marginBottom: 20,
  resizeMode: "cover",
},

  text: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 28,
    color: "#444",
    marginTop: 10,
  },

  footer: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  sideBtn: {
    width: 90,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E60000",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
  },

  centerBtn: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E60000",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledBtn: {
    opacity: 0.3,
  },

  arrow: {
    fontSize: 48,
    color: "#fff",
    marginTop: -16,
  },

  voice: {
    fontSize: 34,
    color: "#fff",
  },
});