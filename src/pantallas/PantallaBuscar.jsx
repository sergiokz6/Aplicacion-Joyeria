import * as React from "react";
import { View, ScrollView } from "react-native";
import Encabezado from "../componentes/Encabezado";
import BarraBusquedaCategorias from "../componentes/BarraBusquedaCategorias";
import { List, Avatar } from "react-native-paper";

export default function PantallaBuscar({
  abrirDrawer,
  terminoBusqueda,
  onCambiarTermino,
  categoriaSeleccionada,
  onCambiarCategoria,
  resultados,
  alSeleccionar,
  contadorCarrito,
}) {
  return (
    <View style={{ flex: 1 }}>
      <Encabezado titulo="Joyería Águila Dorada 🦅⚜️" subtitulo="Buscar" abrirDrawer={abrirDrawer} mostrarCarrito={() => {}} contadorCarrito={contadorCarrito} />
      <ScrollView contentContainerStyle={{ padding: 12 }}>
        <BarraBusquedaCategorias
          termino={terminoBusqueda}
          onCambiarTermino={onCambiarTermino}
          categoriaSeleccionada={categoriaSeleccionada}
          onCambiarCategoria={onCambiarCategoria}
        />

        <List.Section title="Resultados">
          {resultados.map((p) => (
            <List.Item
              key={p.id}
              title={p.nombre}
              description={`$${p.precio.toLocaleString("es-CO")} · ${p.descripcion}`}
              left={() => <Avatar.Image size={44} source={{ uri: p.imagen }} style={{ marginTop: 4 }} />}
              right={() => <List.Icon icon="chevron-right" />}
              onPress={() => alSeleccionar(p)}
            />
          ))}
        </List.Section>
      </ScrollView>
    </View>
  );
}
