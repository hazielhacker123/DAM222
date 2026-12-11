# Documentación paso a paso: `App.js` de "Mi Día Universitario"

Archivo: [App.js](App.js)

## Resultado al ejecutarla

La app ejecutándose con Expo (vista web, 390×844):

![Mi Día Universitario ejecutándose](captura_app.png)

> [!IMPORTANT]
> En el **navegador**, `Alert.alert` no hace nada, porque React Native Web no implementa alertas. Para ver la ventana emergente al tocar "Ver actividad", abre la app en tu **teléfono con Expo Go** o en un emulador.

## Cómo está organizado el archivo

```mermaid
flowchart TD
    A["App (componente principal)"] --> S["SafeAreaView"]
    S --> SC["ScrollView"]
    SC --> E["Encabezado"]
    SC --> T1["TarjetaActividad: Clase"]
    SC --> T2["TarjetaActividad: Entrega"]
    SC --> T3["TarjetaActividad: Laboratorio"]
    SC --> T4["TarjetaActividad: Tutoría"]
    T1 --> P["Pressable 'Ver actividad'"]
    P -->|onPress| AL["Alert.alert(nombre)"]
```

El archivo tiene 5 partes, en este orden:

1. **Imports**: traen las herramientas de React y React Native.
2. **`Encabezado`**: el título de arriba.
3. **`TarjetaActividad`**: una tarjeta reutilizable para cualquier actividad.
4. **`App`**: arma la pantalla con el encabezado y las tarjetas.
5. **`styles`**: todos los estilos visuales.

---

## 1. Imports (líneas 1–12)

[App.js L1-L12](App.js#L1-L12)

```js
import React from 'react';
import { View, Text, Pressable, Alert, StyleSheet, SafeAreaView, ScrollView, Platform, StatusBar } from 'react-native';
```

| Import | Qué es | Para qué se usa aquí |
|---|---|---|
| `React` | La librería base | Permite escribir JSX (`<View>…</View>`) |
| `View` | Un contenedor, como un `<div>` en HTML | Agrupar el encabezado y cada tarjeta |
| `Text` | El único componente que puede mostrar texto | Título, nombre, descripción y texto del botón |
| `Pressable` | Un área que detecta toques | El botón "Ver actividad" |
| `Alert` | La API de alertas nativas del teléfono | Mostrar la ventana emergente con el nombre |
| `StyleSheet` | Crea objetos de estilos optimizados | La hoja de estilos `styles` |
| `SafeAreaView` | Contenedor que evita el notch y la barra de estado (solo iOS) | Envolver toda la pantalla |
| `ScrollView` | Contenedor que permite desplazarse | Hacer scroll si hay más tarjetas de las que caben |
| `Platform` | Indica en qué sistema corre la app (`ios`, `android`, `web`) | Decidir si se agrega padding en Android |
| `StatusBar` | Información de la barra de estado | Saber su altura en Android (`currentHeight`) |

> [!NOTE]
> En React Native **todo texto debe ir dentro de `<Text>`**. Si pones texto suelto dentro de un `<View>`, la app marca error.

---

## 2. Componente `Encabezado` (líneas 14–22)

[App.js L14-L22](App.js#L14-L22)

```js
function Encabezado() {
  return (
    <View style={styles.encabezado}>
      <Text style={styles.titulo}>Mi Día Universitario</Text>
      <Text style={styles.subtitulo}>Tus actividades de hoy</Text>
    </View>
  );
}
```

Paso a paso:

1. `function Encabezado()` declara un **componente funcional**: una función que devuelve lo que se va a dibujar en pantalla. Su nombre empieza con mayúscula, y así React sabe que es un componente.
2. `return ( … )` devuelve el JSX que se renderiza.
3. `<View style={styles.encabezado}>` es un contenedor que deja espacio debajo del título (`marginBottom: 24`).
4. El primer `<Text>` muestra el título principal con letra grande y gruesa (`styles.titulo`).
5. El segundo `<Text>` muestra un subtítulo gris más pequeño (`styles.subtitulo`).

No recibe props porque siempre muestra lo mismo.

---

## 3. Componente reutilizable `TarjetaActividad` (líneas 24–45)

[App.js L24-L45](App.js#L24-L45)

### 3.1 Recibir las props (líneas 25–26)

```js
function TarjetaActividad(props) {
  const { nombre, descripcion } = props;
```

- `props` es un objeto con los datos que el componente padre le pasa. Cuando `App` escribe `<TarjetaActividad nombre="Clase…" descripcion="Aula…" />`, React crea `props = { nombre: "Clase…", descripcion: "Aula…" }`.
- `const { nombre, descripcion } = props;` es **desestructuración**: saca esas dos propiedades a variables para usarlas más fácilmente.

Gracias a las props, **el mismo componente sirve para cualquier actividad**: solo cambian los datos.

### 3.2 La función del botón (líneas 28–30)

```js
const verActividad = () => {
  Alert.alert('Actividad seleccionada', nombre);
};
```

- Es una **arrow function** guardada en `verActividad`. Todavía no se ejecuta; solo queda lista.
- `Alert.alert(titulo, mensaje)` abre la alerta nativa del sistema:
  - 1.º parámetro: el título de la ventana (`'Actividad seleccionada'`).
  - 2.º parámetro: el mensaje, que es el `nombre` de **esta** tarjeta.
- Cada tarjeta tiene su propio `nombre`, así que cada botón muestra su actividad.

### 3.3 Lo que se dibuja (líneas 32–44)

```js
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
```

1. `<View style={styles.tarjeta}>` es la tarjeta blanca con bordes redondeados, sombra y franja azul a la izquierda.
2. `{nombre}` y `{descripcion}`: las llaves `{}` en JSX meten **valores de JavaScript** dentro de la vista. Aquí muestran el texto recibido por props.
3. `<Pressable onPress={verActividad}>`: cuando el usuario toca el botón, React Native llama a `verActividad`, que abre el `Alert`.
   - Se pasa `verActividad` **sin paréntesis**. Con `verActividad()` la alerta se ejecutaría al dibujar la pantalla y no al tocar.
4. `style={({ pressed }) => […]}`: en `Pressable`, `style` puede ser una función. React Native le pasa `pressed`, que vale `true` mientras el dedo está encima.
   - `[styles.boton, pressed && styles.botonPresionado]` es un **arreglo de estilos**. Siempre aplica `boton`, y solo si `pressed` es `true` agrega `botonPresionado` (azul más oscuro y un poco más pequeño). Así el usuario ve que tocó el botón.
5. `<Text style={styles.textoBoton}>Ver actividad</Text>` es el texto blanco del botón.

---

## 4. Componente principal `App` (líneas 47–73)

[App.js L47-L73](App.js#L47-L73)

```js
export default function App() {
  return (
    <SafeAreaView style={styles.contenedor}>
      <ScrollView contentContainerStyle={styles.contenido}>
        <Encabezado />
        <TarjetaActividad nombre="Clase de Cálculo Integral" descripcion="…" />
        <TarjetaActividad nombre="Entrega de Proyecto Final" descripcion="…" />
        <TarjetaActividad nombre="Laboratorio de Redes" descripcion="…" />
        <TarjetaActividad nombre="Tutoría Académica" descripcion="…" />
      </ScrollView>
    </SafeAreaView>
  );
}
```

1. `export default` hace que este componente sea el que se exporta del archivo. Expo lo toma desde `index.js` con `registerRootComponent(App)` y lo usa como **pantalla raíz**.
2. `<SafeAreaView style={styles.contenedor}>` es el contenedor de toda la pantalla:
   - `flex: 1` hace que ocupe todo el alto.
   - En iOS deja espacio para el notch y la barra de estado.
3. `<ScrollView contentContainerStyle={styles.contenido}>` permite desplazarse si las tarjetas no caben.
   - Se usa `contentContainerStyle` (y no `style`) porque el padding se aplica al **contenido interno** que se desplaza.
4. `<Encabezado />` dibuja el título arriba.
5. Las 4 `<TarjetaActividad … />` son **cuatro instancias del mismo componente**, cada una con props distintas. Este es el beneficio de la reutilización: un solo componente y cuatro tarjetas diferentes.

---

## 5. Estilos con `StyleSheet.create` (líneas 75–144)

[App.js L75-L144](App.js#L75-L144)

`StyleSheet.create({...})` recibe un objeto donde cada clave es un estilo con nombre. React Native valida las propiedades y las optimiza. Se usan como `style={styles.nombreDelEstilo}`.

> [!NOTE]
> Los estilos se parecen a CSS, pero se escriben en **camelCase** (`backgroundColor` en lugar de `background-color`), los números no llevan `px`, y por defecto todo usa **Flexbox en columna**.

| Estilo | Propiedades clave | Efecto visual |
|---|---|---|
| `contenedor` | `flex: 1`, `backgroundColor: '#F1F4F9'`, `paddingTop` | Fondo gris claro en toda la pantalla. En Android agrega padding igual a la altura de la barra de estado, porque `SafeAreaView` solo funciona en iOS |
| `contenido` | `paddingHorizontal: 20`, `paddingTop: 16`, `paddingBottom: 32` | Márgenes internos para que nada toque los bordes |
| `encabezado` | `marginBottom: 24` | Separa el título de la primera tarjeta |
| `titulo` | `fontSize: 28`, `fontWeight: '800'`, color azul marino | Título grande y llamativo |
| `subtitulo` | `fontSize: 15`, color gris | Texto secundario discreto |
| `tarjeta` | `borderRadius: 16`, `padding: 18`, `marginBottom: 16`, `borderLeftWidth: 5` | Tarjeta blanca redondeada, con espacio interno, separación entre tarjetas y franja azul |
| `tarjeta` (sombra iOS) | `shadowColor`, `shadowOffset`, `shadowOpacity: 0.08`, `shadowRadius: 10` | Sombra suave en iOS |
| `tarjeta` (sombra Android) | `elevation: 3` | Sombra en Android, que no entiende las propiedades `shadow*` |
| `nombre` | `fontSize: 18`, `fontWeight: '700'` | Nombre de la actividad en negritas |
| `descripcion` | `fontSize: 14`, `lineHeight: 20`, `marginBottom: 16` | Texto legible con buen interlineado y espacio antes del botón |
| `boton` | `alignSelf: 'flex-start'`, `backgroundColor: '#3B5BDB'`, `borderRadius: 10` | Botón azul que solo ocupa el ancho de su texto |
| `botonPresionado` | color más oscuro, `transform: [{ scale: 0.97 }]` | Respuesta visual al tocar |
| `textoBoton` | `color: '#FFFFFF'`, `fontWeight: '600'` | Texto blanco sobre azul, con buen contraste |

---

## Flujo completo cuando el usuario toca "Ver actividad"

```mermaid
sequenceDiagram
    participant U as Usuario
    participant P as Pressable
    participant T as TarjetaActividad
    participant A as Alert (sistema)
    U->>P: Toca el botón
    P->>P: pressed = true → aplica botonPresionado
    U->>P: Suelta el dedo
    P->>T: Llama a onPress → verActividad()
    T->>A: Alert.alert('Actividad seleccionada', nombre)
    A-->>U: Muestra ventana con el nombre de la actividad
```

---

## Archivos de soporte para ejecutarlo

Para correr la app, la carpeta `MiDiaUniversitario` tiene además los archivos mínimos de cualquier proyecto Expo. Ninguno contiene código de la app; todo el código está en `App.js`.

- [package.json](package.json): dependencias (Expo 57, React Native 0.86) y scripts `npm start` / `npm run web`.
- [index.js](index.js): registra `App` como componente raíz.
- [app.json](app.json): nombre y configuración de Expo.
- [metro.config.js](metro.config.js): configuración del empaquetador (igual que en `PRACTICA1`).
