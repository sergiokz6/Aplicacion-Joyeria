import * as React from "react";
import { View, Image, Text } from "react-native";
import { Surface, Button, Chip, TouchableRipple, IconButton, useTheme } from "react-native-paper";
import estilosGlobales from "../estilos/estilosGlobales";
import TooltipPersonalizado from "./TooltipPersonalizado";

export default function TarjetaProducto({ producto, alSeleccionar, alAgregar, vista = "lista" }) {
  const tema = useTheme();
  const enCuadricula = vista === "cuadricula";

  return (
    <View style={enCuadricula ? estilosGlobales.itemCuadricula : estilosGlobales.itemLista}>
      <TouchableRipple borderless style={{ borderRadius: 12 }} onPress={() => alSeleccionar(producto)}>
        <Surface elevation={3} style={[estilosGlobales.superficieProducto, { backgroundColor: tema.colors.surface }]}>
          <Image source={{ uri: producto.imagen }} style={estilosGlobales.imagenProducto} />
          <View style={{ padding: 12, gap: 8 }}>
            <Text style={[estilosGlobales.nombreProducto, { color: tema.colors.onSurface }]}>
              {producto.nombre}
            </Text>
            <Text style={[estilosGlobales.descripcionProducto, { color: tema.colors.onSurface }]}>
              {producto.descripcion}
            </Text>

            <View style={estilosGlobales.filaEntre}>
              <Chip icon="tag" compact>{producto.categoria}</Chip>
              <Text style={[estilosGlobales.precioProducto, { color: tema.colors.onSurface }]}>
                <Text style={{ color: tema.colors.primary }}>$</Text>
                {producto.precio.toLocaleString("es-CO")}
              </Text>
            </View>

            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
              <Button mode="contained" onPress={() => alAgregar(producto)}>
                Agregar
              </Button>

              <TooltipPersonalizado contenido="Ver detalles">
                <IconButton icon="information-outline" size={22} onPress={() => alSeleccionar(producto)} />
              </TooltipPersonalizado>
            </View>
          </View>
        </Surface>
      </TouchableRipple>
    </View>
  );
}