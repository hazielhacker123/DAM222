import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Perfil } from 'Perfil';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Perfil 1: Javier */}
      <Perfil
        nombre="Javier Antonio Perez Juarez"
        carrera="TIID"
        materia="Desarrollo de Aplicaciones Móviles"
        cuatri="4TO"
        style={styles.tarjeta1}
      />

      {/* Perfil 2: Haziel */}
      <Perfil
        nombre="Haziel Cornejo Silva"
        carrera="TIID"
        materia="Desarrollo de Aplicaciones Móviles"
        cuatri="4TO"
        style={styles.tarjeta2}
      />

      {/* Perfil 3: Jesús */}
      <Perfil
        nombre="Jesus Lopez Cruz"
        carrera="TIID"
        materia="Desarrollo de Aplicaciones Móviles"
        cuatri="4TO"
        style={styles.tarjeta3}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  // flexDirection por defecto es 'column':
  // justifyContent centra en vertical y alignItems en horizontal
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    justifyContent: 'center',
    alignItems: 'stretch',
    padding: 20,
  },
  tarjeta1: {
    backgroundColor: '#e3f2fd',
    borderColor: '#1e88e5',
  },
  tarjeta2: {
    backgroundColor: '#e8f5e9',
    borderColor: '#43a047',
  },
  tarjeta3: {
    backgroundColor: '#fff3e0',
    borderColor: '#fb8c00',
  },
});