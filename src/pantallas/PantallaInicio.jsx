import * as React from "react";
import { View, FlatList, Text } from "react-native";
import { ActivityIndicator, FAB } from "react-native-paper";
import Encabezado from "../componentes/Encabezado";
import TarjetaProducto from "../componentes/TarjetaProducto";
import estilosGlobales from "../estilos/estilosGlobales";

export default function PantallaInicio({
  abrirDrawer,
  productosFiltered,
  cargando,
  alSeleccionar,
  alAgregar,
  vista,
  contadorCarrito,
  abrirAgregarPantalla,
  onOrdenar,
}) {
  return (
    <View style={{ flex: 1 }}>
      <Encabezado titulo="Joyería Águila Dorada 🦅⚜️" subtitulo="Inicio" abrirDrawer={abrirDrawer} mostrarCarrito={() => {}} contadorCarrito={contadorCarrito} />

      {cargando ? (
        <View style={estilosGlobales.contenedorCentrado}>
          <ActivityIndicator animating size="large" />
          <Text style={{ marginTop: 12 }}>Cargando productos...</Text>
        </View>
      ) : (
        <FlatList
          data={productosFiltered}
          key={vista}
          keyExtractor={(item) => item.id}
          numColumns={vista === "cuadricula" ? 2 : 1}
          renderItem={({ item }) => (
            <TarjetaProducto
              producto={item}
              alSeleccionar={alSeleccionar}
              alAgregar={alAgregar}
              vista={vista}
            />
          )}
          contentContainerStyle={{ padding: 12, paddingBottom: 120 }}
          ListEmptyComponent={
            <View style={estilosGlobales.contenedorCentrado}>
              <Text>No hay resultados</Text>
            </View>
          }
        />
      )}

      <FAB
        icon="plus"
        label="Agregar"
        style={{ position: "absolute", right: 16, bottom: 16 }}
        onPress={abrirAgregarPantalla}
      />
    </View>
  );
}
