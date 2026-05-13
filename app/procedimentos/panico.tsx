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


export default function Panico() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const etapas = [
  {
    texto: "Mantenha a pessoa calma e fale com a voz tranquila, evitando julgá-la ou mandar ela parar, respeite o espaço pessoal dela e converse em paz.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2a-EDxejz2nmyAKHsn4TQv7E-1FWo1MyM4w&s",
  },
  {
    texto: "Ajude-a a controlar a respiração, inspirando o ar pelo nariz profundamente e soltando pela boca calmamente, até que se estabilize.",
    imagem: "https://static.mundoeducacao.uol.com.br/mundoeducacao/conteudo/movimentos-respiratorios.jpg",
  },
  {
    texto: "Tranquilize a pessoa. Não dê água ou alimento enquanto ela não estiver mais calma, para evitar engasgos, ofereça água SOMENTE quando a mesma estiver mais calma.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyuqKwcAW5ws2WfLxGZVvZgAyPI33SxGJBuw&s",
  },
  {
    texto: "Se a pessoa estiver calma, acolha-a e converse com ela para trabalhar em cima do que causou a crise. É essencial o acompanhamento psicológico por um profissional, então procure um se ainda não tiver.",
    imagem: "https://cdn.prod.website-files.com/6638e348b85ba233dc808653/66428fabbf9650e7eb544c16_servico-de-psicologia-do-unidep-auxilia-na-saude-publica-noticia-20201120-095119.jpg",
  },
  {
    texto: "Caso a pessoa não tenha apresentado melhora, tenha desmaiado ou sinta forte dor no peito, acione a emergência pelo botão flutuante na tela.",
    imagem: "https://conteudo.imguol.com.br/c/entretenimento/cb/2019/10/02/ataque-de-panico-1570038968095_v2_1254x836.jpg",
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
        audioFile = require("@/assets/panico1.mp3");
        break;
      case 1:
        audioFile = require("@/assets/panico2.mp3");
        break;
      case 2:
        audioFile = require("@/assets/panico3.mp3");
        break;
      case 3:
        audioFile = require("@/assets/panico4.mp3");
        break;
      case 4:
        audioFile = require("@/assets/panico5.mp3");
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