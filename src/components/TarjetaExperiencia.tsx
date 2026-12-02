import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  cargo: string;
  empresa: string;
  periodo: string;
  descripcion: string;
};

const TarjetaExperiencia = ({ cargo, empresa, periodo, descripcion }: Props) => {
  return (
    <View style={estilos.tarjeta}>
      <View style={estilos.encabezado}>
        <Ionicons name="briefcase-outline" size={22} color="#2563eb" />
        <View style={estilos.textos}>
          <Text style={estilos.cargo}>{cargo}</Text>
          <Text style={estilos.empresa}>{empresa}</Text>
        </View>
      </View>
      <Text style={estilos.periodo}>{periodo}</Text>
      <Text style={estilos.descripcion}>{descripcion}</Text>
    </View>
  );
};

export default TarjetaExperiencia;

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 10,
    marginVertical: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#2563eb",
    elevation: 1,
  },
  encabezado: { flexDirection: "row", alignItems: "center", gap: 10 },
  textos: { flex: 1 },
  cargo: { fontSize: 16, fontWeight: "bold", color: "#1e293b" },
  empresa: { fontSize: 14, color: "#555555" },
  periodo: { fontSize: 12, color: "#888888", marginTop: 6 },
  descripcion: { fontSize: 14, color: "#475569", marginTop: 6, lineHeight: 20 },
});
