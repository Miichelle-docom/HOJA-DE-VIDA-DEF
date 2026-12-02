import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type Props = {
  textoBoton: string;
  nombreIcono: ComponentProps<typeof Ionicons>["name"];
  colorBoton: string;
  onPress: () => void;
};

// Botón reutilizable: recibe el texto, el ícono, el color y la acción a ejecutar.
const MiBoton = ({ textoBoton, nombreIcono, colorBoton, onPress }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        estilos.boton,
        { backgroundColor: colorBoton, opacity: pressed ? 0.75 : 1 },
      ]}
    >
      <Ionicons name={nombreIcono} size={18} color="#ffffff" />
      <Text style={estilos.texto}>{textoBoton}</Text>
    </Pressable>
  );
};

export default MiBoton;

const estilos = StyleSheet.create({
  boton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 4,
  },
  texto: { color: "#ffffff", fontSize: 15, fontWeight: "bold" },
});
