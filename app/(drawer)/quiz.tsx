import { View, Text, StyleSheet, TouchableOpacity, Image, Animated } from "react-native";
import { useState, useCallback, useRef } from "react";
import { useFocusEffect, useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import PanicButton from "../components/PanicButton";

export default function Quiz() {
  const navigation = useNavigation();

  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const progress = useRef(new Animated.Value(1 / 5)).current;

  useFocusEffect(
    useCallback(() => {
      return () => {
        setStarted(false);
        setQuestionIndex(0);
        setScore(0);
        setSelected(null);
        setShowResult(false);
        progress.setValue(1 / 5);
      };
    }, [])
  );

  const questions = [
    {
      question: "Uma pessoa desmaiou na sua frente. O que você faz primeiro?",
      image: "https://sindafep.com.br/conteudo/uploads/imagens/newUploader/2024/06/pslxi4j14re3scd-1717777850/grande.webp",
      options: [
        "Deitar a pessoa e elevar as pernas",
        "Dar água imediatamente",
        "Sacudir a pessoa com força",
      ],
      answer: 0,
    },
    {
      question: "Um adulto está engasgado e não consegue falar. Qual a melhor ação?",
      image: "https://abc.med.br/fmfiles/index.asp/::places::/abcmed/Engasgo-como-e-Quais-as-causas-O-que-fazer-.jpg",
      options: [
        "Oferecer água",
        "Realizar a manobra de Heimlich",
        "Deitar a pessoa",
      ],
      answer: 1,
    },
    {
      question: "Uma queimadura leve aconteceu. O que você deve fazer?",
      image: "https://hexsel.com.br/wp-content/uploads/2024/01/queimadura-e1565718038912.jpg",
      options: [
        "Passar pasta de dente",
        "Colocar em água corrente",
        "Aplicar gelo diretamente",
      ],
      answer: 1,
    },
    {
      question: "Durante uma crise de asma, qual posição ajuda mais?",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNyxFVfgIsTID-jvSwNBDlHuAR_qrUhKj3ig&s",
      options: [
        "Deitar completamente",
        "Correr para distrair",
        "Ficar sentado com postura ereta",
      ],
      answer: 2,
    },
    {
      question: "Uma pessoa foi picada por uma cobra. O que NÃO deve ser feito?",
      image: "https://dol.com.br/img/Artigo-Destaque/650000/Picada-de-cobra_00651568_0_.jpg?xid=1515818",
      options: [
        "Cortar o local da picada",
        "Manter a pessoa calma",
        "Chamar ajuda médica",
      ],
      answer: 0,
    },
  ];

  const handleAnswer = (index: number) => {
    setSelected(index);

    if (index === questions[questionIndex].answer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (questionIndex + 1 < questions.length) {
        const nextIndex = questionIndex + 1;

        Animated.timing(progress, {
          toValue: (nextIndex + 1) / questions.length,
          duration: 300,
          useNativeDriver: false,
        }).start();

        setQuestionIndex(nextIndex);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  // INTRO
  if (!started) {
    return (
      <View style={[styles.container, styles.centered]}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Text style={styles.menuText}>≡</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Quiz de Primeiros Socorros</Text>
        <Text style={styles.text}>
          Vamos testar seus conhecimentos de forma rápida e prática. São apenas 5 perguntas — você consegue acertar todas?
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setStarted(true)}
        >
          <Text style={styles.buttonText}>Começar agora</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // RESULTADO
  if (showResult) {
    return (
      <View style={[styles.container, styles.centered]}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Text style={styles.menuText}>≡</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Resultado final</Text>
        <Text style={styles.text}>
          Você concluiu o quiz! Veja como foi seu desempenho:
        </Text>

        <Text style={styles.score}>{score} / {questions.length}</Text>
      </View>
    );
  }

  const current = questions[questionIndex];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Text style={styles.menuText}>≡</Text>
        </TouchableOpacity>
      </View>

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

      <Text style={styles.progressText}>
        Pergunta {questionIndex + 1} de {questions.length}
      </Text>

      <Image source={{ uri: current.image }} style={styles.image} />

      <Text style={styles.question}>{current.question}</Text>

      {current.options.map((option, i) => {
        let backgroundColor = "#eee";

        if (selected !== null) {
          if (i === current.answer) backgroundColor = "#4CAF50";
          else if (i === selected) backgroundColor = "#E60000";
        }

        return (
          <TouchableOpacity
            key={i}
            style={[styles.option, { backgroundColor }]}
            onPress={() => handleAnswer(i)}
            disabled={selected !== null}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        );
      })}
      <PanicButton/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  centered: {
    justifyContent: "center",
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

  progressBar: {
    height: 6,
    backgroundColor: "#f5b5b5",
    marginTop: 100,
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#E60000",
  },

  progressText: {
    textAlign: "center",
    marginVertical: 15,
    color: "#999",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  text: {
    textAlign: "center",
    fontSize: 16,
    marginBottom: 30,
    color: "#555",
  },

  button: {
    backgroundColor: "#E60000",
    paddingVertical: 32,
    borderRadius: 26,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 28,
  },

  question: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 20,
    resizeMode: "cover",
  },

  option: {
    paddingVertical: 28,
    borderRadius: 26,
    marginBottom: 14,
  },

  optionText: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
  },

  score: {
    fontSize: 120,
    textAlign: "center",
    marginBottom: 30,
    color: "#E60000",
    fontWeight: "bold",
  },
});