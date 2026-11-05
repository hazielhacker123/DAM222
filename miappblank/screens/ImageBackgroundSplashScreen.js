/* =========================================================
   1. ZONA DE IMPORTACIONES
   ========================================================= */

import { StatusBar } from 'expo-status-bar';
import {
    StyleSheet,
    Text,
    View,
    ImageBackground,
    ActivityIndicator,
    Pressable
} from 'react-native';
import { useState, useEffect } from 'react';


/* =========================================================
   2. ZONA PRINCIPAL [MAIN]
   ========================================================= */

export function ImageBackgroundSplashScreen({ volver }) {

    // Estado para controlar la pantalla de carga (Splash)
    const [showSplash, setShowSplash] = useState(true);

    // Efecto para controlar el tiempo de carga (4 segundos)
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    // Pantalla Splash
    if (showSplash) {
        return (
            <View style={styles.splashContainer}>
                <Text style={styles.splashIcon}>📱</Text>
                <Text style={styles.splashTitle}>Mi Aplicación</Text>
                <Text style={styles.splashSub}>React Native & Expo</Text>

                <ActivityIndicator
                    size="large"
                    color="#00D2FF"
                    style={{ marginTop: 24 }}
                />

                <Text style={styles.splashLoading}>
                    Cargando componentes...
                </Text>
            </View>
        );
    }

    // Pantalla principal con ImageBackground
    return (
        <ImageBackground
            source={{
                uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
            }}
            style={styles.container}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Text style={styles.titulo}>
                    Bienvenidos
                </Text>
                <Text style={styles.subtitulo}>
                    Práctica 15: ImageBackground & SplashScreen
                </Text>

                {volver && (
                    <Pressable style={styles.botonVolver} onPress={volver}>
                        <Text style={styles.textoBotonVolver}>← Volver al menú</Text>
                    </Pressable>
                )}
            </View>

            <StatusBar style="light" />
        </ImageBackground>
    );
}

export default ImageBackgroundSplashScreen;


/* =========================================================
   3. ZONA DE ESTILOS Y POSICIONAMIENTO
   ========================================================= */

const styles = StyleSheet.create({

    // Estilos del Splash
    splashContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#121212',
        width: '100%',
    },

    splashIcon: {
        fontSize: 70,
        marginBottom: 8,
    },

    splashTitle: {
        color: '#FFFFFF',
        fontSize: 34,
        fontWeight: 'bold',
        marginTop: 6,
    },

    splashSub: {
        color: '#A7F3D0',
        fontSize: 16,
        marginTop: 4,
    },

    splashLoading: {
        color: '#D1FAE5',
        fontSize: 14,
        marginTop: 18,
        letterSpacing: 0.5,
    },

    // Estilos de la presentación principal
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },

    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        paddingVertical: 30,
        paddingHorizontal: 36,
        borderRadius: 18,
        alignItems: 'center',
        maxWidth: '85%',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },

    titulo: {
        color: '#FFFFFF',
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 8,
    },

    subtitulo: {
        color: '#E0E7FF',
        fontSize: 15,
        textAlign: 'center',
        marginBottom: 20,
    },

    botonVolver: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderColor: '#FFFFFF',
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 22,
        borderRadius: 8,
    },

    textoBotonVolver: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },

});
