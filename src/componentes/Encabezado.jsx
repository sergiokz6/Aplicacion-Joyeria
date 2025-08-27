import * as React from "react";
import { Appbar, Badge, useTheme } from "react-native-paper";
import { View } from "react-native";
import estilosGlobales from "../estilos/estilosGlobales";

export default function Encabezado({ titulo, subtitulo, abrirDrawer, mostrarCarrito, contadorCarrito }) {
  const tema = useTheme();

  return (
    <Appbar.Header style={{ backgroundColor: tema.colors.primary }}>
      <Appbar.Action icon="menu" onPress={abrirDrawer} color={tema.colors.onPrimary} />
      <Appbar.Content
        title={titulo}
        subtitle={subtitulo}
        titleStyle={{ color: tema.colors.onPrimary }}
        subtitleStyle={{ color: tema.colors.onPrimary }}
      />
      <View style={{ marginRight: 8 }}>
        <Appbar.Action icon="cart" onPress={mostrarCarrito} color={tema.colors.onPrimary} />
        {contadorCarrito > 0 && <Badge style={estilosGlobales.badgeCarrito}>{contadorCarrito}</Badge>}
      </View>
    </Appbar.Header>
  );
}
