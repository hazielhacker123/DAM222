import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

/* PERFIL usando Desestructuracion */
export const Perfil = ({ nombre, carrera, materia, cuatri, style }) => {

    const [mostrar, setMostrar] = useState(false);

    return (
        <View style={[estilos.tarjeta, style]}>
            <Text style={estilos.nombre}> {nombre} </Text>

            {mostrar && (
                <>
                    <Text style={estilos.carrera}>Carrera: {carrera}</Text>
                    <Text style={estilos.materia}>Materia: {materia}</Text>
                    <Text style={estilos.otroTexto}>Cuatrimestre: {cuatri}</Text>
                </>
            )}

            <Button
                title="Ver Perfil"
                onPress={() => setMostrar(!mostrar)}
            />
        </View>
    );
};

const estilos = StyleSheet.create({
    nombre: {
        fontSize: 24,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    carrera: {
        fontSize: 18,
        color: 'purple',
        fontFamily: 'Roboto',
    },
    materia: {
        fontSize: 16,
        color: 'green',
    },
    otroTexto: {
        fontSize: 12,
        fontStyle: 'italic',
        fontFamily: 'Courier',
        color: 'blue',
    },
    tarjeta: {
        borderWidth: 3,
        borderRadius: 10,
        padding: 15,
        margin: 10,
    },
});