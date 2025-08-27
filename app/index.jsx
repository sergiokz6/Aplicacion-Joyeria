
import * as React from "react";
import { SafeAreaView, StatusBar, DrawerLayoutAndroid } from "react-native";
import {
  Provider as PaperProvider,
  MD3LightTheme,
  MD3DarkTheme,
  BottomNavigation,
  Portal,
  Snackbar,
} from "react-native-paper";

import productosIniciales from "../src/datos/productos";
import estilosGlobales from "../src/estilos/estilosGlobales";

import PantallaInicio from "../src/pantallas/PantallaInicio";
import PantallaBuscar from "../src/pantallas/PantallaBuscar";
import PantallaPerfil from "../src/pantallas/PantallaPerfil";
import PantallaAgregarProducto from "../src/pantallas/PantallaAgregarProducto";
import PantallaDetalleProducto from "../src/pantallas/PantallaDetalleProducto";
import DrawerMenu from "../src/componentes/DrawerMenu";

function crearTema(oscuro) {
  const base = oscuro ? MD3DarkTheme : MD3LightTheme;

  const comunes = {
    primary: "#FFD700", 
    onPrimary: "#1A1A1A",  
    error: base.colors.error, 
    success: "#2E7D32", 
  };

  const colores = oscuro
    ? {
        ...base.colors,
        ...comunes,
        background: "#121212",
        surface: "#1E1E1E",
        surfaceVariant: "#2A2A2A",
        onBackground: "#FFFFFF",
        onSurface: "#FFFFFF",
        outline: "#5F5F5F",
      }
    : {
        ...base.colors,
        ...comunes,
        background: "#FFFFFF",
        surface: "#FFFFFF",
        surfaceVariant: "#F4F4F4",
        onBackground: "#000000",
        onSurface: "#000000",
        outline: "#D0D0D0",
      };

  return {
    ...base,
    roundness: 8,
    colors: colores,
  };
}

export default function Index() {
  const [modoOscuro, setModoOscuro] = React.useState(false);
  const [productos, setProductos] = React.useState(productosIniciales);
  const [carrito, setCarrito] = React.useState([]);
  const [cargando, setCargando] = React.useState(true);

  const [terminoBusqueda, setTerminoBusqueda] = React.useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = React.useState("Todos");
  const [vista, setVista] = React.useState("lista");

  const refDrawer = React.useRef(null);

  const [mostrarAgregarPantalla, setMostrarAgregarPantalla] = React.useState(false);
  const [mensajeSnack, setMensajeSnack] = React.useState("");
  const [tonoSnack, setTonoSnack] = React.useState(null); 
  const [mostrarSnack, setMostrarSnack] = React.useState(false);

  const [indiceRuta, setIndiceRuta] = React.useState(0);
  const [rutas] = React.useState([
    { key: "inicio", title: "Inicio", focusedIcon: "home" },
    { key: "buscar", title: "Buscar", focusedIcon: "magnify" },
    { key: "perfil", title: "Perfil", focusedIcon: "account-circle" },
  ]);

  const [productoDetalle, setProductoDetalle] = React.useState(null);

  React.useEffect(() => {
    const t = setTimeout(() => setCargando(false), 900);
    return () => clearTimeout(t);
  }, []);

  const tema = React.useMemo(() => crearTema(modoOscuro), [modoOscuro]);

  const abrirDrawer = () => refDrawer.current?.openDrawer();
  const cerrarDrawer = () => refDrawer.current?.closeDrawer();

  const agregarProducto = (nuevo) => {
    setProductos((prev) => [nuevo, ...prev]);
    setMensajeSnack(`Producto agregado: ${nuevo.nombre}`);
    setTonoSnack("success");
    setMostrarSnack(true);
  };

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      if (existe) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    setMensajeSnack(`Agregado: ${producto.nombre}`);
    setTonoSnack("success");
    setMostrarSnack(true);
  };

  const eliminarDelCarrito = (producto) => {
    setCarrito((prev) => prev.filter((p) => p.id !== producto.id));
    setMensajeSnack(`Eliminado: ${producto.nombre}`);
    setTonoSnack("error");
    setMostrarSnack(true);
  };

  const productosFiltrados = React.useMemo(() => {
    const texto = terminoBusqueda.trim().toLowerCase();
    return productos.filter((p) => {
      const coincideTexto =
        !texto ||
        p.nombre.toLowerCase().includes(texto) ||
        p.descripcion.toLowerCase().includes(texto);
      const coincideCategoria =
        categoriaSeleccionada === "Todos" || p.categoria === categoriaSeleccionada;
      return coincideTexto && coincideCategoria;
    });
  }, [productos, terminoBusqueda, categoriaSeleccionada]);

  const renderInicio = () => (
    <PantallaInicio
      abrirDrawer={abrirDrawer}
      productosFiltered={productosFiltrados}
      cargando={cargando}
      alSeleccionar={(p) => setProductoDetalle(p)}
      alAgregar={agregarAlCarrito}
      vista={vista}
      contadorCarrito={carrito.reduce((acc, p) => acc + p.cantidad, 0)}
      abrirAgregarPantalla={() => setMostrarAgregarPantalla(true)}
      onOrdenar={() => {}}
    />
  );

  const renderBuscar = () => (
    <PantallaBuscar
      abrirDrawer={abrirDrawer}
      terminoBusqueda={terminoBusqueda}
      onCambiarTermino={setTerminoBusqueda}
      categoriaSeleccionada={categoriaSeleccionada}
      onCambiarCategoria={setCategoriaSeleccionada}
      resultados={productosFiltrados}
      alSeleccionar={(p) => setProductoDetalle(p)}
      contadorCarrito={carrito.reduce((acc, p) => acc + p.cantidad, 0)}
    />
  );

  const renderPerfil = () => (
    <PantallaPerfil
      abrirDrawer={abrirDrawer}
      modoOscuro={modoOscuro}
      setModoOscuro={setModoOscuro}
      carrito={carrito}
      finalizarCompraDemo={() => {
        if (carrito.length === 0) {
          setMensajeSnack("Carrito vacío");
          setTonoSnack("error");
        } else {
          setMensajeSnack("Compra realizada (demo)");
          setTonoSnack("success");
          setCarrito([]);
        }
        setMostrarSnack(true);
      }}
      contadorCarrito={carrito.reduce((acc, p) => acc + p.cantidad, 0)}
      eliminarDelCarrito={eliminarDelCarrito}
    />
  );

  const renderScene = BottomNavigation.SceneMap({
    inicio: renderInicio,
    buscar: renderBuscar,
    perfil: renderPerfil,
  });

  return (
    <PaperProvider theme={tema}>
      <StatusBar
        barStyle={tema.dark ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent
      />

      <DrawerLayoutAndroid
        ref={refDrawer}
        drawerWidth={estilosGlobales.anchoDrawer}
        drawerPosition="left"
        renderNavigationView={() => (
          <DrawerMenu
            onSeleccion={() => {}}
            modoOscuro={modoOscuro}
            setModoOscuro={setModoOscuro}
          />
        )}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: tema.colors.background }}>
          <BottomNavigation
            navigationState={{ index: indiceRuta, routes: rutas }}
            onIndexChange={setIndiceRuta}
            renderScene={renderScene}
            shifting
            sceneAnimationEnabled
          />
        </SafeAreaView>

        {}
        <Portal>
          <PantallaDetalleProducto
            producto={productoDetalle}
            onCerrar={() => setProductoDetalle(null)}
            onAgregar={agregarAlCarrito}
          />
        </Portal>

        {}
        <Portal>
          <PantallaAgregarProducto
            visible={mostrarAgregarPantalla}
            onCerrar={() => setMostrarAgregarPantalla(false)}
            onGuardar={agregarProducto}
          />
        </Portal>

        {}
        <Snackbar
          visible={mostrarSnack}
          onDismiss={() => setMostrarSnack(false)}
          style={{
            backgroundColor:
              (tonoSnack && tema.colors[tonoSnack]) || tema.colors.surfaceVariant,
          }}
        >
          {mensajeSnack}
        </Snackbar>
      </DrawerLayoutAndroid>
    </PaperProvider>
  );
}
