import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import TarjetaExperiencia from "../components/TarjetaExperiencia";

const experiencias = [
  {
    cargo: "Desarrollador - Proyecto EcoTrace",
    empresa: "Proyecto formativo SENA - CGMLTI",
    periodo: "2025 - Actualidad",
    descripcion:
      "Proyecto de software desarrollado en equipo con enfoque ambiental. Participo en el análisis de requisitos, el diseño de la arquitectura y la programación de la aplicación.",
  },
  {
    cargo: "Pizzero, hornero y mesero",
    empresa: "Pizzerías y restaurantes (varios locales)",
    periodo: "3 años",
    descripcion:
      "Preparación y horneado de pizzas, atención a clientes en mesa y trabajo en equipo en horas de alta demanda.",
  },
];

const Experiencia = () => {
  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <View style={estilos.encabezado}>
        <Ionicons name="briefcase" size={80} color="#2563eb" />
        <Text style={estilos.nombre}>Darwin Santiago Pulido Laguna</Text>
        <Text style={estilos.subtitulo}>Experiencia Laboral</Text>
      </View>

      {experiencias.map((exp) => (
        <TarjetaExperiencia
          key={exp.cargo}
          cargo={exp.cargo}
          empresa={exp.empresa}
          periodo={exp.periodo}
          descripcion={exp.descripcion}
        />
      ))}
    </ScrollView>
  );
};

export default Experiencia;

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
});
