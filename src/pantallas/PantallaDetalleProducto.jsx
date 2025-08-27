import * as React from "react";
import { ScrollView, Image, View, Text } from "react-native";
import { Modal, Button, Surface, useTheme } from "react-native-paper";

export default function PantallaDetalleProducto({ producto, onCerrar, onAgregar }) {
  const tema = useTheme();
  const visible = Boolean(producto);

  return (
    <Modal visible={visible} onDismiss={onCerrar} contentContainerStyle={{ margin: 16 }}>
      {!producto ? null : (
        <Surface
          style={{
            padding: 16,
            backgroundColor: tema.colors.surface,
            borderRadius: 12,
            elevation: 4,
          }}
        >
          <ScrollView>
            <Image source={{ uri: producto.imagen }} style={{ width: "100%", height: 300, borderRadius: 12 }} />
            <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 16, color: tema.colors.onSurface }}>
              {producto.nombre}
            </Text>
            <Text style={{ fontSize: 16, marginTop: 8, color: tema.colors.onSurface }}>
              {producto.descripcion}
            </Text>
            <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 12, color: tema.colors.onSurface }}>
              <Text style={{ color: tema.colors.primary }}>$</Text>
              {producto.precio.toLocaleString("es-CO")}
            </Text>

            <View style={{ marginTop: 20, flexDirection: "row", justifyContent: "space-between" }}>
              <Button onPress={onCerrar}>Cerrar</Button>
              <Button
                mode="contained"
                onPress={() => {
                  onAgregar?.(producto);
                  onCerrar?.();
                }}
              >
                Agregar al carrito
              </Button>
            </View>
          </ScrollView>
        </Surface>
      )}
    </Modal>
  );
}
