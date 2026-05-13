import { useRef } from "react";
import {
  Animated,
  PanResponder,
  StyleSheet,
  Dimensions,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const { width, height } = Dimensions.get("window");

export default function PanicButton() {
  const pan = useRef(
    new Animated.ValueXY({ x: width - 90, y: height - 200 })
  ).current;

  const scale = useRef(new Animated.Value(1)).current;
  const router = useRouter();

  let isDragging = false;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => {
        return Math.abs(gesture.dx) > 5 || Math.abs(gesture.dy) > 5;
      },

      onPanResponderGrant: () => {
        isDragging = true;
      },

      onPanResponderMove: (_, gesture) => {
        pan.setValue({
          x: gesture.moveX - 35,
          y: gesture.moveY - 35,
        });
      },

      onPanResponderRelease: (_, gesture) => {
        const snapX = gesture.moveX > width / 2 ? width - 80 : 10;
        const snapY = Math.min(
          Math.max(gesture.moveY - 35, 100),
          height - 150
        );

        Animated.spring(pan, {
          toValue: { x: snapX, y: snapY },
          useNativeDriver: false,
        }).start();

        setTimeout(() => (isDragging = false), 100);
      },
    })
  ).current;

  const handlePress = () => {
  if (isDragging) return;

  router.push("/confirmar");
};

  return (
    <Animated.View
  style={[
    styles.button,
    {
      transform: [...pan.getTranslateTransform(), { scale }],
    },
  ]}
  {...panResponder.panHandlers}
>
  <Pressable
    onPressIn={() => {
      Animated.spring(scale, {
        toValue: 0.85,
        useNativeDriver: false,
      }).start();
    }}
    onPressOut={() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        tension: 100,
        useNativeDriver: false,
      }).start();
    }}
    onPress={handlePress}
  >
    <LinearGradient
      colors={["#FF5200", "#FF0080"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }} // 🔥 horizontal
      style={styles.gradient}
    >
     <MaterialIcons name="emergency" size={30} color="white" />
    </LinearGradient>
  </Pressable>
</Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
  position: "absolute",
  width: 70,
  height: 70,
  borderRadius: 35,
  backgroundColor: "#E60000",
  justifyContent: "center",
  alignItems: "center",

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.35,
shadowRadius: 10,
elevation: 15,
},
  gradient: {
  width: 70,
  height: "100%",
  borderRadius: 35,
  justifyContent: "center",
  alignItems: "center",
},
  text: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },
});