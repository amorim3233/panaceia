import { useRef } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function CategoryChip({ label, selected, onPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();

    onPress();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        onPress={handlePress}
        style={[styles.chip, selected && styles.selected]}
        activeOpacity={0.8}
      >
        <Text style={[styles.text, selected && styles.selectedText]}>
          {label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  chip: {
  height: 36,
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 16,
  borderRadius: 20,
  marginRight: 8,

  backgroundColor: "#f5f5f5",
  borderWidth: 1,
  borderColor: "#ddd",

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 3,
  elevation: 2,
},

selected: {
  backgroundColor: "#fff",
  borderColor: "#E60000",
  borderWidth: 1.5,
},

text: {
  color: "#555",
  fontSize: 13,
},

selectedText: {
  color: "#E60000",
  fontWeight: "bold",
},
});