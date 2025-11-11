import { Platform, StatusBar, StyleSheet } from "react-native";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },

  container: {
    padding: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  column: {
    flexDirection: "column",
    flex: 1,
    marginHorizontal: 6,
  },

  box: {
    height: 100,
    backgroundColor: "#f2f2f2",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#bbb",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderRadius: 6,
  },

  boxText: {
    color: "#333",
    fontWeight: "600",
  },
});