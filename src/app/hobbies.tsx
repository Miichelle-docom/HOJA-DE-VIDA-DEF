import { Ionicons } from "@expo/vector-icons";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import TarjetaHobby from "../components/TarjetaHobby";

const hobbies = [
  {
    nombre: "Estudiar programación",
    descripcion: "Aprender en mis tiempos libres",
    icono: "code-slash",
    color: "#2563eb",
    detalle:
      "Siempre quiero saber cómo hacer las cosas que veo en clase y más, así que dedico mi tiempo libre a practicar y a aprender nuevas tecnologías.",
  },
  {
    nombre: "Jugar micro",
    descripcion: "Hacer ejercicio nunca está mal",
    icono: "football",
    color: "#16a34a",
    detalle:
      "Jugar microfútbol me mantiene activo, me ayuda a despejar la mente después de estudiar y a trabajar en equipo.",
  },
  {
    nombre: "Salir con mi novia",
    descripcion: "Amo a mi novia",
    icono: "heart",
    color: "#e11d48",
    detalle:
      "Compartir tiempo con ella es mi forma favorita de descansar y recargar energías.",
  },
] as const;

const Hobbies = () => {
  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <View style={estilos.encabezado}>
        <Ionicons name="heart" size={80} color="#2563eb" />
        <Text style={estilos.nombre}>Darwin Santiago Pulido Laguna</Text>
        <Text style={estilos.subtitulo}>Intereses y Hobbies</Text>
        <Text style={estilos.ayuda}>Toca una tarjeta para ver más detalles</Text>
      </View>

      {hobbies.map((hobby) => (
        <TarjetaHobby
          key={hobby.nombre}
          nombre={hobby.nombre}
          descripcion={hobby.descripcion}
          icono={hobby.icono}
          color={hobby.color}
          onPress={() => Alert.alert(hobby.nombre, hobby.detalle)}
        />
      ))}
    </ScrollView>
  );
};

export default Hobbies;

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#f8fafc" },
  contenido: { padding: 20 },
  encabezado: { alignItems: "center", marginBottom: 20 },
  nombre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f172a",
    marginTop: 8,
    textAlign: "center",
  },
  subtitulo: { fontSize: 16, color: "#2563eb", fontWeight: "600" },
  ayuda: { fontSize: 12, color: "#94a3b8", marginTop: 6 },
});
