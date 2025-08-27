import * as React from "react";
import { SafeAreaView, View } from "react-native";
import {
  Avatar,
  Drawer,
  List,
  Switch,
  Text,
  useTheme,
} from "react-native-paper";

export default function DrawerMenu({ onSeleccion, modoOscuro, setModoOscuro }) {
  const tema = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tema.colors.surface }}>
      {}
      <View
        style={{
          padding: 16,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Avatar.Text size={48} label="SM" />
        <View>
          <Text style={{ fontWeight: "700", fontSize: 16, color: tema.colors.onSurface }}>
            Sergio Agudelo
          </Text>
          <Text style={{ color: tema.colors.onSurfaceVariant }}>
            sergio@gmail.com
          </Text>
        </View>
      </View>

      {}
      <Drawer.Section title="Navegación">
        <Drawer.Item
          label="Inicio"
          icon="home"
          onPress={() => onSeleccion("inicio")}
        />
        <Drawer.Item
          label="Buscar"
          icon="magnify"
          onPress={() => onSeleccion("buscar")}
        />
        <Drawer.Item
          label="Perfil"
          icon="account-circle"
          onPress={() => onSeleccion("perfil")}
        />
        <Drawer.Item
          label="Agregar producto"
          icon="plus-box"
          onPress={() => onSeleccion("agregar")}
        />
      </Drawer.Section>

      {}
      <Drawer.Section title="Preferencias">
        <List.Item
          title="Modo oscuro"
          titleStyle={{ color: tema.colors.onSurface }}
          left={() => <List.Icon icon="theme-light-dark" />}
          right={() => (
            <Switch
              value={modoOscuro}
              onValueChange={() => setModoOscuro((v) => !v)}
            />
          )}
        />
        <List.Item
          title="Notificaciones"
          description="Promociones y novedades"
          titleStyle={{ color: tema.colors.onSurface }}
          descriptionStyle={{ color: tema.colors.onSurfaceVariant }}
          left={() => <List.Icon icon="bell-outline" />}
          right={() => <Switch value />}
        />
      </Drawer.Section>
    </SafeAreaView>
  );
}
