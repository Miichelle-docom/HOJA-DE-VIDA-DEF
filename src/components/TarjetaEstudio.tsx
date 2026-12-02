import { StyleSheet, Text, View } from "react-native";

type Props = {
  titulo: string;
  institucion: string;
  anio: number;
  enCurso: boolean;
};

const TarjetaEstudio = ({ titulo, institucion, anio, enCurso }: Props) => {
  return (
    // Estilo condicional: si enCurso es verdadero se aplica otro color de fondo
    <View style={[estilos.tarjeta, enCurso ? estilos.enCurso : estilos.finalizado]}>
      <Text style={estilos.titulo}>{titulo}</Text>

      {/* Si está en curso, muestra una insignia en forma de cápsula */}
      {enCurso && (
        <View style={estilos.insignia}>
          <Text style={estilos.insigniaTexto}>En Curso</Text>
        </View>
      )}

      <Text style={estilos.subtitulo}>{institucion}</Text>
      <Text style={estilos.anio}>{anio}</Text>
    </View>
  );
};

export default TarjetaEstudio;

const estilos = StyleSheet.create({
  tarjeta: { padding: 16, borderRadius: 10, marginVertical: 8, borderWidth: 1 },
  finalizado: { backgroundColor: "#ffffff", borderColor: "#cccccc" },
  enCurso: { backgroundColor: "#eef2ff", borderColor: "#6366f1" },
  titulo: { fontSize: 16, fontWeight: "bold" },
  subtitulo: { fontSize: 14, color: "#555555" },
  anio: { fontSize: 12, color: "#888888" },
  // Cápsula redondeada con fondo morado y texto blanco
  insignia: {
    alignSelf: "flex-start",
    backgroundColor: "#7c3aed",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginVertical: 4,
  },
  insigniaTexto: { color: "#ffffff", fontWeight: "bold", fontSize: 12 },
});
