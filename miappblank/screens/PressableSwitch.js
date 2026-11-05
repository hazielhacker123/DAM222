import { useState } from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import SwitchEjemplo from "./SwitchEjemplo";

export function PressableSwitch({ volver }) {
    const [imagenGrande, setImagenGrande] = useState(false);
    const [oscuro, setOscuro] = useState(false);

    return (
        <View style={[styles.container, { backgroundColor: oscuro ? '#000' : '#fff' }]}>
            {volver && (
                <Pressable style={styles.botonVolver} onPress={volver}>
                    <Text style={styles.textoBotonVolver}>← Volver al menú</Text>
                </Pressable>
            )}

            <Pressable>
                <Text style={[styles.texto, { color: oscuro ? '#fff' : '#000' }]}>
                    PRESIONAME
                </Text>
            </Pressable>

            <Pressable onPress={() => setImagenGrande(!imagenGrande)}>
                <Image
                    source={require('./wave.png')}
                    style={imagenGrande ? styles.imagenGrande : styles.image}
                />
            </Pressable>

            <SwitchEjemplo
                oscuro={oscuro}
                cambiarModo={setOscuro}
            />
        </View>
    );
}

export default PressableSwitch;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    botonVolver: {
        position: 'absolute',
        top: 40,
        left: 20,
        paddingVertical: 8,
        paddingHorizontal: 14,
        backgroundColor: '#1E88E5',
        borderRadius: 6,
        zIndex: 10,
    },
    textoBotonVolver: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    texto: {
        fontSize: 20,
        marginBottom: 20,
        fontWeight: 'bold',
    },
    image: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
    },
    imagenGrande: {
        width: 180,
        height: 180,
        resizeMode: 'contain',
    },
});
