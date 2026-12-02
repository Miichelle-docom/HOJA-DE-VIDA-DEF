import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import MiBoton from "../components/MiBoton";

const datos = {
  nombre: "Danna Michelle Campos Samaca",
  profesion: "Tecnólogo en Análisis y Desarrollo de Software",
  perfil:
    "Estudiante del SENA con conocimientos en programación, diseño y arquitectura " +
    "de software. Me gusta aprender constantemente y aplicar en proyectos reales " +
    "lo que veo en clase.",
  correo: "danna123per@gmail.com",
  telefono: "322 512 123",
  facebook: "Pulido Sannti",
  github: "github.com/Miichelle-docom",
};

const Inicio = () => {
  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <View style={estilos.avatarContenedor}>
        <Ionicons name="person-circle" size={100} color="#2563eb" />
        <Text style={estilos.nombre}>{datos.nombre}</Text>
        <Text style={estilos.profesion}>{datos.profesion}</Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.subtitulo}>Perfil Profesional</Text>
        <Text style={estilos.parrafo}>{datos.perfil}</Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.subtitulo}>Contacto</Text>
        <MiBoton
          textoBoton="Enviar Correo"
          nombreIcono="mail"
          colorBoton="#D97706"
          onPress={() => Alert.alert("Contacto", `Correo: ${datos.correo}`)}
        />
        <MiBoton
          textoBoton="Llamar"
          nombreIcono="call"
          colorBoton="#5B7FE0"
          onPress={() => Alert.alert("Llamar", `Teléfono: ${datos.telefono}`)}
        />
        <MiBoton
          textoBoton="Facebook"
          nombreIcono="logo-facebook"
          colorBoton="#1877F2"
          onPress={() => Alert.alert("Facebook", `Perfil: ${datos.facebook}`)}
        />
        <MiBoton
          textoBoton="Repositorios GitHub"
          nombreIcono="logo-github"
          colorBoton="#24292F"
          onPress={() =>
            Alert.alert("Mis proyectos", `Repositorios: ${datos.github}`)
          }
        />
        <MiBoton
          textoBoton="Ver Estudios"
          nombreIcono="school"
          colorBoton="#E8735F"
          onPress={() => router.push("/estudios")}
        />
      </View>
    </ScrollView>
  );
};

export default Inicio;

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#f8fafc" },
  contenido: { padding: 20 },
  avatarContenedor: { alignItems: "center", marginBottom: 20 },
  nombre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f172a",
    marginTop: 8,
    textAlign: "center",
  },
  profesion: {
    fontSize: 16,
    color: "#2563eb",
    fontWeight: "600",
    textAlign: "center",
  },
  seccion: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 1,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 8,
  },
  parrafo: { fontSize: 14, color: "#475569", lineHeight: 20 },
});
