import { useRef } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function VoiceButton() {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.timing(scale, {
      toValue: 0.85,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();

    console.log("🎤 Voz ativada");
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.touch}
      >
        <FontAwesome name="microphone" size={44} color="white" />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
  position: "absolute",
  bottom: 55
  ,
  alignSelf: "center",
  width: 100,
  height: 100,
  borderRadius: 100,
  backgroundColor: "#E60000",
  justifyContent: "center",
  alignItems: "center",

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.4,
  shadowRadius: 7,
  elevation: 10,
},

  touch: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    fontSize: 40,
    color: "#fff",
  },
});