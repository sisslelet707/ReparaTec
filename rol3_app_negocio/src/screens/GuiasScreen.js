import { useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, Share, StyleSheet } from "react-native";
import FilaNodos from "../components/FilaNodos";
import { serializarGuias } from "../datos/guiasParser";
import { GUIAS_EJEMPLO } from "../datos/guiasEjemplo";
import { COLORES, SOMBRA } from "../tema";

// El caracter | separa las columnas del archivo, asi que no se permite dentro del texto.
const limpiar = (s) => s.replace(/\|/g, "/").trim();

function Tarjeta({ titulo, children }) {
  return (
    <View style={styles.tarjeta}>
      {titulo ? <Text style={styles.tarjetaTitulo}>{titulo}</Text> : null}
      {children}
    </View>
  );
}

export default function GuiasScreen({ guias, idGuia, setIdGuia, texto, setTexto }) {
  const ids = [...guias.keys()];
  const actual = guias.has(idGuia) ? idGuia : ids[0];
  const guia = actual ? guias.get(actual) : null;

  const [consulta, setConsulta] = useState("");
  const [resaltado, setResaltado] = useState(null);
  const [ref, setRef] = useState("");
  const [desc, setDesc] = useState("");
  const [pieza, setPieza] = useState("");
  const [largo, setLargo] = useState("0");
  const [elim, setElim] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [duplicado, setDuplicado] = useState(null); // num_paso del paso igual ya existente

  // Despues de cambiar una lista, se regenera el texto de guias.txt a partir de ella.
  const guardar = () => {
    setTexto(serializarGuias(guias));
    setResaltado(null);
    setDuplicado(null);
  };

  const buscarPieza = () => {
    const q = consulta.trim().toLowerCase();
    if (!guia || q === "") {
      setMensaje("Escribe el nombre de una pieza.");
      return;
    }
    const paso = guia.lista.buscar(
      (p) => p.pieza.toLowerCase().includes(q) || p.descripcion.toLowerCase().includes(q)
    );
    if (paso === null) {
      setResaltado(null);
      setMensaje(`Ningun paso menciona "${consulta.trim()}".`);
    } else {
      setResaltado(paso.num_paso);
      setMensaje(`Paso ${paso.num_paso}: ${paso.descripcion}`);
    }
  };

  const insertar = (forzar = false) => {
    if (!guia) return;
    if (limpiar(desc) === "" || limpiar(pieza) === "") {
      setMensaje("Escribe la descripcion y la pieza del paso.");
      return;
    }
    // Aviso si ya existe un paso con la misma pieza y la misma descripcion.
    const igual = guia.lista.buscar(
      (p) =>
        p.pieza.toLowerCase() === limpiar(pieza).toLowerCase() &&
        p.descripcion.toLowerCase() === limpiar(desc).toLowerCase()
    );
    if (!forzar && igual !== null) {
      setDuplicado(igual.num_paso);
      setMensaje(`Ya existe un paso igual (Paso ${igual.num_paso}). Cancela o inserta de todos modos.`);
      return;
    }
    const nuevo = {
      id_guia: actual,
      modelo: guia.modelo,
      num_paso: 0,
      descripcion: limpiar(desc),
      pieza: limpiar(pieza),
      largo_tornillo_mm: Number(largo) || 0,
    };
    const n = ref.trim();
    if (n === "") {
      guia.lista.agregarAlFinal(nuevo);
    } else if (n === "0") {
      guia.lista.agregarAlInicio(nuevo);
    } else {
      const refPaso = guia.lista.buscar((p) => p.num_paso === Number(n));
      if (refPaso === null || !guia.lista.insertarDespuesDe(refPaso, nuevo)) {
        setMensaje(`El paso ${n} no existe, no se inserto nada.`);
        return;
      }
    }
    guardar();
    setDesc("");
    setPieza("");
    setLargo("0");
    setMensaje("Paso insertado. Los pasos se renumeraron.");
  };

  const eliminarPaso = () => {
    const n = Number(elim);
    const paso = guia ? guia.lista.buscar((p) => p.num_paso === n) : null;
    if (paso === null || !guia.lista.eliminar(paso)) {
      setMensaje(`El paso ${elim.trim()} no existe, no se elimino nada.`);
      return;
    }
    guardar();
    setElim("");
    setMensaje("Paso eliminado. Los pasos se renumeraron.");
  };

  const compartir = async () => {
    try {
      await Share.share({ message: texto, title: "guias.txt" });
    } catch (e) {
      setMensaje("No se pudo compartir el archivo.");
    }
  };

  // Si el usuario edita los campos, el aviso de duplicado deja de aplicar.
  const cambiar = (setter) => (valor) => {
    setter(valor);
    setDuplicado(null);
  };

  const campo = (props) => (
    <TextInput placeholderTextColor={COLORES.textoSuave} {...props} />
  );

  return (
    <ScrollView
      style={styles.contenedor}
      contentContainerStyle={styles.contenido}
      keyboardShouldPersistTaps="handled"
    >
      <Tarjeta>
        <View style={styles.selector}>
          {ids.map((id) => (
            <TouchableOpacity
              key={id}
              onPress={() => {
                setIdGuia(id);
                setResaltado(null);
              }}
              style={[styles.chip, id === actual && styles.chipActivo]}
            >
              <Text style={id === actual ? styles.chipTextoActivo : styles.chipTexto}>{id}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {guia ? (
          <>
            <Text style={styles.modelo}>{guia.modelo}</Text>
            <View style={styles.datos}>
              <View style={styles.dato}>
                <Text style={styles.datoNumero}>{guia.lista.contarRecursivo()}</Text>
                <Text style={styles.datoEtiqueta}>pasos</Text>
              </View>
              <View style={styles.dato}>
                <Text style={styles.datoNumero}>
                  {guia.lista.contarRecursivo((p) => p.largo_tornillo_mm > 0)}
                </Text>
                <Text style={styles.datoEtiqueta}>tornillos</Text>
              </View>
            </View>
          </>
        ) : (
          <Text style={styles.vacio}>No hay guias. Pega el contenido de guias.txt abajo.</Text>
        )}
      </Tarjeta>

      {guia && (
        <>
          <Tarjeta>
            <FilaNodos titulo="Guia de desarme" pasos={guia.lista.mostrar()} resaltado={resaltado} />
          </Tarjeta>
          <Tarjeta>
            <FilaNodos
              titulo="Guia de armado (mostrarAlReves)"
              pasos={guia.lista.mostrarAlReves()}
              resaltado={resaltado}
            />
          </Tarjeta>
        </>
      )}

      {mensaje !== "" && (
        <View style={styles.mensaje}>
          <Text style={styles.mensajeTexto}>{mensaje}</Text>
        </View>
      )}

      {duplicado !== null && (
        <View style={styles.fila}>
          <TouchableOpacity style={styles.boton} onPress={() => insertar(true)}>
            <Text style={styles.botonTexto}>Insertar de todos modos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.botonSec}
            onPress={() => {
              setDuplicado(null);
              setMensaje("");
            }}
          >
            <Text style={styles.botonSecTexto}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      )}

      <Tarjeta titulo="Buscar el paso que menciona una pieza">
        <View style={styles.fila}>
          {campo({ style: [styles.input, styles.flex], placeholder: "Ej: bateria", value: consulta, onChangeText: setConsulta })}
          <TouchableOpacity style={styles.boton} onPress={buscarPieza}>
            <Text style={styles.botonTexto}>Buscar</Text>
          </TouchableOpacity>
        </View>
      </Tarjeta>

      <Tarjeta titulo="Agregar un paso descubierto">
        {campo({
          style: styles.input,
          placeholder: "Despues del paso N (vacio = al final, 0 = al inicio)",
          keyboardType: "numeric",
          value: ref,
          onChangeText: cambiar(setRef),
        })}
        {campo({ style: styles.input, placeholder: "Descripcion del paso", value: desc, onChangeText: cambiar(setDesc) })}
        <View style={styles.fila}>
          {campo({ style: [styles.input, styles.flex], placeholder: "Pieza", value: pieza, onChangeText: cambiar(setPieza) })}
          {campo({ style: [styles.input, styles.corto], placeholder: "mm", keyboardType: "numeric", value: largo, onChangeText: cambiar(setLargo) })}
        </View>
        <TouchableOpacity style={styles.botonAncho} onPress={() => insertar()}>
          <Text style={styles.botonTexto}>Insertar paso</Text>
        </TouchableOpacity>
      </Tarjeta>

      <Tarjeta titulo="Eliminar un paso obsoleto">
        <View style={styles.fila}>
          {campo({ style: [styles.input, styles.flex], placeholder: "Numero de paso", keyboardType: "numeric", value: elim, onChangeText: setElim })}
          <TouchableOpacity style={styles.boton} onPress={eliminarPaso}>
            <Text style={styles.botonTexto}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </Tarjeta>

      <Tarjeta titulo="Exportar / importar guias.txt">
        <View style={styles.fila}>
          <TouchableOpacity style={styles.boton} onPress={compartir}>
            <Text style={styles.botonTexto}>Compartir guias.txt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botonSec} onPress={() => setTexto(GUIAS_EJEMPLO.trim())}>
            <Text style={styles.botonSecTexto}>Restaurar ejemplo</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.ayuda}>
          Para importar, pega abajo el texto del archivo (o edita el actual): las guias se actualizan solas.
        </Text>
        <TextInput
          style={[styles.input, styles.area]}
          multiline
          value={texto}
          onChangeText={setTexto}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </Tarjeta>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 16, paddingBottom: 40 },
  tarjeta: {
    backgroundColor: COLORES.tarjeta,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    ...SOMBRA,
  },
  tarjetaTitulo: { fontSize: 15, fontWeight: "bold", color: COLORES.primarioOscuro, marginBottom: 10 },
  selector: { flexDirection: "row", marginBottom: 12 },
  chip: {
    backgroundColor: COLORES.suave,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  chipActivo: { backgroundColor: COLORES.primario },
  chipTexto: { color: COLORES.primario, fontWeight: "600" },
  chipTextoActivo: { color: "#fff", fontWeight: "bold" },
  modelo: { fontSize: 22, fontWeight: "bold", color: COLORES.texto, marginBottom: 10 },
  datos: { flexDirection: "row" },
  dato: {
    backgroundColor: COLORES.suave,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 10,
    alignItems: "center",
    minWidth: 90,
  },
  datoNumero: { fontSize: 26, fontWeight: "bold", color: COLORES.primario },
  datoEtiqueta: { fontSize: 12, color: COLORES.textoSuave },
  vacio: { color: COLORES.textoSuave },
  mensaje: {
    backgroundColor: COLORES.resaltadoFondo,
    borderLeftWidth: 5,
    borderLeftColor: COLORES.resaltado,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  mensajeTexto: { color: COLORES.texto },
  fila: { flexDirection: "row", alignItems: "center" },
  flex: { flex: 1, marginRight: 8 },
  corto: { width: 70 },
  input: {
    backgroundColor: COLORES.campo,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    fontSize: 13,
    color: COLORES.texto,
  },
  area: { minHeight: 170, fontSize: 11, textAlignVertical: "top" },
  boton: {
    backgroundColor: COLORES.primario,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginRight: 8,
    marginBottom: 8,
  },
  botonAncho: {
    backgroundColor: COLORES.primario,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  botonTexto: { color: "#fff", fontWeight: "bold" },
  botonSec: {
    borderWidth: 2,
    borderColor: COLORES.primario,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 8,
  },
  botonSecTexto: { color: COLORES.primario, fontWeight: "bold" },
  ayuda: { fontSize: 11, color: COLORES.textoSuave, marginBottom: 8 },
});