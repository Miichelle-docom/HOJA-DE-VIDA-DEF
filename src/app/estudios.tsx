import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import TarjetaEstudio from "../components/TarjetaEstudio";

const estudios = [
  {
    titulo: "Bachiller",
    institucion: "Colegio Arborizadora Baja IED",
    anio: 2025,
    enCurso: false,
  },
  {
    titulo: "Técnico en Análisis y Desarrollo de Software",
    institucion: "SENA",
    anio: 2025,
    enCurso: false,
  },
  {
    titulo: "Tecnólogo en Análisis y Desarrollo de Software",
    institucion: "SENA - CGMLTI",
    anio: 2026,
    enCurso: true,
  },
];

const Estudios = () => {
  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <View style={estilos.encabezado}>
        <Ionicons name="school" size={80} color="#2563eb" />
        <Text style={estilos.nombre}>Darwin Santiago Pulido Laguna</Text>
        <Text style={estilos.subtitulo}>Formación Académica</Text>
      </View>

      <View style={estilos.seccion}>
        {estudios.map((estudio) => (
          <TarjetaEstudio
            key={estudio.titulo}
            titulo={estudio.titulo}
            institucion={estudio.institucion}
            anio={estudio.anio}
            enCurso={estudio.enCurso}
          />
        ))}
      </View>
    </ScrollView>
  );
};

export default Estudios;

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
  seccion: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 12,
    elevation: 1,
  },
});
