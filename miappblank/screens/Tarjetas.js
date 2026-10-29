/* =========================================================
   1. ZONA DE IMPORTACIONES
   ========================================================= */

import { StyleSheet, View, Button, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Perfil } from '../perfil';


/* =========================================================
   2. ZONA PRINCIPAL [MAIN]
   ========================================================= */

export function Tarjetas({ volver }) {
    return (
        <ScrollView contentContainerStyle={styles.container}>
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

            {volver && (
                <View style={styles.botonVolver}>
                    <Button title="Volver al menú" onPress={volver} />
                </View>
            )}

            <StatusBar style="auto" />
        </ScrollView>
    );
}

export default Tarjetas;


/* =========================================================
   3. ZONA DE ESTILOS Y POSICIONAMIENTO
   ========================================================= */

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#f4f4f4',
        justifyContent: 'center',
        alignItems: 'stretch',
        padding: 20,
    },
    tarjeta1: {
        backgroundColor: '#e3f2fd',
        borderColor: '#1e88e5',
        borderWidth: 1,
    },
    tarjeta2: {
        backgroundColor: '#e8f5e9',
        borderColor: '#43a047',
        borderWidth: 1,
    },
    tarjeta3: {
        backgroundColor: '#fff3e0',
        borderColor: '#fb8c00',
        borderWidth: 1,
    },
    botonVolver: {
        marginTop: 20,
        marginHorizontal: 10,
    },
});
