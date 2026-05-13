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


export default function ParadaCardiaca() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const etapas = [
  {
    texto: "Primeiramente, se a pessoa não respirar ou responder, comece os próximos passos. Se ela reagir com algum destes, mantenha a calma, sente a pessoa e chame a emergência. Se ela estiver desmaiada, apenas vire-a de lado e chame a emergência, sem seguir os próximos passos.",
    imagem: "https://guiadafarmacia.com.br/wp-content/uploads/2023/08/Shutterstock_1576424071.jpg",
  },
  {
    texto: "Chame a emergência utilizando o botão flutuante na sua tela antes de iniciar os próximos passos.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoWmfl1w7fByUHqlAKb9GwM_q84F5BG4cXFQ&s",
  },
  {
    texto: "Se a pessoa não responder nem respirar, deite-a em alguma superfície reta, onde você possa colocar sua mão aberta em que a outra entrelace ela por trás e possa usar o “calcanhar” (parte de baixo) da sua mão para fazer compressões no peito da pessoa.",
    imagem: "https://img.odcdn.com.br/wp-content/uploads/2024/09/ataque-cardiaco-1920x1080.jpg",
  },
  {
    texto: "Mãos posicionadas, faça compressões no peito da pessoa, de forma a observar o peito “voltar” a cada compressão. Deve ser um ritmo de 100-120 compressões por minuto.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZUxy4KG4mrOwgEOi-W2ZWa3EFW6vmbXktGQ&s",
  },
  {
    texto: "Faça isso até que chegue a emergência, trocando turnos constantes com alguma pessoa caso você se canse.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj3SQ3cPRKWRhKrv5grvykTdj0OwH-AwFFFg&s",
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
        audioFile = require("@/assets/parada1.mp3");
        break;
      case 1:
        audioFile = require("@/assets/parada2.mp3");
        break;
      case 2:
        audioFile = require("@/assets/parada3.mp3");
        break;
      case 3:
        audioFile = require("@/assets/parada4.mp3");
        break;
      case 4:
        audioFile = require("@/assets/parada5.mp3");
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