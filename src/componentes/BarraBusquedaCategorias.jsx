import * as React from "react";
import { View } from "react-native";
import { Searchbar, Chip } from "react-native-paper";
import categorias from "../datos/categorias";
import estilosGlobales from "../estilos/estilosGlobales";

export default function BarraBusquedaCategorias({ termino, onCambiarTermino, categoriaSeleccionada, onCambiarCategoria }) {
  return (
    <View>
      <Searchbar
        placeholder="Buscar productos..."
        value={termino}
        onChangeText={onCambiarTermino}
        onClearIconPress={() => onCambiarTermino("")}
      />
      <View style={estilosGlobales.filaChips}>
        {categorias.map((cat) => (
          <Chip
            key={cat}
            selected={categoriaSeleccionada === cat}
            onPress={() => {
              if (categoriaSeleccionada === cat) {
                onCambiarCategoria("Todos");
              } else {
                onCambiarCategoria(cat);
              }
            }}
            compact
            style={{ marginRight: 8, marginTop: 8 }}
          >
            {cat}
          </Chip>
        ))}
      </View>
    </View>
  );
}
