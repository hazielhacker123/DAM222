import React from 'react';
import {
  View,
  Text,
  Pressable,
  Alert,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';

// ---------- Componente: Encabezado ----------
function Encabezado() {
  return (
    <View style={styles.encabezado}>
      <Text style={styles.titulo}>Mi Día Universitario</Text>
      <Text style={styles.subtitulo}>Tus actividades de hoy</Text>
      <Text style={styles.subtitulo}>Este es mi ensayo</Text>
    </View>
  );
}

// ---------- Componente reutilizable: TarjetaActividad ----------
function TarjetaActividad(props) {
  const { nombre, descripcion } = props;

  const verActividad = () => {
    Alert.alert('Actividad seleccionada', nombre);
  };

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.nombre}>{nombre}</Text>
      <Text style={styles.descripcion}>{descripcion}</Text>

      <Pressable
        onPress={verActividad}
        style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
      >
        <Text style={styles.textoBoton}>Ver actividad</Text>
      </Pressable>
    </View>
  );
}

// ---------- Componente principal ----------
export default function App() {
  return (
    <SafeAreaView style={styles.contenedor}>
      <ScrollView contentContainerStyle={styles.contenido}>
        <Encabezado />

        <TarjetaActividad
          nombre="Clase de Cálculo Integral"
          descripcion="Aula B-204 · 8:00 a 10:00 a.m. Tema: integrales definidas y sus aplicaciones."
        />
        <TarjetaActividad
          nombre="Entrega de Proyecto Final"
          descripcion="Subir el repositorio y la documentación de la app móvil a la plataforma antes de las 11:59 p.m."
        />
        <TarjetaActividad
          nombre="Laboratorio de Redes"
          descripcion="Laboratorio 3 · 12:00 a 2:00 p.m. Práctica de configuración de VLANs en switches."
        />
        <TarjetaActividad
          nombre="Tutoría Académica"
          descripcion="Cubículo de profesores · 4:00 p.m. Revisión de avance del proyecto integrador."
        />
      </ScrollView>
    </SafeAreaView>
  );
}

// ---------- Estilos ----------
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F1F4F9',
    // SafeAreaView solo aplica en iOS; en Android se agrega padding superior manual
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  contenido: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  encabezado: {
    marginBottom: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E2A44',
  },
  subtitulo: {
    marginTop: 4,
    fontSize: 15,
    color: '#6B7894',
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#3B5BDB',
    // Sombra suave en iOS
    shadowColor: '#1E2A44',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    // Sombra en Android
    elevation: 3,
  },
  nombre: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E2A44',
    marginBottom: 6,
  },
  descripcion: {
    fontSize: 14,
    lineHeight: 20,
    color: '#55607A',
    marginBottom: 16,
  },
  boton: {
    alignSelf: 'flex-start',
    backgroundColor: '#3B5BDB',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  botonPresionado: {
    backgroundColor: '#2C46B0',
    transform: [{ scale: 0.97 }],
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
