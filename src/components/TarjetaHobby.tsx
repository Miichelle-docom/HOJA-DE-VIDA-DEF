import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  nombre: string;
  descripcion: string;
  icono: ComponentProps<typeof Ionicons>["name"];
  color: string;
  onPress?: () => void;
};

// La tarjeta es presionable: ejecuta onPress (por ejemplo, mostrar una alerta)
const TarjetaHobby = ({ nombre, descripcion, icono, color, onPress }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [estilos.tarjeta, pressed && estilos.presionada]}
    >
      <View style={[estilos.circulo, { backgroundColor: color }]}>
        <Ionicons name={icono} size={26} color="#ffffff" />
      </View>
      <View style={estilos.textos}>
        <Text style={estilos.nombre}>{nombre}</Text>
        <Text style={estilos.descripcion}>{descripcion}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
    </Pressable>
  );
};

export default TarjetaHobby;

const estilos = StyleSheet.create({
  tarjeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 12,
    marginVertical: 6,
    elevation: 1,
  },
  presionada: { opacity: 0.7 },
  circulo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  textos: { flex: 1 },
  nombre: { fontSize: 16, fontWeight: "bold", color: "#1e293b" },
  descripcion: { fontSize: 13, color: "#64748b", marginTop: 2 },
});
