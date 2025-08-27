import { StyleSheet, Dimensions } from "react-native";
const { width } = Dimensions.get("window");

const estilosGlobales = StyleSheet.create({
  contenedorCentrado: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  itemLista: {
    width: "100%",
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  itemCuadricula: {
    width: "50%",
    padding: 6,
  },
  superficieProducto: {
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
  },
  imagenProducto: {
    width: "100%",
    height: 160,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  nombreProducto: {
    fontSize: 16,
    fontWeight: "700",
  },
  descripcionProducto: {
    opacity: 0.7,
  },
  precioProducto: {
    fontWeight: "700",
  },
  filaEntre: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  filaChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
    marginBottom: 8,
  },
  badgeCarrito: {
    position: "absolute",
    top: 2,
    right: 2,
  },
  anchoDrawer: Math.min(300, width * 0.85),
});

export default estilosGlobales;
