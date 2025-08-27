import * as React from "react";
import { View, Text, ScrollView } from "react-native";
import { Avatar, Surface, List, Switch, Button, Badge } from "react-native-paper";
import Encabezado from "../componentes/Encabezado";

export default function PantallaPerfil({ abrirDrawer, modoOscuro, setModoOscuro, carrito, finalizarCompraDemo, contadorCarrito }) {
  return (
    <View style={{ flex: 1 }}>
      <Encabezado titulo="Joyería Águila Dorada 🦅⚜️" subtitulo="Perfil" abrirDrawer={abrirDrawer} mostrarCarrito={() => {}} contadorCarrito={contadorCarrito} />

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={{ alignItems: "center", marginBottom: 16 }}>
          <Avatar.Text size={80} label="SM" />
          <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 8 }}>Sergio Agudelo</Text>
          <Text style={{ opacity: 0.7 }}>Usuario de ejemplo</Text>
        </View>

        <Surface elevation={1} style={{ padding: 16, borderRadius: 12 }}>
          <Text style={{ fontWeight: "700", marginBottom: 12 }}>Preferencias</Text>
          <List.Item
            title="Modo oscuro"
            description="Cambiar tema de la aplicación"
            left={() => <List.Icon icon="theme-light-dark" />}
            right={() => <Switch value={modoOscuro} onValueChange={() => setModoOscuro((v) => !v)} />}
          />
        </Surface>

        <Surface elevation={1} style={{ padding: 16, borderRadius: 12, marginTop: 16 }}>
          <Text style={{ fontWeight: "700", marginBottom: 12 }}>Resumen de carrito</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text>Items en carrito</Text>
            <Badge>{carrito.length}</Badge>
          </View>

          <View style={{ height: 12 }} />
          <Button mode="contained-tonal" icon="cart-check" onPress={finalizarCompraDemo}>
            Finalizar compra (demo)
          </Button>
        </Surface>
      </ScrollView>
    </View>
  );
}
