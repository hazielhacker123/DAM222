/* =========================================================
   1. ZONA DE IMPORTACIONES
   ========================================================= */

import { View, Text, StyleSheet, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';


/* =========================================================
   2. ZONA PRINCIPAL [MAIN]
   ========================================================= */

export function ActivityIndicatorKeyboardAvoidingView({ volver }) {
    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Práctica: ActivityIndicator & KeyboardAvoidingView
            </Text>

            {volver && (
                <View style={styles.botonVolver}>
                    <Button title="Volver al menú" onPress={volver} />
                </View>
            )}

            <StatusBar style="auto" />

        </View>
    );
}

export default ActivityIndicatorKeyboardAvoidingView;


/* =========================================================
   3. ZONA DE ESTILOS Y POSICIONAMIENTO
   ========================================================= */

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },

    titulo: {
        fontSize: 20,
        textAlign: 'center',
    },

    botonVolver: {
        marginTop: 20,
        width: 200,
    },

});
