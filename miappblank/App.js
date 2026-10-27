import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import SafeScreen from './screens/SafeScreen';
import TextInputAlert from './screens/TextInputAlert';
import { Perfil } from './perfil';

export default function App() {
    const [pantalla, setPantalla] = useState('menu');

    if (pantalla === 'safe') {
        return (
            <SafeAreaView style={styles.screenContainer}>
                <Pressable style={styles.botonVolver} onPress={() => setPantalla('menu')}>
                    <Text style={styles.textoBotonVolver}>← Volver al menú</Text>
                </Pressable>
                <SafeScreen volver={() => setPantalla('menu')} />
            </SafeAreaView>
        );
    }

    if (pantalla === 'textInputAlert') {
        return (
            <SafeAreaView style={styles.screenContainer}>
                <Pressable style={styles.botonVolver} onPress={() => setPantalla('menu')}>
                    <Text style={styles.textoBotonVolver}>← Volver al menú</Text>
                </Pressable>
                <TextInputAlert volver={() => setPantalla('menu')} />
            </SafeAreaView>
        );
    }

    if (pantalla === 'perfil') {
        return (
            <SafeAreaView style={styles.screenContainer}>
                <Pressable style={styles.botonVolver} onPress={() => setPantalla('menu')}>
                    <Text style={styles.textoBotonVolver}>← Volver al menú</Text>
                </Pressable>
                <View style={styles.perfilContainer}>
                    <Perfil
                        nombre="Haziel Cornejo Silva"
                        carrera="TIID"
                        materia="Desarrollo de Aplicaciones Móviles"
                        cuatri="4TO"
                    />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.titulo}>Menú Principal</Text>

            <Pressable style={styles.botonAzul} onPress={() => setPantalla('safe')}>
                <Text style={styles.textoBoton}>SafeAreaView & ScrollView</Text>
            </Pressable>

            <Pressable style={styles.botonSecundario} onPress={() => setPantalla('textInputAlert')}>
                <Text style={styles.textoBoton}>TextInput & Alert</Text>
            </Pressable>

            <Pressable style={styles.botonSecundario} onPress={() => setPantalla('perfil')}>
                <Text style={styles.textoBoton}>Perfil</Text>
            </Pressable>

            <StatusBar style="auto" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    screenContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 24,
    },
    botonAzul: {
        backgroundColor: '#00BFFF',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 10,
        width: 280,
        alignItems: 'center',
        marginVertical: 8,
    },
    botonSecundario: {
        backgroundColor: '#4A90E2',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 10,
        width: 280,
        alignItems: 'center',
        marginVertical: 8,
    },
    textoBoton: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    botonVolver: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        alignSelf: 'flex-start',
        marginHorizontal: 16,
        marginTop: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
    },
    textoBotonVolver: {
        fontSize: 15,
        color: '#333333',
        fontWeight: '600',
    },
    perfilContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
});
